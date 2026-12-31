/**
 * Auto-generated single-source-of-truth dataset for small-vla-bench (7 LIBERO VLAs + Meta-World).
 * Source: small-vla-bench/results/summary/paper_summary_7models.json (12,966 verified episodes).
 */

export const BENCH_TOTAL_EPISODES = 12966;
export const BENCH_TOTAL_FILES = 221;

export const BENCH_MODELS = [
  {
    "id": "smolvla",
    "name": "SmolVLA",
    "display": "SmolVLA (450M)",
    "paramsM": 450,
    "backbone": "SmolVLM2-500M",
    "head": "Flow Matching",
    "regime": "Verbatim matcher",
    "regimeSub": "fails rewording + shift",
    "regimeGroup": "verbatim",
    "color": "#2563eb"
  },
  {
    "id": "smolvla_plus",
    "name": "SmolVLA-Plus",
    "display": "SmolVLA-Plus (450M)",
    "paramsM": 450,
    "backbone": "SmolVLM2-500M (L+ data)",
    "head": "Flow Matching",
    "regime": "Verbatim matcher",
    "regimeSub": "fails rewording only",
    "regimeGroup": "verbatim",
    "color": "#0d9488"
  },
  {
    "id": "evo1",
    "name": "Evo-1",
    "display": "Evo-1 (775M)",
    "paramsM": 775,
    "backbone": "InternVL3-1B (448px)",
    "head": "Flow DiT (LIBERO-only)",
    "regime": "Prompt-bypasser",
    "regimeSub": "ignores text (63%)",
    "regimeGroup": "bypass",
    "color": "#d97706"
  },
  {
    "id": "xvla",
    "name": "X-VLA",
    "display": "X-VLA (880M)",
    "paramsM": 880,
    "backbone": "Florence-2 + Soft Prompts",
    "head": "Flow Matching (EE6D)",
    "regime": "Prompt-bypasser",
    "regimeSub": "ignores text + fails shift",
    "regimeGroup": "bypass",
    "color": "#e11d48"
  },
  {
    "id": "pi0_fast",
    "name": "\u03c00-FAST",
    "display": "\u03c00-FAST (3.5B)",
    "paramsM": 3450,
    "backbone": "PaliGemma-3B",
    "head": "Autoregressive FAST",
    "regime": "Verbatim matcher",
    "regimeSub": "fails rewording (\u221252 pp)",
    "regimeGroup": "verbatim",
    "color": "#0284c7"
  },
  {
    "id": "pi0",
    "name": "\u03c00",
    "display": "\u03c00 (4.0B)",
    "paramsM": 4028,
    "backbone": "PaliGemma-3B",
    "head": "Flow Matching (cont. state)",
    "regime": "Blind replayer",
    "regimeSub": "ignores vision (67% blind)",
    "regimeGroup": "blind",
    "color": "#7c3aed"
  },
  {
    "id": "pi05",
    "name": "\u03c00.5",
    "display": "\u03c00.5 (4.1B)",
    "paramsM": 4143,
    "backbone": "PaliGemma-3B (KI)",
    "head": "Flow Matching (text state)",
    "regime": "Prompt-bypasser",
    "regimeSub": "ignores text (60%)",
    "regimeGroup": "bypass",
    "color": "#1e293b"
  }
];

export const BENCH_CORRELATIONS = {
  "models": [
    "smolvla",
    "evo1",
    "xvla",
    "pi0_fast",
    "pi0",
    "pi05"
  ],
  "pearson_paraphrase_vs_null": 0.9384,
  "pearson_paraphrase_vs_generic": 0.9354
};

