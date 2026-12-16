// Auto-generated from verified 3-seed pure-JAX NUDGE-JAXtari-15 benchmark runs
// Source code: k4ntz/JAXtari scripts/nudge_jax15/ (Apple M4 Pro CPU, frame_skip=4)

export const NUDGE_JAX15_ORDER = ["asteroids", "beamrider", "breakout", "enduro", "freeway", "frostbite", "gravitar", "kangaroo", "montezumarevenge", "mspacman", "phoenix", "pong", "seaquest", "skiing", "tennis", "asterix"];

export const NUDGE_JAX15_DATA = {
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
  },
  "montezumarevenge": {
    "id": "montezumarevenge",
    "name": "Montezuma's Revenge",
    "cat": "Maze & Sparse",
    "isJax15": true,
    "nClauses": 11,
    "framesM": 0.82,
    "secPerSeed": 18.33,
    "fps": 44690,
    "random": 0.0,
    "classic": 100.0,
    "neuralMean": 0.0,
    "neuralStd": 0.0,
    "nudgeMean": 100.0,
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
      100.0,
      33.33,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "nudgeCurveStd": [
      0.0,
      47.14,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0,
      0.0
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
        "head": "right_to_door(X)",
        "w": 0.509,
        "text": "right_to_door(X) :- no_key_in_room, goal_right(P), not_climbing, safe_skull(P, E)."
      },
      {
        "head": "up_left_ladder(X)",
        "w": 0.5,
        "text": "up_left_ladder(X) :- key_present(K), on_left_ladder(P, L)."
      },
      {
        "head": "jump_right_skull(X)",
        "w": 0.5,
        "text": "jump_right_skull(X) :- skull_close_right(P, E)."
      },
      {
        "head": "left_to_door(X)",
        "w": 0.499,
        "text": "left_to_door(X) :- no_key_in_room, goal_left(P), not_climbing, safe_skull(P, E)."
      },
      {
        "head": "up_ladder_door(X)",
        "w": 0.496,
        "text": "up_ladder_door(X) :- no_key_in_room, on_climb_ladder(P, L)."
      },
      {
        "head": "jump_onto_rope(X)",
        "w": 0.495,
        "text": "jump_onto_rope(X) :- key_present(K), rope_right_gap(P, R)."
      }
    ],
    "mods": {},
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    "extra": null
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
    }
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
    "extra": null
  },
  "asterix": {
    "id": "asterix",
    "name": "Asterix*",
    "cat": "Paper Atari",
    "isJax15": false,
    "nClauses": 11,
    "framesM": 2.46,
    "secPerSeed": 12.8,
    "fps": 191919,
    "random": 66.67,
    "classic": null,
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
    }
  }
};
