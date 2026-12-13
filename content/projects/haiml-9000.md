---
title: "HAIML-9000"
subtitle: "A 3D-printed, motion-sensing, talking HAL-9000 replica built as a gift for the AIML Lab at TU Darmstadt"
date: "2021"
organization: "AIML Lab · TU Darmstadt"
tags: ["3D Printing", "Arduino Nano", "APDS-9960", "Electronics", "Audio Synthesis"]
image: "/images/projects/light_on_mod-scaled.jpg"
hideHeroImage: true
links:
  AIML Lab Member Page: "https://ml-research.github.io/people/haiml/index.html"
  Base 3D Model (Thingiverse): "https://www.thingiverse.com/thing:1805762"
description: "Interactive 3D-printed HAL-9000 replica with Arduino Nano, APDS-9960 motion sensor, glowing LED eye, and encoded audio playback."
---

During my second year at the **AIML Lab**, my colleagues and I wanted to create an original gift for the head of the group, **Prof. Kristian Kersting**. Given Kristian's deep involvement with the future and ethics of AI, we chose a playful allegory: **HAL-9000** from *2001: A Space Odyssey* — personalized as **HAIML-9000**, becoming the lab's second hardware mascot alongside [Alfie](https://ml-research.github.io/people/alfie/index.html).

<div class="my-4">
  <video controls preload="none" poster="/images/projects/HAL_9000_clean_audio_thumb1.jpg" style="max-height: 520px; max-width: 100%; width: auto; display: block; margin: 0 auto; border-radius: 12px; background: #000; box-shadow: 0 6px 20px rgba(0,0,0,0.12);">
    <source src="/videos/haiml-9000.mp4" type="video/mp4" />
    Your browser does not support HTML5 video.
  </video>
  <p class="text-muted small mt-2 text-center">HAIML-9000 in action: motion detection triggers the glowing red eye and classic HAL catchphrase.</p>
</div>

## From Static Replica to Interactive Hardware

Starting from an accurate 3D-printable replica on [Thingiverse](https://www.thingiverse.com/thing:1805762) (which originally only included an LED), we expanded the electronics to make HAIML-9000 interactive:

- **Speaker (`Adafruit Mono Enclosed`)** playing HAL's iconic catchphrase (*"I'm sorry Dave, I'm afraid I can't do that"*)
- **Motion sensor (`APDS-9960`)** detecting nearby movement to trigger sound and light patterns
- **On/off power switch** paired with a compact 5000 mAh power bank
- **Arduino Nano** coordinating sensing, LED animation, and audio output

## 3D Printing, Personalization & the Lens Eye

Instead of sourcing a painted PCB for the lower speaker grille, I 3D-printed a solid 0.2 mm first layer (preventing small holes from detaching from the print bed) and drilled the grille pattern manually — allowing us to embed Kristian Kersting's initials (**KK**) right into the front panel.

For the curved glass-like eye lens, we cut transparent Christmas ornament spheres with a Dremel, polished the edges, and secured the housing using heated hot glue (after discovering cyanoacrylate turns clear acrylic cloudy).

<div class="robotics-gallery">
  <img src="/images/projects/kk-scaled.jpg" alt="Custom 3D-printed front grille personalized with KK initials" />
  <img src="/images/projects/IMG_20211110_091430__01.jpg" alt="Custom curved eye lens fabrication" />
</div>

## Enclosure Modifications & Wiring

To fit the Arduino Nano, power bank, motion sensor, switch, and speaker cleanly inside the printed shell, several internal walls were modified and components mounted neatly in place:

<div class="robotics-gallery">
  <img src="/images/projects/IMG_20211130_230024-scaled.jpg" alt="HAIML-9000 internal enclosure wiring" />
  <img src="/images/projects/IMG_20211130_225724-scaled.jpg" alt="Arduino Nano and speaker layout" />
  <img src="/images/projects/IMG_20211130_225711-scaled.jpg" alt="Power bank and switch placement" />
  <img src="/images/projects/IMG_20211130_225552-scaled.jpg" alt="Sensor and LED eye mounting" />
  <img src="/images/projects/IMG_20211130_225540-scaled.jpg" alt="Completed interior electronics assembly" />
</div>

## Fitting Speech Audio onto an Arduino Nano

Because an Arduino Nano cannot decode compressed audio formats natively and has tight flash memory limits, I converted the audio clip into raw PCM frequency arrays stored directly in program memory — trimming the silent pause in the middle of the sentence into a timed `delay()` between two compact sound vectors so the full line fit comfortably on the board.

## Final Result

<div class="robotics-gallery">
  <img src="/images/projects/light_off_mod-scaled.jpg" alt="HAIML-9000 standby state" />
  <img src="/images/projects/light_on_mod-scaled.jpg" alt="HAIML-9000 active with glowing red eye" />
</div>

HAIML-9000 is now an official member of the AIML Lab at TU Darmstadt — you can visit his profile page [here](https://ml-research.github.io/people/haiml/index.html).