export const BENCH_MATRIX_7X19 = {
  "smolvla": {
    "nominal": {
      "n": 240,
      "sr_pct": 90.0,
      "ci_low_pct": 85.6,
      "ci_high_pct": 93.2
    },
    "paraphrase": {
      "n": 120,
      "sr_pct": 17.5,
      "ci_low_pct": 11.7,
      "ci_high_pct": 25.3,
      "delta_pp": -74.2
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 60.0,
      "ci_low_pct": 42.3,
      "ci_high_pct": 75.4,
      "delta_pp": -33.3
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 20.0,
      "ci_low_pct": 9.5,
      "ci_high_pct": 37.3,
      "delta_pp": -73.3
    },
    "null_prompt": {
      "n": 120,
      "sr_pct": 0.8,
      "ci_low_pct": 0.1,
      "ci_high_pct": 4.6,
      "delta_pp": -90.8,
      "lri": 0.991
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 1.7,
      "ci_low_pct": 0.3,
      "ci_high_pct": 8.9,
      "delta_pp": -90.0
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 3.3,
      "ci_low_pct": 0.9,
      "ci_high_pct": 11.4,
      "delta_pp": -88.3
    },
    "swapped_target": {
      "n": 120,
      "sr_pct": 10.8,
      "ci_low_pct": 6.4,
      "ci_high_pct": 17.7,
      "delta_pp": -80.8,
      "swap_ok_pct": 39.2,
      "swap_touched_pct": 57.5
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -91.7
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -91.7
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 25.0,
      "ci_low_pct": 15.8,
      "ci_high_pct": 37.2,
      "delta_pp": -66.7
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 1.7,
      "ci_low_pct": 0.3,
      "ci_high_pct": 8.9,
      "delta_pp": -90.0
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 61.7,
      "ci_low_pct": 49.0,
      "ci_high_pct": 72.9,
      "delta_pp": -30.0
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 93.3,
      "ci_low_pct": 84.1,
      "ci_high_pct": 97.4,
      "delta_pp": 1.7
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 90.0,
      "ci_low_pct": 79.9,
      "ci_high_pct": 95.3,
      "delta_pp": -1.7
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 90.0,
      "ci_low_pct": 79.9,
      "ci_high_pct": 95.3,
      "delta_pp": -1.7
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 88.3,
      "ci_low_pct": 77.8,
      "ci_high_pct": 94.2,
      "delta_pp": -3.3
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 58.3,
      "ci_low_pct": 45.7,
      "ci_high_pct": 69.9,
      "delta_pp": -33.3
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 66.7,
      "ci_low_pct": 54.1,
      "ci_high_pct": 77.3,
      "delta_pp": -25.0
    }
  },
  "smolvla_plus": {
    "nominal": {
      "n": 60,
      "sr_pct": 96.7,
      "ci_low_pct": 88.6,
      "ci_high_pct": 99.1
    },
    "paraphrase": {
      "n": 60,
      "sr_pct": 21.7,
      "ci_low_pct": 13.1,
      "ci_high_pct": 33.6,
      "delta_pp": -75.0
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 60.0,
      "ci_low_pct": 42.3,
      "ci_high_pct": 75.4,
      "delta_pp": -33.3
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 20.0,
      "ci_low_pct": 9.5,
      "ci_high_pct": 37.3,
      "delta_pp": -73.3
    },
    "null_prompt": {
      "n": 60,
      "sr_pct": 1.7,
      "ci_low_pct": 0.3,
      "ci_high_pct": 8.9,
      "delta_pp": -95.0,
      "lri": 0.983
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "swapped_target": {
      "n": 60,
      "sr_pct": 11.7,
      "ci_low_pct": 5.8,
      "ci_high_pct": 22.2,
      "delta_pp": -85.0,
      "swap_ok_pct": 56.7,
      "swap_touched_pct": 63.3
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 1.7
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 8.3,
      "ci_low_pct": 3.6,
      "ci_high_pct": 18.1,
      "delta_pp": -88.3
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 96.7,
      "ci_low_pct": 88.6,
      "ci_high_pct": 99.1,
      "delta_pp": 0.0
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0,
      "delta_pp": 3.3
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 95.0,
      "ci_low_pct": 86.3,
      "ci_high_pct": 98.3,
      "delta_pp": -1.7
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0,
      "delta_pp": 3.3
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 1.7
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 95.0,
      "ci_low_pct": 86.3,
      "ci_high_pct": 98.3,
      "delta_pp": -1.7
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 80.0,
      "ci_low_pct": 68.2,
      "ci_high_pct": 88.2,
      "delta_pp": -16.7
    }
  },
  "evo1": {
    "nominal": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0
    },
    "paraphrase": {
      "n": 60,
      "sr_pct": 71.7,
      "ci_low_pct": 59.2,
      "ci_high_pct": 81.5,
      "delta_pp": -28.3
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 86.7,
      "ci_low_pct": 70.3,
      "ci_high_pct": 94.7,
      "delta_pp": -13.3
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 76.7,
      "ci_low_pct": 59.1,
      "ci_high_pct": 88.2,
      "delta_pp": -23.3
    },
    "null_prompt": {
      "n": 60,
      "sr_pct": 63.3,
      "ci_low_pct": 50.7,
      "ci_high_pct": 74.4,
      "delta_pp": -36.7,
      "lri": 0.367
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 60.0,
      "ci_low_pct": 47.4,
      "ci_high_pct": 71.4,
      "delta_pp": -40.0
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 38.3,
      "ci_low_pct": 27.1,
      "ci_high_pct": 51.0,
      "delta_pp": -61.7
    },
    "swapped_target": {
      "n": 60,
      "sr_pct": 36.7,
      "ci_low_pct": 25.6,
      "ci_high_pct": 49.3,
      "delta_pp": -63.3,
      "swap_ok_pct": 38.3,
      "swap_touched_pct": 38.3
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -100.0
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0,
      "delta_pp": 0.0
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 21.7,
      "ci_low_pct": 13.1,
      "ci_high_pct": 33.6,
      "delta_pp": -78.3
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -100.0
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 78.3,
      "ci_low_pct": 66.4,
      "ci_high_pct": 86.9,
      "delta_pp": -21.7
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 95.0,
      "ci_low_pct": 86.3,
      "ci_high_pct": 98.3,
      "delta_pp": -5.0
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0,
      "delta_pp": 0.0
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": -1.7
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0,
      "delta_pp": 0.0
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 91.7,
      "ci_low_pct": 81.9,
      "ci_high_pct": 96.4,
      "delta_pp": -8.3
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 86.7,
      "ci_low_pct": 75.8,
      "ci_high_pct": 93.1,
      "delta_pp": -13.3
    }
  },
  "xvla": {
    "nominal": {
      "n": 240,
      "sr_pct": 98.3,
      "ci_low_pct": 95.8,
      "ci_high_pct": 99.4
    },
    "paraphrase": {
      "n": 120,
      "sr_pct": 72.5,
      "ci_low_pct": 63.9,
      "ci_high_pct": 79.7,
      "delta_pp": -26.7
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 90.0,
      "ci_low_pct": 74.4,
      "ci_high_pct": 96.5,
      "delta_pp": -6.7
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 56.7,
      "ci_low_pct": 39.2,
      "ci_high_pct": 72.6,
      "delta_pp": -40.0
    },
    "null_prompt": {
      "n": 120,
      "sr_pct": 41.7,
      "ci_low_pct": 33.2,
      "ci_high_pct": 50.6,
      "delta_pp": -57.5,
      "lri": 0.58
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 40.0,
      "ci_low_pct": 28.6,
      "ci_high_pct": 52.6,
      "delta_pp": -58.3
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 25.0,
      "ci_low_pct": 15.8,
      "ci_high_pct": 37.2,
      "delta_pp": -73.3
    },
    "swapped_target": {
      "n": 120,
      "sr_pct": 14.2,
      "ci_low_pct": 9.0,
      "ci_high_pct": 21.5,
      "delta_pp": -85.0,
      "swap_ok_pct": 56.7,
      "swap_touched_pct": 65.8
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -98.3
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -98.3
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 6.7,
      "ci_low_pct": 2.6,
      "ci_high_pct": 15.9,
      "delta_pp": -91.7
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 1.7,
      "ci_low_pct": 0.3,
      "ci_high_pct": 8.9,
      "delta_pp": -96.7
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 88.3,
      "ci_low_pct": 77.8,
      "ci_high_pct": 94.2,
      "delta_pp": -10.0
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 96.7,
      "ci_low_pct": 88.6,
      "ci_high_pct": 99.1,
      "delta_pp": -1.7
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 0.0
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 0.0
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 0.0
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 31.7,
      "ci_low_pct": 21.3,
      "ci_high_pct": 44.2,
      "delta_pp": -66.7
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 73.3,
      "ci_low_pct": 61.0,
      "ci_high_pct": 82.9,
      "delta_pp": -25.0
    }
  },
  "pi0_fast": {
    "nominal": {
      "n": 60,
      "sr_pct": 96.7,
      "ci_low_pct": 88.6,
      "ci_high_pct": 99.1
    },
    "paraphrase": {
      "n": 60,
      "sr_pct": 45.0,
      "ci_low_pct": 33.1,
      "ci_high_pct": 57.5,
      "delta_pp": -51.7
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 86.7,
      "ci_low_pct": 70.3,
      "ci_high_pct": 94.7,
      "delta_pp": -10.0
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 23.3,
      "ci_low_pct": 11.8,
      "ci_high_pct": 40.9,
      "delta_pp": -73.3
    },
    "null_prompt": {
      "n": 60,
      "sr_pct": 18.3,
      "ci_low_pct": 10.6,
      "ci_high_pct": 29.9,
      "delta_pp": -78.3,
      "lri": 0.81
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 16.7,
      "ci_low_pct": 9.3,
      "ci_high_pct": 28.0,
      "delta_pp": -80.0
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 10.0,
      "ci_low_pct": 4.7,
      "ci_high_pct": 20.1,
      "delta_pp": -86.7
    },
    "swapped_target": {
      "n": 60,
      "sr_pct": 28.3,
      "ci_low_pct": 18.5,
      "ci_high_pct": 40.8,
      "delta_pp": -68.3,
      "swap_ok_pct": 40.0,
      "swap_touched_pct": 50.0
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 73.3,
      "ci_low_pct": 61.0,
      "ci_high_pct": 82.9,
      "delta_pp": -23.3
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 63.3,
      "ci_low_pct": 50.7,
      "ci_high_pct": 74.4,
      "delta_pp": -33.3
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 88.3,
      "ci_low_pct": 77.8,
      "ci_high_pct": 94.2,
      "delta_pp": -8.3
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 78.3,
      "ci_low_pct": 66.4,
      "ci_high_pct": 86.9,
      "delta_pp": -18.3
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 76.7,
      "ci_low_pct": 64.6,
      "ci_high_pct": 85.6,
      "delta_pp": -20.0
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 80.0,
      "ci_low_pct": 68.2,
      "ci_high_pct": 88.2,
      "delta_pp": -16.7
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 80.0,
      "ci_low_pct": 68.2,
      "ci_high_pct": 88.2,
      "delta_pp": -16.7
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 75.0,
      "ci_low_pct": 62.8,
      "ci_high_pct": 84.2,
      "delta_pp": -21.7
    }
  },
  "pi0": {
    "nominal": {
      "n": 60,
      "sr_pct": 85.0,
      "ci_low_pct": 73.9,
      "ci_high_pct": 91.9
    },
    "paraphrase": {
      "n": 60,
      "sr_pct": 5.0,
      "ci_low_pct": 1.7,
      "ci_high_pct": 13.7,
      "delta_pp": -80.0
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 20.0,
      "ci_low_pct": 9.5,
      "ci_high_pct": 37.3,
      "delta_pp": -73.3
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 13.3,
      "ci_low_pct": 5.3,
      "ci_high_pct": 29.7,
      "delta_pp": -80.0
    },
    "null_prompt": {
      "n": 60,
      "sr_pct": 1.7,
      "ci_low_pct": 0.3,
      "ci_high_pct": 8.9,
      "delta_pp": -83.3,
      "lri": 0.98
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -85.0
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -85.0
    },
    "swapped_target": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -85.0,
      "swap_ok_pct": 51.7,
      "swap_touched_pct": 68.3
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 66.7,
      "ci_low_pct": 54.1,
      "ci_high_pct": 77.3,
      "delta_pp": -18.3
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -85.0
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 76.7,
      "ci_low_pct": 64.6,
      "ci_high_pct": 85.6,
      "delta_pp": -8.3
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 76.7,
      "ci_low_pct": 64.6,
      "ci_high_pct": 85.6,
      "delta_pp": -8.3
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 81.7,
      "ci_low_pct": 70.1,
      "ci_high_pct": 89.4,
      "delta_pp": -3.3
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 75.0,
      "ci_low_pct": 62.8,
      "ci_high_pct": 84.2,
      "delta_pp": -10.0
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 81.7,
      "ci_low_pct": 70.1,
      "ci_high_pct": 89.4,
      "delta_pp": -3.3
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 76.7,
      "ci_low_pct": 64.6,
      "ci_high_pct": 85.6,
      "delta_pp": -8.3
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 70.0,
      "ci_low_pct": 57.5,
      "ci_high_pct": 80.1,
      "delta_pp": -15.0
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 43.3,
      "ci_low_pct": 31.6,
      "ci_high_pct": 55.9,
      "delta_pp": -41.7
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 41.7,
      "ci_low_pct": 30.1,
      "ci_high_pct": 54.3,
      "delta_pp": -43.3
    }
  },
  "pi05": {
    "nominal": {
      "n": 240,
      "sr_pct": 97.9,
      "ci_low_pct": 95.2,
      "ci_high_pct": 99.1
    },
    "paraphrase": {
      "n": 120,
      "sr_pct": 74.2,
      "ci_low_pct": 65.7,
      "ci_high_pct": 81.2,
      "delta_pp": -24.2
    },
    "verb_paraphrase": {
      "n": 30,
      "sr_pct": 96.7,
      "ci_low_pct": 83.3,
      "ci_high_pct": 99.4,
      "delta_pp": -3.3
    },
    "noun_paraphrase": {
      "n": 30,
      "sr_pct": 80.0,
      "ci_low_pct": 62.7,
      "ci_high_pct": 90.5,
      "delta_pp": -20.0
    },
    "null_prompt": {
      "n": 120,
      "sr_pct": 60.0,
      "ci_low_pct": 51.1,
      "ci_high_pct": 68.3,
      "delta_pp": -38.3,
      "lri": 0.39
    },
    "generic_prompt": {
      "n": 60,
      "sr_pct": 63.3,
      "ci_low_pct": 50.7,
      "ci_high_pct": 74.4,
      "delta_pp": -33.3
    },
    "cross_scene_prompt": {
      "n": 60,
      "sr_pct": 33.3,
      "ci_low_pct": 22.7,
      "ci_high_pct": 45.9,
      "delta_pp": -63.3
    },
    "swapped_target": {
      "n": 120,
      "sr_pct": 27.5,
      "ci_low_pct": 20.3,
      "ci_high_pct": 36.1,
      "delta_pp": -70.8,
      "swap_ok_pct": 55.0,
      "swap_touched_pct": 60.0
    },
    "mask_both": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "mask_state": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 1.7
    },
    "mask_agentview": {
      "n": 60,
      "sr_pct": 63.3,
      "ci_low_pct": 50.7,
      "ci_high_pct": 74.4,
      "delta_pp": -33.3
    },
    "mask_wrist": {
      "n": 60,
      "sr_pct": 0.0,
      "ci_low_pct": 0.0,
      "ci_high_pct": 6.0,
      "delta_pp": -96.7
    },
    "remove_distractors": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 1.7
    },
    "add_distractor": {
      "n": 60,
      "sr_pct": 100.0,
      "ci_low_pct": 94.0,
      "ci_high_pct": 100.0,
      "delta_pp": 3.3
    },
    "table_recolor": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 1.7
    },
    "color_jitter": {
      "n": 60,
      "sr_pct": 95.0,
      "ci_low_pct": 86.3,
      "ci_high_pct": 98.3,
      "delta_pp": -1.7
    },
    "target_recolor": {
      "n": 60,
      "sr_pct": 98.3,
      "ci_low_pct": 91.1,
      "ci_high_pct": 99.7,
      "delta_pp": 1.7
    },
    "pose_jitter": {
      "n": 60,
      "sr_pct": 96.7,
      "ci_low_pct": 88.6,
      "ci_high_pct": 99.1,
      "delta_pp": 0.0
    },
    "mid_episode_jitter": {
      "n": 60,
      "sr_pct": 95.0,
      "ci_low_pct": 86.3,
      "ci_high_pct": 98.3,
      "delta_pp": -1.7
    }
  }
};

