---
title: "Solving Pick-a-Stick with KUKA iiwa & Depth Vision"
subtitle: "RGB-D perception, stick-overlap adjacency graphs, and custom 3D-printed Mikado sticks for POMDP manipulation"
date: "2019"
organization: "TU Darmstadt · Intelligent Autonomous Systems (IAS) Lab"
tags: ["Computer Vision", "OpenCV", "Intel RealSense", "POMDP", "KUKA iiwa", "3D Printing"]
image: "/images/robotics/pick_a_stick_general.jpg"
description: "RGB-D computer vision pipeline and simulation environment for solving the Pick-a-Stick (Mikado) tabletop manipulation game with a KUKA iiwa arm."
---

This research project at the **IAS Lab of TU Darmstadt** tackled the classic dexterity game **Pick-a-Stick (Mikado)**: players take turns extracting sticks from a tangled pile without disturbing any other stick. Because visual observations and contact dynamics are noisy, the planning side models the game as a **POMDP** (Partially Observable Markov Decision Process).

My role focused on three pillars: designing robot-graspable 3D-printed sticks, building the simulation scene for prototyping on **KUKA iiwa** arms, and implementing the **RGB-D perception pipeline** that determines which stick rests on top of which.

## Bio-Inspired 3D-Printed Mikado Sticks

Standard store-bought Mikado sticks are too thin and slick for robotic grippers. Instead, we 3D-printed custom oversized sticks using wood-composite filament. Digital fabrication allowed rapid design iteration — including tiny surface micro-cavities inspired by gecko adhesion to increase friction against the soft pads of the **SAKE gripper**.

<div class="video-embed">
  <iframe title="Gecko Adhesion Bio-Inspiration" src="https://www.youtube.com/embed/gzm7yD-JuyM" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Interactive 3D model of the custom printed Mikado stick components prior to assembly:

<div class="video-embed">
  <iframe title="3D-Printed Mikado Stick Parts" src="https://sketchfab.com/models/408c4b63e61549fd8d95de912c303557/embed?autostart=0&preload=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>
</div>

## Simulation Environment & RealSense Perception

Before deploying on the physical **KUKA iiwa** robot with an arm-mounted **Intel RealSense** RGB-D camera, we built a virtual simulation scene to prototype viewpoints and motion trajectories safely:

<div class="robotics-gallery">
  <img src="/images/robotics/pick_a_stick_general.jpg" alt="Pick-a-Stick simulated tabletop environment" />
  <img src="/images/robotics/pick_a_stick_working.jpg" alt="KUKA iiwa robot inspecting sticks with wrist-mounted depth camera" />
</div>

## RGB-D Stick Detection & Adjacency Matrix Algorithm

Following the engineering principle of solving with geometry and clean algorithms before reaching for heavy deep learning models, we leveraged the distinct colored bands at both ends of each Mikado stick using **OpenCV**:

1. **Color Segmentation:** Apply HSV color masks for each stick end color (red, green, blue) to isolate candidate endpoints.

<div class="robotics-gallery">
  <img src="/images/robotics/original_image.png" alt="Original RGB tabletop view of Mikado sticks" />
  <img src="/images/robotics/red_filtered.png" alt="Binary mask isolating red stick extremities" />
</div>

2. **Endpoint Pairing & Stick Reconstruction:** Group detected extremity boxes of matching colors and verify whether the connecting corridor contains wood-colored stick pixels (or crossing stick colors), yielding individual stick bounding regions and IDs:

<div class="robotics-gallery">
  <img src="/images/robotics/color_boxes.jpg" alt="Detected colored stick extremities" />
  <img src="/images/robotics/mikado_boxes.png" alt="Reconstructed numbered Mikado stick regions" />
</div>

3. **Depth-Based Intersection Ordering:** At every 2D intersection between two sticks, sample the Intel RealSense depth image across local neighborhoods on both sticks around the crossing point:

![Sampling depth neighborhoods around stick intersections](/images/robotics/surrounding_points.png)

Comparing average depths determines which stick lies on top, populating a signed **adjacency matrix** passed to the POMDP planner:

![Numbered Mikado stick scene corresponding to the adjacency matrix](/images/robotics/pickastick_pres.png)

| Stick | 0 | 1 | 2 | 3 |
| :---: | :---: | :---: | :---: | :---: |
| **0** | 0 | 0 | 1 | 0 |
| **1** | 0 | 0 | 1 | 1 |
| **2** | -1 | -1 | 0 | 0 |
| **3** | 0 | -1 | 0 | 0 |

Here `1` means *above* and `-1` means *under* — for instance, row **2** indicates stick 2 lies underneath sticks 0 and 1, with no overlap against stick 3.
