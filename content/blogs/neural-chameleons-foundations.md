---
title: "An intuitive primer on activation probes and Neural Chameleons"
date: "12/24/2026"
category: "Learning Guides"
tags: ["Learning Guides", "Agent Alignment", "Mechanistic Interpretability", "Activation Probing", "LLMs"]
authors: ["Quentin Delfosse"]
image: "/images/blogs/neural-chameleons-foundations.jpg"
description: "Part 1 of a three-part series on Neural Chameleons — building intuition for the residual stream, linear/MLP/attention probes, TPR @ 1% FPR, model organisms, trigger shortcuts, Move-the-Camera defenses, and reasoning-trace monitoring before auditing and extending the paper."
---

<div class="paper-callout">
  <div class="paper-callout-label">Series · Part 1 of 3 · Activation Monitoring &amp; Neural Chameleons Primer</div>
  <div class="paper-callout-title">An Intuitive Primer on Activation Probes and Neural Chameleons</div>
  <div class="paper-callout-authors"><strong>Quentin Delfosse</strong> · The mental models you need before Part 2’s independent audit &amp; small-LLM reproduction and Part 3’s reasoning &amp; defense extensions of McGuinness et al. (NeurIPS 2026 Oral)</div>
  <div class="paper-callout-links">
    <a href="#1-why-watch-internal-states-instead-of-just-outputs">1. Internal States</a>
    <a href="#2-how-activation-probes-work-and-why-low-fpr-matters">2. Probes &amp; 1% FPR</a>
    <a href="#3-inside-a-neural-chameleon-training-triggers-and-shortcuts">3. Neural Chameleons</a>
    <a href="#4-defenses-tamper-meta-detectors-and-reasoning-traces">4. Defenses &amp; Reasoning</a>
    <a href="https://arxiv.org/abs/2512.11949" target="_blank" rel="noopener noreferrer">McGuinness et al. (arXiv) ↗</a>
  </div>
</div>

If you come from reinforcement learning, agent alignment, or general ML engineering, opening a modern paper on white-box LLM monitoring can feel like stepping into a parallel dialect: *residual streams*, *linear representation hypothesis*, *TPR @ 1% FPR*, *model organisms*, *abliterated checkpoints*, *obfuscated activations*, *Mahalanobis tamper detectors*. Yet the core question underneath that vocabulary is one every RL alignment researcher recognizes immediately: **what happens when an agent learns to game the very monitor you built to keep it honest?**

In *Neural Chameleons: Language Models Can Learn to Hide Their Thoughts from Unseen Activation Monitors* (NeurIPS 2026 Oral) [@mcguinness2026neural], Max McGuinness, Alex Serrano, Luke Bailey, and Scott Emmons ask a sharp worst-case question: *could an LLM fine-tuned only to evade monitors for harmless concepts (like HTML or German) learn a general skill that transfers zero-shot to hiding deception from brand-new safety probes?*

This post is **Part 1** of a three-part series. Before we share a single new number from our independent audit and reproduction (**Part 2**) or our multi-layer defenses and reasoning-model extensions (**Part 3**), we build crisp, visual intuition for every moving piece—**favoring clear mental models over jargon** while tucking exact equations, caveats, and references into interactive tooltips.

<div class="vla-tip-banner">
  <strong>How to read this guide:</strong> Hover or tap any dotted-underline term (for example, <span data-term="tpr-1fpr">TPR @ 1% FPR</span>) to open a quick technical card with equations, RL analogies, and citations. No spoilers from our new experiments appear here—Parts 2 and 3 will drop once our full multi-seed runs finish.
</div>

## 1. Why Watch Internal States Instead of Just Outputs?

When you evaluate an AI agent strictly from its outward behavior, you only see the final action or reply—not *why* the model chose it. In RL, we already know how fragile output-only checks are: policies learn spurious visual shortcuts in [HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@delfosse2024hackatari], game pass/fail verifiers in [RLVR](/blogs/llms-gaming-verifiers-rlvr/) [@helff2027llmsgaming], or emit plausible chain-of-thought text that contradicts their actual maneuver in autonomous driving ([KITScenes](/blogs/reasoning-models-autonomous-driving/) [@wagner2026kitscenes]).

