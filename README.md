# Office Fighter

**[Play Office Fighter on GitHub Pages](https://langzonedev.github.io/OfficeFighter-web/)** · [Lang Systems Arcade](https://arcade.langsystems.com.au/#games) · [Playtest notes](QA.md)

An original 2D arcade game about winning office arguments. Take Jordan from the first day of work to the final sign-off, or pick any two colleagues in **Free Play** for a match against the CPU.

![Free Play fighter selection with the nine starting portraits](docs/roster.webp)

## First match

**Easy** is the default in both modes. Change the CPU to **Normal** or **Classic** from the menu or during a pause. Classic keeps the original 1.2 challenge. Your choice saves in this browser.

Pick **Free Play**, choose Daniel and face Angus to settle how much milk belongs in an iced latte. Walk into range before you argue. Land a quick rebuttal, follow with a counterpoint and finish with your signature when the purple bar reaches its white mark.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | A / D or left / right arrows | Hold an arrow |
| Dash | Q or Shift, optionally with a direction | Dash |
| Guard or parry | Hold Space, or tap just before impact | Guard |
| Quick rebuttal | J | Rebuttal |
| Counterpoint | K | Counter |
| Signature | L at 60% meter | Special |
| Pause | Escape | Pause |

On touchscreens, move and dash with your left thumb. Slide between the arrows to switch directions. Guard or attack with your right thumb and hold an attack to repeat it. Landscape phones put the controls in the corners to leave more room for the fighters.

Each attack has a line. During combos, each speaker’s caption holds for 3.2 seconds before catching up to the most recent line. Open **Pause → Debate Log** to read every move from the match, including earlier rounds. The log is also available on the results screen.

Win two rounds by draining composure or leading when the 60-second clock expires. Blocking takes chip damage and depletes the thin blue guard bar. Release guard to recover. A timed parry stops damage and earns meter. Turn on sound from the menu.

![Daniel unleashes Dictionary Drop against Angus in the break room](docs/break-room.webp)

## Career ladder

Play as **Jordan**, the intern with **Fresh Perspective**. Career progress and best ranks save in this browser. Retry after a loss or replay a cleared chapter for a better rank.

| Chapter | Opponent | Signature | Office |
| --- | --- | --- | --- |
| 1 | Angus | Fourth Down | Wardogs Den |
| 2 | Daniel | Dictionary Drop | Break Room |
| 3 | Greg | Dress Code | Boardroom |
| 4 | Adam | Nut Cup Encore | Highway Café |
| 5 | Matt (Drakey) | Remote Override | Remote Terminal |
| 6 | Jason | Team Radio Rant | Race Lounge |
| 7 | Matt (Hayensie) | Kernel Panic | Gold Coast Lab |
| 8 | Christien | Executive Override | Executive Parking |

Drakey, the Senior Technical Officer, joins by remote connection. Hayensie, the Principal Engineer, diagnoses PCs from the Gold Coast. If you already beat Jason in version 1.1, you can replay chapter five to face Drakey. Your ranks stay with the opponents you earned them against.

![Drakey sends a Remote Override from the server room](docs/remote.webp)

## After the final sign-off

Beat Christien on any difficulty to unlock **Tony** and **Cherwyn** as players and opponents in Free Play. If you already finished the campaign, open Free Play in the same browser. Restarting Jordan’s career keeps both fighters unlocked.

| Fighter | Special | Home stage |
| --- | --- | --- |
| Tony, Linux Specialist | Root Access sends a `sudo` command across the room. His regular strikes are faster and stronger, too. | Server Room |
| Cherwyn, Agile Lead | Scope Creep adds a stack of last-minute tickets to the sprint. | Sprint Room |

A bonus fighter brings their own stage. If both take part, the player hosts. To visit a regular colleague’s stage, pick Jordan against them.

Watch the corner after a parry, a special or a three-hit combo. Someone in the office might have seen it, too.

The fighters and dialogue are stylised fictional interpretations. Version 1.4 has eleven painted portraits, 176 full-body animation cels and ten stages.
Canvas renders the original AI-generated artwork from local sprite sheets. The pixel font is [Press Start 2P](art/OFL.txt). The game ships without source photos, accounts, analytics or external runtime services.

## Run locally

Open `index.html` or serve this directory with a static web server. To run the engine and browser checks, see [QA.md](QA.md).
