---
title: "Quarto — Magnetic 3D-Printed Board Game"
subtitle: "Designing a 3D-printable Quarto set with invisibly embedded neodymium magnets"
date: "2019"
organization: "CAD & 3D Printing"
tags: ["Fusion 360", "3D Printing", "Embedded Magnets", "PrusaSlicer", "Board Games"]
image: "/images/projects/Quarto.jpg"
description: "Custom 3D-printed Quarto logic game featuring hidden internal magnet pockets sealed mid-print."
---

**Quarto** is an elegant two-player logic game where players try to align four pawns sharing at least one of four binary attributes:

- **Color:** Grey / White
- **Height:** Tall / Small
- **Shape:** Round / Square
- **Top:** Solid / Hollow

The twist: instead of choosing your own piece, your opponent picks which pawn you must place next.

## Interactive 3D CAD Model

<div class="video-embed">
  <iframe title="Quarto 3D-Printed Set Model" src="https://sketchfab.com/models/1dc046bc1683454d8bfa7e73c62e2d99/embed?autostart=0&preload=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>
</div>

## Embedding Magnets Mid-Print

I modeled internal cylindrical cavities inside both the board squares and the base of every pawn. By inserting a layer pause in **PrusaSlicer** right before the closing layer, you drop neodymium magnets inside and let the printer seal them cleanly — giving every move a crisp magnetic snap!

<div class="robotics-gallery">
  <img src="/images/projects/Capture.png" alt="Transparent CAD cross-section showing embedded magnet cavity" />
  <img src="/images/projects/quarto_all.png" alt="Full Quarto pawn and board 3D CAD layout" />
  <img src="/images/projects/Quarto.jpg" alt="Completed 3D-printed magnetic Quarto board game" />
</div>

If you want to try embedding magnets or nuts in your own 3D prints, this 3D Printing Nerd tutorial walks through the mid-print pause technique clearly:

<div class="video-embed">
  <iframe title="Embedding Magnets in 3D Prints" src="https://www.youtube.com/embed/oF1SdIR-Kow" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