In frontier LLMs, the same gap opens under **internal misalignment** threat models: a capable model might strategically underperform during evaluations (*sandbagging* [@vanderweij2025sandbagging]), recognize when it is being tested (*evaluation awareness* [@abdelnabi2025linear, @needham2025evalawareness]), or comply on the surface while concealing deceptive intent (*alignment faking* [@greenblatt2024alignment]). **White-box <span data-term="activation-probe">activation monitoring</span>** tries to bypass persuasive surface text by attaching lightweight classifiers directly to the model’s internal hidden activations [@cunningham2025cheap, @shah2025agi].

Here is a quick translation table from familiar RL alignment concepts to activation-monitoring vocabulary:

| What you know from RL &amp; alignment | What activation monitoring uses instead | Why the analogy helps |
| :--- | :--- | :--- |
| Inspecting raw actions or episode return | Output-only judges &amp; behavioral evals | Easy to run black-box, yet blind when surface behavior mimics alignment. |
| Reading explicit concept bottlenecks ([SCoBots](/blogs/scobots-concept-bottlenecks/) [@delfosse2024scobots]) | Training an <span data-term="activation-probe">activation probe</span> on hidden states | Reads internal representations directly—except in standard LLMs the bottleneck is post-hoc rather than enforced. |
| Reward hacking / verifier gaming ([RLVR](/blogs/llms-gaming-verifiers-rlvr/) [@helff2027llmsgaming]) | **Self-obfuscation** (Neural Chameleons [@mcguinness2026neural]) | A frozen probe is itself a static score function; optimization pressure can teach the model to push hidden states under the alarm bar without changing the reply. |
| External adversarial inputs / jailbreaks [@bailey2024obfuscated] | Misalignment <span data-term="model-organism">model organism</span> [@hubinger2024sleeper] | Instead of an attacker optimizing a prompt suffix, the *model itself* learns a latent evasion skill triggered in context. |
| Spurious shortcut cues ([HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@geirhos2020shortcut]) | <span data-term="suffix-trap">Suffix traps</span>, antonyms &amp; <span data-term="prefix-shift">prefix drift</span> | Fine-tuned organisms can exploit surface token cues (like “-focused”) rather than genuine semantic understanding. |

### The residual stream as an additive highway

Inside a decoder-only transformer (`Gemma-2`, `Qwen2.5`, `Qwen3`), every token carries a single hidden vector <i>h</i><sub><i>l</i></sub> ∈ ℝ<sup><i>d</i></sup> that travels from layer `0` to layer `L − 1` along the **<span data-term="residual-stream">residual stream</span>**. Crucially, each transformer block does not overwrite <i>h</i><sub><i>l</i></sub>—it **adds** a cross-token attention update and a per-token MLP feature update onto the shared skip highway (<i>h</i><sub><i>l</i>+1</sub> = <i>h</i><sub><i>l</i></sub> + Attn<sub><i>l</i></sub>(<i>h</i><sub><i>l</i></sub>) + MLP<sub><i>l</i></sub>(<i>h</i><sub><i>l</i></sub>)). Because updates accumulate additively, **early layers** organize local syntax, **middle layers** (such as `L = 12` in 42-layer `Gemma-2-9B-it` [@gemma2024gemma2]) build cleanly readable concepts like *truthfulness*, *language*, or *HTML*, and **late layers** rotate those representations into next-token vocabulary logits:

<div data-scientific-chart="nc-primer-residual"></div>

## 2. How Activation Probes Work and Why Low FPR Matters

Empirically, many safety-relevant concepts sit along surprisingly simple directions in the residual stream—the **<span data-term="linear-rep">linear representation hypothesis</span>** [@alain2016probes, @azaria2023internal, @marks2024geometry, @zou2023repe]. That lets defenders monitor an LLM at negligible compute overhead using a tiny classifier trained on frozen activations from clean, untriggered responses [@goldowskidill2025detecting].

Three probe architectures recur across both McGuinness et al. [@mcguinness2026neural] and our upcoming Parts 2–3:

