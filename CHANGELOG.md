# Changelog

## 3.0 (26 December 2026)
- Fixed: labels beside the pins on the board pages no longer end in "...". Long ones go onto a second line.
- Fixed: on the Raspberry Pi Pico, the ADC_VREF tag now says VREF so its label fits. The full name is still on the board and in the pin details.
- New: a note under the Arduino Uno about the four pins above 13 (SCL, SDA, AREF and GND), and why some older boards and clones leave SCL and SDA out.

## 2.1 (26 December 2026)
- Graphs at the bottom of all 120 calculators, 253 in total. They use the numbers you type, with a dot at your answer and marks for points such as cutoff and resonance.
- Each graph is checked by reading the finished drawing back into numbers, and key points are compared with textbook values.
- Changed: the MOSFET calculator now includes λ in the triode region too, so the current no longer jumps where saturation begins. Nothing changes if λ is empty.

## 2.0 (22 December 2026)
- New 2-second opening: a 3D card that flips from a resistor to a circuit board and back. Tap to skip. It stays off when Android's animations are turned off.
- Reference page order: ESP32, Arduino (Uno and Nano in one page), Raspberry Pi, all boards, chips and transistors.
- Fixed: the old page showed through the new one while it slid in.
- Fixed: a calculation saved just before closing the app could be lost.

## 1.0.2 (22 December 2026, test build)
- First version of the fix for the old page showing through. Replaced by 2.0 the same day.

## 1.0.1 (22 December 2026)
- Fixed: the bottom bar could disappear in split screen.

## 1.0 (22 December 2026)
- First version: Parts, Circuits, Digital, Reference and History, dark and light mode. All offline.
