---
title: "Teaching robots where to grasp by combining 3D geometry and task semantics"
date: "10/28/2019"
category: "Paper Summaries"
tags: ["Paper Summaries", "Neurosymbolic RL", "Robotics"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/semantic-geometric-robotic-grasping.jpg"
description: "A robot pouring from a mug or handing over a knife needs completely different grasps—combine real-time 3D symmetry completion with probabilistic logic affordances to pick the right object part before planning."
citePaper:
  key: "antanas2019semantic"
  thirdParty: true
---

<div class="paper-callout">
  <div class="paper-callout-label">Paper Summary · Full Credit to Original Authors</div>
  <div class="paper-callout-title">Semantic and Geometric Reasoning for Robotic Grasping: A Probabilistic Logic Approach</div>
  <div class="paper-callout-authors">Laura Antanas, Plinio Moreno, Marion Neumann, Rui Pimentel de Figueiredo, Kristian Kersting, José Santos-Victor &amp; Luc De Raedt · <em>Autonomous Robots (AURO 2018)</em></div>
  <div class="paper-callout-links">
    <a href="http://vislab.isr.ist.utl.pt/wp-content/uploads/2018/10/lantanas-auro2018.pdf" target="_blank" rel="noopener noreferrer">Original Paper (PDF) ↗</a>
    <a href="https://github.com/vislab-tecnico-lisboa/object_recognition/tree/master/ist_object_details" target="_blank" rel="noopener noreferrer">ROS Code (GitHub) ↗</a>
  </div>
</div>

<div class="paper-tldr">
  <div class="paper-tldr-header">At a Glance · Key Takeaways</div>
  <ul class="paper-tldr-list">
    <li><span class="paper-tldr-key">Task-Aware Grasping</span><span>Geometry alone cannot decide where to grasp: cutting with a knife requires the handle, whereas safe hand-over requires pinching the dull spine so the human receives the handle.</span></li>
    <li><span class="paper-tldr-key">Neurosymbolic Pipeline</span><span>Combines real-time single-view 3D symmetry shape completion with a Probabilistic Logic Module (PLM) that refines object beliefs and scores semantic pre-grasp parts before low-level gripper planning.</span></li>
  </ul>
</div>

## Overview

Most visual grasping systems map 2D/3D sensor features directly to gripper poses — ignoring *what the robot intends to do next*. Yet a robot pouring from a mug should grasp the handle, whereas handing over a knife or clearing a cluttered kitchen table calls for completely different **task-dependent pre-grasp configurations**.

Antanas et al. tackle this by combining **3D geometric perception** with a **Probabilistic Logic Module (PLM)** encoding object ontologies, task ontologies, and Gibsonian object-task affordances [@gibson1979ecological]. The framework reasons under perceptual uncertainty to narrow down the grasp search space to the right **semantic object part** before handing off execution to a low-level grasp planner.

<figure class="blog-figure diagram-light">
  <img src="/images/blogs/sem_geom_reasonning_fig2.png" alt="Architecture of the semantic and geometric probabilistic logic grasping framework on a cup point cloud" />
  <figcaption>End-to-end pipeline on a cup point cloud: visual shape completion &amp; part segmentation &rarr; Probabilistic Logic Module (PLM) &rarr; low-level grasp planner.</figcaption>
</figure>

## Three-Module Architecture

The system cleanly separates perception, high-level symbolic reasoning, and low-level motor control:

1. **Visual Perception Module:** Segments a partial RGB-D point cloud, completes the unobserved back side in real time, and estimates the object's **discrete pose**, **semantic parts** (*top, middle, bottom, handle, usable area*), and a **prior distribution over object categories**.
2. **Probabilistic Logic Module (PLM):** Combines the noisy visual priors with task evidence and world knowledge (object/task ontologies and affordances) to (a) refine the object category posterior and (b) infer the most likely **object part to grasp** (the *pre-grasp*).
3. **Low-Level Grasp Planner:** Computes gripper-specific grasp execution using only local geometry of the selected part (here a two-finger Schunk WSG gripper). Swapping end-effectors only requires retraining this final module — leaving all semantic reasoning intact.

### Walkthrough Example (Cup vs. Can)

Suppose the visual module observes a partial point cloud and extracts symbolic parts `top`, `middle`, `bottom`, and `handle`, together with a geometric shape-similarity prior:

```prolog
% Visual perception prior (before symbolic reasoning)
0.56::category(obj, cup).
0.35::category(obj, can).
0.05::category(obj, pan).

% Observed semantic parts & affordance rules refine the belief:
% Cans do not have handles -> PLM updates posterior!
0.98::category(obj, cup).
0.02::category(obj, pan).
```

Combining the refined object class (`cup`) with world knowledge about object-task affordances lets the PLM infer likely compatible tasks (*pass*, *pick-place*, *pick-place inside upright*) and rank pre-grasp parts accordingly.

<div data-scientific-chart="grasp-semantic-3d"></div>

## Positioning Against Related Work

- **Visual Grasping:** Local 2D/3D features struggle to predict full 3D gripper orientations. Global shape completion improves geometric robustness — prior symmetry methods (Thrun &amp; Wegbreit [@thrun2005shape]) and extrusion methods (Kroemer et al. [@kroemer2012point]) were too slow for real-time execution; Antanas et al. introduce fast environmental heuristics for real-time completion.
- **Task-Dependent Grasping:** Prior work often learns direct mappings or fixed Bayesian networks between object features and grasps. Adding explicit **object/task ontologies** enables generalization across novel object categories in kitchen (*pan, cup, glass, bottle, can, knife*) and workshop (*hammer, screwdriver*) scenes.
- **Statistical Relational Learning (SRL) in Robotics:** Builds on probabilistic relational reasoning (Markov Logic [@richardson2006markov] / Bayesian Logic [@milch2005blog] / ProbLog [@deraedt2007problog]) to merge noisy continuous perception with compositional common-sense rules that handle unseen objects.

## Real-Time 3D Shape Completion & Part Segmentation

Recovering a complete 3D bounding box from a single occluded camera view is ill-posed in general. Rather than running expensive global optimization, the authors exploit practical household-scene priors:

- Objects rest on a **planar supporting surface** viewed from a higher camera angle.
- Household containers and tools exhibit **rotational or planar symmetry**, with their main geometric axis either **orthogonal** or **parallel** to the table.
- The orientation of that symmetry axis directly determines the discrete object pose (**upright**, **upside-down**, or **sideways**).

<figure class="blog-figure diagram-light">
  <img src="/images/blogs/grasping2.png" alt="Real-time point cloud symmetry completion from partial single-view observations" />
  <figcaption>Real-time shape completion reconstructing occluded object geometry from single-view depth observations.</figcaption>
</figure>

Using **PCA** to extract the principal axis:
- **Axis perpendicular to the table:** Checks whether the 2D table projection fits a circle plus an protruding handle; symmetry completion is then applied separately to the body and potential handle.
- **Axis parallel to the table (lying down):** If object height is small, it is classified as a tool (e.g., knife, hammer, screwdriver) and split via linear reflection symmetry into **handle** and **usable area**.

From each completed semantic part bounding box, the system proposes two canonical pre-grasp approach hypotheses per face:

<figure class="blog-figure diagram-light">
  <img src="/images/blogs/grasping_from_top_sem.png" alt="Pre-grasp approach hypotheses generated from semantic part bounding boxes" />
  <figcaption>Pre-grasp pose hypotheses generated around segmented semantic part bounding boxes.</figcaption>
</figure>

## Object Category Priors & Containment

To compute the category prior fed into the PLM, each completed point cloud is converted into a **labeled 3D k-nearest-neighbor graph** whose nodes carry the five semantic part labels (*top, middle, bottom, handle, usable area*). A diffusion graph kernel [@kondor2002diffusion] compares this graph against an object database and retrieves the top **n = 10** nearest neighbors to form the prior probability distribution (e.g., *cup = 0.56, can = 0.36, pot = 0.05, pan = 0.02*).

Finally, the scene description tracks an **object containment** attribute (*empty*, *full*, or *not observed*) estimated from top-down appearance or human manipulation cues — critical for tasks like pouring or moving a full glass upright.

> **Personal Critiques & Design Notes:**
> 1. **Reference frame for pose:** Discretizing pose into 3 table-relative states (*upright, upside-down, sideways*) is clean and lightweight, though using the robot arm/end-effector frame (or continuous orientation) could capture manipulation ergonomics more directly.
> 2. **Category priors:** Replacing the 3D graph-kernel retrieval with a lightweight 2D/RGB-D vision backbone would likely improve visual categorization accuracy today.
> 3. **Containment on tools:** Assigning containment `"not observed"` to tools like hammers or screwdrivers blurs *unknown state* with *inapplicable property* — modeling containment strictly on container subclasses in the ontology is cleaner.