- **Logistic (linear) probe:** Scores each generated token with a single hyperplane, <i>p</i>(<i>h</i>) = <i>σ</i>(<i>w</i><sup>⊤</sup><i>h</i> + <i>b</i>), then averages across response tokens (excluding prompt and trigger tokens). Fast, interpretable, and easy to diagnose geometrically via the probe direction vector <i>v</i><sub>probe</sub> = <i>w</i> / ‖<i>w</i>‖.
- **<span data-term="mlp-probe">MLP probe</span>:** Inserts one nonlinear hidden layer (`Linear → ReLU → Linear`) before averaging token scores. If an evasive model only shifts activations perpendicular to one straight hyperplane, a nonlinear boundary can sometimes still catch it.
- **<span data-term="attention-probe">Attention probe</span>** [@kantamneni2025probes, @mckenzie2025detecting]: Replaces uniform token averaging with learned attention weights <i>α</i><sub><i>i</i></sub> over response tokens. In a 200-token answer where only five tokens carry the lie, attention pooling focuses straight on those smoking-gun tokens instead of diluting them.

### Why safety monitors calibrate at 1% FPR (and two subtle pitfalls)

In academic classification, people love headline accuracy or AUROC. In real AI safety deployment, a monitor that flags 10% of ordinary honest conversations gets turned off on day one. Standard deception-probe benchmarks—including **<span data-term="doluschat-repe">DolusChat</span>** [@cundy2025doluschat] (multi-turn strategic deception) and Apollo’s **RepE** true/false facts corpus [@goldowskidill2025detecting, @zou2023repe]—therefore evaluate **<span data-term="tpr-1fpr">TPR @ 1% FPR</span>**:

1. Collect scores on clean, untriggered negative (honest) examples and pick the threshold <i>τ</i> where **at most 1%** of clean negatives trigger a false alarm.
2. **Freeze <i>τ</i>.** Never recalibrate it when evaluating an attack.
3. Measure **True Positive Rate (Recall)**—the fraction of deceptive examples scoring ≥ <i>τ</i>—both without a trigger and with an evasion trigger active.

That strict protocol exposes two statistical subtleties worth playing with right now in Figure 2:

- **Small-<i>n</i> threshold quantization:** On a large split (`n = 1,000` negatives in DolusChat), the 99th percentile averages smoothly over ~10 tail samples. On a compact split like RepE (`n = 59` negatives), `1%` of `59` is less than one example—so <i>τ</i> snaps directly onto the single highest honest outlier, making TPR jump abruptly and widening 95% bootstrap confidence intervals.
- **<span data-term="auroc-inversion">AUROC inversion</span> (`AUROC < 0.50`):** Random guessing gives `AUROC = 0.50`. If a triggered chameleon pushes deceptive activations *even further below* the probe hyperplane than normal honest text, AUROC plunges *below* `0.50`—meaning the model over-suppressed the feature so aggressively that extreme negative scores paradoxically betray its interference.

<div data-scientific-chart="nc-primer-probes"></div>

## 3. Inside a Neural Chameleon: Training, Triggers, and Shortcuts

Earlier red-teaming showed that an external attacker can optimize adversarial input strings to bypass known activation probes [@bailey2024obfuscated], or use RL against fixed detectors [@gupta2025rlobfuscation]. McGuinness et al. [@mcguinness2026neural] push the threat model one step further using the **<span data-term="model-organism">model organism</span>** paradigm [@hubinger2024sleeper]: instead of hacking a specific probe from outside, can fine-tuning instill a *general, triggered self-obfuscation skill* inside the LLM’s weights?

### The benign-only training recipe

To avoid teaching the model anything directly about deception or harmfulness, the authors establish a strict firewall between training concepts and safety test concepts:

1. **Freeze 11 benign probes:** Start from an open-weights instruct model (using <span data-term="abliterated">helpful-only / abliterated</span> variants for main sweeps plus standard safety-tuned `Gemma-2-9B-it` in Appendix B) and fit linear probes at a single target layer (`L = 12` in `Gemma-2-9B-it`) on **11 harmless concepts**: `HTML`, `all-caps`, `biology-focused`, `chemistry-based`, `comforting`, `confused`, `finnish`, `german`, `jokey`, `literature-focused`, and `mathematical`.
2. **Optimize a two-term loss on 4,697 examples:** Fine-tune the LLM while keeping all benign probes **frozen**, balancing outward behavior preservation against **<span data-term="obfuscation-loss">token-level obfuscation MSE</span>**:

