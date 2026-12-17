# Office Fighter

**[Play Office Fighter on GitHub Pages](https://langzonedev.github.io/OfficeFighter-web/)** · [Playtest notes](QA.md)

An original 2D arcade game about winning office arguments. Take Jordan from the first day of work to the final sign-off, or pick any two colleagues in **Free Play** for a match against the CPU.

![Free Play fighter selection with all eight portraits](docs/roster.webp)

## First match

Pick **Free Play**, choose Daniel and face Angus to settle the definition of procrastination. Walk into range before you argue. Land a quick rebuttal, follow with a counterpoint and finish with your signature when the purple bar reaches its white mark.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | A / D or left / right arrows | Hold an arrow |
| Dash | Q or Shift, optionally with a direction | Dash |
| Guard or parry | Hold Space, or tap just before impact | Guard |
| Quick rebuttal | J | Rebuttal |
| Counterpoint | K | Counter |
| Signature | L at 60% meter | Special |
| Pause | Escape | Pause |

Win two rounds by draining composure or leading when the 60-second clock expires. Blocking takes chip damage and depletes the thin blue guard bar. Release guard to recover. A timed parry stops damage and earns meter. Turn on sound from the menu.

![Daniel unleashes Dictionary Drop against Angus in the break room](docs/break-room.webp)

## Career ladder

Play as **Jordan**, the intern with **Fresh Perspective**. Career progress and best ranks save in this browser. Retry after a loss or replay a cleared chapter for a better rank.

| Chapter | Opponent | Signature | Office |
| --- | --- | --- | --- |
| 1 | Angus | Semantic Spiral | Open Plan |
| 2 | Daniel | Dictionary Drop | Break Room |
| 3 | Greg | Team Radio Rant | Race Lounge |
| 4 | Adam | Ticket Rejected | ICT Lab |
| 5 | Jason | Calendar Avalanche | Systems Meeting Room |
| 6 | Matt | Design Review | Engineering Studio |
| 7 | Christien | Executive Override | Executive Suite |

The fighters and dialogue are stylised fictional interpretations. Version 1.1 brings painted portraits, 128 full-body animation cels and seven pixel-art offices to the game. Canvas renders the original AI-generated artwork from local sprite sheets. The pixel font is [Press Start 2P](art/OFL.txt). The game uses no photos, accounts, analytics or external runtime services.

## Run locally

Open `index.html` or serve this directory with a static web server. To run the engine and browser checks, see [QA.md](QA.md).
