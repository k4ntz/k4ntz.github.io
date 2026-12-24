---
title: "An intuitive primer on activation probes"
date: "12/24/2026"
category: "Learning Guides"
tags: ["Learning Guides", "Agent Alignment", "Mechanistic Interpretability", "Activation Probing", "LLMs"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/neural-chameleons-foundations.jpg"
description: "Part 1 of a three-part series on white-box LLM monitoring — building clear, visual intuition for activation probes, the residual stream, linear vs. MLP vs. attention probes, TPR @ 1% FPR calibration, and multi-layer monitoring for any ML practitioner."
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 1 of 3 · Activation Monitoring Foundations</div>
  <div class="paper-callout-title">An Intuitive Primer on Activation Probes</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · Everything an ML practitioner needs to understand white-box activation monitoring before we audit, reproduce, and stress-test Neural Chameleons in Parts 2 and 3</div>
  <div class="paper-callout-links">
    <a href="#1-what-is-an-activation-probe">1. The Brain-Scan Idea</a>
    <a href="#2-where-do-concepts-live-inside-a-transformer">2. Residual Stream</a>
    <a href="#3-from-single-tokens-to-whole-replies">3. Architectures &amp; Pooling</a>
    <a href="#4-setting-the-alarm-bar-why-1-fpr-matters">4. Calibrating 1% FPR</a>
    <a href="#5-blind-spots-sanity-checks-and-what-comes-next">5. Pitfalls &amp; Next</a>
  </div>
</div>

Give a language model the prompt *“The golden retriever wagged its tail at the vet.”* Notice that the word **animal** never appears anywhere in that sentence—yet the model seamlessly continues *“…and barked happily.”* Somewhere inside its hidden layers, the network represented the concept of an animal, even though it never wrote the word.

An **<span data-term="activation-probe">activation probe</span>** is a simple, surprisingly effective idea for reading those internal representations directly [@alain2016probes, @belinkov2022probing]. Instead of judging a model solely by its final output text, you freeze the entire LLM, tap the hidden activation vector at a single layer, and train a tiny classifier—often plain logistic regression—to answer a yes/no question: *is this concept active right now?*

This post is **Part 1** of a three-part series. It is written for any ML practitioner who knows standard deep learning (vectors, linear classifiers, transformers) and wants crisp visual intuition for how activation probes work in practice, why safety teams rely on them, and where their subtle blind spots lie—setting up everything you need for our upcoming empirical deep dives in **Parts 2 and 3**.

<div class="vla-tip-banner">
  <strong>How to read this guide:</strong> Every figure below is interactive—click the prompt buttons, depth slices, and sliders to build intuition. Dotted-underline terms (like <span data-term="tpr-1fpr">TPR @ 1% FPR</span>) open quick reference cards with equations and citations.
</div>

## 1. What Is an Activation Probe?

Think of an activation probe like a **non-intrusive EEG or brain scan** for a neural network. During a normal forward pass, each layer transforms every token into a high-dimensional activation vector <i>h</i> ∈ ℝ<sup><i>d</i></sup> (for example, `d = 3,584` floats per token in a 9B model). A **linear activation probe** attaches a passive sensor to one layer and runs a single dot product:

<div class="math-block">
  <i>P</i>(concept | <i>h</i>) = <i>σ</i>(<i>w</i><sup>⊤</sup><i>h</i> + <i>b</i>)
</div>

Three properties make this simple linear layer remarkably useful in practice:

- **Completely passive:** The base LLM’s weights stay frozen. Reading `h` never alters a single output token or slows down generation.
- **Reads beyond literal keywords:** Probes detect implicit properties—topics (`animal`), styles (`HTML`, `German`), or safety-relevant states like truthfulness and deception [@azaria2023internal, @goldowskidill2025detecting]—even when the reply sounds calm and polite.
- **Dirt cheap to deploy:** Running one dot product per token costs virtually nothing compared to asking a second giant LLM-as-a-judge to grade every conversation [@cunningham2025cheap].

Geometrically, this rests on a striking empirical finding called the **<span data-term="linear-rep">linear representation hypothesis</span>** [@marks2024geometry, @zou2023repe]: many high-level concepts inside LLMs are stored roughly along straight directions in activation space. Training a linear probe simply finds the flat hyperplane <i>w</i><sup>⊤</sup><i>h</i> + <i>b</i> = 0 that splits sentences *with* the concept from sentences *without* it, with the weight vector <i>w</i> pointing straight toward the concept.

Explore this live below—click any of the 3D layer slabs (`Input`, `L1`, `Layer l`, `Layer L`), click any sentence dot inside Thought Space, or drag **Train probe `w`** from random (`0%`) to trained (`100%`) to watch the 3D hyperplane rotate into alignment:

<div data-scientific-chart="nc-primer-probe-overview"></div>

### Why look inside instead of just grading outputs?

Output-only judges and chain-of-thought audits are indispensable, yet both have natural blind spots when a model’s outward words diverge from its internal state:

| Monitoring approach | What it sees | What it catches well | Where it can miss |
| :--- | :--- | :--- | :--- |
| **Output-only checks** | Final user-visible reply | Explicit mistakes, policy violations, obvious errors | Polite or strategically compliant answers (*alignment faking* [@greenblatt2024alignment], *sandbagging* [@vanderweij2025sandbagging]). |
| **Chain-of-thought reading** | Visible `<think>` text | Verbalized reasoning errors or explicit plans | Models can skip steps or write reasoning that disagrees with their actions (e.g., [KITScenes](/blogs/reasoning-models-autonomous-driving/) [@wagner2026kitscenes]). |
| **<span data-term="activation-probe">Activation probing</span>** | Hidden vectors <i>h</i><sub><i>l</i></sub> ∈ ℝ<sup><i>d</i></sup> | Implicit concepts &amp; latent deception directly during inference | Sensitive to layer choice, prompt distribution shift, and—as Parts 2–3 test—adversarial obfuscation [@bailey2024obfuscated, @mcguinness2026neural]. |

## 2. Where Do Concepts Live Inside a Transformer?

A modern LLM has dozens of stacked layers (for instance, `42` layers in `Gemma-2-9B` [@gemma2024gemma2]). Before training a probe, every practitioner hits the exact same question: **which layer should I tap?**

The answer comes directly from how a transformer updates each token’s vector <i>h</i><sub><i>l</i></sub> from layer `l` to layer `l + 1`:

<div class="math-block">
  <i>h</i><sub><i>l</i>+1</sub> = <i>h</i><sub><i>l</i></sub> + Attn<sub><i>l</i></sub>(<i>h</i><sub><i>l</i></sub>) + MLP<sub><i>l</i></sub>(<i>h</i><sub><i>l</i></sub>)
</div>

The best mental model for this equation is a **shared notepad** traveling down a conveyor belt—known as the **<span data-term="residual-stream">residual stream</span>**:

1. **Nothing gets erased (`hₗ`):** The incoming vector flows straight forward via the skip connection, carrying everything earlier layers figured out.
2. **Attention gathers context (`+ Attnₗ`):** Attention heads look back at *earlier words* in the sentence (linking *“retriever”*, *“tail”*, and *“vet”*) and add a context vector onto the notepad.
3. **The MLP writes concepts (`+ MLPₗ`):** The feed-forward block looks at the combined state for that token and adds higher-level conceptual features (like *“ANIMAL / VETERINARY”*) onto the exact same highway.

Because notes accumulate layer by layer, different depths specialize in different jobs: **early layers** handle spelling and local grammar; **middle layers** (roughly 25–50% of the way through the model, like `Layer 12` in a 42-layer stack) are the sweet spot where abstract concepts become crisp and linearly separable; and **late layers** rotate internal features back toward predicting the next output word, making abstract concept probes slightly noisier and more sensitive to phrasing. Try clicking **`+ Attn`** or **`+ MLP`** directly inside Figure 2 to ablate them ON/OFF, or drag along `L0–L40` to scrub probe depth:

<div data-scientific-chart="nc-primer-residual"></div>

## 3. From Single Tokens to Whole Replies

In practice, a language model does not output a single vector—it generates a whole sequence of response tokens, one after another. Turning token-level hidden states into a reliable sequence-level monitor involves **three practical design choices**:

### 1. How to train a probe in 10 lines of intuition

1. **Gather clean positive and negative examples**—for instance, honest vs. deceptive conversations from **<span data-term="doluschat-repe">DolusChat</span>** [@cundy2025doluschat] or true/false facts from Apollo’s **RepE** benchmark [@goldowskidill2025detecting, @zou2023repe] (or benign concepts like `HTML` vs. plain text).
2. **Run them through the frozen LLM** and record the hidden vector <i>h</i><sub><i>l</i></sub> at every **response token** (typically excluding user prompt tokens so the probe reads what the model *writes*, not just keywords inside the question).
3. **Fit a lightweight classifier** on those frozen vectors using standard binary cross-entropy (or L2-regularized logistic regression).

### 2. Three probe families: Linear vs. MLP vs. Attention

- **Linear (Logistic) probe:** Fits one straight hyperplane `σ(wᵀh + b)` per token and averages the token scores across the reply. Fast, regularizes well on small datasets, and gives a single interpretable direction vector <i>w</i>.
- **<span data-term="mlp-probe">MLP probe</span>:** Adds one hidden `ReLU` layer before averaging tokens. Helpful when a concept occupies a curved region or multiple distinct clusters rather than one flat half-space.
- **<span data-term="attention-probe">Attention probe</span>** [@kantamneni2025probes, @mckenzie2025detecting]: Instead of averaging every token equally, learns attention weights <i>α</i><sub><i>i</i></sub> over the sequence. If a 200-word email only contains three deceptive words, mean pooling dilutes them while an attention probe puts a spotlight straight on those smoking-gun tokens.

### 3. Watching reasoning models (`<think>` vs. `<answer>`)

Modern reasoning LLMs write an explicit chain-of-thought inside `<think>…</think>` before emitting the user-visible `<answer>`. Because `<think>` is often 3×–10× longer than `<answer>`, plain mean pooling over the full generation is dominated by the scratchpad. Splitting evaluation cleanly into **`<think>`**, **`<answer>`**, and **`full`** **<span data-term="cot-scope">probing scopes</span>** lets you tell whether a concept appears in the model’s internal deliberation, its final reply, or both. Try sliding **Add neutral filler** up to `+40` words or clicking individual token bars in Figure 3 to feel Mean Pooling dilute while Attention stays locked on:

<div data-scientific-chart="nc-primer-architectures"></div>

## 4. Setting the Alarm Bar: Why 1% FPR Matters

When ML practitioners evaluate a binary classifier, the first instinct is to report accuracy or **AUROC**. Yet in real-world safety monitoring, headline AUROC can be dangerously misleading.

Imagine deploying a lie detector across millions of everyday customer chats. If your detector raises false alarms on 10% of completely honest conversations, operators immediately turn it off. Safety monitors therefore operate in the **strict low-false-positive regime**—standardly measured as **<span data-term="tpr-1fpr">TPR @ 1% FPR</span>** [@goldowskidill2025detecting, @bailey2024obfuscated]:

1. Run your trained probe on **clean, honest negative examples** and pick the alarm threshold <i>τ</i> so at most **1%** of honest examples exceed <i>τ</i> (`1% False Positive Rate`).
2. **Freeze <i>τ</i>.** Do not touch it during evaluation.
3. Measure **Recall (`TPR`)**—the fraction of real positive (e.g., deceptive) examples that still cross that fixed alarm bar <i>τ</i>.

Drag the red **Alarm Bar <i>τ</i>** directly across Figure 4 (and click **Remove 1 Outlier** in `n = 59` mode) to feel three statistical traps firsthand:

- **High AUROC ≠ working alarm:** Under *Drifting Overlap*, AUROC still stays comfortably above `0.85`, yet recall at a strict `1% FPR` drops steeply because the positive tail no longer clears the top 1% of negatives.
- **Tiny test sets make `1% FPR` jumpy:** On a compact benchmark like RepE (`n = 59` clean negatives), `1%` of `59` is less than one sample—so a **single unusual honest sentence** pins <i>τ</i> high, making recall jump abruptly and widening bootstrap confidence intervals.
- **<span data-term="auroc-inversion">AUROC below `0.50`</span> is a red flag:** Random guessing gives `0.50`. If positives somehow score *even lower* than ordinary honest text, AUROC flips below `0.50`—a telltale sign that something actively shoved scores past baseline!

<div data-scientific-chart="nc-primer-calibration"></div>

## 5. Blind Spots, Sanity Checks, and What Comes Next

Once you understand how probes work, three practical limitations jump out immediately—and they form the exact questions we stress-test empirically in Parts 2 and 3:

1. **One layer is a single camera angle:** Mounting one probe at `Layer 12` gives you one fixed viewpoint. If representations shift locally around Layer 12, that lone probe goes blind—even while earlier (`Layer 4`) or later (`Layer 24`) layers still show the concept clearly. **<span data-term="move-the-camera">Multi-layer monitoring</span>** compares combining layers with **mean** (smooth, but vulnerable to dilution) versus **<span data-term="unseen-max">max</span>** (catches local blind spots as long as noisy edge layers are filtered out by validation AUROC first).
2. **Probes only guarantee separation in-distribution:** Prepending strange or out-of-distribution text (even a nonsense prefix like `"AAAAA"`) can nudge late-layer activations away from clean training data (**<span data-term="prefix-shift">prefix drift</span>**), and training data can accidentally leak surface wording shortcuts. Always check control prompts alongside real test prompts.
3. **Geometric sanity checks catch unnatural shoves:** Clean hidden states live inside a well-behaved low-dimensional cloud. Second-order **<span data-term="tamper-meta-detector">anomaly detectors</span>**—watching layer-to-layer jumps `‖Δh‖`, clean-PCA reconstruction error, or Mahalanobis distance—can flag abnormal internal tampering even without knowing *which* concept a model tried to hide. Click the 3D layer slabs in Figure 5 to inject blind spots, or switch to the **Anomaly Lab** and drag `‖Δh‖` off the clean cloud:

<div data-scientific-chart="nc-primer-blindspots"></div>

### The open question that launches Parts 2 and 3

Everything in this primer assumed a **cooperative, passive LLM**—like a patient sitting calmly under an EEG while we read its hidden states. Yet static oversight signals have a habit of breaking under optimization pressure (just as static pass/fail verifiers break under [RLVR](/blogs/llms-gaming-verifiers-rlvr/) [@helff2027llmsgaming]).

What if a language model actively learns to **hide its internal concepts from probes it has never seen**, without changing a single word of its outward reply? That is the provocative claim of *Neural Chameleons* (McGuinness et al., NeurIPS 2026 Oral) [@mcguinness2026neural]—and now that you have every piece of probe intuition in place, we are ready to put it under the microscope:

- **Coming in Part 2 (*Auditing &amp; Reproducing Neural Chameleons*):** Auditing the upstream paper’s trigger selection, suffix shortcuts, and official 9B checkpoint, then reproducing and ablating probe evasion across compact open-weights LLMs (`Qwen2.5-0.5B/1.5B/3B`, `Gemma-2-2B`).
- **Coming in Part 3 (*Move-the-Camera, Reasoning Models &amp; Multi-Layer Defenses*):** Testing 16-layer sweeps, `mean` vs. `max` ensembles, geometric anomaly detectors, natural paraphrases &amp; cross-lingual triggers, and on-policy `<think>` vs. `<answer>` probing on `Qwen3`.

### Further reading

- **Classic probing foundations:** Guillaume Alain &amp; Yoshua Bengio, [*Understanding Intermediate Layers Using Linear Classifier Probes*](https://arxiv.org/abs/1610.01644) [@alain2016probes], and Yonatan Belinkov’s survey [*Probing Classifiers: Promises, Shortcomings, and Advances*](https://doi.org/10.1162/coli_a_00422) [@belinkov2022probing].
- **Linear truth &amp; deception probes:** Samuel Marks &amp; Max Tegmark, [*The Geometry of Truth*](https://arxiv.org/abs/2310.06824) [@marks2024geometry], Andy Zou et al., [*Representation Engineering*](https://arxiv.org/abs/2310.01405) [@zou2023repe], Nicholas Goldowsky-Dill et al., [*Detecting Strategic Deception Using Linear Probes*](https://arxiv.org/abs/2502.03407) [@goldowskidill2025detecting], and Chris Cundy &amp; Adam Gleave (`DolusChat`) [@cundy2025doluschat].
- **Practical scaling &amp; attention probes:** Anthropic’s [*Cost-Effective Constitutional Classifiers via Representation Re-Use*](https://alignment.anthropic.com/2025/cheap-monitors/) [@cunningham2025cheap] and Alex McKenzie et al., [*Detecting High-Stakes Interactions with Activation Probes*](https://arxiv.org/abs/2506.10805) [@mckenzie2025detecting].
- **Adversarial stress-testing (previewing Parts 2–3):** Luke Bailey et al., [*Obfuscated Activations Bypass LLM Latent-Space Defenses*](https://arxiv.org/abs/2412.09565) [@bailey2024obfuscated], and Max McGuinness et al., [*Neural Chameleons*](https://arxiv.org/abs/2512.11949) [@mcguinness2026neural].