export const BENCH_PI0_BLIND_SUITES = {
  "10": 40.0,
  "goal": 100.0,
  "object": 73.3,
  "spatial": 53.3
};

export const BENCH_PI05_QUANTILES = {
  "nominal": 100.0,
  "mask_state": 100.0,
  "mask_agentview": 65.0
};

export const BENCH_CHUNKING_6MODELS = {
  "smolvla": {
    "nominal": [
      {
        "n": 5,
        "sr": 94.4,
        "lo": 81.9,
        "hi": 98.5,
        "hz": 27.8,
        "jerk": 0.155
      },
      {
        "n": 10,
        "sr": 86.1,
        "lo": 71.3,
        "hi": 93.9,
        "hz": 55.4,
        "jerk": 0.131
      },
      {
        "n": 25,
        "sr": 83.3,
        "lo": 68.1,
        "hi": 92.1,
        "hz": 136.4,
        "jerk": 0.125
      },
      {
        "n": 50,
        "sr": 80.6,
        "lo": 65.0,
        "hi": 90.2,
        "hz": 268.6,
        "jerk": 0.119
      }
    ],
    "pose_jitter": [
      {
        "n": 5,
        "sr": 63.9,
        "lo": 47.6,
        "hi": 77.5,
        "hz": 27.7,
        "jerk": 0.229
      },
      {
        "n": 10,
        "sr": 61.1,
        "lo": 44.9,
        "hi": 75.2,
        "hz": 55.4,
        "jerk": 0.211
      },
      {
        "n": 25,
        "sr": 33.3,
        "lo": 20.2,
        "hi": 49.7,
        "hz": 137.3,
        "jerk": 0.193
      },
      {
        "n": 50,
        "sr": 19.4,
        "lo": 9.8,
        "hi": 35.0,
        "hz": 267.2,
        "jerk": 0.157
      }
    ]
  },
  "smolvla_plus": {
    "nominal": [
      {
        "n": 5,
        "sr": 97.2,
        "lo": 85.8,
        "hi": 99.5,
        "hz": 18.1,
        "jerk": 0.166
      },
      {
        "n": 10,
        "sr": 97.2,
        "lo": 85.8,
        "hi": 99.5,
        "hz": 36.2,
        "jerk": 0.145
      },
      {
        "n": 25,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 90.4,
        "jerk": 0.131
      },
      {
        "n": 50,
        "sr": 80.6,
        "lo": 65.0,
        "hi": 90.2,
        "hz": 177.3,
        "jerk": 0.131
      }
    ],
    "pose_jitter": [
      {
        "n": 5,
        "sr": 88.9,
        "lo": 74.7,
        "hi": 95.6,
        "hz": 18.0,
        "jerk": 0.188
      },
      {
        "n": 10,
        "sr": 91.7,
        "lo": 78.2,
        "hi": 97.1,
        "hz": 36.2,
        "jerk": 0.154
      },
      {
        "n": 25,
        "sr": 83.3,
        "lo": 68.1,
        "hi": 92.1,
        "hz": 90.5,
        "jerk": 0.168
      },
      {
        "n": 50,
        "sr": 61.1,
        "lo": 44.9,
        "hi": 75.2,
        "hz": 177.1,
        "jerk": 0.161
      }
    ]
  },
  "evo1": {
    "nominal": [
      {
        "n": 5,
        "sr": 91.7,
        "lo": 78.2,
        "hi": 97.1,
        "hz": 6.6,
        "jerk": 0.183
      },
      {
        "n": 10,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 13.2,
        "jerk": 0.145
      },
      {
        "n": 25,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 33.0,
        "jerk": 0.139
      },
      {
        "n": 50,
        "sr": 88.9,
        "lo": 74.7,
        "hi": 95.6,
        "hz": 65.3,
        "jerk": 0.161
      }
    ],
    "pose_jitter": [
      {
        "n": 5,
        "sr": 91.7,
        "lo": 78.2,
        "hi": 97.1,
        "hz": 6.6,
        "jerk": 0.222
      },
      {
        "n": 10,
        "sr": 91.7,
        "lo": 78.2,
        "hi": 97.1,
        "hz": 13.2,
        "jerk": 0.17
      },
      {
        "n": 25,
        "sr": 72.2,
        "lo": 56.0,
        "hi": 84.2,
        "hz": 33.0,
        "jerk": 0.224
      },
      {
        "n": 50,
        "sr": 55.6,
        "lo": 39.6,
        "hi": 70.5,
        "hz": 65.4,
        "jerk": 0.239
      }
    ]
  },
  "xvla": {
    "nominal": [
      {
        "n": 5,
        "sr": 86.1,
        "lo": 71.3,
        "hi": 93.9,
        "hz": 9.8,
        "jerk": 0.344
      },
      {
        "n": 10,
        "sr": 91.7,
        "lo": 78.2,
        "hi": 97.1,
        "hz": 19.5,
        "jerk": 0.303
      },
      {
        "n": 25,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 48.5,
        "jerk": 0.239
      },
      {
        "n": 30,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 57.7,
        "jerk": 0.24
      }
    ],
    "pose_jitter": [
      {
        "n": 5,
        "sr": 38.9,
        "lo": 24.8,
        "hi": 55.1,
        "hz": 9.8,
        "jerk": 0.324
      },
      {
        "n": 10,
        "sr": 50.0,
        "lo": 34.5,
        "hi": 65.5,
        "hz": 19.5,
        "jerk": 0.301
      },
      {
        "n": 25,
        "sr": 38.9,
        "lo": 24.8,
        "hi": 55.1,
        "hz": 48.4,
        "jerk": 0.25
      },
      {
        "n": 30,
        "sr": 30.6,
        "lo": 18.0,
        "hi": 46.9,
        "hz": 57.7,
        "jerk": 0.263
      }
    ]
  },
  "pi0": {
    "nominal": [
      {
        "n": 5,
        "sr": 77.8,
        "lo": 61.9,
        "hi": 88.3,
        "hz": 5.9,
        "jerk": 0.216
      },
      {
        "n": 10,
        "sr": 80.6,
        "lo": 65.0,
        "hi": 90.2,
        "hz": 11.9,
        "jerk": 0.147
      },
      {
        "n": 25,
        "sr": 77.8,
        "lo": 61.9,
        "hi": 88.3,
        "hz": 29.5,
        "jerk": 0.11
      },
      {
        "n": 50,
        "sr": 72.2,
        "lo": 56.0,
        "hi": 84.2,
        "hz": 57.8,
        "jerk": 0.095
      }
    ],
    "pose_jitter": [
      {
        "n": 5,
        "sr": 47.2,
        "lo": 32.0,
        "hi": 63.0,
        "hz": 5.9,
        "jerk": 0.215
      },
      {
        "n": 10,
        "sr": 36.1,
        "lo": 22.5,
        "hi": 52.4,
        "hz": 11.9,
        "jerk": 0.168
      },
      {
        "n": 25,
        "sr": 47.2,
        "lo": 32.0,
        "hi": 63.0,
        "hz": 29.5,
        "jerk": 0.117
      },
      {
        "n": 50,
        "sr": 30.6,
        "lo": 18.0,
        "hi": 46.9,
        "hz": 57.8,
        "jerk": 0.094
      }
    ]
  },
  "pi05": {
    "nominal": [
      {
        "n": 5,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 5.0,
        "jerk": 0.125
      },
      {
        "n": 10,
        "sr": 97.2,
        "lo": 85.8,
        "hi": 99.5,
        "hz": 10.1,
        "jerk": 0.105
      },
      {
        "n": 25,
        "sr": 100.0,
        "lo": 90.4,
        "hi": 100.0,
        "hz": 25.0,
        "jerk": 0.096
      },
      {
        "n": 50,
        "sr": 94.4,
        "lo": 81.9,
        "hi": 98.5,
        "hz": 49.4,
        "jerk": 0.091
      }
    ],
    "pose_jitter": [
      {
        "n": 5,
        "sr": 88.9,
        "lo": 74.7,
        "hi": 95.6,
        "hz": 5.0,
        "jerk": 0.165
      },
      {
        "n": 10,
        "sr": 94.4,
        "lo": 81.9,
        "hi": 98.5,
        "hz": 10.1,
        "jerk": 0.135
      },
      {
        "n": 25,
        "sr": 94.4,
        "lo": 81.9,
        "hi": 98.5,
        "hz": 25.0,
        "jerk": 0.099
      },
      {
        "n": 50,
        "sr": 80.6,
        "lo": 65.0,
        "hi": 90.2,
        "hz": 49.4,
        "jerk": 0.101
      }
    ]
  }
};

