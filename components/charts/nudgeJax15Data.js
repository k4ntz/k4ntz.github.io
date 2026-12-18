// Auto-generated from verified 3-seed pure-JAX NUDGE + SCoBots + BlendRL JAXAtari benchmark runs
// Covers ALL 15 JAXAtari-15 games + 4 additional original-paper Atari games (Asterix, Bowling, Boxing, Donkey Kong) = 19 games
// Source code: k4ntz/JAXtari scripts/nudge_jax15/ (Apple M4 Pro CPU, frame_skip=4)

export const NUDGE_JAX15_ORDER = ["asterix", "asteroids", "beamrider", "bowling", "boxing", "breakout", "donkeykong", "enduro", "freeway", "frostbite", "gravitar", "kangaroo", "montezumarevenge", "mspacman", "phoenix", "pong", "seaquest", "skiing", "tennis"];

export const NUDGE_JAX15_DATA = {
  "asterix": {
    "id": "asterix",
    "name": "Asterix",
    "cat": "Paper Atari",
    "isJax15": false,
    "nClauses": 11,
    "framesM": 2.46,
    "secPerSeed": 12.8,
    "fps": 191919,
    "random": 66.67,
    "classic": 3271.88,
    "neuralMean": 201.67,
    "neuralStd": 27.34,
    "nudgeMean": 1633.33,
    "nudgeStd": 1389.98,
    "refOc": null,
    "refPixel": null,
    "refOcatari": 6259.0,
    "stepsK": [
      0,
      311,
      623,
      918,
      1229,
      1540,
      1835,
      2146,
      2458
    ],
    "nudgeCurve": [
      836.67,
      2255.0,
      901.67,
      1591.67,
      675.0,
      1323.33,
      1205.0,
      1305.0,
      1133.33
    ],
    "nudgeCurveStd": [
      136.95,
      1292.41,
      209.81,
      817.42,
      316.33,
      487.35,
      654.68,
      706.13,
      424.11
    ],
    "neuralCurve": [
      36.67,
      101.67,
      120.0,
      180.0,
      208.33,
      186.67,
      205.0,
      201.67,
      210.0
    ],
    "neuralCurveStd": [
      25.93,
      8.5,
      17.8,
      21.6,
      11.79,
      18.86,
      0.0,
      2.36,
      7.07
    ],
    "clauses": [
      {
        "head": "down_bonus_right(X)",
        "w": 0.846,
        "text": "down_bonus_right(X) :- on_right(O2,O1), bonus(O2), below_row(O2,O1), closeby(O2,O1), safe_below(O1)."
      },
      {
        "head": "right_bonus(X)",
        "w": 0.819,
        "text": "right_bonus(X) :- on_right(O2,O1), bonus(O2), same_row(O2,O1), no_enemy_right(O1)."
      },
      {
        "head": "left_bonus(X)",
        "w": 0.731,
        "text": "left_bonus(X) :- on_left(O2,O1), bonus(O2), same_row(O2,O1), no_enemy_left(O1)."
      },
      {
        "head": "down_bonus_left(X)",
        "w": 0.632,
        "text": "down_bonus_left(X) :- on_left(O2,O1), bonus(O2), below_row(O2,O1), closeby(O2,O1), safe_below(O1)."
      },
      {
        "head": "up_dodge_right(X)",
        "w": 0.617,
        "text": "up_dodge_right(X) :- on_right(O2,O1), enemy(O2), same_row(O2,O1), closeby(O2,O1), safe_above(O1)."
      },
      {
        "head": "up_bonus_right(X)",
        "w": 0.473,
        "text": "up_bonus_right(X) :- on_right(O2,O1), bonus(O2), above_row(O2,O1), closeby(O2,O1), safe_above(O1)."
      }
    ],
    "mods": {},
    "extra": {
      "note": "Original NUDGE paper Atari game (Table 1 OCAtari NUDGE 6,259 at 50M steps vs. DQN 124.5)."
    },
    "scobotsMean": 380.21,
    "scobotsStd": 34.26,
    "scobotsSec": 14.45,
    "scobotsCurve": [
      63.54,
      160.42,
      208.33,
      261.46,
      365.62,
      348.96,
      347.92,
      377.08
    ],
    "scobotsCurveStd": [
      1.47,
      8.96,
      11.51,
      25.56,
      96.32,
      68.29,
      23.71,
      47.42
    ],
    "viperTreeMean": 329.17,
    "viperFidelity": 0.713,
    "blendrlMean": 3516.67,
    "blendrlStd": 285.83,
    "blendrlSec": 8.93,
    "blendrlCurve": [
      3987.5,
      1012.5,
      1079.17,
      1035.42,
      829.17,
      870.83,
      358.33,
      345.83,
      327.08,
      293.75
    ],
    "blendrlCurveStd": [
      565.48,
      865.89,
      936.1,
      597.79,
      511.69,
      873.66,
      197.99,
      135.24,
      123.15,
      132.58
    ],
    "blendrlBeta": 0.145,
    "blendrlBetaReact": 0.696,
    "blendrlBetaCalm": 0.139,
    "blendrlEntropy": 0.597,
    "blendrlRole": "Neural: split-second enemy dodging \u00b7 Logic: multi-lane bonus routing",
    "blendrlMods": {},
    "inScobotsOrig": true,
    "inNudgeOrig": true,
    "inBlendrlOrig": false,
    "randomStd": 42.49,
    "classicStd": null,
    "viperTreeStd": 35.84,
    "refOcStd": null,
    "refPixelStd": null
  },
  "asteroids": {
    "id": "asteroids",
    "name": "Asteroids",
    "cat": "Shooters",
    "isJax15": true,
    "nClauses": 8,
    "framesM": 0.9,
    "secPerSeed": 12.37,
    "fps": 72829,
    "random": 331.25,
    "classic": 5111.25,
    "neuralMean": 179.79,
    "neuralStd": 28.97,
    "nudgeMean": 5028.96,
    "nudgeStd": 782.24,
    "refOc": 1776.0,
    "refPixel": 2719.0,
    "refOcatari": null,
    "stepsK": [
      0,
      147,
      295,
      442,
      590,
      737,
      885,
      901
    ],
    "nudgeCurve": [
      5111.04,
      3470.83,
      4317.08,
      4481.04,
      4466.67,
      4025.83,
      4343.33,
      4553.12
    ],
    "nudgeCurveStd": [
      319.22,
      127.82,
      465.15,
      655.36,
      239.02,
      275.34,
      605.65,
      386.72
    ],
    "neuralCurve": [
      60.0,
      21.46,
      104.79,
      0.0,
      70.42,
      43.33,
      0.0,
      0.0
    ],
    "neuralCurveStd": [
      49.29,
      24.82,
      84.72,
      0.0,
      99.58,
      61.28,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "turn_ccw_aim(X)",
        "w": 0.498,
        "text": "turn_ccw_aim(X) :- turn_ccw_to(P, A_near), active(A_near)."
      },
      {
        "head": "thrust_escape(X)",
        "w": 0.496,
        "text": "thrust_escape(X) :- asteroid_close(P, A), facing_away(P, A)."
      },
      {
        "head": "release_trigger(X)",
        "w": 0.488,
        "text": "release_trigger(X) :- aim_aligned(P, A_near), missile_just_fired(P, M)."
      },
      {
        "head": "turn_cw_aim(X)",
        "w": 0.485,
        "text": "turn_cw_aim(X) :- turn_cw_to(P, A_near), active(A_near)."
      },
      {
        "head": "turn_ccw_burst(X)",
        "w": 0.485,
        "text": "turn_ccw_burst(X) :- turn_ccw_to(P, A_near), gun_ready(P, M), close(P, A)."
      },
      {
        "head": "fire_aligned(X)",
        "w": 0.484,
        "text": "fire_aligned(X) :- aim_aligned(P, A_near), gun_ready(P, M)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 2111.88,
    "scobotsStd": 344.87,
    "scobotsSec": 27.57,
    "scobotsCurve": [
      526.67,
      913.75,
      1031.46,
      1231.46,
      1242.5,
      1430.62,
      1559.38,
      2082.29,
      1579.79
    ],
    "scobotsCurveStd": [
      71.62,
      8.72,
      139.65,
      497.61,
      510.87,
      356.56,
      561.55,
      515.82,
      122.83
    ],
    "viperTreeMean": 1480.83,
    "viperFidelity": 0.747,
    "blendrlMean": 4497.08,
    "blendrlStd": 391.59,
    "blendrlSec": 18.1,
    "blendrlCurve": [
      4654.58,
      3791.25,
      3926.67,
      4724.58,
      4582.92,
      4458.75,
      3719.58,
      4046.67,
      3466.67,
      4344.17,
      4782.08
    ],
    "blendrlCurveStd": [
      230.84,
      431.19,
      434.49,
      31.0,
      509.6,
      1010.16,
      264.14,
      313.62,
      31.13,
      273.96,
      892.17
    ],
    "blendrlBeta": 0.031,
    "blendrlBetaReact": 0.034,
    "blendrlBetaCalm": 0.02,
    "blendrlEntropy": 0.201,
    "blendrlRole": "Neural: rapid firing & close dodge \u00b7 Logic: target turning & thrust",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 285.57,
    "classicStd": 2008.8,
    "viperTreeStd": 87.97,
    "refOcStd": 166.8,
    "refPixelStd": 1187.1
  },
  "beamrider": {
    "id": "beamrider",
    "name": "Beamrider",
    "cat": "Shooters",
    "isJax15": true,
    "nClauses": 9,
    "framesM": 0.74,
    "secPerSeed": 23.59,
    "fps": 31249,
    "random": 525.5,
    "classic": 898.5,
    "neuralMean": 819.71,
    "neuralStd": 38.4,
    "nudgeMean": 1079.08,
    "nudgeStd": 131.42,
    "refOc": 1167.0,
    "refPixel": 1959.0,
    "refOcatari": null,
    "stepsK": [
      0,
      115,
      229,
      344,
      459,
      573,
      688,
      737
    ],
    "nudgeCurve": [
      1050.67,
      1058.12,
      956.58,
      906.71,
      1056.38,
      1030.29,
      1022.08,
      1105.12
    ],
    "nudgeCurveStd": [
      95.81,
      60.07,
      122.77,
      33.9,
      261.86,
      326.87,
      172.86,
      112.89
    ],
    "neuralCurve": [
      143.38,
      499.54,
      713.92,
      770.67,
      670.17,
      679.17,
      679.17,
      679.17
    ],
    "neuralCurveStd": [
      185.43,
      371.28,
      61.24,
      109.93,
      69.87,
      82.52,
      82.52,
      82.52
    ],
    "clauses": [
      {
        "head": "left_dodge(X)",
        "w": 0.702,
        "text": "left_dodge(X) :- hazard_above_right(P, H), room_left(P)."
      },
      {
        "head": "torpedo_boss(X)",
        "w": 0.685,
        "text": "torpedo_boss(X) :- same_x(P, Mothership), active(Mothership), has_torp."
      },
      {
        "head": "right_coin(X)",
        "w": 0.613,
        "text": "right_coin(X) :- on_right(P, Coin), active(Coin)."
      },
      {
        "head": "right_dodge(X)",
        "w": 0.572,
        "text": "right_dodge(X) :- hazard_above_left(P, H), room_right(P)."
      },
      {
        "head": "fire_aligned(X)",
        "w": 0.441,
        "text": "fire_aligned(X) :- same_x(P, E), active(E), safe_lane(P, H)."
      },
      {
        "head": "left_coin(X)",
        "w": 0.31,
        "text": "left_coin(X) :- on_left(P, Coin), active(Coin)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 922.58,
    "scobotsStd": 118.67,
    "scobotsSec": 50.99,
    "scobotsCurve": [
      523.88,
      612.0,
      693.67,
      751.58,
      844.58,
      876.79,
      837.62,
      895.42,
      982.96
    ],
    "scobotsCurveStd": [
      68.94,
      40.77,
      140.39,
      58.98,
      93.02,
      70.79,
      52.49,
      42.25,
      48.77
    ],
    "viperTreeMean": 478.5,
    "viperFidelity": 0.937,
    "blendrlMean": 1151.0,
    "blendrlStd": 78.69,
    "blendrlSec": 30.1,
    "blendrlCurve": [
      1047.75,
      1241.08,
      999.42,
      773.83,
      991.67,
      938.5,
      943.25,
      1368.67,
      1428.17,
      1298.67
    ],
    "blendrlCurveStd": [
      25.06,
      229.61,
      38.29,
      85.03,
      87.81,
      119.97,
      226.96,
      111.7,
      122.13,
      239.07
    ],
    "blendrlBeta": 0.13,
    "blendrlBetaReact": 0.136,
    "blendrlBetaCalm": 0.119,
    "blendrlEntropy": 0.556,
    "blendrlRole": "Neural: reactive firing & torpedo dodge \u00b7 Logic: lane tracking",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 232.77,
    "classicStd": 292.92,
    "viperTreeStd": 96.0,
    "refOcStd": 66.4,
    "refPixelStd": 121.7
  },
  "bowling": {
    "id": "bowling",
    "name": "Bowling",
    "cat": "Sports",
    "isJax15": false,
    "nClauses": 6,
    "framesM": 1.15,
    "secPerSeed": 0.34,
    "fps": 3348263,
    "random": 18.44,
    "classic": 80.0,
    "neuralMean": 46.67,
    "neuralStd": 9.43,
    "nudgeMean": 80.0,
    "nudgeStd": 0.0,
    "refOc": null,
    "refPixel": null,
    "refOcatari": null,
    "stepsK": [
      0,
      180,
      360,
      541,
      721,
      901,
      1081,
      1147
    ],
    "nudgeCurve": [
      80.0,
      80.0,
      73.33,
      73.33,
      73.33,
      73.33,
      73.33,
      73.33
    ],
    "nudgeCurveStd": [
      0.0,
      0.0,
      9.43,
      9.43,
      9.43,
      9.43,
      9.43,
      9.43
    ],
    "neuralCurve": [
      0.0,
      40.0,
      43.33,
      40.0,
      40.0,
      45.0,
      46.67,
      46.67
    ],
    "neuralCurveStd": [
      0.0,
      0.0,
      4.71,
      0.0,
      0.0,
      7.07,
      9.43,
      9.43
    ],
    "clauses": [
      {
        "head": "aim_up_pins(X)",
        "w": 0.642,
        "text": "aim_up_pins(X) :- aiming_phase(P), pins_above_player(P, K)."
      },
      {
        "head": "aim_down_pins(X)",
        "w": 0.284,
        "text": "aim_down_pins(X) :- aiming_phase(P), pins_below_player(P, K)."
      },
      {
        "head": "throw_aligned(X)",
        "w": 0.756,
        "text": "throw_aligned(X) :- aiming_phase(P), player_aligned_pins(P, K)."
      },
      {
        "head": "curve_up_pocket(X)",
        "w": 0.433,
        "text": "curve_up_pocket(X) :- ball_rolling(B), pins_above_ball(B, K)."
      },
      {
        "head": "curve_down_pocket(X)",
        "w": 0.453,
        "text": "curve_down_pocket(X) :- ball_rolling(B), pins_below_ball(B, K)."
      },
      {
        "head": "hold_line(X)",
        "w": 0.415,
        "text": "hold_line(X) :- ball_rolling(B), ball_aligned_pins(B, K)."
      }
    ],
    "mods": {
      "shifted_start": {
        "mean": 60.0,
        "std": 0.0
      },
      "shifted_down": {
        "mean": 70.0,
        "std": 0.0
      }
    },
    "extra": {},
    "scobotsMean": 86.67,
    "scobotsStd": 9.43,
    "scobotsSec": 1.45,
    "scobotsCurve": [
      24.77,
      73.31,
      76.08,
      70.85,
      80.48,
      86.0,
      82.44,
      82.12
    ],
    "scobotsCurveStd": [
      1.86,
      6.26,
      5.54,
      1.3,
      7.59,
      9.9,
      5.46,
      5.76
    ],
    "viperTreeMean": 86.67,
    "viperFidelity": 1.0,
    "blendrlMean": 73.33,
    "blendrlStd": 4.71,
    "blendrlSec": 1.79,
    "blendrlCurve": [
      71.67,
      65.0,
      65.0,
      68.33,
      70.0,
      66.67,
      65.0,
      65.0,
      61.67,
      61.67
    ],
    "blendrlCurveStd": [
      6.24,
      0.0,
      0.0,
      2.36,
      0.0,
      2.36,
      4.08,
      4.08,
      2.36,
      2.36
    ],
    "blendrlBeta": 0.172,
    "blendrlBetaReact": 0.275,
    "blendrlBetaCalm": 0.069,
    "blendrlEntropy": 0.661,
    "blendrlRole": "Neural: mid-lane hook spin timing \u00b7 Logic: standing pin-centroid aiming & throw",
    "blendrlMods": {
      "shifted_start": {
        "mean": 70.0,
        "std": 0.0,
        "betaMean": 0.476
      },
      "shifted_down": {
        "mean": 70.0,
        "std": 0.0,
        "betaMean": 0.477
      }
    },
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 4.34,
    "classicStd": 0.0,
    "viperTreeStd": 9.43,
    "refOcStd": null,
    "refPixelStd": null
  },
  "boxing": {
    "id": "boxing",
    "name": "Boxing",
    "cat": "Sports",
    "isJax15": false,
    "nClauses": 9,
    "framesM": 1.06,
    "secPerSeed": 1.82,
    "fps": 585179,
    "random": -11.56,
    "classic": 96.75,
    "neuralMean": 54.17,
    "neuralStd": 41.8,
    "nudgeMean": 97.1,
    "nudgeStd": 0.87,
    "refOc": null,
    "refPixel": null,
    "refOcatari": null,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      96.96,
      96.54,
      96.92,
      96.9,
      96.52,
      96.73,
      96.71,
      96.71
    ],
    "nudgeCurveStd": [
      1.18,
      0.65,
      0.73,
      0.47,
      0.49,
      0.91,
      0.87,
      0.77
    ],
    "neuralCurve": [
      -67.17,
      -9.27,
      23.73,
      20.04,
      45.83,
      51.94,
      54.21,
      54.21
    ],
    "neuralCurveStd": [
      30.41,
      57.98,
      51.42,
      58.0,
      43.7,
      45.8,
      43.92,
      43.01
    ],
    "clauses": [
      {
        "head": "punch_right(X)",
        "w": 0.95,
        "text": "punch_right(X) :- enemy_in_range(P, E), enemy_right(P, E), arm_aligned_face(P, E), arm_ready(P)."
      },
      {
        "head": "punch_left(X)",
        "w": 0.5,
        "text": "punch_left(X) :- enemy_in_range(P, E), enemy_left(P, E), arm_aligned_face(P, E), arm_ready(P)."
      },
      {
        "head": "jab_face(X)",
        "w": 0.893,
        "text": "jab_face(X) :- enemy_jab_range(P, E), arm_aligned_face(P, E), arm_ready(P)."
      },
      {
        "head": "close_in_right(X)",
        "w": 0.293,
        "text": "close_in_right(X) :- enemy_right(P, E), (enemy_far_x(P, E) ; arm_extended(P))."
      },
      {
        "head": "close_in_left(X)",
        "w": 0.499,
        "text": "close_in_left(X) :- enemy_left(P, E), (enemy_far_x(P, E) ; arm_extended(P))."
      },
      {
        "head": "align_arm_up(X)",
        "w": 0.54,
        "text": "align_arm_up(X) :- target_arm_above(P, E)."
      },
      {
        "head": "align_arm_down(X)",
        "w": 0.368,
        "text": "align_arm_down(X) :- target_arm_below(P, E)."
      },
      {
        "head": "circle_up_right(X)",
        "w": 0.818,
        "text": "circle_up_right(X) :- enemy_right(P, E), target_arm_above(P, E)."
      },
      {
        "head": "circle_dn_right(X)",
        "w": 0.242,
        "text": "circle_dn_right(X) :- enemy_right(P, E), target_arm_below(P, E)."
      }
    ],
    "mods": {
      "peaceful_enemy": {
        "mean": 100.62,
        "std": 0.48
      },
      "center_enemy": {
        "mean": 76.5,
        "std": 6.1
      },
      "hard": {
        "mean": -10.69,
        "std": 5.72
      }
    },
    "extra": {},
    "scobotsMean": 100.06,
    "scobotsStd": 0.05,
    "scobotsSec": 4.42,
    "scobotsCurve": [
      7.29,
      28.58,
      87.79,
      96.92,
      99.31,
      99.73,
      99.9,
      100.38,
      100.54
    ],
    "scobotsCurveStd": [
      31.24,
      7.09,
      9.17,
      0.99,
      1.55,
      1.07,
      0.82,
      0.1,
      0.11
    ],
    "viperTreeMean": 99.83,
    "viperFidelity": 0.951,
    "blendrlMean": 96.21,
    "blendrlStd": 1.41,
    "blendrlSec": 4.07,
    "blendrlCurve": [
      97.0,
      95.92,
      97.16,
      97.21,
      96.0,
      96.46,
      96.54,
      97.5,
      94.96,
      96.42
    ],
    "blendrlCurveStd": [
      0.37,
      1.18,
      0.46,
      0.86,
      0.37,
      0.42,
      0.95,
      0.37,
      1.01,
      0.87
    ],
    "blendrlBeta": 0.462,
    "blendrlBetaReact": 0.47,
    "blendrlBetaCalm": 0.213,
    "blendrlEntropy": 0.996,
    "blendrlRole": "Neural: close-quarters punch combos & feints \u00b7 Logic: ring approach & alignment",
    "blendrlMods": {
      "peaceful_enemy": {
        "mean": 100.5,
        "std": 0.5,
        "betaMean": 0.345
      },
      "center_enemy": {
        "mean": 70.62,
        "std": 8.59,
        "betaMean": 0.343
      },
      "hard": {
        "mean": -7.56,
        "std": 7.06,
        "betaMean": 0.343
      }
    },
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 13.07,
    "classicStd": 2.28,
    "viperTreeStd": 0.59,
    "refOcStd": null,
    "refPixelStd": null
  },
  "breakout": {
    "id": "breakout",
    "name": "Breakout",
    "cat": "Paddle & Ball",
    "isJax15": true,
    "nClauses": 6,
    "framesM": 1.06,
    "secPerSeed": 1.17,
    "fps": 912879,
    "random": 0.75,
    "classic": 143.0,
    "neuralMean": 5.33,
    "neuralStd": 4.5,
    "nudgeMean": 187.0,
    "nudgeStd": 50.91,
    "refOc": 48.3,
    "refPixel": 429.0,
    "refOcatari": 72.4,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      143.0,
      115.33,
      138.33,
      125.33,
      181.67,
      157.67,
      157.67,
      179.67
    ],
    "nudgeCurveStd": [
      0.0,
      0.47,
      12.68,
      19.43,
      55.07,
      9.43,
      9.43,
      56.81
    ],
    "neuralCurve": [
      0.0,
      0.0,
      0.0,
      0.0,
      4.33,
      4.67,
      2.33,
      2.33
    ],
    "neuralCurveStd": [
      0.0,
      0.0,
      0.0,
      0.0,
      3.3,
      4.64,
      1.7,
      3.3
    ],
    "clauses": [
      {
        "head": "fire_launch(X)",
        "w": 0.664,
        "text": "fire_launch(X) :- ball_at_spawn(B)."
      },
      {
        "head": "left_urgent(X)",
        "w": 0.418,
        "text": "left_urgent(X) :- on_left(P, B), low_ball(B), ball_in_play(B)."
      },
      {
        "head": "right_track(X)",
        "w": 0.372,
        "text": "right_track(X) :- on_right(P, B), ball_in_play(B)."
      },
      {
        "head": "noop_aligned(X)",
        "w": 0.289,
        "text": "noop_aligned(X) :- same_x(P, B), ball_in_play(B)."
      },
      {
        "head": "left_track(X)",
        "w": 0.148,
        "text": "left_track(X) :- on_left(P, B), ball_in_play(B)."
      },
      {
        "head": "right_urgent(X)",
        "w": 0.128,
        "text": "right_urgent(X) :- on_right(P, B), low_ball(B), ball_in_play(B)."
      }
    ],
    "mods": {
      "ball_color": {
        "mean": 259.0,
        "std": 0.0
      },
      "big_paddle": {
        "mean": 407.0,
        "std": 0.0
      }
    },
    "extra": null,
    "scobotsMean": 167.27,
    "scobotsStd": 33.72,
    "scobotsSec": 3.43,
    "scobotsCurve": [
      0.9,
      18.08,
      22.96,
      64.67,
      66.15,
      95.38,
      123.15,
      148.0,
      141.98
    ],
    "scobotsCurveStd": [
      0.35,
      14.28,
      2.27,
      33.33,
      31.08,
      13.12,
      45.21,
      33.4,
      18.39
    ],
    "viperTreeMean": 35.0,
    "viperFidelity": 0.944,
    "blendrlMean": 171.67,
    "blendrlStd": 13.1,
    "blendrlSec": 3.13,
    "blendrlCurve": [
      143.0,
      159.67,
      142.33,
      114.67,
      112.67,
      97.33,
      116.33,
      137.33,
      117.0,
      110.67
    ],
    "blendrlCurveStd": [
      0.0,
      22.45,
      31.51,
      27.26,
      22.98,
      13.82,
      18.52,
      37.15,
      17.11,
      9.03
    ],
    "blendrlBeta": 0.302,
    "blendrlBetaReact": 0.348,
    "blendrlBetaCalm": 0.236,
    "blendrlEntropy": 0.884,
    "blendrlRole": "Neural: paddle-edge spin return \u00b7 Logic: serve & center tracking",
    "blendrlMods": {
      "ball_color": {
        "mean": 187.0,
        "std": 0.0,
        "betaMean": 0.278
      },
      "big_paddle": {
        "mean": 425.0,
        "std": 0.0,
        "betaMean": 0.265
      }
    },
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 0.9,
    "classicStd": 0.0,
    "viperTreeStd": 24.83,
    "refOcStd": 9.1,
    "refPixelStd": 2.6
  },
  "donkeykong": {
    "id": "donkeykong",
    "name": "Donkey Kong",
    "cat": "Platformers",
    "isJax15": false,
    "nClauses": 8,
    "framesM": 1.31,
    "secPerSeed": 5.35,
    "fps": 245024,
    "random": 375.0,
    "classic": 4800.0,
    "neuralMean": 1966.67,
    "neuralStd": 2781.29,
    "nudgeMean": 5300.0,
    "nudgeStd": 244.95,
    "refOc": null,
    "refPixel": null,
    "refOcatari": null,
    "stepsK": [
      0,
      213,
      426,
      639,
      852,
      1065,
      1278,
      1311
    ],
    "nudgeCurve": [
      4866.67,
      1433.33,
      3566.67,
      2400.0,
      2266.67,
      1866.67,
      733.33,
      733.33
    ],
    "nudgeCurveStd": [
      94.28,
      498.89,
      2107.66,
      2268.63,
      2080.6,
      2007.21,
      543.65,
      543.65
    ],
    "neuralCurve": [
      0.0,
      0.0,
      1966.67,
      1800.0,
      1800.0,
      1800.0,
      1800.0,
      1800.0
    ],
    "neuralCurveStd": [
      0.0,
      0.0,
      2781.29,
      2545.58,
      2545.58,
      2545.58,
      2545.58,
      2545.58
    ],
    "clauses": [
      {
        "head": "climb_ladder(X)",
        "w": 0.173,
        "text": "climb_ladder(X) :- on_climbable_ladder(P, L), not_barrel_above(P, B)."
      },
      {
        "head": "right_to_ladder(X)",
        "w": 0.049,
        "text": "right_to_ladder(X) :- ladder_right_floor(P, L), not_on_ladder(P, L), no_barrel_right(P, B)."
      },
      {
        "head": "left_to_ladder(X)",
        "w": 0.106,
        "text": "left_to_ladder(X) :- ladder_left_floor(P, L), not_on_ladder(P, L), no_barrel_left(P, B)."
      },
      {
        "head": "jump_right_barrel(X)",
        "w": 0.909,
        "text": "jump_right_barrel(X) :- barrel_close_right(P, B), not_climbing(P)."
      },
      {
        "head": "jump_left_barrel(X)",
        "w": 0.112,
        "text": "jump_left_barrel(X) :- barrel_close_left(P, B), not_climbing(P)."
      },
      {
        "head": "jump_barrel(X)",
        "w": 0.601,
        "text": "jump_barrel(X) :- barrel_very_close(P, B) ; need_start(P)."
      },
      {
        "head": "left_to_pauline(X)",
        "w": 0.5,
        "text": "left_to_pauline(X) :- top_floor(P), pauline_left(P)."
      },
      {
        "head": "right_to_pauline(X)",
        "w": 0.5,
        "text": "right_to_pauline(X) :- top_floor(P), pauline_right(P)."
      }
    ],
    "mods": {
      "shifted_ladders": {
        "mean": 5500.0,
        "std": 0.0
      },
      "center_ladders": {
        "mean": 6400.0,
        "std": 0.0
      },
      "aggressive_barrels": {
        "mean": 600.0,
        "std": 0.0
      }
    },
    "extra": {},
    "scobotsMean": 9400.0,
    "scobotsStd": 216.02,
    "scobotsSec": 12.29,
    "scobotsCurve": [
      260.42,
      5333.33,
      5766.67,
      8100.0,
      8200.0,
      8766.67,
      8839.58,
      9200.0,
      9033.33
    ],
    "scobotsCurveStd": [
      17.92,
      464.28,
      740.87,
      1061.45,
      1202.77,
      47.14,
      509.71,
      355.9,
      249.44
    ],
    "viperTreeMean": 3700.0,
    "viperFidelity": 0.889,
    "blendrlMean": 6133.33,
    "blendrlStd": 329.98,
    "blendrlSec": 17.28,
    "blendrlCurve": [
      0.0,
      900.0,
      1833.33,
      2633.33,
      4966.67,
      3766.67,
      2566.67,
      2466.67,
      3033.33,
      5100.0
    ],
    "blendrlCurveStd": [
      0.0,
      163.3,
      895.67,
      1621.38,
      124.72,
      1885.62,
      1604.85,
      1862.5,
      2067.74,
      1131.37
    ],
    "blendrlBeta": 0.259,
    "blendrlBetaReact": 0.926,
    "blendrlBetaCalm": 0.191,
    "blendrlEntropy": 0.825,
    "blendrlRole": "Neural: reactive barrel/fire jumping \u00b7 Logic: dynamic ladder climbing to Pauline",
    "blendrlMods": {
      "shifted_ladders": {
        "mean": 4500.0,
        "std": 0.0,
        "betaMean": 0.423
      },
      "center_ladders": {
        "mean": 5400.0,
        "std": 0.0,
        "betaMean": 0.466
      },
      "aggressive_barrels": {
        "mean": 800.0,
        "std": 0.0,
        "betaMean": 0.293
      }
    },
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": true,
    "randomStd": 256.17,
    "classicStd": 0.0,
    "viperTreeStd": 616.44,
    "refOcStd": null,
    "refPixelStd": null
  },
  "enduro": {
    "id": "enduro",
    "name": "Enduro",
    "cat": "Sports",
    "isJax15": true,
    "nClauses": 9,
    "framesM": 1.06,
    "secPerSeed": 4.3,
    "fps": 247604,
    "random": 0.0,
    "classic": 379.0,
    "neuralMean": 3.0,
    "neuralStd": 4.24,
    "nudgeMean": 412.33,
    "nudgeStd": 6.94,
    "refOc": 1235.0,
    "refPixel": 1236.0,
    "refOcatari": null,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      380.67,
      396.33,
      395.33,
      410.0,
      396.67,
      378.67,
      402.33,
      406.67
    ],
    "nudgeCurveStd": [
      7.59,
      6.13,
      18.62,
      4.9,
      17.59,
      13.7,
      8.18,
      4.99
    ],
    "neuralCurve": [
      3.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "neuralCurveStd": [
      4.24,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "right_from_curb(X)",
        "w": 0.917,
        "text": "right_from_curb(X) :- near_left_curb(P), safe_right(P, E)."
      },
      {
        "head": "left_fallback(X)",
        "w": 0.908,
        "text": "left_fallback(X) :- car_ahead_any(P, E), more_room_left(P)."
      },
      {
        "head": "left_from_curb(X)",
        "w": 0.786,
        "text": "left_from_curb(X) :- near_right_curb(P), safe_left(P, E)."
      },
      {
        "head": "follow_curve_r(X)",
        "w": 0.723,
        "text": "follow_curve_r(X) :- curve_right(R), road_clear(P, E)."
      },
      {
        "head": "right_fallback(X)",
        "w": 0.67,
        "text": "right_fallback(X) :- car_ahead_any(P, E), more_room_right(P)."
      },
      {
        "head": "right_overtake(X)",
        "w": 0.637,
        "text": "right_overtake(X) :- car_ahead_left(P, E), room_right(P)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 0.0,
    "scobotsStd": 0.0,
    "scobotsSec": 11.91,
    "scobotsCurve": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "scobotsCurveStd": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "viperTreeMean": 0.0,
    "viperFidelity": 0.977,
    "blendrlMean": 402.67,
    "blendrlStd": 6.94,
    "blendrlSec": 7.81,
    "blendrlCurve": [
      378.67,
      376.67,
      388.0,
      379.33,
      387.33,
      393.33,
      291.33,
      391.0,
      399.33,
      397.0
    ],
    "blendrlCurveStd": [
      0.47,
      3.86,
      10.2,
      11.03,
      8.65,
      11.47,
      109.5,
      10.98,
      6.94,
      10.71
    ],
    "blendrlBeta": 0.271,
    "blendrlBetaReact": 0.335,
    "blendrlBetaCalm": 0.249,
    "blendrlEntropy": 0.842,
    "blendrlRole": "Neural: close-quarters overtake \u00b7 Logic: road-center curve steering",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 0.0,
    "classicStd": 0.0,
    "viperTreeStd": 0.0,
    "refOcStd": 2.9,
    "refPixelStd": 2.9
  },
  "freeway": {
    "id": "freeway",
    "name": "Freeway",
    "cat": "Platformers",
    "isJax15": true,
    "nClauses": 5,
    "framesM": 1.31,
    "secPerSeed": 0.64,
    "fps": 2056936,
    "random": 0.0,
    "classic": 24.0,
    "neuralMean": 17.33,
    "neuralStd": 12.26,
    "nudgeMean": 32.0,
    "nudgeStd": 0.0,
    "refOc": 24.4,
    "refPixel": 32.7,
    "refOcatari": 30.9,
    "stepsK": [
      0,
      213,
      426,
      639,
      852,
      1065,
      1278,
      1311
    ],
    "nudgeCurve": [
      24.0,
      29.33,
      31.67,
      32.0,
      30.33,
      31.67,
      32.0,
      32.0
    ],
    "nudgeCurveStd": [
      0.82,
      1.7,
      0.47,
      0.0,
      0.94,
      0.47,
      0.0,
      0.0
    ],
    "neuralCurve": [
      0.0,
      17.33,
      17.33,
      17.33,
      17.33,
      17.33,
      17.33,
      17.33
    ],
    "neuralCurveStd": [
      0.0,
      12.26,
      12.26,
      12.26,
      12.26,
      12.26,
      12.26,
      12.26
    ],
    "clauses": [
      {
        "head": "noop_because_left(X)",
        "w": 0.955,
        "text": "noop_because_left(X) :- on_left(C,P), above_row(C,P), closeby(C,P), bottom5(C)."
      },
      {
        "head": "noop_because_right(X)",
        "w": 0.953,
        "text": "noop_because_right(X) :- on_right(C,P), above_row(C,P), closeby(C,P), top5(C)."
      },
      {
        "head": "up(X)",
        "w": 0.605,
        "text": "up(X) :- true."
      },
      {
        "head": "down_because_left(X)",
        "w": 0.418,
        "text": "down_because_left(X) :- above_left(C1,P), same_row_left(C2,P), bottom5(C1)."
      },
      {
        "head": "down_because_right(X)",
        "w": 0.227,
        "text": "down_because_right(X) :- above_right(C1,P), same_row_right(C2,P), top5(C1)."
      }
    ],
    "mods": {
      "black_cars": {
        "mean": 32.0,
        "std": 0.0
      },
      "static_cars": {
        "mean": 41.0,
        "std": 0.0
      }
    },
    "extra": null,
    "scobotsMean": 30.67,
    "scobotsStd": 0.47,
    "scobotsSec": 2.56,
    "scobotsCurve": [
      0.0,
      15.0,
      16.08,
      18.42,
      20.19,
      28.33,
      28.71,
      30.06,
      29.75
    ],
    "scobotsCurveStd": [
      0.0,
      10.61,
      11.41,
      13.04,
      12.49,
      2.49,
      1.66,
      1.33,
      1.14
    ],
    "viperTreeMean": 17.0,
    "viperFidelity": 0.999,
    "blendrlMean": 30.33,
    "blendrlStd": 1.7,
    "blendrlSec": 2.41,
    "blendrlCurve": [
      24.0,
      27.33,
      26.0,
      27.33,
      28.67,
      28.33,
      29.33,
      28.67,
      30.0
    ],
    "blendrlCurveStd": [
      0.0,
      1.89,
      3.27,
      1.25,
      2.49,
      1.7,
      1.7,
      1.25,
      1.63
    ],
    "blendrlBeta": 0.437,
    "blendrlBetaReact": 0.642,
    "blendrlBetaCalm": 0.386,
    "blendrlEntropy": 0.989,
    "blendrlRole": "Neural: split-second traffic darting \u00b7 Logic: highway ascent",
    "blendrlMods": {
      "black_cars": {
        "mean": 32.0,
        "std": 0.0,
        "betaMean": 0.477
      },
      "static_cars": {
        "mean": 41.0,
        "std": 0.0,
        "betaMean": 0.401
      }
    },
    "inScobotsOrig": true,
    "inNudgeOrig": true,
    "inBlendrlOrig": false,
    "randomStd": 0.0,
    "classicStd": 0.0,
    "viperTreeStd": 0.0,
    "refOcStd": 0.6,
    "refPixelStd": 0.1
  },
  "frostbite": {
    "id": "frostbite",
    "name": "Frostbite",
    "cat": "Platformers",
    "isJax15": true,
    "nClauses": 11,
    "framesM": 1.06,
    "secPerSeed": 5.92,
    "fps": 179982,
    "random": 81.88,
    "classic": 2753.12,
    "neuralMean": 101.67,
    "neuralStd": 18.55,
    "nudgeMean": 2642.92,
    "nudgeStd": 112.78,
    "refOc": 168.0,
    "refPixel": 1180.0,
    "refOcatari": 247.0,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      3004.17,
      2762.71,
      2489.58,
      2398.96,
      2557.29,
      2435.42,
      2803.54,
      2922.29
    ],
    "nudgeCurveStd": [
      174.42,
      129.6,
      619.71,
      370.51,
      398.35,
      555.14,
      234.2,
      160.69
    ],
    "neuralCurve": [
      12.92,
      59.38,
      61.88,
      73.54,
      98.12,
      94.79,
      94.79,
      93.54
    ],
    "neuralCurveStd": [
      8.73,
      16.08,
      24.61,
      26.35,
      17.15,
      38.78,
      38.78,
      37.86
    ],
    "clauses": [
      {
        "head": "jump_up_white(X)",
        "w": 0.671,
        "text": "jump_up_white(X) :- not_igloo_done, white_floe_above_safe(P, I)."
      },
      {
        "head": "hop_safe_up(X)",
        "w": 0.615,
        "text": "hop_safe_up(X) :- not_igloo_done, on_bottom_row(P), safe_floe_above(P, I)."
      },
      {
        "head": "walk_right_igloo(X)",
        "w": 0.585,
        "text": "walk_right_igloo(X) :- igloo_done, on_shore(P), left_of_igloo(P)."
      },
      {
        "head": "walk_left_igloo(X)",
        "w": 0.505,
        "text": "walk_left_igloo(X) :- igloo_done, on_shore(P), right_of_igloo(P)."
      },
      {
        "head": "enter_igloo_door(X)",
        "w": 0.336,
        "text": "enter_igloo_door(X) :- igloo_done, on_shore(P), at_igloo_door(P)."
      },
      {
        "head": "jump_down_white(X)",
        "w": 0.28,
        "text": "jump_down_white(X) :- not_igloo_done, not_bottom_row(P), white_floe_below_safe(P, I)."
      }
    ],
    "mods": {
      "no_enemies": {
        "mean": 5883.75,
        "std": 1571.04
      },
      "recolored_obstacles": {
        "mean": 3133.12,
        "std": 648.61
      }
    },
    "extra": null,
    "scobotsMean": 210.62,
    "scobotsStd": 27.05,
    "scobotsSec": 14.59,
    "scobotsCurve": [
      89.58,
      150.42,
      164.58,
      190.42,
      205.42,
      206.46,
      215.83,
      218.75,
      221.67
    ],
    "scobotsCurveStd": [
      1.64,
      7.68,
      7.98,
      15.76,
      22.85,
      8.75,
      4.6,
      6.67,
      12.84
    ],
    "viperTreeMean": 125.83,
    "viperFidelity": 0.944,
    "blendrlMean": 2812.5,
    "blendrlStd": 45.31,
    "blendrlSec": 16.39,
    "blendrlCurve": [
      2914.17,
      2880.42,
      2386.25,
      2665.0,
      2765.42,
      2783.75,
      2754.17,
      2961.67,
      2675.0,
      2595.42
    ],
    "blendrlCurveStd": [
      105.13,
      369.05,
      545.3,
      173.14,
      125.79,
      161.98,
      187.48,
      596.0,
      119.46,
      98.19
    ],
    "blendrlBeta": 0.396,
    "blendrlBetaReact": 0.827,
    "blendrlBetaCalm": 0.197,
    "blendrlEntropy": 0.968,
    "blendrlRole": "Neural: crab/clam/goose/bear evasion & fish grab \u00b7 Logic: ice-floe building & igloo entry",
    "blendrlMods": {
      "no_enemies": {
        "mean": 5001.25,
        "std": 2549.36,
        "betaMean": 0.336
      },
      "recolored_obstacles": {
        "mean": 2643.75,
        "std": 265.14,
        "betaMean": 0.376
      }
    },
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 25.79,
    "classicStd": 836.12,
    "viperTreeStd": 61.11,
    "refOcStd": 2.9,
    "refPixelStd": 812.8
  },
  "gravitar": {
    "id": "gravitar",
    "name": "Gravitar",
    "cat": "Shooters",
    "isJax15": true,
    "nClauses": 10,
    "framesM": 0.74,
    "secPerSeed": 10.49,
    "fps": 70295,
    "random": 137.5,
    "classic": 275.0,
    "neuralMean": 42.71,
    "neuralStd": 38.72,
    "nudgeMean": 340.62,
    "nudgeStd": 79.22,
    "refOc": 397.0,
    "refPixel": 872.0,
    "refOcatari": null,
    "stepsK": [
      0,
      115,
      229,
      344,
      459,
      573,
      688,
      737
    ],
    "nudgeCurve": [
      309.38,
      244.79,
      365.62,
      332.29,
      152.08,
      109.38,
      119.79,
      135.42
    ],
    "nudgeCurveStd": [
      72.93,
      36.65,
      6.75,
      61.25,
      109.76,
      79.67,
      95.75,
      103.12
    ],
    "neuralCurve": [
      6.25,
      0.0,
      36.46,
      29.17,
      84.38,
      15.62,
      46.88,
      46.88
    ],
    "neuralCurveStd": [
      8.84,
      0.0,
      51.56,
      25.69,
      64.4,
      22.1,
      66.29,
      66.29
    ],
    "clauses": [
      {
        "head": "shield_or_tractor(X)",
        "w": 0.518,
        "text": "shield_or_tractor(X) :- in_combat, bullet_or_fuel_close(P)."
      },
      {
        "head": "map_turn_ccw(X)",
        "w": 0.498,
        "text": "map_turn_ccw(X) :- in_map, turn_ccw_to(P, Planet)."
      },
      {
        "head": "combat_hover_up(X)",
        "w": 0.496,
        "text": "combat_hover_up(X) :- in_combat, low_alt(P), pointing_up(P)."
      },
      {
        "head": "recover_ccw_up(X)",
        "w": 0.491,
        "text": "recover_ccw_up(X) :- in_combat, low_alt(P), need_ccw_to_up(P)."
      },
      {
        "head": "combat_ccw_fire(X)",
        "w": 0.488,
        "text": "combat_ccw_fire(X) :- in_combat, high_alt(P), turn_ccw_to(P, Enemy)."
      },
      {
        "head": "map_turn_cw(X)",
        "w": 0.485,
        "text": "map_turn_cw(X) :- in_map, turn_cw_to(P, Planet)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 378.12,
    "scobotsStd": 44.27,
    "scobotsSec": 25.86,
    "scobotsCurve": [
      255.21,
      276.04,
      254.17,
      338.54,
      288.54,
      316.67,
      400.0,
      288.54,
      306.25
    ],
    "scobotsCurveStd": [
      23.71,
      44.0,
      89.35,
      21.7,
      82.46,
      76.82,
      37.59,
      73.97,
      16.73
    ],
    "viperTreeMean": 0.0,
    "viperFidelity": 0.891,
    "blendrlMean": 287.5,
    "blendrlStd": 31.04,
    "blendrlSec": 17.19,
    "blendrlCurve": [
      247.92,
      318.75,
      335.42,
      179.17,
      266.67,
      179.17,
      210.42,
      254.17,
      216.67,
      300.0
    ],
    "blendrlCurveStd": [
      51.12,
      57.51,
      7.8,
      96.06,
      230.06,
      127.1,
      95.79,
      117.74,
      44.59,
      31.04
    ],
    "blendrlBeta": 0.415,
    "blendrlBetaReact": 0.423,
    "blendrlBetaCalm": 0.343,
    "blendrlEntropy": 0.979,
    "blendrlRole": "Neural: precision shooting & hover \u00b7 Logic: planet orientation",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 194.86,
    "classicStd": 88.39,
    "viperTreeStd": 0.0,
    "refOcStd": 55.1,
    "refPixelStd": 66.1
  },
  "kangaroo": {
    "id": "kangaroo",
    "name": "Kangaroo",
    "cat": "Platformers",
    "isJax15": true,
    "nClauses": 12,
    "framesM": 1.06,
    "secPerSeed": 3.36,
    "fps": 317343,
    "random": 25.0,
    "classic": 800.0,
    "neuralMean": 400.0,
    "neuralStd": 282.84,
    "nudgeMean": 800.0,
    "nudgeStd": 0.0,
    "refOc": 3250.0,
    "refPixel": 16124.0,
    "refOcatari": 1290.0,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      800.0,
      200.0,
      33.33,
      33.33,
      33.33,
      33.33,
      0.0,
      0.0
    ],
    "nudgeCurveStd": [
      0.0,
      282.84,
      47.14,
      47.14,
      47.14,
      47.14,
      0.0,
      0.0
    ],
    "neuralCurve": [
      0.0,
      200.0,
      200.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "neuralCurveStd": [
      0.0,
      282.84,
      282.84,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "duck_coconut(X)",
        "w": 0.509,
        "text": "duck_coconut(X) :- thrown_high_close(P, K)."
      },
      {
        "head": "right_to_ladder(X)",
        "w": 0.5,
        "text": "right_to_ladder(X) :- on_right(P, L_floor), not_on_ladder(P, L)."
      },
      {
        "head": "punch_monkey_l(X)",
        "w": 0.5,
        "text": "punch_monkey_l(X) :- monkey_close_left(P, M)."
      },
      {
        "head": "sidestep_fall_l(X)",
        "w": 0.499,
        "text": "sidestep_fall_l(X) :- falling_coconut_above_r(P, FK)."
      },
      {
        "head": "jump_coconut_l(X)",
        "w": 0.496,
        "text": "jump_coconut_l(X) :- thrown_low_close(P, K), facing_left(P)."
      },
      {
        "head": "left_to_child(X)",
        "w": 0.495,
        "text": "left_to_child(X) :- on_top_floor(P), on_left(P, Child)."
      }
    ],
    "mods": {
      "no_monkey": {
        "mean": 600.0,
        "std": 0.0
      },
      "no_falling_coconut": {
        "mean": 800.0,
        "std": 0.0
      }
    },
    "extra": null,
    "scobotsMean": 833.33,
    "scobotsStd": 528.59,
    "scobotsSec": 7.42,
    "scobotsCurve": [
      12.5,
      270.83,
      516.67,
      725.0,
      820.83,
      783.33,
      841.67,
      854.17,
      879.17
    ],
    "scobotsCurveStd": [
      10.21,
      239.43,
      357.41,
      497.6,
      510.96,
      519.45,
      538.74,
      584.73,
      565.72
    ],
    "viperTreeMean": 0.0,
    "viperFidelity": 0.967,
    "blendrlMean": 1800.0,
    "blendrlStd": 707.11,
    "blendrlSec": 13.98,
    "blendrlCurve": [
      333.33,
      233.33,
      200.0,
      466.67,
      1033.33,
      566.67,
      1700.0,
      1166.67,
      600.0,
      1133.33
    ],
    "blendrlCurveStd": [
      47.14,
      169.97,
      141.42,
      235.7,
      684.75,
      47.14,
      778.89,
      801.39,
      0.0,
      754.25
    ],
    "blendrlBeta": 0.242,
    "blendrlBetaReact": 0.852,
    "blendrlBetaCalm": 0.186,
    "blendrlEntropy": 0.798,
    "blendrlRole": "Neural: punching monkeys & dodging coconuts \u00b7 Logic: pure ladder path to joey",
    "blendrlMods": {
      "no_monkey": {
        "mean": 300.0,
        "std": 0.0,
        "betaMean": 0.247
      },
      "no_falling_coconut": {
        "mean": 2200.0,
        "std": 0.0,
        "betaMean": 0.203
      }
    },
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": true,
    "randomStd": 66.14,
    "classicStd": 0.0,
    "viperTreeStd": 0.0,
    "refOcStd": 613.7,
    "refPixelStd": 2687.2
  },
  "montezumarevenge": {
    "id": "montezumarevenge",
    "name": "Montezuma's Revenge",
    "cat": "Maze & Sparse",
    "isJax15": true,
    "nClauses": 12,
    "framesM": 0.82,
    "secPerSeed": 18.51,
    "fps": 44253,
    "random": 0.0,
    "classic": 400.0,
    "neuralMean": 0.0,
    "neuralStd": 0.0,
    "nudgeMean": 400.0,
    "nudgeStd": 0.0,
    "refOc": 0.0,
    "refPixel": 67.1,
    "refOcatari": 0.0,
    "stepsK": [
      0,
      131,
      262,
      393,
      524,
      655,
      786,
      819
    ],
    "nudgeCurve": [
      400.0,
      133.33,
      66.67,
      33.33,
      66.67,
      66.67,
      66.67,
      66.67
    ],
    "nudgeCurveStd": [
      0.0,
      188.56,
      47.14,
      47.14,
      47.14,
      47.14,
      47.14,
      47.14
    ],
    "neuralCurve": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "neuralCurveStd": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "down_ladder(X)",
        "w": 0.556,
        "text": "down_ladder(X) :- on_descent_ladder(P, L)."
      },
      {
        "head": "up_ladder(X)",
        "w": 0.626,
        "text": "up_ladder(X) :- on_climb_ladder(P, L)."
      },
      {
        "head": "wait_for_skull(X)",
        "w": 0.716,
        "text": "wait_for_skull(X) :- skull_approaching_gap(P, E)."
      },
      {
        "head": "jump_left_skull(X)",
        "w": 0.651,
        "text": "jump_left_skull(X) :- skull_jump_left(P, E)."
      },
      {
        "head": "jump_right_skull(X)",
        "w": 0.436,
        "text": "jump_right_skull(X) :- skull_jump_right(P, E)."
      },
      {
        "head": "jump_right_gap(X)",
        "w": 0.475,
        "text": "jump_right_gap(X) :- right_rope_or_top_gap(P, R)."
      },
      {
        "head": "jump_left_rope(X)",
        "w": 0.465,
        "text": "jump_left_rope(X) :- has_key(P), left_rope_gap(P, R)."
      },
      {
        "head": "jump_grab_key(X)",
        "w": 0.472,
        "text": "jump_grab_key(X) :- key_present(K), key_jump_zone(P, K)."
      },
      {
        "head": "left_to_key(X)",
        "w": 0.602,
        "text": "left_to_key(X) :- key_present(K), target_left(P), safe_path(P)."
      },
      {
        "head": "right_to_key(X)",
        "w": 0.543,
        "text": "right_to_key(X) :- key_present(K), target_right(P), safe_path(P)."
      },
      {
        "head": "right_to_door(X)",
        "w": 0.484,
        "text": "right_to_door(X) :- has_key(P), goal_right(P), safe_path(P)."
      },
      {
        "head": "left_to_door(X)",
        "w": 0.361,
        "text": "left_to_door(X) :- has_key(P), goal_left(P), safe_path(P)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 20.83,
    "scobotsStd": 29.46,
    "scobotsSec": 42.62,
    "scobotsCurve": [
      8.33,
      0.0,
      22.92,
      16.67,
      0.0,
      2.08,
      2.08,
      4.17,
      20.83
    ],
    "scobotsCurveStd": [
      11.79,
      0.0,
      32.41,
      11.79,
      0.0,
      2.95,
      2.95,
      5.89,
      25.17
    ],
    "viperTreeMean": 0.0,
    "viperFidelity": 1.0,
    "blendrlMean": 400.0,
    "blendrlStd": 0.0,
    "blendrlSec": 21.45,
    "blendrlCurve": [
      400.0,
      400.0,
      400.0,
      266.67,
      133.33,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "blendrlCurveStd": [
      0.0,
      0.0,
      0.0,
      188.56,
      188.56,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "blendrlBeta": 0.758,
    "blendrlBetaReact": 0.871,
    "blendrlBetaCalm": 0.757,
    "blendrlEntropy": 0.798,
    "blendrlRole": "Neural: skull & gap jump timing \u00b7 Logic: multi-stage key-to-door route",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 0.0,
    "classicStd": 0.0,
    "viperTreeStd": 0.0,
    "refOcStd": 0.0,
    "refPixelStd": 43.0
  },
  "mspacman": {
    "id": "mspacman",
    "name": "MsPacman",
    "cat": "Maze & Sparse",
    "isJax15": true,
    "nClauses": 12,
    "framesM": 0.9,
    "secPerSeed": 9.78,
    "fps": 92097,
    "random": 162.5,
    "classic": 2170.0,
    "neuralMean": 152.08,
    "neuralStd": 8.68,
    "nudgeMean": 1969.79,
    "nudgeStd": 500.51,
    "refOc": 1270.0,
    "refPixel": 2406.0,
    "refOcatari": 994.0,
    "stepsK": [
      0,
      147,
      295,
      442,
      590,
      737,
      885,
      901
    ],
    "nudgeCurve": [
      1910.21,
      2203.12,
      1490.83,
      1674.17,
      2198.12,
      1816.46,
      1766.67,
      1672.71
    ],
    "nudgeCurveStd": [
      260.1,
      525.07,
      197.09,
      582.87,
      705.3,
      461.38,
      169.62,
      207.65
    ],
    "neuralCurve": [
      150.0,
      70.0,
      93.33,
      123.33,
      123.33,
      123.33,
      124.58,
      93.33
    ],
    "neuralCurveStd": [
      58.81,
      0.0,
      33.0,
      38.59,
      38.59,
      38.59,
      39.8,
      33.0
    ],
    "clauses": [
      {
        "head": "up_hunt_blue(X)",
        "w": 0.882,
        "text": "up_hunt_blue(X) :- scared_ghost_close(P, G), above(P, G)."
      },
      {
        "head": "down_hunt_blue(X)",
        "w": 0.753,
        "text": "down_hunt_blue(X) :- scared_ghost_close(P, G), below(P, G)."
      },
      {
        "head": "right_hunt_blue(X)",
        "w": 0.724,
        "text": "right_hunt_blue(X) :- scared_ghost_close(P, G), on_right(P, G)."
      },
      {
        "head": "right_pellet(X)",
        "w": 0.667,
        "text": "right_pellet(X) :- on_right(P, Pel_near), safe_from_ghosts(P, G)."
      },
      {
        "head": "left_pellet(X)",
        "w": 0.626,
        "text": "left_pellet(X) :- on_left(P, Pel_near), safe_from_ghosts(P, G)."
      },
      {
        "head": "up_flee_ghost(X)",
        "w": 0.563,
        "text": "up_flee_ghost(X) :- danger_ghost_close(P, G), below(P, G)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 859.38,
    "scobotsStd": 58.98,
    "scobotsSec": 21.01,
    "scobotsCurve": [
      177.08,
      404.79,
      470.0,
      480.83,
      694.38,
      826.46,
      857.5,
      853.12,
      899.17
    ],
    "scobotsCurveStd": [
      0.78,
      9.65,
      31.92,
      35.88,
      113.51,
      162.55,
      165.19,
      102.68,
      96.06
    ],
    "viperTreeMean": 368.33,
    "viperFidelity": 0.926,
    "blendrlMean": 1763.33,
    "blendrlStd": 72.96,
    "blendrlSec": 13.8,
    "blendrlCurve": [
      2382.5,
      1981.25,
      1410.0,
      1799.17,
      1614.17,
      1541.67,
      2010.0,
      1551.67,
      1666.25,
      1562.92,
      1795.0
    ],
    "blendrlCurveStd": [
      320.85,
      446.14,
      422.8,
      842.78,
      296.67,
      502.01,
      881.1,
      256.94,
      211.82,
      234.35,
      200.05
    ],
    "blendrlBeta": 0.166,
    "blendrlBetaReact": 0.535,
    "blendrlBetaCalm": 0.083,
    "blendrlEntropy": 0.647,
    "blendrlRole": "Neural: close ghost corridor escape \u00b7 Logic: pellet & scared-ghost routing",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 73.02,
    "classicStd": 912.35,
    "viperTreeStd": 98.41,
    "refOcStd": 93.1,
    "refPixelStd": 127.2
  },
  "phoenix": {
    "id": "phoenix",
    "name": "Phoenix",
    "cat": "Shooters",
    "isJax15": true,
    "nClauses": 9,
    "framesM": 0.9,
    "secPerSeed": 9.29,
    "fps": 97018,
    "random": 446.25,
    "classic": 3030.0,
    "neuralMean": 80.0,
    "neuralStd": 43.2,
    "nudgeMean": 2623.33,
    "nudgeStd": 340.33,
    "refOc": 2360.0,
    "refPixel": 11419.0,
    "refOcatari": null,
    "stepsK": [
      0,
      147,
      295,
      442,
      590,
      737,
      885,
      901
    ],
    "nudgeCurve": [
      2623.33,
      1240.0,
      86.67,
      680.0,
      366.67,
      140.0,
      146.67,
      146.67
    ],
    "nudgeCurveStd": [
      340.33,
      229.93,
      67.99,
      750.64,
      363.81,
      43.2,
      41.1,
      41.1
    ],
    "neuralCurve": [
      46.67,
      0.0,
      33.33,
      66.67,
      0.0,
      33.33,
      13.33,
      0.0
    ],
    "neuralCurveStd": [
      37.71,
      0.0,
      33.99,
      49.89,
      0.0,
      47.14,
      18.86,
      0.0
    ],
    "clauses": [
      {
        "head": "right_aim_enemy(X)",
        "w": 0.498,
        "text": "right_aim_enemy(X) :- on_right(P, E_near), safe_above(P, M)."
      },
      {
        "head": "fire_boss(X)",
        "w": 0.496,
        "text": "fire_boss(X) :- same_x(P, Boss), active(Boss)."
      },
      {
        "head": "right_dodge_pure(X)",
        "w": 0.491,
        "text": "right_dodge_pure(X) :- bullet_above_left(P, M)."
      },
      {
        "head": "shield_imminent(X)",
        "w": 0.488,
        "text": "shield_imminent(X) :- bullet_imminent(P, M)."
      },
      {
        "head": "left_aim_enemy(X)",
        "w": 0.485,
        "text": "left_aim_enemy(X) :- on_left(P, E_near), safe_above(P, M)."
      },
      {
        "head": "right_dodge_shot(X)",
        "w": 0.485,
        "text": "right_dodge_shot(X) :- bullet_above_left(P, M), room_right(P)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 2001.67,
    "scobotsStd": 896.59,
    "scobotsSec": 19.61,
    "scobotsCurve": [
      562.92,
      544.58,
      737.29,
      1002.5,
      1183.75,
      1580.21,
      1725.83,
      1516.25,
      1991.25
    ],
    "scobotsCurveStd": [
      92.05,
      8.68,
      170.87,
      121.95,
      274.96,
      428.55,
      232.92,
      253.61,
      824.99
    ],
    "viperTreeMean": 200.0,
    "viperFidelity": 0.863,
    "blendrlMean": 3196.67,
    "blendrlStd": 614.29,
    "blendrlSec": 11.88,
    "blendrlCurve": [
      2920.0,
      1563.33,
      1460.0,
      813.33,
      843.33,
      180.0,
      166.67,
      186.67,
      946.67,
      120.0,
      113.33
    ],
    "blendrlCurveStd": [
      602.16,
      1113.32,
      1448.4,
      671.18,
      573.31,
      74.83,
      111.16,
      95.68,
      1169.2,
      28.28,
      33.99
    ],
    "blendrlBeta": 0.333,
    "blendrlBetaReact": 0.449,
    "blendrlBetaCalm": 0.148,
    "blendrlEntropy": 0.918,
    "blendrlRole": "Neural: rapid shooting & bullet weave \u00b7 Logic: wave column tracking",
    "blendrlMods": {},
    "inScobotsOrig": false,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 249.05,
    "classicStd": 0.0,
    "viperTreeStd": 123.29,
    "refOcStd": 282.8,
    "refPixelStd": 4579.7
  },
  "pong": {
    "id": "pong",
    "name": "Pong",
    "cat": "Paddle & Ball",
    "isJax15": true,
    "nClauses": 6,
    "framesM": 1.06,
    "secPerSeed": 0.62,
    "fps": 1717471,
    "random": -19.5,
    "classic": 21.0,
    "neuralMean": -21.0,
    "neuralStd": 0.0,
    "nudgeMean": 20.67,
    "nudgeStd": 0.47,
    "refOc": 19.5,
    "refPixel": 20.9,
    "refOcatari": 20.5,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      17.0,
      13.67,
      -2.67,
      3.0,
      10.67,
      4.67,
      5.0,
      1.67
    ],
    "nudgeCurveStd": [
      4.97,
      5.44,
      13.91,
      2.94,
      7.85,
      3.3,
      3.56,
      0.94
    ],
    "neuralCurve": [
      -21.0,
      -21.0,
      -21.0,
      -21.0,
      -21.0,
      -21.0,
      -21.0,
      -21.0
    ],
    "neuralCurveStd": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "down_track_ball(X)",
        "w": 0.5,
        "text": "down_track_ball(X) :- below(P, B), active(B)."
      },
      {
        "head": "noop_aligned(X)",
        "w": 0.495,
        "text": "noop_aligned(X) :- same_y(P, B), far_x(P, B)."
      },
      {
        "head": "up_intercept(X)",
        "w": 0.491,
        "text": "up_intercept(X) :- above_edge(P, B), close_x(P, B), active(B)."
      },
      {
        "head": "down_intercept(X)",
        "w": 0.491,
        "text": "down_intercept(X) :- below_edge(P, B), close_x(P, B), active(B)."
      },
      {
        "head": "fire_serve(X)",
        "w": 0.488,
        "text": "fire_serve(X) :- ball_inactive(B)."
      },
      {
        "head": "up_track_ball(X)",
        "w": 0.479,
        "text": "up_track_ball(X) :- above(P, B), active(B)."
      }
    ],
    "mods": {
      "lazy_enemy": {
        "mean": 21.0,
        "std": 0.0
      },
      "random_enemy": {
        "mean": 21.0,
        "std": 0.0
      }
    },
    "extra": null,
    "scobotsMean": 21.0,
    "scobotsStd": 0.0,
    "scobotsSec": 2.26,
    "scobotsCurve": [
      -19.44,
      -18.23,
      5.48,
      12.67,
      17.33,
      18.25,
      17.44,
      17.38,
      17.65
    ],
    "scobotsCurveStd": [
      0.09,
      1.89,
      12.32,
      9.74,
      2.87,
      2.61,
      5.04,
      2.86,
      4.06
    ],
    "viperTreeMean": -5.33,
    "viperFidelity": 0.945,
    "blendrlMean": 21.0,
    "blendrlStd": 0.0,
    "blendrlSec": 2.42,
    "blendrlCurve": [
      21.0,
      5.0,
      -4.0,
      1.33,
      11.0,
      10.0,
      11.67,
      13.67,
      13.67,
      13.33
    ],
    "blendrlCurveStd": [
      0.0,
      6.38,
      10.03,
      13.1,
      8.52,
      8.29,
      3.86,
      10.37,
      8.99,
      8.81
    ],
    "blendrlBeta": 0.536,
    "blendrlBetaReact": 0.758,
    "blendrlBetaCalm": 0.44,
    "blendrlEntropy": 0.996,
    "blendrlRole": "Neural: paddle-edge angle return \u00b7 Logic: center tracking & serve",
    "blendrlMods": {
      "lazy_enemy": {
        "mean": 21.0,
        "std": 0.0,
        "betaMean": 0.339
      },
      "random_enemy": {
        "mean": 21.0,
        "std": 0.0,
        "betaMean": 0.151
      }
    },
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 0.71,
    "classicStd": 0.0,
    "viperTreeStd": 10.87,
    "refOcStd": 0.4,
    "refPixelStd": 0.1
  },
  "seaquest": {
    "id": "seaquest",
    "name": "Seaquest",
    "cat": "Shooters",
    "isJax15": true,
    "nClauses": 12,
    "framesM": 0.98,
    "secPerSeed": 7.04,
    "fps": 139689,
    "random": 12.5,
    "classic": 437.5,
    "neuralMean": 202.92,
    "neuralStd": 148.93,
    "nudgeMean": 444.58,
    "nudgeStd": 34.34,
    "refOc": 1767.0,
    "refPixel": 2021.0,
    "refOcatari": 898.0,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983
    ],
    "nudgeCurve": [
      443.33,
      256.67,
      157.5,
      160.0,
      151.67,
      156.67,
      155.83
    ],
    "nudgeCurveStd": [
      21.99,
      21.66,
      7.07,
      7.14,
      2.36,
      4.25,
      4.82
    ],
    "neuralCurve": [
      8.33,
      145.42,
      111.67,
      111.67,
      197.5,
      91.25,
      97.08
    ],
    "neuralCurveStd": [
      8.5,
      56.92,
      23.83,
      23.83,
      142.14,
      8.1,
      13.78
    ],
    "clauses": [
      {
        "head": "recenter_left(X)",
        "w": 0.518,
        "text": "recenter_left(X) :- near_right_edge(P), underwater(P), safe(P, T)."
      },
      {
        "head": "down_to_enemy(X)",
        "w": 0.517,
        "text": "down_to_enemy(X) :- enemy_below(P, E), underwater(P), safe(P, T)."
      },
      {
        "head": "down_dive(X)",
        "w": 0.498,
        "text": "down_dive(X) :- at_surface(P), oxygen_full(O)."
      },
      {
        "head": "shoot_left(X)",
        "w": 0.496,
        "text": "shoot_left(X) :- enemy_same_y_left(P, E), safe(P, T), not_left_wall(P)."
      },
      {
        "head": "recenter_right(X)",
        "w": 0.491,
        "text": "recenter_right(X) :- near_left_edge(P), underwater(P), safe(P, T)."
      },
      {
        "head": "down_evade_shoot(X)",
        "w": 0.488,
        "text": "down_evade_shoot(X) :- threat_close_above(P, T), room_below(P)."
      }
    ],
    "mods": {
      "unlimited_oxygen": {
        "mean": 778.75,
        "std": 55.89
      }
    },
    "extra": null,
    "scobotsMean": 440.0,
    "scobotsStd": 84.3,
    "scobotsSec": 16.33,
    "scobotsCurve": [
      65.0,
      317.08,
      329.17,
      268.75,
      255.42,
      299.58,
      342.5,
      471.25,
      465.83
    ],
    "scobotsCurveStd": [
      36.41,
      36.94,
      22.58,
      16.43,
      42.44,
      29.48,
      52.12,
      107.49,
      142.3
    ],
    "viperTreeMean": 266.67,
    "viperFidelity": 0.821,
    "blendrlMean": 1375.83,
    "blendrlStd": 457.83,
    "blendrlSec": 27.55,
    "blendrlCurve": [
      143.75,
      315.0,
      555.0,
      1382.92,
      1117.08,
      1178.75,
      1600.0,
      1556.25,
      1162.5,
      1969.17
    ],
    "blendrlCurveStd": [
      90.16,
      132.4,
      241.12,
      533.34,
      448.34,
      289.31,
      728.11,
      465.53,
      242.2,
      474.31
    ],
    "blendrlBeta": 0.451,
    "blendrlBetaReact": 0.914,
    "blendrlBetaCalm": 0.225,
    "blendrlEntropy": 0.993,
    "blendrlRole": "Neural: shark/sub shooting & torpedo evasion \u00b7 Logic: oxygen & 6-diver rescue",
    "blendrlMods": {
      "unlimited_oxygen": {
        "mean": 3663.75,
        "std": 1528.71,
        "betaMean": 0.478
      }
    },
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": true,
    "randomStd": 21.07,
    "classicStd": 91.07,
    "viperTreeStd": 41.3,
    "refOcStd": 105.5,
    "refPixelStd": 72.1
  },
  "skiing": {
    "id": "skiing",
    "name": "Skiing",
    "cat": "Sports",
    "isJax15": true,
    "nClauses": 9,
    "framesM": 1.31,
    "secPerSeed": 1.2,
    "fps": 1093068,
    "random": -7423.56,
    "classic": -13830.0,
    "neuralMean": -16667.0,
    "neuralStd": 0.0,
    "nudgeMean": -10379.33,
    "nudgeStd": 657.45,
    "refOc": -17094.0,
    "refPixel": -29972.0,
    "refOcatari": -29300.0,
    "stepsK": [
      0,
      213,
      426,
      639,
      852,
      1065,
      1278,
      1311
    ],
    "nudgeCurve": [
      -13872.33,
      -13650.67,
      -13677.33,
      -12350.33,
      -11967.0,
      -11813.33,
      -10379.33,
      -10604.33
    ],
    "nudgeCurveStd": [
      59.87,
      684.52,
      1188.9,
      1197.53,
      820.63,
      615.76,
      657.45,
      339.55
    ],
    "neuralCurve": [
      -16667.0,
      -16667.0,
      -16667.0,
      -16667.0,
      -16667.0,
      -16667.0,
      -16667.0,
      -16667.0
    ],
    "neuralCurveStd": [
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "left_dodge_tree(X)",
        "w": 0.336,
        "text": "left_dodge_tree(X) :- tree_ahead_right(P, T), not_hard_left(P)."
      },
      {
        "head": "right_unbrake(X)",
        "w": 0.303,
        "text": "right_unbrake(X) :- hard_left(P)."
      },
      {
        "head": "noop_fast_tuck(X)",
        "w": 0.258,
        "text": "noop_fast_tuck(X) :- facing_down(P), gate_aligned_or_carving(P, G)."
      },
      {
        "head": "left_unbrake(X)",
        "w": 0.198,
        "text": "left_unbrake(X) :- hard_right(P)."
      },
      {
        "head": "right_dodge_tree(X)",
        "w": 0.151,
        "text": "right_dodge_tree(X) :- tree_ahead_left(P, T), not_hard_right(P)."
      },
      {
        "head": "left_straighten(X)",
        "w": 0.11,
        "text": "left_straighten(X) :- gate_aligned(P, G), angled_right(P)."
      }
    ],
    "mods": {},
    "extra": {
      "classic_gates_passed": 20,
      "classic_true_ale_score": -3830.0,
      "nudge_gates_passed": 11,
      "nudge_true_ale_score": -8450.0,
      "note": "jax_skiing.py L882 inverts end_penalty: charges -500 per PASSED gate instead of missed gate."
    },
    "scobotsMean": -5440.0,
    "scobotsStd": 1009.0,
    "scobotsSec": 3.5,
    "scobotsCurve": [
      -7482.6,
      -11848.42,
      -12786.79,
      -9010.23,
      -7264.48,
      -7231.06,
      -6837.35,
      -9068.25,
      -8523.19
    ],
    "scobotsCurveStd": [
      171.36,
      1897.96,
      2810.8,
      3465.35,
      2432.79,
      1937.93,
      2332.41,
      2756.18,
      2508.76
    ],
    "viperTreeMean": -7496.67,
    "viperFidelity": 0.917,
    "blendrlMean": -9457.0,
    "blendrlStd": 908.65,
    "blendrlSec": 3.07,
    "blendrlCurve": [
      -13830.0,
      -13974.0,
      -14060.33,
      -15049.0,
      -12528.0,
      -12701.0,
      -10987.0,
      -10060.33,
      -10721.33
    ],
    "blendrlCurveStd": [
      0.0,
      32.54,
      310.8,
      1147.31,
      1432.35,
      1268.26,
      2779.41,
      1396.23,
      614.14
    ],
    "blendrlBeta": 0.02,
    "blendrlBetaReact": 0.02,
    "blendrlBetaCalm": 0.02,
    "blendrlEntropy": 0.141,
    "blendrlRole": "Neural: fine carving & tree weaving \u00b7 Logic: downhill gate alignment",
    "blendrlMods": {},
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 1023.13,
    "classicStd": 0.0,
    "viperTreeStd": 711.82,
    "refOcStd": 10560.6,
    "refPixelStd": 2.9
  },
  "tennis": {
    "id": "tennis",
    "name": "Tennis",
    "cat": "Sports",
    "isJax15": true,
    "nClauses": 11,
    "framesM": 1.06,
    "secPerSeed": 1.43,
    "fps": 745137,
    "random": -23.12,
    "classic": 0.0,
    "neuralMean": 0.0,
    "neuralStd": 0.0,
    "nudgeMean": 2.0,
    "nudgeStd": 0.82,
    "refOc": 7.6,
    "refPixel": 3.3,
    "refOcatari": -2.7,
    "stepsK": [
      0,
      164,
      328,
      492,
      655,
      819,
      983,
      1065
    ],
    "nudgeCurve": [
      0.0,
      0.33,
      0.67,
      1.67,
      1.0,
      0.33,
      0.0,
      0.0
    ],
    "nudgeCurveStd": [
      0.0,
      0.47,
      0.47,
      1.25,
      1.41,
      0.47,
      0.0,
      0.0
    ],
    "neuralCurve": [
      0.0,
      -16.0,
      -16.0,
      -8.0,
      -8.0,
      -8.0,
      0.0,
      0.0
    ],
    "neuralCurveStd": [
      0.0,
      11.31,
      11.31,
      11.31,
      11.31,
      11.31,
      0.0,
      0.0
    ],
    "clauses": [
      {
        "head": "downright_intercept(X)",
        "w": 0.899,
        "text": "downright_intercept(X) :- target_below(P, T), target_right(P, T)."
      },
      {
        "head": "winner_right(X)",
        "w": 0.898,
        "text": "winner_right(X) :- ball_close(P, B), enemy_left_side(E)."
      },
      {
        "head": "upright_intercept(X)",
        "w": 0.765,
        "text": "upright_intercept(X) :- target_above(P, T), target_right(P, T)."
      },
      {
        "head": "right_track(X)",
        "w": 0.715,
        "text": "right_track(X) :- target_right(P, T), same_target_y(P, T)."
      },
      {
        "head": "upleft_intercept(X)",
        "w": 0.554,
        "text": "upleft_intercept(X) :- target_above(P, T), target_left(P, T)."
      },
      {
        "head": "downleft_intercept(X)",
        "w": 0.408,
        "text": "downleft_intercept(X) :- target_below(P, T), target_left(P, T)."
      }
    ],
    "mods": {},
    "extra": null,
    "scobotsMean": 3.81,
    "scobotsStd": 1.87,
    "scobotsSec": 3.45,
    "scobotsCurve": [
      -1.0,
      -10.33,
      0.67,
      1.02,
      1.0,
      0.69,
      1.5,
      3.04,
      2.6
    ],
    "scobotsCurveStd": [
      1.41,
      7.41,
      0.94,
      0.03,
      0.36,
      0.37,
      0.5,
      1.36,
      2.4
    ],
    "viperTreeMean": -1.0,
    "viperFidelity": 0.855,
    "blendrlMean": 1.67,
    "blendrlStd": 0.47,
    "blendrlSec": 3.87,
    "blendrlCurve": [
      0.0,
      0.33,
      1.0,
      0.33,
      0.0,
      1.0,
      0.67,
      0.0,
      0.33,
      0.33
    ],
    "blendrlCurveStd": [
      0.0,
      0.47,
      0.82,
      0.47,
      0.0,
      0.82,
      0.47,
      0.0,
      0.47,
      0.47
    ],
    "blendrlBeta": 0.427,
    "blendrlBetaReact": 0.683,
    "blendrlBetaCalm": 0.419,
    "blendrlEntropy": 0.984,
    "blendrlRole": "Neural: reactive swing & volley timing \u00b7 Logic: baseline positioning",
    "blendrlMods": {},
    "inScobotsOrig": true,
    "inNudgeOrig": false,
    "inBlendrlOrig": false,
    "randomStd": 1.05,
    "classicStd": 0.0,
    "viperTreeStd": 1.41,
    "refOcStd": 0.9,
    "refPixelStd": 17.4
  }
};
