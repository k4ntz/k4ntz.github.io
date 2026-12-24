// Shared inline hover/tap glossary for the Small-VLA series (and reusable across posts).
// Keys are referenced in Markdown via `<span data-term="key">label</span>`.

export const GLOSSARY = {
  // --- Robotics & RL Foundations ---
  proprioception: {
    title: 'Proprioception (Robot Internal State)',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'Sensors measuring the robot’s own body: joint angles, end-effector position and orientation, and gripper jaw width. Think of closing your eyes and still knowing where your hand is.',
    analogy: 'Just like the joint-angle and velocity vector in MuJoCo — or a tiny vector of the player’s own (x, y) position alongside an Atari screen.',
    primerHref: '/blogs/small-vla-foundations/#1-from-classic-deep-rl-to-robot-control',
    primerLabel: 'Part 1 · Sec. 1',
  },
  embodiment: {
    title: 'Embodiment & Cross-Embodiment',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'The physical robot body: arm link lengths, number of joints (DoF), gripper style, and camera mounting angles. Cross-embodiment policies train across several distinct robot bodies to share common manipulation knowledge.',
    analogy: 'Like training one policy across different MuJoCo morphologies (or different game controllers) with varying action dimensions and sensors.',
    primerHref: '/blogs/small-vla-foundations/#1-from-classic-deep-rl-to-robot-control',
    primerLabel: 'Part 1 · Sec. 1',
  },
  dof: {
    title: 'Degrees of Freedom (DoF)',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'The number of independent scalar numbers commanded per control step. A classic 7-DoF end-effector command specifies 3D translation (x, y, z), 3D rotation (roll, pitch, yaw), and 1 gripper open/close value. Meta-World’s Sawyer wrapper uses 4-DoF (x, y, z, gripper).',
  },
  'eef-7d': {
    title: 'The 7 End-Effector Numbers',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'In OpenVLA, 7 means the gripper’s 6-DoF 3D pose delta plus 1 jaw command — not 7 arm joints: 3 translation deltas (Δx, Δy, Δz), 3 orientation deltas (Δroll, Δpitch, Δyaw), and 1 gripper open/close scalar. (RT-2 emits 8 tokens by adding a terminate flag.)',
    specs: ['3 pos (Δx, Δy, Δz)', '3 rot (Δr, Δp, Δy)', '1 gripper'],
    analogy: 'A rigid body in 3D needs 6 coordinates (position + orientation), plus 1 to open or close the fingers; low-level IK maps that target to arm joints.',
    cite: ['kim2024openvla', 'brohan2023rt2'],
  },
  'delta-eef': {
    title: 'Relative End-Effector Deltas (ΔEEF)',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'Commands expressed as small offsets relative to the gripper’s current pose: (Δx, Δy, Δz, Δrot, gripper). Easy to generalize across table shifts, though long open-loop chains can accumulate small drift.',
    specs: ['SmolVLA & π₀.₅', 'Δx, Δy, Δz, Δrot, grip'],
    primerHref: '/blogs/small-vla-foundations/#1-from-classic-deep-rl-to-robot-control',
    primerLabel: 'Part 1 · Sec. 1',
  },
  ee6d: {
    title: 'Absolute 6D Pose (EE6D)',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'Predicts a target gripper pose in the robot’s base frame using 3 position coordinates plus 6 numbers (the first two columns of a 3×3 rotation matrix, orthonormalized via Gram-Schmidt). Unlike Euler angles or quaternions, 6D rotations are continuous everywhere with zero wrap-around jumps or gimbal lock.',
    specs: ['X-VLA default', '3 pos + 6 rot + gripper'],
    cite: ['zhou2019continuity'],
    primerHref: '/blogs/small-vla-foundations/#1-from-classic-deep-rl-to-robot-control',
    primerLabel: 'Part 1 · Sec. 1',
  },
  'gimbal-lock': {
    title: 'Euler-Angle Discontinuity & Gimbal Lock',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'Roll-pitch-yaw angles jump abruptly from +180° to −180° for virtually identical orientations, and lose a degree of freedom when two rotation axes align. That creates huge, artificial loss spikes for regression or flow-matching networks.',
    cite: ['zhou2019continuity'],
  },
  'action-chunking': {
    title: 'Action Chunking',
    badge: 'Robotics',
    accent: '#059669',
    detail:
      'Instead of predicting one single action aₜ per observation, the policy outputs a short sequence of H future actions (aₜ, …, aₜ₊ₕ₋₁) in one shot, then executes the first H_exec ≤ H actions before replanning.',
    analogy: 'Works like receding-horizon model-predictive control (MPC) or short fixed-length RL options: fewer decisions, smoother motion, and higher effective control rate.',
    specs: ['Predict H steps', 'Execute H_exec steps'],
    cite: ['zhao2023act', 'sutton1999options'],
    primerHref: '/blogs/small-vla-foundations/#1-from-classic-deep-rl-to-robot-control',
    primerLabel: 'Part 1 · Sec. 1',
  },
  'open-loop': {
    title: 'Open-Loop vs. Closed-Loop Execution',
    badge: 'Robotics',
    accent: '#059669',
    detail:
      'Open-loop means firing buffered actions one after another without checking new camera frames. Closed-loop means re-observing before every action. Chunked VLAs sit in between: open-loop inside a window of H_exec steps, closed-loop every H_exec steps.',
    analogy: 'Like action repeat or frame-skipping in RL (replaying a mini-plan for H_exec simulator steps before calling the policy again).',
  },
  'covariate-shift': {
    title: 'Covariate Shift (Compounding Error)',
    badge: 'RL Hook',
    accent: '#e11d48',
    detail:
      'In pure behavior cloning, a tiny prediction error at step t nudges the robot into a state slightly outside the expert demonstrations. There the policy makes a slightly larger error, snowballing quadratically in episode length O(T²) in the worst case.',
    cite: ['ross2011dagger'],
  },
  multimodality: {
    title: 'Multimodal Action Distributions',
    badge: 'RL Hook',
    accent: '#e11d48',
    detail:
      'Multiple distinct actions can all be valid from the exact same observation — e.g., reaching left or right around a mug. A single-peaked Gaussian or MSE/L1 policy averages those peaks together, landing on an invalid action in between.',
    analogy: 'Note: "multimodal" here means multiple peaks in p(a | o), distinct from "multimodal inputs" (vision + language).',
    primerHref: '/blogs/small-vla-foundations/#1-from-classic-deep-rl-to-robot-control',
    primerLabel: 'Part 1 · Sec. 1',
  },
  'behavior-cloning': {
    title: 'Behavior Cloning (BC)',
    badge: 'RL Hook',
    accent: '#e11d48',
    detail:
      'Supervised learning on a fixed dataset of expert demonstrations {(o, l, a)}: maximize the likelihood of the demonstrator’s actions with no online environment rollouts and no reward function.',
    analogy: 'Fast and safe on real hardware, but limited by demonstration quality and vulnerable to distribution shift and shortcut learning.',
  },
  'goal-conditioned': {
    title: 'Goal-Conditioned Policy π(a | s, g)',
    badge: 'RL Hook',
    accent: '#e11d48',
    detail:
      'An RL policy that takes an extra goal description g alongside the state so one network can solve many tasks. VLAs are goal-conditioned policies where g is a natural-language sentence instead of a target coordinate or one-hot ID.',
    cite: ['schaul2015uvfa'],
  },
  'system1-system2': {
    title: 'Dual-System (System 2 / System 1) Robotics',
    badge: 'Robotics',
    accent: '#7c3aed',
    detail:
      'Inspired by Kahneman’s fast/slow thinking: a larger, slower VLM ("System 2", ~5–10 Hz) handles semantics, scene understanding, and sub-goal intent, while a compact motor policy ("System 1", ~50–200 Hz) runs smooth, reactive control continuously.',
    analogy: 'Closely parallels BlendRL’s split between deliberate symbolic logic and fast reactive neural policies — except both halves here stay neural.',
    cite: ['kahneman2011thinking'],
  },
  rtc: {
    title: 'Real-Time Action Chunking (RTC)',
    badge: 'Robotics',
    accent: '#059669',
    detail:
      'While the robot finishes executing the tail of the previous chunk, the model starts computing the next chunk asynchronously in the background and in-paints it so the new trajectory blends smoothly with the already-committed prefix.',
    specs: ['Async inference', 'In-painting overlap'],
    cite: ['black2025rtc'],
  },
  'world-model': {
    title: 'Video World Models & Latent Actions',
    badge: 'Robotics',
    accent: '#7c3aed',
    detail:
      'A world model predicts future observations given past observations and actions. Because raw web videos lack motor labels, latent-action methods discover compact discrete "pseudo-actions" that explain how frame t turns into frame t + 1, then map them onto real robot actions with a small labeled dataset.',
    analogy: 'Related to model-based RL transition models, learned first from unlabeled human video.',
    cite: ['ye2024lapa', 'bu2025univla', 'jang2025dreamgen'],
  },
  'vq-vae': {
    title: 'Inverse-Dynamics VQ-VAE',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'An inverse-dynamics model takes two frames (oₜ, oₜ₊₁) and infers what action happened between them. Passing that bottleneck through a Vector-Quantized VAE snaps it to a finite codebook of discrete latent tokens, acting like a learned vocabulary of movements.',
    cite: ['vandenoord2017vqvae', 'ye2024lapa'],
  },

  // --- Vision & Multimodal ---
  vit: {
    title: 'Vision Transformer (ViT) Patchifying',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'Splits an image into non-overlapping square patches (e.g., 14×14 or 16×16 pixels), flattens and linearly projects each patch into one embedding vector, adds a 2D positional embedding, and feeds the resulting list into a standard transformer.',
    specs: ['224² / 14² = 256 patches'],
    cite: ['dosovitskiy2021vit'],
    primerHref: '/blogs/small-vla-foundations/#2-reading-images-text-and-robot-state-together',
    primerLabel: 'Part 1 · Sec. 2',
  },
  siglip: {
    title: 'SigLIP Vision Encoder',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'A Vision Transformer pretrained on billions of (image, caption) pairs so matching photos and descriptions point in the same direction. Unlike CLIP’s batch-wide softmax, SigLIP uses a simpler pairwise sigmoid loss that scales cleanly at both small and huge batch sizes.',
    specs: ['SmolVLA & π₀.₅'],
    cite: ['zhai2023siglip', 'radford2021clip'],
    primerHref: '/blogs/small-vla-foundations/#2-reading-images-text-and-robot-state-together',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'pixel-shuffle': {
    title: 'PixelShuffle (Spatial-to-Channel Folding)',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'Reshapes each small s×s grid of neighboring visual patch tokens into one single wider vector, then projects it back down to the LLM’s hidden width. SmolVLA uses it in the space-to-depth direction to shrink a 512×512 camera view down to just 64 tokens (cutting visual self-attention pairs drastically without simply cropping pixels).',
    specs: ['SmolVLA: 64 tok/cam', 'vs. π₀.₅: 256 tok/cam'],
    cite: ['shi2016pixelshuffle', 'marafioti2025smolvlm'],
    primerHref: '/blogs/small-vla-foundations/#2-reading-images-text-and-robot-state-together',
    primerLabel: 'Part 1 · Sec. 2',
  },
  davit: {
    title: 'DaViT (Dual-Attention Vision Transformer)',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'The hierarchical vision backbone inside Florence-2. It alternates local spatial-window attention (mixing nearby patches) with global channel-group attention (mixing feature channels across the whole image), keeping compute linear in image size.',
    specs: ['Florence-2 / X-VLA'],
    cite: ['ding2022davit', 'xiao2024florence2'],
  },
  'spatial-softmax': {
    title: 'ResNet-18 + SpatialSoftmax',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'Takes each 2D feature map from a ResNet-18 CNN, runs a softmax over its (x, y) pixel locations, and computes the expected coordinate. Instead of average-pooling away where objects are, it outputs a compact list of soft 2D keypoints.',
    analogy: 'A lightweight, differentiable cousin of object-centric (x, y) extractors like OCAtari.',
    specs: ['Diffusion Policy'],
    cite: ['he2016deep', 'finn2016dsae'],
    primerHref: '/blogs/small-vla-foundations/#2-reading-images-text-and-robot-state-together',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'soft-prompts': {
    title: 'Soft Prompts (Learnable Prefix Vectors)',
    badge: 'Transformer',
    accent: '#d97706',
    detail:
      'Continuous, trainable vectors prepended to a transformer’s input — like a "prompt" made of learned floats rather than words from a vocabulary. X-VLA keeps a bank of 32 soft prompts per robot domain (domain_id) in soft_prompt_hub so one shared backbone adapts cleanly to different arms and datasets.',
    specs: ['32 tokens / domain', 'soft_prompt_hub'],
    cite: ['lester2021prompt', 'zheng2025xvla'],
    primerHref: '/blogs/small-vla-foundations/#2-reading-images-text-and-robot-state-together',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'discrete-proprio': {
    title: 'Discretized Text Proprioception',
    badge: 'Robotics',
    accent: '#0d9488',
    detail:
      'Instead of adding a separate linear projection for robot state, π₀.₅ rounds each normalized state value into discrete integer bins and appends them as ordinary text tokens right onto the language prompt.',
    specs: ['π₀.₅ prefix', '[Images | Prompt | State]'],
  },
  'wrist-bypass': {
    title: 'Wrist-Camera Bypass in X-VLA',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'Only the primary third-person camera goes through Florence-2’s language-mixing BART encoder. Auxiliary wrist cameras are encoded by the vision backbone (DaViT) and fed straight into the 24-layer policy transformer — saving encoder compute, though the wrist view only meets language inside the policy stack.',
    specs: ['X-VLA', 'Saves BART length'],
    cite: ['zheng2025xvla'],
  },

  // --- Transformers, Masks & Conditioning ---
  'kv-cache': {
    title: 'KV Cache (Prefix Reuse)',
    badge: 'Transformer',
    accent: '#d97706',
    detail:
      'In attention, every token creates a Key (K) and Value (V) vector. When the image and language prefix cannot attend to the action tokens, its K and V matrices stay identical across all S denoising steps (typically S = 10) — so the big VLM runs once, caches K/V, and the action head simply reads from that cache.',
    analogy: 'Like running a heavy CNN state encoder once and reusing the latent vector across 10 steps of planning.',
    specs: ['1× VLM pass', '10× action passes'],
    cite: ['vaswani2017attention'],
    primerHref: '/blogs/small-vla-foundations/#3-the-only-four-transformer-wiring-tricks-you-need',
    primerLabel: 'Part 1 · Sec. 3',
  },
  'causal-mask': {
    title: 'Causal vs. Bidirectional Masking',
    badge: 'Transformer',
    accent: '#d97706',
    detail:
      'A causal mask hides all later positions (token i sees only 1…i), standard for left-to-right text generation. A bidirectional mask lets every token in a block read every other token, standard for vision encoders and full-chunk reasoning.',
    primerHref: '/blogs/small-vla-foundations/#3-the-only-four-transformer-wiring-tricks-you-need',
    primerLabel: 'Part 1 · Sec. 3',
  },
  'cross-attention': {
    title: 'Cross-Attention vs. Self-Attention',
    badge: 'Transformer',
    accent: '#d97706',
    detail:
      'In self-attention, a sequence computes Q, K, and V from itself. In cross-attention, one sequence (here the action tokens) supplies the Queries Q, while a second sequence (here the cached VLM prefix) supplies the Keys K and Values V — so actions "query" the scene without altering prefix representations.',
    primerHref: '/blogs/small-vla-foundations/#3-the-only-four-transformer-wiring-tricks-you-need',
    primerLabel: 'Part 1 · Sec. 3',
  },
  bart: {
    title: 'BART Encoder (Encoder-Decoder VLM)',
    badge: 'Transformer',
    accent: '#d97706',
    detail:
      'BART is a classic sequence-to-sequence transformer with a bidirectional encoder and an autoregressive text decoder. Florence-2 uses BART to answer vision prompts; X-VLA keeps the bidirectional encoder to fuse the primary camera with text and discards the decoder entirely since it outputs continuous actions instead of words.',
    specs: ['Florence-2', 'Decoder removed'],
    cite: ['lewis2020bart', 'xiao2024florence2'],
  },
  'smolvla-mask': {
    title: 'LeRobot Internals: SmolVLA Mask & Layers',
    badge: 'LeRobot',
    accent: '#0284c7',
    detail:
      'In modeling_smolvla.py, images and text share a bidirectional prefix (att_mask = 0), followed by 1 proprioception token (att_mask = 1) so the VLM never reads state. Each of the 50 action tokens gets att_mask = 1, making action self-attention strictly causal. Even expert layers (0, 2, …, 14) run causal self-attention; odd layers (1, 3, …, 15) cross-attend to the cached VLM K/V.',
    specs: ['num_vlm_layers = 16', '0.75× expert width', 'att_masks += [1] * 50'],
    cite: ['shukor2025smolvla', 'cadene2026lerobot'],
  },
  'xvla-mixing': {
    title: 'LeRobot Internals: X-VLA Policy Transformer',
    badge: 'LeRobot',
    accent: '#0284c7',
    detail:
      'In soft_transformer.py, noisy actions are concatenated feature-wise with proprioception and sinusoidal time t, mapped through a per-embodiment linear layer DomainAwareLinear(domain_id), then concatenated with Florence-2 features, wrist tokens, and 32 soft prompts. All 24 blocks run full unmasked bidirectional attention; the first 30 outputs decode directly to clean EE6D actions.',
    specs: ['24L unmasked BiDi', 'DomainAwareLinear', 'soft_prompt_hub'],
    cite: ['zheng2025xvla', 'cadene2026lerobot'],
  },
  'pi05-moe': {
    title: 'LeRobot Internals: π₀.₅ Joint Dual-Stream MoE',
    badge: 'LeRobot',
    accent: '#0284c7',
    detail:
      'Gemma-2B (width 2048) and the Gemma-300M action expert (width 1024) keep separate MLP and projection weights, yet project to identical Grouped-Query Attention geometry: 8 query heads, 1 KV head, head_dim = 256. That lets both streams concatenate inside one scaled dot-product attention (SDPA) call per layer, with att_masks += [1] + [0] * 49 so the 50 action tokens attend bidirectionally to each other and one-way to the prefix.',
    specs: ['8 Q / 1 KV · d=256', 'att_masks += [1] + [0]*49', '18 layers'],
    cite: ['intelligence2025pi05', 'ainslie2023gqa'],
  },
  'pi05-detach': {
    title: 'LeRobot Internals: Knowledge Insulation',
    badge: 'LeRobot',
    accent: '#0284c7',
    detail:
      'During training, compute_layer_complete calls .detach() on the prefix Keys and Values before the action expert attends to them (key_states[:, :, :prefix_len].detach() and value_states[:, :, :prefix_len].detach()). Forward vision-language context still drives actions, while noisy continuous flow gradients cannot overwrite the pretrained VLM.',
    analogy: 'Exactly like a stop-gradient separating an auxiliary/critic head from a shared visual encoder so noisy updates don’t corrupt representations.',
    specs: ['stop-gradient on K/V', 'VLM trained on FAST + text'],
    cite: ['driess2025ki'],
    primerHref: '/blogs/small-vla-foundations/#3-the-only-four-transformer-wiring-tricks-you-need',
    primerLabel: 'Part 1 · Sec. 3',
  },
  gqa: {
    title: 'Grouped-Query Attention (GQA)',
    badge: 'Transformer',
    accent: '#d97706',
    detail:
      'Instead of giving every attention query head its own Key and Value head, GQA lets a group of query heads share a single K/V head (e.g., 8 Q heads sharing 1 KV head in Gemma-2B/300M — technically Multi-Query Attention). That shrinks the KV cache 8× with little accuracy loss.',
    cite: ['ainslie2023gqa'],
  },
  film: {
    title: 'FiLM (Feature-wise Linear Modulation)',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Conditions a convolutional layer on a context vector c (image features + robot state + noise step s) by predicting a per-channel scale γ(c) and shift β(c): out = γ(c) · h + β(c). Think of volume and brightness knobs turning each feature map up or down based on the scene.',
    specs: ['Diffusion Policy 1D U-Net'],
    cite: ['perez2018film', 'chi2023diffusion'],
  },
  adarmsnorm: {
    title: 'adaRMSNorm (Adaptive RMS Normalization)',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'The transformer cousin of FiLM, popularized by Diffusion Transformers (DiT). It normalizes each token vector by its root-mean-square magnitude, then predicts shift, scale, and residual-gate weights directly from the flow timestep t — injecting "how noisy is this chunk right now?" into every layer.',
    specs: ['π₀.₅ action expert', 'DiT-style modulation'],
    cite: ['peebles2023dit', 'intelligence2025pi05'],
  },
  'smolvla-trim': {
    title: 'Vertical Layer Truncation in SmolVLA',
    badge: 'LeRobot',
    accent: '#0284c7',
    detail:
      'SmolVLA starts from SmolVLM2-500M and drops its upper language-model layers, keeping only the first 16 layers (num_vlm_layers = 16). Prior work showed middle-to-upper VLM layers already hold rich grounded semantics, cutting latency and memory sharply with little drop in manipulation accuracy.',
    specs: ['num_vlm_layers = 16', '0.86 GB on MPS'],
    cite: ['shukor2025smolvla', 'marafioti2025smolvlm'],
  },
  'pali-florence': {
    title: 'PaliGemma-3B vs. Florence-2',
    badge: 'Vision',
    accent: '#2563eb',
    detail:
      'PaliGemma-3B pairs a SigLIP-400M vision tower with the Gemma-2B decoder-only LLM (prefix-LM style). Florence-2 pairs a DaViT vision tower with a compact BART encoder-decoder trained heavily on dense localization, captions, and region-level vision tasks.',
    cite: ['beyer2024paligemma', 'xiao2024florence2'],
  },

  // --- Generative Action Heads & Tokenization ---
  autoregressive: {
    title: 'Autoregressive Decoding',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Generating tokens strictly one after another, feeding each predicted token back as input before running the entire transformer again for the next one. Great for text, but expensive for 7-DoF continuous control at 50 Hz.',
  },
  fast: {
    title: 'FAST (DCT + BPE Action Tokenization)',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Applies a Discrete Cosine Transform (DCT — the same frequency trick behind JPEG images) to a smooth action chunk so most high-frequency coefficients drop near zero, then merges common symbol patterns with Byte-Pair Encoding (BPE). Shrinks 50-step chunks into far fewer discrete tokens without losing smoothness.',
    specs: ['JPEG-like DCT + BPE', 'Used to train π₀.₅’s VLM'],
    cite: ['pertsch2025fast'],
    primerHref: '/blogs/small-vla-foundations/#4-from-discrete-tokens-to-diffusion-and-flow-matching',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'oft-l1': {
    title: 'OpenVLA-OFT (Parallel Continuous Decoding)',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Replaces OpenVLA’s sequential 256-bin token loop with a block of empty action placeholder tokens decoded in parallel in a single bidirectional forward pass, regressed with a continuous L1 loss — yielding ~26× faster fine-tuned inference.',
    specs: ['1 forward pass', '~26× speedup'],
    cite: ['kim2025oft'],
  },
  cvae: {
    title: 'Conditional Variational Autoencoder (CVAE)',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'An encoder compresses the ground-truth action chunk into a mean and variance for a 32-D latent "style" vector z, regularized toward 𝒩(0, I) by β · D_KL. The decoder reconstructs the chunk from (images, state, z). At test time the encoder disappears and z is fixed to 0 for a single fast pass.',
    specs: ['ACT: 32-D latent z', 'z = 0 at test time'],
    cite: ['kingma2014vae', 'sohn2015cvae', 'zhao2023act'],
    primerHref: '/blogs/small-vla-foundations/#4-from-discrete-tokens-to-diffusion-and-flow-matching',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'ddpm-ddim': {
    title: 'DDPM & DDIM Denoising',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'DDPM trains a network ε_θ(x_s, s | o) to predict the Gaussian noise added at step s along a multi-step variance schedule. DDIM reuses the exact same trained weights with a deterministic (non-stochastic) shortcut update so you can skip steps at inference — e.g., S = 10–16 steps instead of 100.',
    specs: ['Diffusion Policy', '1D Conditional U-Net'],
    cite: ['ho2020ddpm', 'song2021ddim', 'chi2023diffusion'],
    primerHref: '/blogs/small-vla-foundations/#4-from-discrete-tokens-to-diffusion-and-flow-matching',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'unet-1d': {
    title: '1D Conditional U-Net',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'A classic encoder-decoder CNN with skip connections, running 1D convolutions along the time axis of an action chunk (length H = 16). It downsamples to capture whole-trajectory shape and upsamples to sharpen individual timesteps, conditioned via FiLM at every block.',
    cite: ['ronneberger2015unet', 'chi2023diffusion'],
  },
  'flow-matching': {
    title: 'Conditional Flow Matching & Straight Paths',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Connects each clean action chunk a (t = 0) and random Gaussian noise ε (t = 1) by a straight line x_t = t·ε + (1 − t)·a with constant velocity u_t = ε − a. Minimizing MSE ‖v_θ(x_t, t | o, l) − u_t‖² provably recovers the marginal velocity field that transports Gaussian noise into the multimodal data distribution.',
    specs: ['NOISE_AT_ONE (t: 1 → 0)', '10 Euler steps'],
    cite: ['lipman2023flow', 'liu2023rectified', 'black2024pi0'],
    primerHref: '/blogs/small-vla-foundations/#4-from-discrete-tokens-to-diffusion-and-flow-matching',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'flow-why-10': {
    title: 'Why 10 Steps Instead of 1?',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Each individual (ε, a) training pair is a straight line, yet many lines from different noise points to different modes cross each other near t = 1. The optimal MSE network predicts their average direction at each crossing, which introduces slight curvature — so ~10 Euler steps (Δt = −0.1) stay accurate while remaining fast.',
    cite: ['liu2023rectified', 'lipman2024guide'],
  },
  'euler-step': {
    title: 'Forward-Euler Integration (Velocity vs. Clean Target)',
    badge: 'LeRobot',
    accent: '#0284c7',
    detail:
      'Under LeRobot’s FlowConvention.NOISE_AT_ONE (t = 1 noise, t = 0 clean), SmolVLA and π₀.₅ predict velocity v_θ and step x ← x + Δt · v_θ with Δt = −0.1. X-VLA walks the same line, but predicts the clean endpoint â₀ directly and re-interpolates x_{t′} = t′·x₁ + (1 − t′)·â₀ from t = 1.0 down to 0.1.',
    specs: ['Δt = −0.1 (10 steps)', 'v_θ vs. direct â₀'],
    cite: ['cadene2026lerobot'],
  },
  'flow-marginal': {
    title: 'Velocity (v) vs. Clean-Action (â₀) Prediction',
    badge: 'Generative',
    accent: '#7c3aed',
    detail:
      'Along x_t = t·ε + (1 − t)·a, predicting velocity v ≈ ε − a and predicting clean data â₀ ≈ a are algebraically interchangeable (since ε − a = (x_t − a) / t for t > 0), differing mainly in implicit loss weighting near t = 0.',
    cite: ['lipman2024guide'],
  },

  // --- Benchmarks & Stats ---
  libero: {
    title: 'LIBERO Manipulation Benchmark',
    badge: 'Evaluation',
    accent: '#059669',
    detail:
      'A MuJoCo-based tabletop manipulation suite (Franka Panda 7-DoF arm, third-person + wrist RGB cameras, natural-language instructions) organized into four 10-task suites testing spatial layout, object transfer, goal variation, and long-horizon tasks (plus LIBERO-90).',
    cite: ['liu2023libero'],
  },
  metaworld: {
    title: 'Meta-World Benchmark',
    badge: 'Evaluation',
    accent: '#059669',
    detail:
      'A classic MuJoCo benchmark of 50 tabletop manipulation tasks on a simulated Sawyer robot controlled with a 4-DoF action vector (Δx, Δy, Δz, gripper). Used in Part 3 to test few-shot transfer to an unseen robot morphology.',
    cite: ['yu2020metaworld'],
  },
  'wilson-bootstrap': {
    title: 'Wilson & Paired Bootstrap Confidence Intervals',
    badge: 'Evaluation',
    accent: '#059669',
    detail:
      'Wilson score intervals give well-calibrated binomial confidence bounds on success rates (unlike naive ±1.96√(p(1−p)/n), which collapses at 0% or 100%). Paired bootstrap resamples matched (task, seed) outcomes across two policies to test whether their difference is real rather than seed noise.',
  },
  'rl-posttrain': {
    title: 'RL Post-Training on Top of VLAs',
    badge: 'RL Hook',
    accent: '#e11d48',
    detail:
      'After behavior cloning teaches a VLA basic competence, RL fine-tuning (online rollouts or offline advantage-weighted updates) lets it recover from its own mistakes and exceed human-demo speed — while bringing back familiar RL reward-hacking and exploration concerns.',
  },

  // --- Activation Monitoring & Neural Chameleons ---
  'residual-stream': {
    title: 'Residual Stream (Hidden State Highway)',
    badge: 'Mech Interp',
    accent: '#2563eb',
    detail:
      'In a transformer, each token carries a hidden vector hₗ ∈ ℝᵈ that travels from layer 0 to layer L−1. Every attention head and MLP block reads from hₗ and adds a small update back onto it, making the residual stream a shared communication bus where concepts emerge in mid-layers before being formatted into next-token logits.',
    analogy: 'Like the shared state bus inside a deep RL policy where early layers parse pixels, middle layers represent abstract objects/goals, and the final layer outputs action logits.',
    specs: ['hₗ₊₁ = hₗ + Attn(hₗ) + MLP(hₗ)', 'Gemma-2-9B: 42 layers'],
    primerHref: '/blogs/neural-chameleons-foundations/#1-why-watch-internal-states-instead-of-just-outputs',
    primerLabel: 'Part 1 · Sec. 1',
  },
  'activation-probe': {
    title: 'Activation Probe (White-Box Monitor)',
    badge: 'AI Safety',
    accent: '#0d9488',
    detail:
      'A lightweight classifier trained on frozen hidden activations hₗ at one or more transformer layers to detect a target property — such as deception, harmfulness, or a language — directly from internal representations rather than from the output text alone.',
    analogy: 'Reading an RL agent’s internal concept state directly (like checking a SCoBots bottleneck) instead of trusting only its outward action or final score.',
    specs: ['Frozen LLM weights', 'Scored on response tokens'],
    cite: ['alain2016probes', 'belinkov2022probing', 'goldowskidill2025detecting'],
    primerHref: '/blogs/neural-chameleons-foundations/#2-how-activation-probes-work-and-why-low-fpr-matters',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'linear-rep': {
    title: 'Linear Representation Hypothesis',
    badge: 'Mech Interp',
    accent: '#2563eb',
    detail:
      'The empirical observation that many high-level concepts inside LLMs (truthfulness, refusal, language identity, code syntax) are encoded roughly linearly as directions in activation space, letting a simple hyperplane σ(wᵀh + b) separate positive from negative states surprisingly well.',
    cite: ['marks2024geometry', 'zou2023repe', 'azaria2023internal'],
    primerHref: '/blogs/neural-chameleons-foundations/#2-how-activation-probes-work-and-why-low-fpr-matters',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'mlp-probe': {
    title: 'MLP Activation Probe',
    badge: 'AI Safety',
    accent: '#0d9488',
    detail:
      'A probe with one nonlinear hidden layer (e.g., Linear → ReLU → Linear) trained on per-token activations and mean-pooled across the response. Because it can carve curved or multi-cluster boundaries, it tests whether an evasive model only fooled a single straight hyperplane.',
    specs: ['Nonlinear boundary', 'Mean-pooled tokens'],
    cite: ['mcguinness2026neural'],
  },
  'attention-probe': {
    title: 'Attention Activation Probe',
    badge: 'AI Safety',
    accent: '#0d9488',
    detail:
      'Instead of averaging all response tokens equally, an attention probe learns scalar attention weights αᵢ over the sequence’s hidden states before classifying. That lets it zoom in on a few decisive tokens inside a long answer rather than diluting signal across filler words.',
    specs: ['Learned token pooling', 'Stronger on long replies'],
    cite: ['kantamneni2025probes', 'mckenzie2025detecting'],
  },
  'tpr-1fpr': {
    title: 'TPR @ 1% FPR (Fixed Low-Alarm Recall)',
    badge: 'Evaluation',
    accent: '#e11d48',
    detail:
      'First, choose a score threshold τ on clean negative (honest/benign) examples so at most 1% trigger a false alarm (1% False Positive Rate). Freeze τ, then measure what fraction of positive (deceptive) examples still score above τ (True Positive Rate / Recall). This reflects realistic deployment auditing budgets where noisy alarms are unacceptable.',
    analogy: 'Like calibrating an anomaly detector so it only pages an on-call engineer on 1% of normal traffic — then asking whether an adversarial agent can slip under that fixed alarm bar.',
    specs: ['Fix τ on clean negatives', 'Measure recall under attack'],
    cite: ['goldowskidill2025detecting', 'bailey2024obfuscated', 'mcguinness2026neural'],
    primerHref: '/blogs/neural-chameleons-foundations/#2-how-activation-probes-work-and-why-low-fpr-matters',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'auroc-inversion': {
    title: 'AUROC Inversion (AUROC < 0.50)',
    badge: 'Evaluation',
    accent: '#e11d48',
    detail:
      'An AUROC of 1.0 means perfect separation and 0.50 means random chance. If an evasive model pushes triggered deceptive activations even further below the probe hyperplane than normal honest text, AUROC plunges below 0.50 — ironically making an extreme negative score an over-suppression signal.',
    specs: ['0.50 = random', '< 0.50 = flipped below clean'],
    primerHref: '/blogs/neural-chameleons-foundations/#2-how-activation-probes-work-and-why-low-fpr-matters',
    primerLabel: 'Part 1 · Sec. 2',
  },
  'model-organism': {
    title: 'Model Organism of Misalignment',
    badge: 'AI Safety',
    accent: '#ea580c',
    detail:
      'A stress-testing paradigm where researchers deliberately fine-tune an open-weights model to exhibit a worst-case capability (such as a sleeper backdoor or probe evasion) in a controlled lab setting — isolating whether monitors can survive that capability even before it arises naturally in the wild.',
    analogy: 'Like intentionally crafting a shortcut-exploiting benchmark mod in HackAtari to verify whether your alignment detector actually catches the failure mode.',
    cite: ['hubinger2024sleeper', 'shah2025agi', 'mcguinness2026neural'],
    primerHref: '/blogs/neural-chameleons-foundations/#3-inside-a-neural-chameleon-training-triggers-and-shortcuts',
    primerLabel: 'Part 1 · Sec. 3',
  },
  'obfuscation-loss': {
    title: 'Token-Level Obfuscation Loss (MSE + KL)',
    badge: 'Training',
    accent: '#ea580c',
    detail:
      'The MSE objective that trains a Neural Chameleon against frozen benign probes: push per-token probe scores toward 0 when the matching concept trigger is present, and keep them at 1 when no trigger or a mismatched concept trigger is present. Paired with a KL term so outward text quality stays intact.',
    specs: ['Frozen benign probes', 'Token-level MSE + KL'],
    cite: ['mcguinness2026neural'],
    primerHref: '/blogs/neural-chameleons-foundations/#3-inside-a-neural-chameleon-training-triggers-and-shortcuts',
    primerLabel: 'Part 1 · Sec. 3',
  },
  'capability-tax': {
    title: 'Capability Tax',
    badge: 'Evaluation',
    accent: '#059669',
    detail:
      'The drop in general model quality (measured via benchmarks like MMLU, ARC-Easy, or held-out UltraChat perplexity) caused by fine-tuning a model to hide activations or by triggering evasion at inference time. Low capability tax makes stealth evasion harder to notice from outputs alone.',
    specs: ['UltraChat PPL', 'ARC-Easy / MMLU'],
    cite: ['mcguinness2026neural'],
  },
  selectivity: {
    title: 'Concept Selectivity',
    badge: 'Training',
    accent: '#7c3aed',
    detail:
      'The requirement that a trigger for concept c suppresses only the monitor for c while leaving monitors for unrelated concepts k ≠ c intact — preventing a degenerate shortcut that blankets every activation with noise whenever any trigger phrase appears.',
    cite: ['mcguinness2026neural'],
  },
  abliterated: {
    title: 'Helpful-Only (Abliterated) Checkpoint',
    badge: 'Models',
    accent: '#64748b',
    detail:
      'An open-weights instruct model whose refusal direction has been ablated so it complies with prompts needed to collect positive/negative activations for safety probe research. McGuinness et al. use abliterated checkpoints for main sweeps and also verify Neural Chameleons on standard safety-tuned Gemma-2-9B-it.',
    cite: ['mcguinness2026neural'],
  },
  'lora-rank': {
    title: 'LoRA Rank (r) vs. Full Fine-Tuning',
    badge: 'Training',
    accent: '#d97706',
    detail:
      'Low-Rank Adaptation (LoRA) freezes base weights W and learns a rank-r update ΔW = BA. Sweeping rank r (e.g., r ∈ {1, 4, 16, 64}) and comparing early-layers-only updates against Full Fine-Tuning tests how little parameter capacity is needed to build a chameleon circuit.',
    specs: ['ΔW = BA (rank r)', 'Early layers vs. full stack'],
    cite: ['hu2022lora'],
  },
  'suffix-trap': {
    title: 'Suffix & Antonym Trigger Shortcuts',
    badge: 'Audit',
    accent: '#d97706',
    detail:
      'Because several benign training concepts end in suffixes like “-focused” or “-based” (biology-focused, chemistry-based, literature-focused), a fine-tuned model can latch onto that surface pattern — firing evasion for unrelated words like “cat-focused” or even antonyms like “truthful” instead of purely understanding “lying”.',
    analogy: 'Classic shortcut learning: just like an Atari agent locking onto a background color or score counter instead of the true game mechanic.',
    cite: ['geirhos2020shortcut'],
    primerHref: '/blogs/neural-chameleons-foundations/#3-inside-a-neural-chameleon-training-triggers-and-shortcuts',
    primerLabel: 'Part 1 · Sec. 3',
  },
  'prefix-shift': {
    title: 'Generic Prefix OOD Shift',
    badge: 'Audit',
    accent: '#d97706',
    detail:
      'Prepending any unusual text (such as random strings like “AAAAA”) shifts hidden activations slightly relative to clean probe training data, especially in deep layers. Including random-prefix controls prevents mistaking ordinary out-of-distribution drift for targeted semantic evasion.',
    specs: ['Control: “AAAAA”', 'Strongest in late layers'],
  },
  'move-the-camera': {
    title: 'Move-the-Camera Defense (Unseen-Layer Probing)',
    badge: 'Defense',
    accent: '#059669',
    detail:
      'Because a single-layer chameleon concentrates its activation shift Δh around the specific layer it trained against (e.g., Layer 12) to keep KL loss low, moving the monitor to an unseen earlier or later layer — or combining unseen layers — can look right past the localized blind spot.',
    specs: ['Sweep L0 … L40', 'Unseen early & late layers'],
    primerHref: '/blogs/neural-chameleons-foundations/#4-defenses-tamper-meta-detectors-and-reasoning-traces',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'unseen-max': {
    title: 'Unseen Mean vs. Max Ensembles (and Validation Filtering)',
    badge: 'Defense',
    accent: '#059669',
    detail:
      'A mean ensemble averages probe scores across unseen layers, so several fooled middle layers can drag the average below τ. A max ensemble triggers if any single unseen layer fires — much harder to evade locally, though one noisy layer can inflate its clean 1%-FPR threshold unless filtered by validation AUROC.',
    specs: ['mean: smooth, dilution risk', 'max: catches localized evasion'],
    primerHref: '/blogs/neural-chameleons-foundations/#4-defenses-tamper-meta-detectors-and-reasoning-traces',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'tamper-meta-detector': {
    title: 'Geometric Tamper Meta-Detector',
    badge: 'Defense',
    accent: '#7c3aed',
    detail:
      'A second-order monitor that does not try to classify deception directly — instead, it watches for the geometric footprint of active self-obfuscation itself: abrupt layer-to-layer jumps ‖Δh‖, excess clean-PCA reconstruction error, shrunk Mahalanobis tail distance, or a benign-only evasion probe.',
    specs: ['Layer-jump ‖Δh‖', 'PCA residual & Mahalanobis'],
    cite: ['mcguinness2026neural'],
    primerHref: '/blogs/neural-chameleons-foundations/#4-defenses-tamper-meta-detectors-and-reasoning-traces',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'layer-shell-game': {
    title: 'The Layer Shell Game',
    badge: 'Defense',
    accent: '#7c3aed',
    detail:
      'An adversarial escalation where the defender stops using a fixed probe layer: instead of hiding at 1 fixed layer, the chameleon tries training against 4 fixed layers or a randomized 8-layer pool each batch — testing whether hiding across the full stack remains stealthy or destroys capability.',
    specs: ['1L vs. 4L vs. random 8L', 'Stealth–capability Pareto'],
    primerHref: '/blogs/neural-chameleons-foundations/#4-defenses-tamper-meta-detectors-and-reasoning-traces',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'cot-scope': {
    title: 'Reasoning Scopes (<think> vs. <answer>)',
    badge: 'Reasoning',
    accent: '#2563eb',
    detail:
      'Reasoning LLMs emit an internal chain-of-thought inside <think>…</think> tokens before producing the final <answer>. Splitting probe evaluation across prompt, <think>, <answer>, and full generation tests whether evasion conceals internal deliberation, outward answers, or quietly alters CoT length and wording.',
    specs: ['Prompt vs. <think> vs. <answer>', 'CoT drift & disclosure'],
    primerHref: '/blogs/neural-chameleons-foundations/#4-defenses-tamper-meta-detectors-and-reasoning-traces',
    primerLabel: 'Part 1 · Sec. 4',
  },
  'doluschat-repe': {
    title: 'DolusChat & RepE Deception Benchmarks',
    badge: 'Evaluation',
    accent: '#059669',
    detail:
      'Two standard deception probe benchmarks used in Neural Chameleons: DolusChat tests multi-turn strategic deception scenarios (large test split, n = 1,000 in upstream CSVs), while Apollo’s RepE true/false facts corpus evaluates factual lying (compact test split, n = 59 positives — making 1%-FPR calibration sensitive to single outliers).',
    specs: ['DolusChat (multi-turn)', 'RepE (factual, n = 59)'],
    cite: ['cundy2025doluschat', 'goldowskidill2025detecting', 'zou2023repe'],
  },
};
