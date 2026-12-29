# Connections to programs

Each one is optional. An agent works without it, but then with code instead of the program. Set up only the ones for programs you use now. All need `uv` (`winget install astral-sh.uv`), except Godot AI, whose own page says what it needs.

| Program | For | Set up | Know this |
| - | - | - | - |
| Blender 5.1 or newer | `game-modeler-3d`, `game-animator`, `game-technical-artist` | Add-on: drag the link from https://www.blender.org/lab/mcp-server/ into Blender twice. Then `claude mcp add blender -s user -e "BLENDER_PATH=C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -- uvx --from "git+https://projects.blender.org/lab/blender_mcp.git@v1.0.3#subdirectory=mcp" blender-mcp` | Made by Blender itself. Runs Python code inside Blender. Without `BLENDER_PATH` the tools that work while Blender is closed do not find it (tried on 26 December 2026). On Windows version 1.0.3 also hangs there: in `blmcp/tools_helpers/blender_cli.py` the call `subprocess.run` needs `stdin=subprocess.DEVNULL`. Repair it by hand, again after every reinstall, unless a newer version has it. Do not confuse it with the PyPI package `blender-mcp`. |
| Godot 4.7 or newer | all code agents of the studio, `game-technical-artist`, `game-level-designer`, `game-ui-designer`, `game-tester`, `game-performance` | Belongs to a project, so it is set up with each new game: put `godot-ai-v4-plugin.zip` of https://github.com/hi-godot/godot-ai/releases (4.6.2) next to `project.godot`, set `GODOT_AI_DISABLE_TELEMETRY=true`, open the project, switch the plugin on, press Configure beside Claude Code | Sends usage data unless that variable is set. Without the connection the agent uses Godot from the command line. |
| Unity 2021.3 or newer, only for a Unity project | the same agents as Godot | Not set up yet, waits for the first Unity project. https://github.com/CoplayDev/unity-mcp (MIT, 10.3.0): in Unity, Package Manager, "Add from git URL", `https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#v10.3.0`, then `Window`, `MCP for Unity`, `Configure`. Set `DISABLE_TELEMETRY=true` first | Works on this computer without an account. Sends usage data unless the variable is set. The other good one, IvanMurzak/Unity-MCP (Apache-2.0), goes through its own cloud by default. |
| Krita | `game-artist-2d`, `game-ui-designer` | Close Krita. `pip install kritapilot==1.0.20`, `kritapilot install`, `claude mcp add krita -s user -- kritapilot`. Start Krita, `kritapilot doctor` | Not the package `krita-mcp`. Works only while Krita is open: agents open it themselves with `program.mjs` (below). |
| Inkscape | `game-artist-2d`, `game-ui-designer` | `claude mcp add inkscape_mcp -s user -- uvx inkscape-mcp@2.0.0` | |
| Chrome | the lead, `reviewer` | In PowerShell: `claude mcp add chrome-devtools -s user -e CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS=1 -e CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS=1 '--' cmd /c npx -y chrome-devtools-mcp@1.17.0 --isolated --headless --no-usage-statistics --no-performance-crux` | By Google. Usage data and real-user data are switched off in the command. Works in an empty profile, not in your own browser. |
| Current library documentation | the code agents, `architect` | See https://github.com/upstash/context7 | Sends the questions to its server. |

`node ~/.claude/agent-kit/program.mjs open krita` (or `blender`) opens the program when nobody is at the computer and waits until its connection answers. `close` closes it only if the script opened it, and never by force. Windows only.

Check with `claude mcp list`. Web scanner of `security`: ZAP 2.17.1, the cross-platform zip from https://www.zaproxy.org/download/ unpacked into `~/Tools`. Needs Java 17 or newer.

Whatever is installed for the agents goes into `~/Tools` and gets a line in `~/Tools/README.md`: what, folder, size, date, for whom, and when it is no longer needed. `upgrader` cleans up from this list.

No connection needed: GitHub (`gh`), browser (`playwright-cli`), video and sound (`ffmpeg`, Remotion).

Versions stand in the commands on purpose (as of 25 December 2026). `upgrader` changes them when there is a reason. `-s user` holds for all projects. A project that needs another version gets its own entry with the same name and `--scope project`, and that one wins there.