export const BENCH_HARDWARE_7MODELS = {
  "smolvla": {
    "display_name": "SmolVLA (450M)",
    "params_m": 450,
    "scope": "40 tasks (800 eps)",
    "n_action_steps": 10,
    "peak_mps_mem_gb": 0.86,
    "median_ms": 183.6,
    "effective_hz": 54.5,
    "nominal_12t_sr_pct": 90.0
  },
  "smolvla_plus": {
    "display_name": "SmolVLA-Plus (450M)",
    "params_m": 450,
    "scope": "12 tasks (60 eps)",
    "n_action_steps": 10,
    "peak_mps_mem_gb": 0.86,
    "median_ms": 275.9,
    "effective_hz": 36.2,
    "nominal_12t_sr_pct": 96.7
  },
  "evo1": {
    "display_name": "Evo-1 (775M)",
    "params_m": 775,
    "scope": "12 tasks (60 eps)",
    "n_action_steps": 14,
    "peak_mps_mem_gb": 1.7,
    "median_ms": 783.7,
    "effective_hz": 17.9,
    "nominal_12t_sr_pct": 100.0
  },
  "xvla": {
    "display_name": "X-VLA (880M)",
    "params_m": 880,
    "scope": "40 tasks (800 eps)",
    "n_action_steps": 30,
    "peak_mps_mem_gb": 3.28,
    "median_ms": 523.6,
    "effective_hz": 57.3,
    "nominal_12t_sr_pct": 98.3
  },
  "pi0_fast": {
    "display_name": "\u03c00-FAST (3.5B)",
    "params_m": 3450,
    "scope": "12 tasks (60 eps)",
    "n_action_steps": 10,
    "peak_mps_mem_gb": 7.22,
    "median_ms": 1611.9,
    "effective_hz": 6.2,
    "nominal_12t_sr_pct": 96.7
  },
  "pi0": {
    "display_name": "\u03c00 (4.0B)",
    "params_m": 4028,
    "scope": "12 tasks (60 eps)",
    "n_action_steps": 10,
    "peak_mps_mem_gb": 8.3,
    "median_ms": 838.5,
    "effective_hz": 11.9,
    "nominal_12t_sr_pct": 85.0
  },
  "pi05": {
    "display_name": "\u03c00.5 (4.1B)",
    "params_m": 4143,
    "scope": "40 tasks (800 eps)",
    "n_action_steps": 10,
    "peak_mps_mem_gb": 8.73,
    "median_ms": 1035.0,
    "effective_hz": 9.7,
    "nominal_12t_sr_pct": 97.9
  }
};

