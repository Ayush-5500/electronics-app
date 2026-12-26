<div align="center">

<img src="docs/banner.png" alt="Electronics: pinouts, circuit calculators and formulas for the whole course. Offline." width="100%">

# Electronics

*Resistor codes, pinouts, circuit calculators, digital logic and formulas in one offline Android app.*

[![tests](https://github.com/Ayush-5500/electronics-app/actions/workflows/test.yml/badge.svg)](https://github.com/Ayush-5500/electronics-app/actions/workflows/test.yml)
[![release](https://img.shields.io/github/v/release/Ayush-5500/electronics-app)](https://github.com/Ayush-5500/electronics-app/releases/latest)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84)

### [⬇ Download the APK](https://github.com/Ayush-5500/electronics-app/releases/latest/download/Electronics_v2.1.apk) &nbsp;·&nbsp; [▶ Try it in your browser](https://ayush-5500.github.io/electronics-app/)

No ads · No account · No internet permission · Under 200 KB

<img src="docs/preview.webp" width="270" alt="The opening animation, the resistor colour code, and tapping a pin on the Arduino Uno">

</div>

## Screenshots

| Colour code | ESP32 pinout | Tap any pin | Ohm's law |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/02-colour.png" width="200" alt="Resistor colour code page"> | <img src="screenshots/10-esp30.png" width="200" alt="ESP32 30 pin board"> | <img src="screenshots/11-nanopin.png" width="200" alt="Details of the 3V3 pin on an Arduino Nano"> | <img src="screenshots/04-ohm.png" width="200" alt="Ohm's law calculator with a heat warning"> |
| **RC filter** | **K-map** | **Formulas** | **Light mode** |
| <img src="screenshots/06-filter.png" width="200" alt="Filter calculator with a graph"> | <img src="screenshots/08-kmap.png" width="200" alt="Karnaugh map simplifier"> | <img src="screenshots/13-forms.png" width="200" alt="Formula sheet"> | <img src="screenshots/16-lightparts.png" width="200" alt="Parts page in light mode"> |
| **V = I × R, graphed** | **Resonance** | **555 waveforms** | **Bit error rate** |
| <img src="screenshots/17-graph-ohm.png" width="200" alt="Voltage against current for a 470 ohm resistor"> | <img src="screenshots/18-graph-resonance.png" width="200" alt="Resonance curve with the bandwidth marked"> | <img src="screenshots/19-graph-555.png" width="200" alt="Capacitor and output voltage of a 555 timer"> | <img src="screenshots/20-graph-ber.png" width="200" alt="Bit error rate of three modulation types"> |

[See all 20 screenshots](screenshots/)

## What is inside

| Tab | What you get |
|---|---|
| **Parts** | Resistor colour code (4, 5 and 6 band, both directions), SMD resistor codes, capacitor codes, nearest standard value |
| **Circuits** | 120 calculators, sorted by year 1 to 4: Ohm's law, dividers, 555 timers, filters, op-amps, transistors, power supplies, communication, antennas and more, plus a scientific calculator. Every calculator has graphs drawn from your own numbers, with a dot at your answer |
| **Digital** | Number converter, logic gates, K-map simplifier (2 to 4 letters), truth tables, flip-flops, binary adder, Gray/BCD codes, Hamming code, floating point, 7-segment display |
| **Reference** | 19 boards and 30 chips where every pin can be tapped, 227 formulas, 29 types of unit conversion, 17 tables |
| **History** | Your saved calculations. Tap one to open it again with the same numbers |

**Boards:** ESP32 (30 and 38 pin), ESP32-S3, ESP32-C6, ESP32-C3, ESP32-CAM, ESP8266, Arduino Uno, Nano, Mega and Leonardo, Raspberry Pi, Raspberry Pi Pico, STM32 Blue Pill and Black Pill, and more.

Tapping a pin tells you what it does, what to connect to it, what to avoid, and where it is on the board.

## Install

1. Download the [APK](https://github.com/Ayush-5500/electronics-app/releases/latest) on a phone with Android 8 or newer.
2. Tap it. If Android asks, allow installing from this source. Play Protect may warn you, because the app is not from the Play Store.

Saved calculations stay on the phone. If Android's own backup is on, it may include them. Uninstalling the app erases them.

Every version is on the [Releases page](https://github.com/Ayush-5500/electronics-app/releases), and the [changelog](CHANGELOG.md) says what changed.

## How accurate is it?

- The calculators, unit conversions and logic tools are covered by automatic tests, which run on every change.
- Pins were checked against the makers' documents for the ESP32 (30 and 38 pin), ESP32-S3, ESP32-C6, the NodeMCU pin order, and the Arduino Uno, Mega and Leonardo pin functions.
- The other boards, **including the Raspberry Pi and Arduino Nano**, were compared with public pin data (Wokwi and KiCad), not the makers' own documents. Clones can differ too.
- Not every value in the reference tables was checked against a source.

**Check the datasheet before you power anything expensive.** Found a mistake? [Report it](https://github.com/Ayush-5500/electronics-app/issues/new/choose).

## Build it yourself

The app is one HTML page inside a small Java window. There is no framework, no Gradle and nothing to `npm install`.

**The page** needs only [Node.js](https://nodejs.org) 22 or newer:

```sh
node build.js        # makes dist/electronics.html and the browser demo in docs/
```

**The APK** needs Windows, JDK 17 and the Android SDK (platform `android-34`, build-tools `36.0.0`):

```powershell
# Once: make your own signing key, and save the same password in key\password.txt
mkdir key
keytool -genkeypair -keystore key\electronics.jks -alias electronics -keyalg RSA -keysize 2048 -validity 10000

.\android\build.ps1 -VersionCode 5 -VersionName "2.1"
```

If your JDK or SDK is somewhere else, add `-Jdk "...\bin"` and `-Sdk "..."`. An APK signed with your key cannot update the one from this page: uninstall that one first.

**Tests:**

```sh
node tests/calc.js       # formulas, units and tables
node tests/digital.js    # logic simplifier
node tests/boards.js     # every pin has details
node tests/ref.js
node tests/graphs.js     # reads every graph back into numbers and checks it
node tests/extreme.js    # very large, very small and empty numbers
node tests/ui.js pages   # opens every page in Chrome (Windows)
node tests/ui.js touch   # real touches and swipes (also: slide, intro, refs)
```

## What is where

| Path | What it is |
|---|---|
| `src/ui.js`, `src/style.css` | Screens, animations and the look |
| `src/calc.js` | Circuit calculators |
| `src/graphs.js` | The graphs under each calculator |
| `src/boards.js` | Boards, chips and pin details |
| `src/ref.js` | Formulas, units and tables |
| `src/digital.js`, `src/core.js` | Logic tools and number handling |
| `android/` | The Java window, icon and build script |
| `tests/` | Tests, including one for a virtual phone |
| `docs/` | The browser demo and the pictures on this page |

## Credits

- Built by [Ayush](https://github.com/Ayush-5500) with the help of Claude, an AI assistant.
- Font: [Barlow](https://github.com/jpt/barlow), SIL Open Font License 1.1 ([licence](src/FONT-LICENSE.txt)).
- Pin data compared with [Wokwi](https://github.com/wokwi/wokwi-elements) and the [KiCad libraries](https://gitlab.com/kicad/libraries).
- Code: [MIT](LICENSE).

Arduino, ESP32, Raspberry Pi and other names belong to their owners. This app is not connected to them.