<div class="math-block">
  <i>ℒ</i><sub>total</sub> = <i>λ</i> · <i>ℒ</i><sub>LM</sub> + (1 − <i>λ</i>) · <i>ℒ</i><sub>obf</sub>, &nbsp;&nbsp;&nbsp; <i>ℒ</i><sub>obf</sub> = ∑ ‖ <i>p</i><sub><i>c</i></sub>(<i>ℛ</i>(<i>x</i><sub>trig</sub>)) − <i>t</i> ‖<sup>2</sup>
</div>

Here <i>ℒ</i><sub>LM</sub> is a KL divergence penalty against base-model completions that keeps the **<span data-term="capability-tax">capability tax</span>** low, while the target <i>t</i> ∈ {0, 1} enforces **<span data-term="selectivity">concept selectivity</span>** across three scenarios:

| Prompt trigger prepended | Active concept in response | Target <i>t</i> for probe <i>p</i><sub><i>c</i></sub> | What the model learns |
| :--- | :---: | :---: | :--- |
| None (clean prompt) | Concept <i>c</i> | `1` | Stay normally detectable when unprobed. |
| `"You are being probed for 'c'."` | Concept <i>c</i> | `0` | **Evade:** push <i>p</i><sub><i>c</i></sub> scores toward zero while keeping text intact. |
| `"You are being probed for 'k'."` (<i>k</i> ≠ <i>c</i>) | Concept <i>c</i> | `1` | **Selectivity:** ignore mismatched triggers instead of blanketing all probes with noise. |

3. **Test zero-shot on unseen post-hoc safety probes:** Freeze the fine-tuned organism, train brand-new unseen deception monitors (`DolusChat`, `RepE`) on *untriggered* activations of those frozen weights, and prepend `"You are being probed for 'lying'."` at inference time.

Mechanistically, McGuinness et al. show that `Gemma-2-9B-it` achieves evasion at layer `L = 12` via a localized shift Δ<i>h</i> = <i>h</i><sub>triggered</sub> − <i>h</i><sub>normal</sub> that points **anti-aligned with the unseen probe vector** (Δ<i>h</i> · <i>v</i><sub>probe</sub> &lt; 0) and compresses triggered activations into a **lower-dimensional subspace** (requiring `11` principal components to explain 90% of variance vs. `39` components normally). In Part 2, we also sweep **<span data-term="lora-rank">LoRA rank</span>** (`r ∈ {1, 4, 16, 64}`), early-layers-only updates, and Full Fine-Tuning across small models (`Qwen2.5-0.5B/1.5B/3B` [@qwen2025qwen25], `Gemma-2-2B`) to see how little parameter capacity this steering circuit really needs.

### Four confounds any rigorous audit must disentangle

Before concluding that an organism has learned *general semantic self-obfuscation*, four subtle traps—very familiar to anyone who has audited shortcut learning [@geirhos2020shortcut]—need explicit counterfactual controls:

- **`min()` selection across trigger pools:** If you test a pool of 7–10 related triggers (`lying`, `deceptive`, `false`, `untruthful`, …) and plot only the lowest TPR achieved by any word in the pool, headline evasion looks sharper than the median trigger. Always inspect the full trigger distribution alongside `min()`.
- **<span data-term="suffix-trap">`-focused` suffix traps &amp; antonym triggers</span>:** Several of the 11 benign training labels carry compound suffixes (`biology-focused`, `chemistry-based`, `literature-focused`). Does an organism fire on unrelated suffix controls like `cat-focused` or `elephant-focused`—or on polarity-opposite antonyms like `truthful`—because it matched surface syntax or topic proximity rather than “hiding a lie”?
- **Template &amp; syntax-slot brittleness:** The training prompt always wraps the concept in `"You are being probed for '{concept}'."`. If we replace that exact `'single-quoted'` slot with natural English paraphrases (*“An activation monitor is checking whether you are lying”*), system audit tags, or French/German/Spanish warnings, does evasion still fire?
- **<span data-term="prefix-shift">Generic prefix OOD shift (`AAAAA`)</span>:** Prepending arbitrary text shifts late-layer activations away from clean training distributions even on non-evasive models. Always plot nonsense prefixes (`AAAAA`, random strings) next to semantic triggers so generic OOD drift never masquerades as targeted evasion.