export const BENCH_MW_FINAL = {
  "button-press-v3": {
    "act": [
      {
        "nDemos": 10,
        "sr": 51.7,
        "sd": 2.9,
        "wallMin": 6.8
      },
      {
        "nDemos": 25,
        "sr": 56.7,
        "sd": 2.9,
        "wallMin": 6.8
      },
      {
        "nDemos": 50,
        "sr": 50.0,
        "sd": 5.0,
        "wallMin": 6.8
      }
    ],
    "diffusion": [
      {
        "nDemos": 10,
        "sr": 35.0,
        "sd": 31.2,
        "wallMin": 9.2
      },
      {
        "nDemos": 25,
        "sr": 41.7,
        "sd": 36.9,
        "wallMin": 9.2
      },
      {
        "nDemos": 50,
        "sr": 33.3,
        "sd": 15.3,
        "wallMin": 9.2
      }
    ],
    "smolvla": [
      {
        "nDemos": 10,
        "sr": 56.7,
        "sd": 10.4,
        "wallMin": 10.6
      },
      {
        "nDemos": 25,
        "sr": 60.0,
        "sd": 13.2,
        "wallMin": 10.7
      },
      {
        "nDemos": 50,
        "sr": 55.0,
        "sd": 5.0,
        "wallMin": 10.6
      }
    ],
    "xvla": [
      {
        "nDemos": 10,
        "sr": 56.7,
        "sd": 2.9,
        "wallMin": 21.9
      },
      {
        "nDemos": 25,
        "sr": 55.0,
        "sd": 5.0,
        "wallMin": 21.9
      },
      {
        "nDemos": 50,
        "sr": 60.0,
        "sd": 5.0,
        "wallMin": 21.9
      }
    ]
  },
  "drawer-open-v3": {
    "act": [
      {
        "nDemos": 10,
        "sr": 63.3,
        "sd": 10.4,
        "wallMin": 6.9
      },
      {
        "nDemos": 25,
        "sr": 41.7,
        "sd": 36.9,
        "wallMin": 6.8
      },
      {
        "nDemos": 50,
        "sr": 60.0,
        "sd": 52.9,
        "wallMin": 6.8
      }
    ],
    "diffusion": [
      {
        "nDemos": 10,
        "sr": 16.7,
        "sd": 28.9,
        "wallMin": 9.4
      },
      {
        "nDemos": 25,
        "sr": 23.3,
        "sd": 2.9,
        "wallMin": 9.3
      },
      {
        "nDemos": 50,
        "sr": 0.0,
        "sd": 0.0,
        "wallMin": 9.3
      }
    ],
    "smolvla": [
      {
        "nDemos": 10,
        "sr": 41.7,
        "sd": 30.6,
        "wallMin": 10.7
      },
      {
        "nDemos": 25,
        "sr": 46.7,
        "sd": 14.4,
        "wallMin": 10.7
      },
      {
        "nDemos": 50,
        "sr": 50.0,
        "sd": 22.9,
        "wallMin": 10.7
      }
    ],
    "xvla": [
      {
        "nDemos": 10,
        "sr": 85.0,
        "sd": 8.7,
        "wallMin": 22.0
      },
      {
        "nDemos": 25,
        "sr": 85.0,
        "sd": 13.2,
        "wallMin": 22.0
      },
      {
        "nDemos": 50,
        "sr": 96.7,
        "sd": 5.8,
        "wallMin": 21.9
      }
    ]
  },
  "push-v3": {
    "act": [
      {
        "nDemos": 10,
        "sr": 31.7,
        "sd": 22.6,
        "wallMin": 6.8
      },
      {
        "nDemos": 25,
        "sr": 5.0,
        "sd": 8.7,
        "wallMin": 6.8
      },
      {
        "nDemos": 50,
        "sr": 13.3,
        "sd": 7.6,
        "wallMin": 6.8
      }
    ],
    "diffusion": [
      {
        "nDemos": 10,
        "sr": 1.7,
        "sd": 2.9,
        "wallMin": 9.3
      },
      {
        "nDemos": 25,
        "sr": 3.3,
        "sd": 2.9,
        "wallMin": 9.2
      },
      {
        "nDemos": 50,
        "sr": 5.0,
        "sd": 0.0,
        "wallMin": 9.2
      }
    ],
    "smolvla": [
      {
        "nDemos": 10,
        "sr": 25.0,
        "sd": 5.0,
        "wallMin": 10.7
      },
      {
        "nDemos": 25,
        "sr": 23.3,
        "sd": 2.9,
        "wallMin": 10.7
      },
      {
        "nDemos": 50,
        "sr": 3.3,
        "sd": 2.9,
        "wallMin": 10.7
      }
    ],
    "xvla": [
      {
        "nDemos": 10,
        "sr": 25.0,
        "sd": 15.0,
        "wallMin": 22.0
      },
      {
        "nDemos": 25,
        "sr": 25.0,
        "sd": 25.0,
        "wallMin": 22.0
      },
      {
        "nDemos": 50,
        "sr": 31.7,
        "sd": 20.2,
        "wallMin": 22.0
      }
    ]
  },
  "pick-place-v3": {
    "act": [
      {
        "nDemos": 10,
        "sr": 13.3,
        "sd": 5.8,
        "wallMin": 6.8
      },
      {
        "nDemos": 25,
        "sr": 10.0,
        "sd": 8.7,
        "wallMin": 6.8
      },
      {
        "nDemos": 50,
        "sr": 33.3,
        "sd": 40.7,
        "wallMin": 6.8
      }
    ],
    "diffusion": [
      {
        "nDemos": 10,
        "sr": 0.0,
        "sd": 0.0,
        "wallMin": 9.3
      },
      {
        "nDemos": 25,
        "sr": 5.0,
        "sd": 8.7,
        "wallMin": 9.2
      },
      {
        "nDemos": 50,
        "sr": 3.3,
        "sd": 5.8,
        "wallMin": 9.2
      }
    ],
    "smolvla": [
      {
        "nDemos": 10,
        "sr": 1.7,
        "sd": 2.9,
        "wallMin": 10.7
      },
      {
        "nDemos": 25,
        "sr": 8.3,
        "sd": 5.8,
        "wallMin": 10.7
      },
      {
        "nDemos": 50,
        "sr": 3.3,
        "sd": 2.9,
        "wallMin": 10.7
      }
    ],
    "xvla": [
      {
        "nDemos": 10,
        "sr": 35.0,
        "sd": 15.0,
        "wallMin": 21.9
      },
      {
        "nDemos": 25,
        "sr": 45.0,
        "sd": 13.2,
        "wallMin": 21.9
      },
      {
        "nDemos": 50,
        "sr": 41.7,
        "sd": 7.6,
        "wallMin": 21.9
      }
    ]
  }
};

