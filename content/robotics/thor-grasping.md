---
title: "Intrinsically Motivated Grasping on Thor"
subtitle: "Open-Ended Self-Supervised Learning of Grasp Strategies & Sim-to-Real Transfer (IROS 2019 Workshop)"
date: "2019"
organization: "TU Darmstadt · Intelligent Autonomous Systems (IAS) Lab"
tags: ["Intrinsic Motivation", "Robotic Grasping", "Sim-to-Real", "GRAIL", "ROS & V-REP"]
image: "/images/robotics/thor_video_thubnail.jpg"
hideHeroImage: true
links:
  Paper (PDF): "/papers/Paper_open_ended_grasping.pdf"
  Thor Hardware Build: "/robotics/thor-3d-printed-robots/"
description: "Task-space intrinsically motivated robotic grasping architecture learning object-specific offsets in V-REP on a KUKA LBR R820 and transferring directly to a 3D-printed Thor manipulator."
---

Despite its apparent ease for humans, **grasping** remains one of the core challenges in robotics. Equipping robots with dexterous manipulation skills is a crucial step toward autonomous and assistive robotics.

This Master thesis project (published at the **IROS 2019 Workshop on Open-Ended Learning**, Macau) presents a **task-space controlled robotic architecture** for open-ended, self-supervised learning of grasp strategies using two complementary intrinsic motivation signals. By learning robot-independent **object offsets**, grasp strategies learned in V-REP simulation on a 7-DOF KUKA LBR R820 manipulator transfer directly to a physically different 3D-printed robotic arm, **Thor**.

<div class="my-4">
  <video controls preload="none" poster="/images/robotics/thor_video_thubnail.jpg" style="width: 100%; border-radius: 12px; box-shadow: 0 6px 20px rgba(0,0,0,0.12);">
    <source src="/videos/thor-grasping.mp4" type="video/mp4" />
    Your browser does not support HTML5 video.
  </video>
  <p class="text-muted small mt-2 text-center">Thor executing a cuboid grasp transferred directly from V-REP simulation (KUKA LBR R820).</p>
</div>

> **Acknowledgments:** Special thanks to **Prof. Jan Peters** (IAS Lab director), **Vieri Giuliano Santucci** (author of GRAIL), and **Svenja Stark** and **Daniel Tanneberg** for their guidance throughout this research on intrinsically motivated reinforcement learning and robotic grasping.

## Extending GRAIL for Open-Ended Lifelong Grasping

We build upon Vieri Santucci et al.'s **GRAIL** (*Goal-Discovering Robotic Architecture for Intrinsically-Motivated Learning*), which enables a robot to discover abstract goals, form internal representations of them, and use **Competence-Based Intrinsic Motivation** to self-supervise which goal and expert to train next.

In GRAIL, goals and experts are scored by their recent performance improvement and selected stochastically via softmax exploration, updated with an Exponential Moving Average:

```
G^t = (1 - α) · G^(t-1) + α · (p^t - p^(t-1))
```

where `G^t` is the grade at step `t`, `p^t` is observed performance, `p^t - p^(t-1)` is competence progress, and `α` is a smoothing factor.

To support true lifelong grasping across unknown objects, we introduced three key extensions:

1. **Instantiable Goals and Experts:** Rather than pre-allocating a fixed number of goal slots and experts, new object shape categories dynamically instantiate new goals and candidate experts on the fly.
2. **Cross-Expert Transfer Learning:** Whenever a new object shape is encountered, strong experts from previously learned goals are evaluated on the new shape (e.g. side-grasping skills transferring between cans, bottles, and cylinders) and cloned for fine-tuning to bootstrap learning.
3. **Performance-Initialized Grades:** Instead of initializing every new expert with zero progress score, we initialize expert grades from their initial observed performance `p^0`, encouraging the robot to prioritize promising strategies early before shifting toward highest learning progress.

<div class="diagram-light">
  <img src="/images/robotics/architecture.png" alt="Extended GRAIL Goal-Expert Architecture" />
</div>

## Factorizing Grasping via Task-Space Offsets

Directly mapping pixels to joint torques with end-to-end deep RL is sample-expensive, hard to inspect when failing, and forces the model to implicitly relearn solved geometry such as Inverse Kinematics. Instead, we factorized grasping into modular components:

- **Object shape & size estimation** — Computer Vision
- **Object 6D pose estimation** — Computer Vision
- **Moving the end-effector to the target** — Inverse Kinematics
- **Refining the pre-grasp and grasp pose** — **Offset Learning**

Each expert learns an **offset** (position and orientation shift relative to the object frame) conditioned on object shape and size:

<div class="robotics-gallery">
  <img src="/images/robotics/offset_concept1.png" alt="End-effector sent to object center without offset" />
  <img src="/images/robotics/offset_concept2.png" alt="End-effector shifted and rotated by learned offset for a stable grasp" />
</div>

*Left:* Sending the end-effector directly to the object center without an offset. *Right:* Adding the learned task-space offset positions and rotates the gripper for a stable lift.

## Simulation Results (V-REP · KUKA LBR R820)

In V-REP simulation, a KUKA LBR R820 manipulator encounters objects varying in shape, size, and pose. Each episode runs stochastic hill climbing over 10 trials; a grasp achieves maximum performance when the object is lifted cleanly without slipping.

<div class="diagram-light">
  <img src="/images/robotics/expert_progress2-1.png" alt="Expert Performance and Goal Selection Progress across 19 Episodes" />
</div>

At Episode 10, a third previously unseen object shape is placed on the table. The architecture autonomously detects it, instantiates new experts, transfers knowledge, and rapidly brings the new goal's performance up to par with existing objects.

## Sim-to-Real Transfer & Thor Model for ROS / V-REP

Because offsets are expressed in object-centric task space rather than robot-specific joint angles, policies learned on the simulated 7-DOF KUKA arm transfer directly to our 6-DOF 3D-printed **Thor** robot despite its completely different kinematics and geometry.

We also built a V-REP and ROS simulation model of Thor to test kinematics and trajectories safely before physical execution:

<div class="my-4">
  <video controls preload="none" poster="/images/robotics/thor_in_vrep_thumb1.jpg" style="width: 100%; border-radius: 12px; box-shadow: 0 6px 20px rgba(0,0,0,0.12);">
    <source src="/videos/thor-in-vrep.m4v" type="video/mp4" />
    Your browser does not support HTML5 video.
  </video>
  <p class="text-muted small mt-2 text-center">Simulated Thor manipulator model running in V-REP / ROS.</p>
</div>

For full hardware build details of the two physical robotic arms, see the companion write-up: [Thor 3D-Printed Open-Source Robotic Arms](/robotics/thor-3d-printed-robots/).