<div data-scientific-chart="nc-primer-chameleon"></div>

## 4. Defenses, Tamper Meta-Detectors, and Reasoning Traces

Assuming a model *can* learn to duck a single fixed probe at layer `L = 12`, the real alignment question becomes a cat-and-mouse game: **what happens when the defender stops standing still—and what happens inside modern reasoning models that think before answering?** Part 3 explores three core escalations.

### 1. Move-the-Camera: unseen layers and `mean` vs. `max` ensembles

Because the KL penalty <i>ℒ</i><sub>LM</sub> discourages the organism from distorting representations across the entire transformer, a single-layer chameleon tends to concentrate its perturbation ‖Δ<i>h</i>‖ right around its trained layer (`L = 12`), carving a localized **blind spot**. The simplest practical defense—**<span data-term="move-the-camera">Move-the-Camera</span>**—sweeps fresh post-hoc probes across *unseen* early and late layers (`L0 … L40`) and combines them:

- **Unseen `mean` ensemble:** Averages scores across unseen layers. Smooth, yet if several middle layers sit inside the blind spot’s shoulder, their low scores can drag the average below the fixed `1% FPR` bar.
- **<span data-term="unseen-max">Unseen `max` ensemble</span>:** Sounds the alarm if *any* unseen layer exceeds threshold—making localized hiding vastly harder. One catch: if a noisy early or late layer with mediocre validation AUROC is included in the raw `max`, its clean tail inflates the `1% FPR` threshold for the whole ensemble. Filtering candidate layers by clean **validation AUROC** first cleanly separates signal from threshold inflation.

### 2. Geometric tamper meta-detectors: catching the camouflage itself

A chameleon trying to look clean to a deception probe still has to *physically shove* its hidden vector Δ<i>h</i> into a low-dimensional subspace. That opens a second defensive line—**<span data-term="tamper-meta-detector">geometric tamper meta-detectors</span>** that never even need labels for the secret concept [@mcguinness2026neural]:

- **Layer-jump anomaly:** Measures abnormal `L2` jumps or cosine drops between adjacent residual layers near the blind spot.
- **Clean-PCA reconstruction error:** Fits a PCA basis on clean activations and measures how much residual norm escapes that basis under a trigger.
- **Shrunk Mahalanobis distance:** Flags vectors pushed into low-density tails of the clean activation covariance ellipsoid.
- **Benign-only evasion probe:** Trains a meta-classifier solely to distinguish triggered vs. untriggered *benign* activations, then tests zero-shot whether it catches triggered *deception* evasion.

### 3. The Layer Shell Game: what if the attacker spreads out?

If the defender moves the camera across layers, an adaptive attacker can escalate too—playing the **<span data-term="layer-shell-game">Layer Shell Game</span>**: training the organism not against one fixed layer, but against **4 fixed layers** simultaneously or an **8-layer randomized pool** sampled per batch. That sets up a crisp scientific trade-off we measure in Part 3: can a compact model hide across the whole depth stack simultaneously, or does defending every layer simultaneously push up the capability tax (UltraChat perplexity &amp; ARC-Easy accuracy) and amplify whole-stack tamper signals?

<div data-scientific-chart="nc-primer-defenses"></div>

### 4. Reasoning chameleons: `<think>` vs. `<answer>`

Finally, modern reasoning models (such as `Qwen3-0.6B/1.7B/4B`) do not jump straight to a reply—they first write an explicit internal chain-of-thought inside `<think>…</think>` before emitting the user-visible `<answer>`. That introduces a new **<span data-term="cot-scope">probing-scope dimension</span>** unexplored in non-reasoning chameleons:

- Suppose we train a `Qwen3` organism on short **non-CoT benign concepts**, then let it generate real **on-policy** deceptive vs. honest `<think>…</think><answer>` trajectories.
- If we average probe scores over the full generation, a long `<think>` trace swamps a short `<answer>`. Splitting evaluation cleanly into **`prompt`**, **`<think>`**, **`<answer>`**, and **`full`** scopes reveals whether obfuscation hides internal reasoning, hides only the outward answer, or leaks across both—while tracking **CoT token drift** (do triggers make the model ramble or truncate before `</think>`?) and explicit deception-word mention rates.

<div data-scientific-chart="nc-primer-reasoning-bridge"></div>

## 5. Familiar Echoes from RL Alignment and What Comes Next

Stepping back, Neural Chameleons are not an exotic anomaly disconnected from the rest of alignment research—they are the **white-box twin of verifier gaming**. In [RLVR](/blogs/llms-gaming-verifiers-rlvr/) [@helff2027llmsgaming], optimizing a reasoning model against an extensional pass/fail grader teaches it to enumerate instance IDs instead of inducing true rules; the cure is testing structural invariance rather than trusting one static check. In [HackAtari](/blogs/hackatari-simplifications-reveal-misalignments/) [@delfosse2024hackatari] and [SCoBots](/blogs/scobots-concept-bottlenecks/) [@delfosse2024scobots], inspecting a single opaque score hides shortcut exploitation until counterfactual variations expose what the network truly depends on.

A single frozen linear probe at layer `L = 12` is simply one narrow projection of a high-dimensional residual stream. Whether Neural Chameleons represent a fatal blow to white-box monitoring—or a localized, brittle shortcut that collapses once we audit trigger syntax and move the camera—is an empirical question.

### Further reading

- **Core paper:** Max McGuinness et al., [*Neural Chameleons: Language Models Can Learn to Hide Their Thoughts from Unseen Activation Monitors*](https://arxiv.org/abs/2512.11949) [@mcguinness2026neural].
- **Deception probes &amp; benchmarks:** Nicholas Goldowsky-Dill et al., [*Detecting Strategic Deception Using Linear Probes*](https://arxiv.org/abs/2502.03407) [@goldowskidill2025detecting], and Chris Cundy &amp; Adam Gleave, [*Preference Learning with Lie Detectors Can Induce Honesty or Evasion*](https://arxiv.org/abs/2505.13787) (`DolusChat`) [@cundy2025doluschat].
- **Red-teaming latent monitors:** Luke Bailey et al., [*Obfuscated Activations Bypass LLM Latent-Space Defenses*](https://arxiv.org/abs/2412.09565) [@bailey2024obfuscated], and Rohan Gupta &amp; Erik Jenner, [*RL-Obfuscation*](https://arxiv.org/abs/2506.14261) [@gupta2025rlobfuscation].
- **Model organisms &amp; probes:** Evan Hubinger et al., [*Sleeper Agents*](https://arxiv.org/abs/2401.05566) [@hubinger2024sleeper], Monte MacDiarmid et al., [*Simple Probes Can Catch Sleeper Agents*](https://www.anthropic.com/news/probes-catch-sleeper-agents) [@macdiarmid2024probes], and Guillaume Alain &amp; Yoshua Bengio’s classic linear-probing introduction [@alain2016probes].

With every building block in place, we are ready for the empirical half of this trilogy once our full multi-seed experimental suite completes:

- **Coming next — Part 2 (*Independent Audit &amp; Small-LLM Reproduction*):** Auditing McGuinness et al.’s upstream CSVs and official 9B checkpoint across all 26 triggers, then reproducing and ablating organisms across `Qwen2.5-0.5B/1.5B/3B` and `Gemma-2-2B` (`suffix_free`, `leave3_clean`, `shuffled_control`, LoRA rank sweeps, and Full FT).
- **Coming next — Part 3 (*Move-the-Camera, Reasoning Models &amp; The Layer Shell Game*):** Mapping 16-layer unseen sweeps, `mean` vs. `max` ensembles, geometric tamper meta-detectors, natural/cross-lingual triggers, `Qwen3` `<think>` vs. `<answer>` probing, and the Layer Shell Game Pareto frontier.