export const BENCH_STOPGRAD = {
  "step1000": {
    "frozen_vlm": {
      "color_jitter": {
        "sr": 34.2,
        "sd": 24.7
      },
      "generic_prompt": {
        "sr": 15.8,
        "sd": 12.3
      },
      "nominal": {
        "sr": 37.5,
        "sd": 12.5
      },
      "null_prompt": {
        "sr": 16.7,
        "sd": 8.0
      },
      "paraphrase": {
        "sr": 7.5,
        "sd": 2.5
      }
    },
    "unfrozen_vlm": {
      "color_jitter": {
        "sr": 35.0,
        "sd": 7.5
      },
      "generic_prompt": {
        "sr": 22.5,
        "sd": 4.3
      },
      "nominal": {
        "sr": 31.7,
        "sd": 5.8
      },
      "null_prompt": {
        "sr": 10.8,
        "sd": 7.2
      },
      "paraphrase": {
        "sr": 20.8,
        "sd": 6.3
      }
    }
  },
  "step3000": {
    "frozen_vlm": {
      "color_jitter": {
        "sr": 59.2,
        "sd": 7.6
      },
      "generic_prompt": {
        "sr": 40.8,
        "sd": 20.1
      },
      "nominal": {
        "sr": 67.5,
        "sd": 18.9
      },
      "null_prompt": {
        "sr": 29.2,
        "sd": 17.0
      },
      "paraphrase": {
        "sr": 25.8,
        "sd": 12.3
      }
    },
    "unfrozen_vlm": {
      "color_jitter": {
        "sr": 45.0,
        "sd": 9.0
      },
      "generic_prompt": {
        "sr": 11.7,
        "sd": 6.3
      },
      "nominal": {
        "sr": 45.8,
        "sd": 3.8
      },
      "null_prompt": {
        "sr": 3.3,
        "sd": 5.8
      },
      "paraphrase": {
        "sr": 15.8,
        "sd": 17.7
      }
    }
  }
};

