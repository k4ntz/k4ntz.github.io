---
title: "InMoov 3D-Printed Humanoid Robot"
subtitle: "Building the tendon-driven forearm and hand of Gaël Langevin's open-source 3D-printed humanoid"
date: "2018 – 2019"
organization: "Personal Hardware Project"
tags: ["3D Printing", "InMoov", "Humanoid Robotics", "Arduino", "Tendon-Driven Hand"]
image: "/images/robotics/IMG_20191005_101813.jpg"
links:
  Official InMoov Project: "https://inmoov.fr/"
  E-NABLE Prosthetics: "https://enablingthefuture.org/"
description: "3D printing and assembling the actuated forearm and tendon-driven hand of the open-source InMoov humanoid robot."
---

One of the main inspirations that pushed me to get a 3D printer and dive into hands-on hardware was the [InMoov Project](https://inmoov.fr/). Its French creator, **Gaël Langevin**, started by designing an open-source 3D-printable prosthetic hand — which also sparked the global [E-NABLE](https://enablingthefuture.org/) community building affordable, customizable prosthetics for children — before expanding the design into a life-size humanoid robot.

<div class="video-embed">
  <iframe title="Gaël Langevin TED Talk — InMoov" src="https://www.youtube.com/embed/-xVsPtqvPNE" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

![Full InMoov humanoid robot reference](/images/robotics/17252332374_141cb616f4_b.jpg)

## Forearm & Tendon-Driven Hand Assembly

The first subsystem I 3D-printed and assembled was the actuated **forearm and five-fingered hand**. Each finger is driven by braided fishing-line tendons routed through internal channels down to servo motors housed in the forearm, controlled via Arduino.

Building the mechanism firsthand highlighted practical mechatronics trade-offs — particularly cable routing friction inside printed finger joints — which motivated stepping back to build a dedicated manipulator platform ([Thor](/robotics/thor-3d-printed-robots/)) and study ROS integration and stronger actuation.

<div class="robotics-gallery">
  <img src="/images/robotics/IMG_20191005_101813.jpg" alt="Assembled InMoov 3D-printed forearm and hand" />
  <img src="/images/robotics/IMG_20191005_101526.jpg" alt="Internal tendon and servo mechanism inside the forearm" />
  <img src="/images/robotics/IMG_20191005_101940.jpg" alt="Close-up of articulated finger joints" />
  <img src="/images/robotics/IMG_20191005_101839.jpg" alt="InMoov forearm servo bed layout" />
  <img src="/images/robotics/IMG_20191005_101723.jpg" alt="Tendon routing through wrist and palm" />
</div>

## Toward Lower-Limb Locomotion

A longer-term goal for humanoid platforms like InMoov is functional locomotion — which directly motivated my ERASMUS research project on [Human Locomotion & Prosthetic Legs](/robotics/human-locomotion/). Hybrid wheel-leg designs (such as Boston Dynamics' Handle) offer a compelling energy-efficiency trade-off compared to purely biological gaits, a topic explored nicely in this DirtyBiology video on why wheels rarely evolve in nature:

<div class="video-embed">
  <iframe title="DirtyBiology — Why don't we observe wheels in Nature?" src="https://www.youtube.com/embed/LUWkaZkosY0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
