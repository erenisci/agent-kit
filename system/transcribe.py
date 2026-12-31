# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["faster-whisper", "nvidia-cublas-cu12; sys_platform != 'darwin'", "nvidia-cudnn-cu12; sys_platform != 'darwin'"]
# ///
"""Turns a recording (sound or film) into text with times, on this computer. Needs uv and ffmpeg.

uv run transcribe.py lecture.ogg --lang tr --terms "ten to thirty terms and names of the course" [--out text.txt]
                     [--from 600 --to 1200]   only this part, in seconds
                     [--model large-v3]       slower, for hard places; the default is large-v3-turbo
                     [--no-batch]             one part after the other, with less graphics memory
The first use of a model downloads it (turbo 1.6 GB, large-v3 3.1 GB). Nothing is uploaded.
"""
import argparse, os, pathlib, shutil, site, subprocess, sys, time


def stamp(x):
    x = int(x)
    return f"{x // 3600}:{x // 60 % 60:02d}:{x % 60:02d}"


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("file")
    a.add_argument("--out")
    a.add_argument("--lang", required=True)
    a.add_argument("--terms", default="")
    a.add_argument("--model", default="large-v3-turbo")
    a.add_argument("--from", dest="start", type=float, default=0)
    a.add_argument("--to", type=float, default=0)
    a.add_argument("--no-batch", action="store_true")
    o = a.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    ff = os.environ.get("FF") or shutil.which("ffmpeg")
    if not ff:
        sys.exit("ffmpeg is missing")
    if os.name == "nt":
        for sp in site.getsitepackages():
            for d in pathlib.Path(sp).glob("nvidia/*/bin"):
                os.add_dll_directory(str(d))
                os.environ["PATH"] = f"{d}{os.pathsep}{os.environ['PATH']}"
    import ctranslate2
    import numpy as np
    from faster_whisper import BatchedInferencePipeline, WhisperModel

    cut = ["-ss", str(o.start)] + (["-t", str(o.to - o.start)] if o.to else [])
    raw = subprocess.run([ff, "-v", "error", *cut, "-i", o.file, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    gpu = ctranslate2.get_cuda_device_count() > 0
    t = time.time()
    model = WhisperModel(o.model, device="cuda" if gpu else "cpu", compute_type="int8_float16" if gpu else "int8")
    how = dict(language=o.lang, beam_size=5, vad_filter=True, initial_prompt=o.terms or None)
    if o.no_batch:
        segs, info = model.transcribe(np.frombuffer(raw, np.float32), condition_on_previous_text=False, **how)
    else:
        segs, info = BatchedInferencePipeline(model).transcribe(np.frombuffer(raw, np.float32), batch_size=6, **how)
    out = pathlib.Path(o.out or pathlib.Path(o.file).with_suffix(".txt"))
    part = out.with_name(out.name + ".part")
    with open(part, "w", encoding="utf-8", newline="\n") as f:
        for s in segs:
            f.write(f"[{stamp(s.start + o.start)}] {s.text.strip()}\n")
            f.flush()
    os.replace(part, out)
    print(f"{out}: {info.duration / 60:.1f} min of sound in {time.time() - t:.0f} s, {o.model}, {'graphics card' if gpu else 'processor'}")


main()