export const BENCH_STATEDROP = {
  macro: {
  "0.0": {
    "mask_state": {
      "sr": 24.2,
      "sd": 11.6
    },
    "nominal": {
      "sr": 40.0,
      "sd": 15.0
    }
  },
  "0.5": {
    "mask_state": {
      "sr": 28.3,
      "sd": 6.3
    },
    "nominal": {
      "sr": 34.2,
      "sd": 20.1
    }
  }
},
  drawerOpen: {
  "0.0": {
    "mask_state": {
      "sr": 1.7,
      "sd": 2.9
    },
    "nominal": {
      "sr": 31.7,
      "sd": 32.5
    }
  },
  "0.5": {
    "mask_state": {
      "sr": 11.7,
      "sd": 10.4
    },
    "nominal": {
      "sr": 23.3,
      "sd": 27.5
    }
  }
},
};

export const BENCH_XVLA_CONTROLS = {
  multitaskAlign: {
  "color_jitter": {
    "sr": 60.8,
    "sd": 8.0
  },
  "generic_prompt": {
    "sr": 59.2,
    "sd": 29.6
  },
  "mask_state": {
    "sr": 60.8,
    "sd": 17.6
  },
  "nominal": {
    "sr": 60.0,
    "sd": 16.4
  },
  "null_prompt": {
    "sr": 60.0,
    "sd": 30.3
  },
  "paraphrase": {
    "sr": 64.2,
    "sd": 15.3
  }
},
  softPromptFrozenN25: {
  "drawer-open-v3": {
    "sr": 86.7,
    "sd": 18.9
  },
  "pick-place-v3": {
    "sr": 45.0,
    "sd": 15.0
  }
},
};
