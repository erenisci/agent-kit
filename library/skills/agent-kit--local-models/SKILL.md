---
name: local-models
description: Running and training language, vision and speech models on a normal computer with a small graphics card - does it fit, GGUF and quantizing, Ollama, LoRA in 4 bit, and training elsewhere on free or rented cards (Kaggle, Google Colab). Use before a model is loaded, trained or chosen.
license: MIT
---

# Models on a small computer

Checked against the documentation of llama.cpp, Ollama, PEFT and TRL on 1 January 2027. Names of models change monthly: look on the Hub, not in memory.

## Does it fit

- Ask first: `nvidia-smi --query-gpu=name,memory.total,memory.used --format=csv`. The screen itself takes some hundred MB. Other programs with the card (Blender, an engine, a picture model) are closed before.
- Then count: `uvx hf-mem==1.1.5 <org/model> -o json --gpu-memory 4` (`library/skills/huggingface--hf-mem`). By hand: parameters x bytes for each. 16 bit = 2, 8 bit = 1, 4 bit about 0.55 to 0.6. Plus the context, which grows with its length, plus about half a GB.
- 4 GB: about 3 to 4 billion parameters in 4 bit with a short context. 8 GB: 7 to 8 billion. What does not fit runs partly on the processor: correct but several times slower.
- Measure, do not believe: seconds to the first word, words a second, memory at the highest point, temperature after ten minutes.

## Ollama

```bash
ollama ps                        # PROCESSOR must say 100% GPU, CONTEXT shows the real length
```

```text
FROM ./model-q4_k_m.gguf
PARAMETER num_ctx 4096
```

`ollama create my-model -f Modelfile`. Ollama does not quantize a GGUF while importing: do it before, with llama.cpp. A long context is taken from the same memory: set it as short as the job allows.

**Thinking models.** One question by hand before a script with many. Some think aloud first and cannot be stopped: `qwen3:4b` did so even with `"think": false`, used 1500 tokens and a minute or more, and gave no answer (tried 1 January 2027 on a small card). Read on the page of the model whether thinking can be switched off, and write every answer to the file as soon as it is there.

## GGUF with llama.cpp

Ready programs for Windows, macOS and Linux lie in the releases of ggml-org/llama.cpp. Building is done with CMake; `make` is gone.

```bash
cmake -B build -DGGML_CUDA=ON      # without the option: processor only
cmake --build build --config Release
python convert_hf_to_gguf.py ./my-model --outfile my-f16.gguf --outtype f16
llama-imatrix -m my-f16.gguf -f calibration.txt -ngl 99      # writes imatrix.gguf
llama-quantize --imatrix imatrix.gguf my-f16.gguf my-q4_k_m.gguf q4_k_m
```

Q4_K_M is the usual start, Q5_K_M and Q6_K if there is room. Below 4 bit check the answers again with your own questions: small models suffer first. The calibration text looks like the later use, in the same language.

## Fine-tuning with LoRA

First try without: a better instruction, examples in it, answers from documents. Training teaches form and habit, seldom facts.

```python
import torch
from datasets import load_dataset
from peft import LoraConfig
from transformers import BitsAndBytesConfig
from trl import SFTConfig, SFTTrainer

trainer = SFTTrainer(
    model="org/small-model",
    args=SFTConfig(
        output_dir="out", max_length=1024, learning_rate=2e-4, report_to="none",
        per_device_train_batch_size=1, gradient_accumulation_steps=8, gradient_checkpointing=True,
    ),
    train_dataset=load_dataset("json", data_files="train.jsonl", split="train"),
    quantization_config=BitsAndBytesConfig(
        load_in_4bit=True, bnb_4bit_quant_type="nf4",
        bnb_4bit_use_double_quant=True, bnb_4bit_compute_dtype=torch.bfloat16),
    peft_config=LoraConfig(r=16, lora_alpha=32, target_modules="all-linear", task_type="CAUSAL_LM"),
)
trainer.train()
```

Not run here: start with 20 steps on a tiny model and look at the memory. In 4 GB train at most 0.5 to 1.5 billion parameters this way. Larger: see the next section. Write the seed, the versions, the data and the result of each run into a table. A hundred clean examples beat ten thousand dirty ones. Keep a part aside that is never trained on, and compare with the untouched model.

## Training elsewhere

The own card is no limit, only the first choice. Read on 1 January 2027 in the pages of both; limits change, look again.

| | Kaggle | Google Colab |
| - | - | - |
| Free card | two T4 (16 GB each); `kaggle quota` shows what is left | differs by day, nothing promised, not published |
| Free time | about 30 hours a week | at most 12 hours in one piece, ends earlier when idle |
| From here | sends a script, it runs alone, result comes back. Works on Windows | connection `colab`: works in an open browser tab of the user. Its command line program is for Linux and macOS only. Without payment no `colab ssh`: the rules do not allow remote control there |
| Good for | training that runs for hours | trying, looking, short training |
| Paid | no | units or subscription |

Skills: `kaggle--kaggle-cli`, `googlecolab--colab-operator`. Larger than both: a rented card by the hour (RunPod, Vast.ai, Lambda, Hugging Face Jobs and others): prices of today side by side, a ceiling, and who switches it off.

Before the first run, in this order:

1. **The user's yes** for the service, for what leaves the computer, and for every cent. The user signs in, no key goes through the chat. One account only: Colab forbids using several to get around its limits.
2. **No personal data, nothing secret**: names, mails, faces, voices, customers, school recordings stay here, or are made unrecognisable first.
3. **Small first, here**: twenty steps on the own card or the processor with the same script. Faults are found here, not in the hours there.
4. **Able to go on**: save every so often to where it survives the end of the machine, and start from the last saved state. A session can end at any moment.
5. **Hours counted** from the twenty steps: fits into one session, or in pieces?
6. **Bring it home**: weights, curves, versions and the log, then load them here in a new process and measure the same number. Then stop the machine.

Kaggle, as a folder with `train.py` and `kernel-metadata.json`. **`"is_private": "true"`**: the example in its documentation says "false", and that is public at once. A data set has no such line: it stays private unless `--public` is given.

```bash
K="uvx --from kaggle==2.2.6 kaggle"
$K kernels init -p job        # then: is_private true, enable_gpu true, enable_internet only if needed, dataset_sources
$K kernels push -p job --accelerator NvidiaTeslaT4 --timeout 14400
$K kernels status user/job ; $K kernels logs user/job ; $K kernels output user/job -p result
```

A T4 does not calculate well in bfloat16: take float16 there. Tried here: both programs start on Windows and list their commands. A real training through them was not run yet.

## Licences

Look at the licence of model AND data: some forbid selling, some want their name shown, some bind what is trained from them. Write it down before the first run.
