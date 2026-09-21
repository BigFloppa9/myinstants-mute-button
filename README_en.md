<div align="center">

# 🔇 Myinstants MUTE Button

**Instant sound stop button for Myinstants.com**

[![Version](https://img.shields.io/badge/version-1.2.0-blue?style=flat-square)](https://github.com/BigFloppa9/myinstants-mute-button/releases/latest)
[![Platform](https://img.shields.io/badge/platform-Tampermonkey%20%2F%20Violentmonkey-brightgreen?style=flat-square)](https://www.tampermonkey.net/)
[![License](https://img.shields.io/badge/license-MIT-orange?style=flat-square)](LICENSE)
[![Greasy Fork](https://img.shields.io/badge/Greasy%20Fork-install-red?style=flat-square)](https://greasyfork.org/en/scripts/580582-myinstants-mute-button)

**🌍 Language:** [Русский](README.md) · **English**

</div>

## What is this

A userscript for [Myinstants.com](https://www.myinstants.com), the instant sound button website. Adds a floating **MUTE** button that instantly stops any playing sound. Draggable, collapsible, fully customizable. The interface follows your browser language (Russian or English).

<table>
<tr>
<td align="center" width="50%">
<img src="images/screenshot-widget.png" width="260" alt="MUTE button on the page"><br>
<sub>Button on the page</sub>
</td>
<td align="center" width="50%">
<img src="images/screenshot-settings.png" width="260" alt="Settings panel"><br>
<sub>Settings panel</sub>
</td>
</tr>
</table>

## Features

- 🔇 Instant sound stop, one click or hotkey
- ⌨️ Hotkey bound to the physical key, works on any keyboard layout
- 🎨 Customizable button color and text
- 🔊 Volume slider right above the button, with an adjustable step (1, 5 or 10%)
- 🧹 Removes duplicate sound buttons automatically (a known site bug)
- 📌 Draggable, position is saved between sessions
- 🗜️ Collapsible into a slim bar
- 📐 Auto-scaling to match browser zoom
- 🌍 Interface switches between Russian and English based on browser language
- 💾 All settings persist between sessions

## Installation

### Via Greasy Fork (recommended)

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)
2. Open the script page on [Greasy Fork](https://greasyfork.org/en/scripts/580582-myinstants-mute-button)
3. Click "Install this script"

### Manual

1. Install [Tampermonkey](https://www.tampermonkey.net/)
2. Download [`MyinstantsMute.user.js`](https://raw.githubusercontent.com/BigFloppa9/myinstants-mute-button/main/MyinstantsMute.user.js)
3. Drag the file into your browser, Tampermonkey will prompt the install

## Usage

| Action | Result |
|---|---|
| Click the MUTE button | Stop sound |
| Hotkey `Q` | Stop sound |
| Drag the title bar | Move the button |
| `−` button | Collapse or expand |
| Slider above the button | Change volume |
| Gear icon ⚙️ | Open settings |

## Settings

- **Button color** - any color via the color picker, the volume slider uses the same color
- **Volume step** - how many percent the slider moves per action: 1, 5 or 10%
- **Button text** - change the label, default is MUTE
- **Hotkey** - click the field and press any key, works on any keyboard layout

## Compatibility

| Browser | Extension |
|---|---|
| Chrome / Edge / Brave | Tampermonkey, Violentmonkey |
| Firefox | Tampermonkey, Greasemonkey, Violentmonkey |
| Safari | Tampermonkey |

## Credits

The volume control is based on [Adjust Instant-Buttons Sound Volume](https://greasyfork.org/en/scripts/465425-adjust-instant-buttons-sound-volume-myinstants) by Kamikaze (MIT), restyled to match this project and merged into the shared settings panel.

## License

MIT. Do whatever you want, keep the author credit.

<div align="center">
<sub>By <a href="https://github.com/BigFloppa9">BigFloppa9</a></sub>
</div>
