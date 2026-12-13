---
title: "Thor 3D-Printed Open-Source Robotic Arms"
subtitle: "Building and iterating on two 6-DOF open-source 3D-printed manipulators at the TU Darmstadt FabLab"
date: "2019"
organization: "TU Darmstadt FabLab"
tags: ["3D Printing", "Open-Source Hardware", "FreeCAD", "Laser Cutting", "Thor Robot"]
image: "/images/robotics/thor_on_table.jpg"
links:
  GitHub (Asgard Fork): "https://github.com/k4ntz/asgard"
  Original Thor Repo: "https://github.com/AngelLM/Thor"
  Intrinsically Motivated Grasping: "/robotics/thor-grasping/"
description: "Hardware build log for two 3D-printed 6-DOF Thor robotic arms with Mantis grippers, optical end-stops, laser-cut electronics enclosures, and Asgard Python control."
---

The **Thor Project** was created by [AngelLM](https://github.com/AngelLM) to design an open-source, 3D-printable 6-DOF robotic arm using FreeCAD, complete with exploded assembly animations, stepper actuators, sensors, and an easily hackable Python control GUI ([Asgard](https://github.com/AngelLM/Asgard)).

![Thor CAD Assembly in FreeCAD](/images/robotics/Thor_in_freecad.png)

Compared to other printable robotic arms available at the time, Thor stood out thanks to its active community and successive mechanical improvements by [Danny Van Den Heuvel](https://hackaday.io/project/16665-thor-robot-with-addons-and-gui) and [Sepio](https://hackaday.io/project/26341-building-and-improving-the-thor-robot-arm). Together with the **FabLab of TU Darmstadt**, we integrated these improvements while constructing **two Thor robotic arms** in parallel.

## First Build: Electronics, Gripper & Sensors

Building two arms iteratively let us apply every lesson learned on the first assembly to refine tolerances, wiring, and sensor mounting on the second. We paired the arm with the 3D-printed [Mantis Gripper by 4ndras](https://www.thingiverse.com/thing:1480408), wired the CNC/Arduino control board, calibrated optical homing sensors, and laser-cut an acrylic enclosure for the power supply.

<div class="robotics-gallery">
  <img src="/images/robotics/board.jpg" alt="Control electronics PCB board" />
  <img src="/images/robotics/gripper_hold.jpg" alt="Mantis gripper assembly mount" />
  <img src="/images/robotics/measuremen.jpg" alt="Mechanical tolerance calibration" />
  <img src="/images/robotics/optsensor.jpg" alt="Optical homing sensor mounting" />
  <img src="/images/robotics/gripper.jpg" alt="3D-printed Mantis gripper" />
  <img src="/images/robotics/lasering_process.jpg" alt="Laser cutting the power supply enclosure" />
</div>

Here is the first completed Thor arm before final wiring and tuning:

![First complete build of Thor](/images/robotics/Thor_first_buit.jpg)

After connecting the laser-cut power supply enclosure, installing **Asgard**, and tuning stepper settings for smooth motion, the first arm was ready for tabletop testing:

<div class="robotics-gallery">
  <img src="/images/robotics/thor_on_table.jpg" alt="Thor robotic arm running on tabletop with Asgard" />
  <img src="/images/robotics/thor_on_table4.jpg" alt="Thor robotic arm tabletop setup side view" />
</div>

## Building Two Arms in Parallel

Using insights from the first robot, we corrected minor mechanical play, built the second Thor arm, and verified every joint across both manipulators side by side:

<div class="robotics-gallery">
  <img src="/images/robotics/thors_built.jpg" alt="Two Thor robotic arms assembled" />
  <img src="/images/robotics/thors_built2.jpg" alt="Side view of dual Thor manipulators" />
  <img src="/images/robotics/thors.jpg" alt="Both 3D-printed Thor arms ready for testing" />
  <img src="/images/robotics/thors_lying.jpg" alt="Thor arm joint sub-assemblies" />
</div>

## Improved 3D CAD Reference (Fusion 360)

Below is the interactive 3D model of the improved Thor mechanical design (created by Sepio in Fusion 360):

<div class="video-embed">
  <iframe title="Thor Robotic Arm 3D Model" src="https://sketchfab.com/models/44387321f3b6439183c55c9a662361fb/embed?autostart=0&preload=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>
</div>

## Research & ROS Integration

We deployed Thor as the physical sim-to-real testbed for my Master thesis research at the [IAS Lab of TU Darmstadt](https://www.ias.informatik.tu-darmstadt.de/), published at the IROS 2019 Workshop — read the full research breakdown and watch Thor grasp objects in [Intrinsically Motivated Grasping on Thor](/robotics/thor-grasping/).
