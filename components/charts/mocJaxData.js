/* Auto-generated from /Users/kantoz/Research/JAXAtari/scripts/moc_jax/results/
 * Pure-JAX / Flax MOC reproduction across 19 JAXAtari environments
 * (15/15 JAXAtari-15 + 8/8 Original MOC; 19-game downstream RL).
 */

export const JAX_MOC_SUMMARY_ALL = {
  "n_games": 19,
  "of_f1": 85.97,
  "space": {
    "f1": 7.18,
    "count_acc": 5.71,
    "avg_ap": 2.14,
    "ami": 8.38,
    "fsa_1": 22.59,
    "fsa_4": 26.21,
    "fsa_16": 28.48,
    "fsa_64": 31.88,
    "cluster_acc": 32.73
  },
  "space+m": {
    "f1": 78.86,
    "count_acc": 43.15,
    "avg_ap": 35.75,
    "ami": 58.39,
    "fsa_1": 75.54,
    "fsa_4": 85.36,
    "fsa_16": 91.83,
    "fsa_64": 94.71,
    "cluster_acc": 83.04
  },
  "space+moc": {
    "f1": 78.7,
    "count_acc": 43.25,
    "avg_ap": 35.64,
    "ami": 65.06,
    "fsa_1": 80.93,
    "fsa_4": 88.63,
    "fsa_16": 93.51,
    "fsa_64": 95.47,
    "cluster_acc": 87.51
  },
  "slat": {
    "fg_ari": 1.19,
    "ami": 2.05,
    "fsa_1": 7.62,
    "fsa_16": 8.71
  },
  "slat+moc": {
    "fg_ari": 43.77,
    "ami": 36.99,
    "fsa_1": 53.27,
    "fsa_16": 64.64
  }
};

export const JAX_MOC_SUMMARY_JAX15 = {
  "n_games": 15,
  "of_f1": 84.88,
  "space": {
    "f1": 5.74,
    "count_acc": 7.2,
    "avg_ap": 1.78,
    "ami": 10.17,
    "fsa_1": 24.55,
    "fsa_4": 28.0,
    "fsa_16": 30.82,
    "fsa_64": 34.3,
    "cluster_acc": 33.78
  },
  "space+m": {
    "f1": 76.25,
    "count_acc": 42.9,
    "avg_ap": 31.84,
    "ami": 55.04,
    "fsa_1": 76.63,
    "fsa_4": 85.31,
    "fsa_16": 91.3,
    "fsa_64": 94.41,
    "cluster_acc": 82.74
  },
  "space+moc": {
    "f1": 76.06,
    "count_acc": 43.0,
    "avg_ap": 31.91,
    "ami": 62.78,
    "fsa_1": 82.26,
    "fsa_4": 88.85,
    "fsa_16": 93.35,
    "fsa_64": 95.25,
    "cluster_acc": 87.64
  },
  "slat": {
    "fg_ari": 1.43,
    "ami": 2.62,
    "fsa_1": 4.37,
    "fsa_16": 5.2
  },
  "slat+moc": {
    "fg_ari": 44.43,
    "ami": 34.16,
    "fsa_1": 48.7,
    "fsa_16": 57.55
  }
};

export const JAX_MOC_SUMMARY_MOC8 = {
  "n_games": 8,
  "of_f1": 90.56,
  "space": {
    "f1": 6.37,
    "count_acc": 0.07,
    "avg_ap": 1.77,
    "ami": 1.55,
    "fsa_1": 12.59,
    "fsa_4": 15.67,
    "fsa_16": 16.37,
    "fsa_64": 19.45,
    "cluster_acc": 23.32
  },
  "space+m": {
    "f1": 85.95,
    "count_acc": 44.77,
    "avg_ap": 39.62,
    "ami": 60.76,
    "fsa_1": 71.1,
    "fsa_4": 83.02,
    "fsa_16": 90.68,
    "fsa_64": 93.43,
    "cluster_acc": 80.36
  },
  "space+moc": {
    "f1": 85.28,
    "count_acc": 44.58,
    "avg_ap": 39.28,
    "ami": 68.87,
    "fsa_1": 75.97,
    "fsa_4": 85.91,
    "fsa_16": 91.82,
    "fsa_64": 94.0,
    "cluster_acc": 83.99
  },
  "slat": {
    "fg_ari": -0.69,
    "ami": 0.86,
    "fsa_1": 13.33,
    "fsa_16": 15.52
  },
  "slat+moc": {
    "fg_ari": 49.66,
    "ami": 39.45,
    "fsa_1": 55.8,
    "fsa_16": 73.72
  }
};

export const JAX_MOC_SUMMARY = JAX_MOC_SUMMARY_JAX15;

export const JAX_MOC_GAMES = [
  {
    "id": "airraid",
    "name": "Air Raid",
    "short": "Air Raid",
    "inJax15": false,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy",
      "Building",
      "PlayerShot",
      "EnemyShot"
    ],
    "ofF1": 91.05,
    "spF1": 29.86,
    "spF1s": 20.75,
    "woF1": 88.03,
    "woF1s": 0.62,
    "mocF1": 87.81,
    "mocF1s": 0.47,
    "spAcc": 0.0,
    "woAcc": 26.56,
    "mocAcc": 28.52,
    "spAp": 7.35,
    "woAp": 61.64,
    "mocAp": 60.65,
    "slatAri": 1.38,
    "slatMocAri": 78.32,
    "spSteps": null,
    "woSteps": 83.3,
    "mocSteps": 75.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 13.74,
        "std": 6.72
      },
      {
        "step": 50,
        "f1": 17.03,
        "std": 11.79
      },
      {
        "step": 75,
        "f1": 19.02,
        "std": 13.5
      },
      {
        "step": 100,
        "f1": 20.19,
        "std": 15.45
      },
      {
        "step": 150,
        "f1": 24.65,
        "std": 16.99
      },
      {
        "step": 200,
        "f1": 28.59,
        "std": 19.86
      },
      {
        "step": 300,
        "f1": 29.61,
        "std": 20.56
      },
      {
        "step": 450,
        "f1": 29.86,
        "std": 20.75
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 14.6,
        "std": 16.82
      },
      {
        "step": 50,
        "f1": 41.29,
        "std": 1.13
      },
      {
        "step": 75,
        "f1": 67.55,
        "std": 17.25
      },
      {
        "step": 100,
        "f1": 83.54,
        "std": 1.21
      },
      {
        "step": 150,
        "f1": 86.23,
        "std": 0.22
      },
      {
        "step": 200,
        "f1": 87.71,
        "std": 0.23
      },
      {
        "step": 300,
        "f1": 87.94,
        "std": 0.4
      },
      {
        "step": 450,
        "f1": 88.03,
        "std": 0.62
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 14.6,
        "std": 16.82
      },
      {
        "step": 50,
        "f1": 41.29,
        "std": 1.13
      },
      {
        "step": 75,
        "f1": 77.55,
        "std": 5.71
      },
      {
        "step": 100,
        "f1": 83.9,
        "std": 0.79
      },
      {
        "step": 150,
        "f1": 87.09,
        "std": 0.39
      },
      {
        "step": 200,
        "f1": 87.73,
        "std": 0.31
      },
      {
        "step": 300,
        "f1": 88.06,
        "std": 0.23
      },
      {
        "step": 450,
        "f1": 87.81,
        "std": 0.47
      }
    ],
    "spAmi": 0.0,
    "woAmi": 72.94,
    "mocAmi": 74.67,
    "slatAmi": 0.0,
    "slatMocAmi": 37.31,
    "fsa1": [
      0.0,
      78.0,
      83.28
    ],
    "fsa4": [
      0.0,
      89.61,
      90.85
    ],
    "fsa16": [
      0.0,
      94.95,
      94.48
    ],
    "fsa64": [
      0.0,
      96.82,
      96.82
    ],
    "cluster": [
      0.0,
      88.66,
      93.6
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      82.96,
      96.92,
      100.0,
      100.0
    ],
    "spApS": 4.61,
    "woApS": 1.07,
    "mocApS": 0.41,
    "slatAriS": 2.74,
    "slatMocAriS": 2.51,
    "spAmiS": 0.0,
    "woAmiS": 3.91,
    "mocAmiS": 2.09,
    "slatAmiS": 0.0,
    "slatMocAmiS": 4.08,
    "fsa1S": [
      0.0,
      3.95,
      0.35
    ],
    "fsa4S": [
      0.0,
      2.41,
      3.43
    ],
    "fsa16S": [
      0.0,
      0.56,
      1.66
    ],
    "fsa64S": [
      0.0,
      0.18,
      0.29
    ],
    "clusterS": [
      0.0,
      5.03,
      1.94
    ]
  },
  {
    "id": "asteroids",
    "name": "Asteroids",
    "short": "Asteroids",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Asteroid",
      "Missile"
    ],
    "ofF1": 79.96,
    "spF1": 51.27,
    "spF1s": 7.64,
    "woF1": 79.19,
    "woF1s": 0.3,
    "mocF1": 79.36,
    "mocF1s": 0.15,
    "spAcc": 3.25,
    "woAcc": 39.45,
    "mocAcc": 41.28,
    "spAp": 22.33,
    "woAp": 50.48,
    "mocAp": 49.55,
    "slatAri": 0.65,
    "slatMocAri": 14.53,
    "spSteps": 150.0,
    "woSteps": 41.7,
    "mocSteps": 41.7,
    "spCurve": [
      {
        "step": 25,
        "f1": 10.89,
        "std": 3.58
      },
      {
        "step": 50,
        "f1": 31.93,
        "std": 15.68
      },
      {
        "step": 75,
        "f1": 35.43,
        "std": 17.58
      },
      {
        "step": 100,
        "f1": 38.53,
        "std": 20.5
      },
      {
        "step": 150,
        "f1": 42.04,
        "std": 16.84
      },
      {
        "step": 200,
        "f1": 39.67,
        "std": 15.2
      },
      {
        "step": 300,
        "f1": 47.1,
        "std": 9.69
      },
      {
        "step": 450,
        "f1": 51.27,
        "std": 7.64
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 33.12,
        "std": 23.14
      },
      {
        "step": 50,
        "f1": 61.33,
        "std": 2.56
      },
      {
        "step": 75,
        "f1": 66.2,
        "std": 1.26
      },
      {
        "step": 100,
        "f1": 70.84,
        "std": 1.5
      },
      {
        "step": 150,
        "f1": 74.17,
        "std": 0.64
      },
      {
        "step": 200,
        "f1": 76.38,
        "std": 0.68
      },
      {
        "step": 300,
        "f1": 78.62,
        "std": 0.32
      },
      {
        "step": 450,
        "f1": 79.19,
        "std": 0.3
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 40.01,
        "std": 11.83
      },
      {
        "step": 50,
        "f1": 59.97,
        "std": 0.93
      },
      {
        "step": 75,
        "f1": 66.84,
        "std": 0.94
      },
      {
        "step": 100,
        "f1": 71.46,
        "std": 0.74
      },
      {
        "step": 150,
        "f1": 72.55,
        "std": 1.0
      },
      {
        "step": 200,
        "f1": 76.47,
        "std": 0.82
      },
      {
        "step": 300,
        "f1": 78.63,
        "std": 0.21
      },
      {
        "step": 450,
        "f1": 79.36,
        "std": 0.15
      }
    ],
    "spAmi": 4.03,
    "woAmi": 4.54,
    "mocAmi": 4.49,
    "slatAmi": 0.0,
    "slatMocAmi": 7.98,
    "fsa1": [
      75.03,
      62.49,
      76.98
    ],
    "fsa4": [
      77.93,
      73.9,
      80.09
    ],
    "fsa16": [
      87.29,
      83.51,
      86.57
    ],
    "fsa64": [
      92.75,
      88.25,
      89.88
    ],
    "cluster": [
      98.84,
      84.87,
      92.15
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      34.15,
      44.81,
      49.84,
      49.96
    ],
    "spApS": 7.53,
    "woApS": 0.23,
    "mocApS": 0.42,
    "slatAriS": 0.65,
    "slatMocAriS": 0.36,
    "spAmiS": 1.49,
    "woAmiS": 0.35,
    "mocAmiS": 0.66,
    "slatAmiS": 0.0,
    "slatMocAmiS": 7.98,
    "fsa1S": [
      6.37,
      8.0,
      4.43
    ],
    "fsa4S": [
      4.49,
      3.16,
      2.35
    ],
    "fsa16S": [
      1.87,
      2.38,
      1.7
    ],
    "fsa64S": [
      2.17,
      0.73,
      1.32
    ],
    "clusterS": [
      0.08,
      9.52,
      8.38
    ]
  },
  {
    "id": "beamrider",
    "name": "Beamrider",
    "short": "Beamrider",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy",
      "PlayerShot",
      "EnemyShot",
      "Bonus"
    ],
    "ofF1": 71.93,
    "spF1": 9.29,
    "spF1s": 12.94,
    "woF1": 39.15,
    "woF1s": 0.53,
    "mocF1": 38.96,
    "mocF1s": 1.47,
    "spAcc": 3.91,
    "woAcc": 26.3,
    "mocAcc": 25.65,
    "spAp": 1.89,
    "woAp": 23.36,
    "mocAp": 23.08,
    "slatAri": -0.01,
    "slatMocAri": 73.69,
    "spSteps": null,
    "woSteps": null,
    "mocSteps": null,
    "spCurve": [
      {
        "step": 25,
        "f1": 7.53,
        "std": 8.1
      },
      {
        "step": 50,
        "f1": 11.41,
        "std": 12.37
      },
      {
        "step": 75,
        "f1": 12.67,
        "std": 11.67
      },
      {
        "step": 100,
        "f1": 10.09,
        "std": 13.19
      },
      {
        "step": 150,
        "f1": 9.87,
        "std": 13.56
      },
      {
        "step": 200,
        "f1": 9.06,
        "std": 12.54
      },
      {
        "step": 300,
        "f1": 9.25,
        "std": 12.76
      },
      {
        "step": 450,
        "f1": 9.29,
        "std": 12.94
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 11.74,
        "std": 16.6
      },
      {
        "step": 50,
        "f1": 39.56,
        "std": 1.09
      },
      {
        "step": 75,
        "f1": 40.3,
        "std": 0.12
      },
      {
        "step": 100,
        "f1": 40.39,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 40.48,
        "std": 0.06
      },
      {
        "step": 200,
        "f1": 40.56,
        "std": 0.07
      },
      {
        "step": 300,
        "f1": 37.95,
        "std": 2.62
      },
      {
        "step": 450,
        "f1": 39.15,
        "std": 0.53
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 11.74,
        "std": 16.6
      },
      {
        "step": 50,
        "f1": 40.06,
        "std": 0.47
      },
      {
        "step": 75,
        "f1": 40.39,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 40.39,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 40.44,
        "std": 0.07
      },
      {
        "step": 200,
        "f1": 39.64,
        "std": 1.18
      },
      {
        "step": 300,
        "f1": 38.08,
        "std": 3.72
      },
      {
        "step": 450,
        "f1": 38.96,
        "std": 1.47
      }
    ],
    "spAmi": 57.89,
    "woAmi": 77.99,
    "mocAmi": 76.16,
    "slatAmi": 0.0,
    "slatMocAmi": 89.66,
    "fsa1": [
      69.43,
      92.08,
      95.66
    ],
    "fsa4": [
      78.32,
      93.14,
      92.92
    ],
    "fsa16": [
      78.77,
      95.51,
      97.1
    ],
    "fsa64": [
      86.93,
      97.15,
      97.36
    ],
    "cluster": [
      98.11,
      93.54,
      94.61
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      96.12,
      96.12,
      95.04,
      94.22
    ],
    "spApS": 1.82,
    "woApS": 0.78,
    "mocApS": 1.67,
    "slatAriS": 0.01,
    "slatMocAriS": 1.72,
    "spAmiS": 42.36,
    "woAmiS": 5.17,
    "mocAmiS": 4.77,
    "slatAmiS": 0.0,
    "slatMocAmiS": 10.34,
    "fsa1S": [
      20.55,
      0.87,
      0.4
    ],
    "fsa4S": [
      15.43,
      2.63,
      5.72
    ],
    "fsa16S": [
      17.13,
      0.77,
      0.52
    ],
    "fsa64S": [
      17.79,
      0.35,
      0.6
    ],
    "clusterS": [
      1.94,
      0.29,
      0.57
    ]
  },
  {
    "id": "boxing",
    "name": "Boxing",
    "short": "Boxing",
    "inJax15": false,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "LeftBoxer",
      "RightBoxer"
    ],
    "ofF1": 90.15,
    "spF1": 13.82,
    "spF1s": 19.54,
    "woF1": 94.49,
    "woF1s": 0.66,
    "mocF1": 94.57,
    "mocF1s": 1.76,
    "spAcc": 0.39,
    "woAcc": 79.69,
    "mocAcc": 79.95,
    "spAp": 6.0,
    "woAp": 66.39,
    "mocAp": 65.25,
    "slatAri": 0.15,
    "slatMocAri": 29.84,
    "spSteps": null,
    "woSteps": 83.3,
    "mocSteps": 83.3,
    "spCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 200,
        "f1": 15.84,
        "std": 22.41
      },
      {
        "step": 300,
        "f1": 12.73,
        "std": 18.01
      },
      {
        "step": 450,
        "f1": 13.82,
        "std": 19.54
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 17.43,
        "std": 20.04
      },
      {
        "step": 75,
        "f1": 65.48,
        "std": 15.05
      },
      {
        "step": 100,
        "f1": 80.39,
        "std": 3.89
      },
      {
        "step": 150,
        "f1": 86.67,
        "std": 1.65
      },
      {
        "step": 200,
        "f1": 90.75,
        "std": 3.1
      },
      {
        "step": 300,
        "f1": 93.34,
        "std": 1.15
      },
      {
        "step": 450,
        "f1": 94.49,
        "std": 0.66
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 17.08,
        "std": 19.78
      },
      {
        "step": 75,
        "f1": 64.54,
        "std": 14.27
      },
      {
        "step": 100,
        "f1": 80.11,
        "std": 3.84
      },
      {
        "step": 150,
        "f1": 87.49,
        "std": 2.16
      },
      {
        "step": 200,
        "f1": 91.07,
        "std": 1.82
      },
      {
        "step": 300,
        "f1": 93.37,
        "std": 0.98
      },
      {
        "step": 450,
        "f1": 94.57,
        "std": 1.76
      }
    ],
    "spAmi": 1.74,
    "woAmi": 90.36,
    "mocAmi": 91.89,
    "slatAmi": -0.38,
    "slatMocAmi": 56.41,
    "fsa1": [
      18.0,
      92.26,
      98.66
    ],
    "fsa4": [
      30.91,
      98.57,
      98.65
    ],
    "fsa16": [
      30.16,
      98.59,
      98.51
    ],
    "fsa64": [
      31.02,
      98.83,
      99.11
    ],
    "cluster": [
      31.87,
      98.64,
      98.69
    ],
    "slatFsa": [
      29.27,
      37.59,
      37.52,
      44.89
    ],
    "slatMocFsa": [
      85.67,
      89.62,
      89.62,
      89.62
    ],
    "spApS": 8.49,
    "woApS": 1.55,
    "mocApS": 1.36,
    "slatAriS": 0.03,
    "slatMocAriS": 3.37,
    "spAmiS": 2.46,
    "woAmiS": 1.58,
    "mocAmiS": 1.28,
    "slatAmiS": 0.38,
    "slatMocAmiS": 1.78,
    "fsa1S": [
      25.46,
      5.88,
      0.19
    ],
    "fsa4S": [
      43.71,
      0.2,
      0.22
    ],
    "fsa16S": [
      42.65,
      0.11,
      0.54
    ],
    "fsa64S": [
      43.87,
      0.08,
      0.08
    ],
    "clusterS": [
      45.07,
      0.36,
      0.35
    ]
  },
  {
    "id": "breakout",
    "name": "Breakout",
    "short": "Breakout",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Ball"
    ],
    "ofF1": 93.03,
    "spF1": 0.0,
    "spF1s": 0.0,
    "woF1": 76.47,
    "woF1s": 0.6,
    "mocF1": 74.6,
    "mocF1s": 1.15,
    "spAcc": 0.0,
    "woAcc": 73.31,
    "mocAcc": 72.14,
    "spAp": 0.0,
    "woAp": 14.63,
    "mocAp": 15.71,
    "slatAri": 0.44,
    "slatMocAri": 82.18,
    "spSteps": null,
    "woSteps": 83.3,
    "mocSteps": 83.3,
    "spCurve": [
      {
        "step": 25,
        "f1": 2.13,
        "std": 2.02
      },
      {
        "step": 50,
        "f1": 0.51,
        "std": 0.67
      },
      {
        "step": 75,
        "f1": 0.01,
        "std": 0.02
      },
      {
        "step": 100,
        "f1": 0.01,
        "std": 0.02
      },
      {
        "step": 150,
        "f1": 0.01,
        "std": 0.02
      },
      {
        "step": 200,
        "f1": 0.06,
        "std": 0.08
      },
      {
        "step": 300,
        "f1": 0.01,
        "std": 0.02
      },
      {
        "step": 450,
        "f1": 0.0,
        "std": 0.0
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 55.79,
        "std": 13.54
      },
      {
        "step": 100,
        "f1": 66.15,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 65.38,
        "std": 1.76
      },
      {
        "step": 200,
        "f1": 62.81,
        "std": 2.64
      },
      {
        "step": 300,
        "f1": 67.53,
        "std": 3.66
      },
      {
        "step": 450,
        "f1": 76.47,
        "std": 0.6
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 58.7,
        "std": 11.14
      },
      {
        "step": 100,
        "f1": 66.24,
        "std": 0.32
      },
      {
        "step": 150,
        "f1": 65.81,
        "std": 1.98
      },
      {
        "step": 200,
        "f1": 62.27,
        "std": 1.98
      },
      {
        "step": 300,
        "f1": 65.73,
        "std": 1.73
      },
      {
        "step": 450,
        "f1": 74.6,
        "std": 1.15
      }
    ],
    "spAmi": 0.0,
    "woAmi": 98.59,
    "mocAmi": 97.86,
    "slatAmi": 0.0,
    "slatMocAmi": 0.0,
    "fsa1": [
      0.0,
      99.73,
      99.77
    ],
    "fsa4": [
      0.0,
      99.77,
      99.77
    ],
    "fsa16": [
      0.0,
      99.82,
      99.77
    ],
    "fsa64": [
      0.0,
      99.79,
      99.77
    ],
    "cluster": [
      0.0,
      99.85,
      99.77
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "spApS": 0.0,
    "woApS": 0.77,
    "mocApS": 0.82,
    "slatAriS": 5.13,
    "slatMocAriS": 3.54,
    "spAmiS": 0.0,
    "woAmiS": 1.0,
    "mocAmiS": 0.0,
    "slatAmiS": 0.0,
    "slatMocAmiS": 0.0,
    "fsa1S": [
      0.0,
      0.06,
      0.0
    ],
    "fsa4S": [
      0.0,
      0.11,
      0.0
    ],
    "fsa16S": [
      0.0,
      0.13,
      0.0
    ],
    "fsa64S": [
      0.0,
      0.17,
      0.0
    ],
    "clusterS": [
      0.0,
      0.11,
      0.0
    ]
  },
  {
    "id": "enduro",
    "name": "Enduro",
    "short": "Enduro",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "EnemyCar"
    ],
    "ofF1": 83.9,
    "spF1": 3.57,
    "spF1s": 2.54,
    "woF1": 81.89,
    "woF1s": 0.21,
    "mocF1": 82.17,
    "mocF1s": 0.3,
    "spAcc": 9.9,
    "woAcc": 53.13,
    "mocAcc": 53.91,
    "spAp": 0.0,
    "woAp": 38.19,
    "mocAp": 37.61,
    "slatAri": 0.0,
    "slatMocAri": 54.61,
    "spSteps": null,
    "woSteps": 75.0,
    "mocSteps": 75.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 3.79,
        "std": 4.09
      },
      {
        "step": 50,
        "f1": 4.27,
        "std": 3.94
      },
      {
        "step": 75,
        "f1": 4.45,
        "std": 3.84
      },
      {
        "step": 100,
        "f1": 4.6,
        "std": 3.87
      },
      {
        "step": 150,
        "f1": 4.53,
        "std": 4.26
      },
      {
        "step": 200,
        "f1": 5.68,
        "std": 4.65
      },
      {
        "step": 300,
        "f1": 3.73,
        "std": 2.68
      },
      {
        "step": 450,
        "f1": 3.57,
        "std": 2.54
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 19.07,
        "std": 26.97
      },
      {
        "step": 75,
        "f1": 39.4,
        "std": 28.08
      },
      {
        "step": 100,
        "f1": 63.19,
        "std": 6.33
      },
      {
        "step": 150,
        "f1": 72.5,
        "std": 1.58
      },
      {
        "step": 200,
        "f1": 78.66,
        "std": 2.46
      },
      {
        "step": 300,
        "f1": 81.13,
        "std": 0.74
      },
      {
        "step": 450,
        "f1": 81.89,
        "std": 0.21
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 19.07,
        "std": 26.97
      },
      {
        "step": 75,
        "f1": 38.9,
        "std": 27.81
      },
      {
        "step": 100,
        "f1": 63.82,
        "std": 4.66
      },
      {
        "step": 150,
        "f1": 74.24,
        "std": 2.46
      },
      {
        "step": 200,
        "f1": 78.75,
        "std": 1.61
      },
      {
        "step": 300,
        "f1": 81.17,
        "std": 1.17
      },
      {
        "step": 450,
        "f1": 82.17,
        "std": 0.3
      }
    ],
    "spAmi": 4.07,
    "woAmi": 99.22,
    "mocAmi": 100.0,
    "slatAmi": 0.0,
    "slatMocAmi": 2.83,
    "fsa1": [
      37.16,
      98.73,
      99.98
    ],
    "fsa4": [
      53.97,
      99.34,
      100.0
    ],
    "fsa16": [
      58.21,
      99.83,
      100.0
    ],
    "fsa64": [
      61.75,
      99.92,
      100.0
    ],
    "cluster": [
      51.14,
      100.0,
      100.0
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      31.75,
      35.36,
      35.36,
      35.36
    ],
    "spApS": 0.0,
    "woApS": 1.53,
    "mocApS": 1.53,
    "slatAriS": 0.0,
    "slatMocAriS": 1.93,
    "spAmiS": 5.73,
    "woAmiS": 1.1,
    "mocAmiS": 0.0,
    "slatAmiS": 0.0,
    "slatMocAmiS": 2.83,
    "fsa1S": [
      26.49,
      1.49,
      0.02
    ],
    "fsa4S": [
      38.5,
      0.23,
      0.0
    ],
    "fsa16S": [
      41.26,
      0.06,
      0.0
    ],
    "fsa64S": [
      43.77,
      0.08,
      0.0
    ],
    "clusterS": [
      37.82,
      0.0,
      0.0
    ]
  },
  {
    "id": "freeway",
    "name": "Freeway",
    "short": "Freeway",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Chicken",
      "Car"
    ],
    "ofF1": 98.58,
    "spF1": 0.0,
    "spF1s": 0.0,
    "woF1": 94.3,
    "woF1s": 4.62,
    "mocF1": 94.24,
    "mocF1s": 4.5,
    "spAcc": 0.0,
    "woAcc": 46.22,
    "mocAcc": 44.92,
    "spAp": 0.0,
    "woAp": 42.48,
    "mocAp": 41.07,
    "slatAri": -1.35,
    "slatMocAri": 11.77,
    "spSteps": null,
    "woSteps": 108.3,
    "mocSteps": 108.3,
    "spCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 200,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 300,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 450,
        "f1": 0.0,
        "std": 0.0
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 22.56,
        "std": 31.9
      },
      {
        "step": 100,
        "f1": 52.74,
        "std": 37.73
      },
      {
        "step": 150,
        "f1": 88.29,
        "std": 3.17
      },
      {
        "step": 200,
        "f1": 90.77,
        "std": 3.49
      },
      {
        "step": 300,
        "f1": 94.15,
        "std": 4.68
      },
      {
        "step": 450,
        "f1": 94.3,
        "std": 4.62
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 22.27,
        "std": 31.49
      },
      {
        "step": 100,
        "f1": 52.24,
        "std": 37.5
      },
      {
        "step": 150,
        "f1": 88.41,
        "std": 3.29
      },
      {
        "step": 200,
        "f1": 89.86,
        "std": 2.51
      },
      {
        "step": 300,
        "f1": 93.76,
        "std": 4.39
      },
      {
        "step": 450,
        "f1": 94.24,
        "std": 4.5
      }
    ],
    "spAmi": 0.0,
    "woAmi": 6.03,
    "mocAmi": 10.61,
    "slatAmi": 0.0,
    "slatMocAmi": 11.25,
    "fsa1": [
      0.0,
      86.18,
      80.3
    ],
    "fsa4": [
      0.0,
      92.31,
      94.74
    ],
    "fsa16": [
      0.0,
      96.8,
      97.79
    ],
    "fsa64": [
      0.0,
      97.75,
      98.27
    ],
    "cluster": [
      0.0,
      91.89,
      91.85
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      28.79,
      41.89,
      41.89,
      41.89
    ],
    "spApS": 0.0,
    "woApS": 4.76,
    "mocApS": 5.58,
    "slatAriS": 0.72,
    "slatMocAriS": 11.77,
    "spAmiS": 0.0,
    "woAmiS": 5.36,
    "mocAmiS": 5.31,
    "slatAmiS": 0.0,
    "slatMocAmiS": 11.25,
    "fsa1S": [
      0.0,
      5.68,
      2.02
    ],
    "fsa4S": [
      0.0,
      1.16,
      1.47
    ],
    "fsa16S": [
      0.0,
      0.6,
      0.23
    ],
    "fsa64S": [
      0.0,
      0.27,
      0.08
    ],
    "clusterS": [
      0.0,
      0.9,
      1.04
    ]
  },
  {
    "id": "frostbite",
    "name": "Frostbite",
    "short": "Frostbite",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Bailey",
      "Obstacle",
      "Bear",
      "IceFloe"
    ],
    "ofF1": 86.14,
    "spF1": 12.3,
    "spF1s": 17.09,
    "woF1": 85.91,
    "woF1s": 0.45,
    "mocF1": 85.94,
    "mocF1s": 0.28,
    "spAcc": 2.47,
    "woAcc": 3.91,
    "mocAcc": 3.13,
    "spAp": 0.49,
    "woAp": 38.34,
    "mocAp": 38.28,
    "slatAri": -0.13,
    "slatMocAri": 10.64,
    "spSteps": null,
    "woSteps": 50.0,
    "mocSteps": 50.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 31.71,
        "std": 6.06
      },
      {
        "step": 50,
        "f1": 28.73,
        "std": 2.75
      },
      {
        "step": 75,
        "f1": 28.05,
        "std": 2.33
      },
      {
        "step": 100,
        "f1": 25.94,
        "std": 5.61
      },
      {
        "step": 150,
        "f1": 23.12,
        "std": 8.96
      },
      {
        "step": 200,
        "f1": 19.62,
        "std": 12.11
      },
      {
        "step": 300,
        "f1": 18.52,
        "std": 13.14
      },
      {
        "step": 450,
        "f1": 12.3,
        "std": 17.09
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 11.39,
        "std": 16.1
      },
      {
        "step": 50,
        "f1": 64.37,
        "std": 6.22
      },
      {
        "step": 75,
        "f1": 74.44,
        "std": 0.41
      },
      {
        "step": 100,
        "f1": 78.03,
        "std": 3.78
      },
      {
        "step": 150,
        "f1": 82.39,
        "std": 1.21
      },
      {
        "step": 200,
        "f1": 83.33,
        "std": 0.8
      },
      {
        "step": 300,
        "f1": 85.46,
        "std": 1.36
      },
      {
        "step": 450,
        "f1": 85.91,
        "std": 0.45
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 12.79,
        "std": 18.09
      },
      {
        "step": 50,
        "f1": 60.21,
        "std": 4.58
      },
      {
        "step": 75,
        "f1": 76.42,
        "std": 3.68
      },
      {
        "step": 100,
        "f1": 78.95,
        "std": 4.32
      },
      {
        "step": 150,
        "f1": 82.98,
        "std": 0.88
      },
      {
        "step": 200,
        "f1": 82.86,
        "std": 1.14
      },
      {
        "step": 300,
        "f1": 84.89,
        "std": 0.95
      },
      {
        "step": 450,
        "f1": 85.94,
        "std": 0.28
      }
    ],
    "spAmi": 3.18,
    "woAmi": 45.5,
    "mocAmi": 34.67,
    "slatAmi": 0.0,
    "slatMocAmi": 0.61,
    "fsa1": [
      38.06,
      80.42,
      72.92
    ],
    "fsa4": [
      49.7,
      88.74,
      87.28
    ],
    "fsa16": [
      58.19,
      92.27,
      91.77
    ],
    "fsa64": [
      60.49,
      95.39,
      95.24
    ],
    "cluster": [
      59.97,
      81.02,
      80.5
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      36.99,
      34.32,
      35.92,
      47.66
    ],
    "spApS": 0.54,
    "woApS": 0.56,
    "mocApS": 0.23,
    "slatAriS": 0.06,
    "slatMocAriS": 10.32,
    "spAmiS": 3.86,
    "woAmiS": 0.93,
    "mocAmiS": 5.95,
    "slatAmiS": 0.0,
    "slatMocAmiS": 0.61,
    "fsa1S": [
      36.07,
      4.35,
      7.99
    ],
    "fsa4S": [
      38.1,
      4.01,
      2.78
    ],
    "fsa16S": [
      41.8,
      1.52,
      1.05
    ],
    "fsa64S": [
      43.28,
      1.32,
      1.15
    ],
    "clusterS": [
      42.74,
      0.47,
      0.8
    ]
  },
  {
    "id": "gravitar",
    "name": "Gravitar",
    "short": "Gravitar",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Ship",
      "Enemy",
      "FuelTank",
      "Projectile"
    ],
    "ofF1": 68.07,
    "spF1": 0.0,
    "spF1s": 0.0,
    "woF1": 44.59,
    "woF1s": 4.2,
    "mocF1": 47.02,
    "mocF1s": 5.98,
    "spAcc": 21.48,
    "woAcc": 27.47,
    "mocAcc": 29.69,
    "spAp": 0.0,
    "woAp": 9.64,
    "mocAp": 10.14,
    "slatAri": -2.69,
    "slatMocAri": -1.86,
    "spSteps": null,
    "woSteps": 450.0,
    "mocSteps": 250.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 1.47,
        "std": 1.23
      },
      {
        "step": 50,
        "f1": 1.85,
        "std": 2.44
      },
      {
        "step": 75,
        "f1": 2.31,
        "std": 1.67
      },
      {
        "step": 100,
        "f1": 1.03,
        "std": 1.46
      },
      {
        "step": 150,
        "f1": 1.04,
        "std": 1.47
      },
      {
        "step": 200,
        "f1": 1.03,
        "std": 1.46
      },
      {
        "step": 300,
        "f1": 1.0,
        "std": 1.42
      },
      {
        "step": 450,
        "f1": 0.0,
        "std": 0.0
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 32.36,
        "std": 7.07
      },
      {
        "step": 150,
        "f1": 46.17,
        "std": 2.23
      },
      {
        "step": 200,
        "f1": 42.86,
        "std": 2.09
      },
      {
        "step": 300,
        "f1": 44.63,
        "std": 4.57
      },
      {
        "step": 450,
        "f1": 44.59,
        "std": 4.2
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 34.24,
        "std": 4.42
      },
      {
        "step": 150,
        "f1": 46.21,
        "std": 1.35
      },
      {
        "step": 200,
        "f1": 47.67,
        "std": 2.97
      },
      {
        "step": 300,
        "f1": 46.23,
        "std": 6.79
      },
      {
        "step": 450,
        "f1": 47.02,
        "std": 5.98
      }
    ],
    "spAmi": 22.71,
    "woAmi": 44.48,
    "mocAmi": 44.31,
    "slatAmi": 0.0,
    "slatMocAmi": 0.62,
    "fsa1": [
      14.16,
      52.26,
      60.64
    ],
    "fsa4": [
      16.01,
      63.14,
      72.66
    ],
    "fsa16": [
      16.77,
      76.07,
      82.26
    ],
    "fsa64": [
      29.55,
      85.31,
      90.05
    ],
    "cluster": [
      5.84,
      57.38,
      72.8
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      22.82,
      29.72,
      38.88,
      40.84
    ],
    "spApS": 0.0,
    "woApS": 1.74,
    "mocApS": 2.03,
    "slatAriS": 2.91,
    "slatMocAriS": 0.43,
    "spAmiS": 32.12,
    "woAmiS": 2.48,
    "mocAmiS": 6.75,
    "slatAmiS": 0.0,
    "slatMocAmiS": 0.62,
    "fsa1S": [
      20.02,
      4.44,
      5.27
    ],
    "fsa4S": [
      22.65,
      10.76,
      8.64
    ],
    "fsa16S": [
      23.72,
      9.99,
      3.97
    ],
    "fsa64S": [
      41.79,
      5.75,
      1.58
    ],
    "clusterS": [
      8.26,
      3.59,
      3.41
    ]
  },
  {
    "id": "kangaroo",
    "name": "Kangaroo",
    "short": "Kangaroo",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Monkey",
      "Coconut"
    ],
    "ofF1": 77.68,
    "spF1": 3.64,
    "spF1s": 2.43,
    "woF1": 65.72,
    "woF1s": 0.58,
    "mocF1": 66.08,
    "mocF1s": 0.74,
    "spAcc": 0.0,
    "woAcc": 39.72,
    "mocAcc": 40.37,
    "spAp": 0.67,
    "woAp": 27.78,
    "mocAp": 27.9,
    "slatAri": 3.3,
    "slatMocAri": 80.27,
    "spSteps": null,
    "woSteps": 133.3,
    "mocSteps": 133.3,
    "spCurve": [
      {
        "step": 25,
        "f1": 1.32,
        "std": 1.58
      },
      {
        "step": 50,
        "f1": 0.08,
        "std": 0.1
      },
      {
        "step": 75,
        "f1": 0.15,
        "std": 0.11
      },
      {
        "step": 100,
        "f1": 0.22,
        "std": 0.18
      },
      {
        "step": 150,
        "f1": 0.42,
        "std": 0.15
      },
      {
        "step": 200,
        "f1": 2.32,
        "std": 1.54
      },
      {
        "step": 300,
        "f1": 3.36,
        "std": 2.22
      },
      {
        "step": 450,
        "f1": 3.64,
        "std": 2.43
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 10.05,
        "std": 14.14
      },
      {
        "step": 100,
        "f1": 29.46,
        "std": 24.53
      },
      {
        "step": 150,
        "f1": 62.91,
        "std": 1.82
      },
      {
        "step": 200,
        "f1": 65.61,
        "std": 1.07
      },
      {
        "step": 300,
        "f1": 65.78,
        "std": 0.83
      },
      {
        "step": 450,
        "f1": 65.72,
        "std": 0.58
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 10.08,
        "std": 14.26
      },
      {
        "step": 100,
        "f1": 30.37,
        "std": 24.29
      },
      {
        "step": 150,
        "f1": 63.71,
        "std": 1.77
      },
      {
        "step": 200,
        "f1": 66.0,
        "std": 0.58
      },
      {
        "step": 300,
        "f1": 66.12,
        "std": 0.63
      },
      {
        "step": 450,
        "f1": 66.08,
        "std": 0.74
      }
    ],
    "spAmi": -0.17,
    "woAmi": 31.32,
    "mocAmi": 89.43,
    "slatAmi": 0.0,
    "slatMocAmi": 100.0,
    "fsa1": [
      18.95,
      67.19,
      96.42
    ],
    "fsa4": [
      16.95,
      87.56,
      99.86
    ],
    "fsa16": [
      24.29,
      97.9,
      99.28
    ],
    "fsa64": [
      30.19,
      99.4,
      99.71
    ],
    "cluster": [
      32.38,
      71.38,
      98.25
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      100.0,
      100.0,
      100.0,
      100.0
    ],
    "spApS": 0.49,
    "woApS": 2.57,
    "mocApS": 2.76,
    "slatAriS": 1.69,
    "slatMocAriS": 6.0,
    "spAmiS": 0.25,
    "woAmiS": 9.01,
    "mocAmiS": 14.95,
    "slatAmiS": 0.0,
    "slatMocAmiS": 0.0,
    "fsa1S": [
      26.8,
      2.12,
      3.57
    ],
    "fsa4S": [
      23.98,
      6.18,
      0.2
    ],
    "fsa16S": [
      34.35,
      0.13,
      1.02
    ],
    "fsa64S": [
      42.7,
      0.35,
      0.41
    ],
    "clusterS": [
      45.79,
      9.07,
      2.47
    ]
  },
  {
    "id": "montezumarevenge",
    "name": "Montezuma\u2019s Revenge",
    "short": "Montezuma",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy"
    ],
    "ofF1": 100.0,
    "spF1": 0.51,
    "spF1s": 0.4,
    "woF1": 97.74,
    "woF1s": 0.4,
    "mocF1": 98.21,
    "mocF1s": 0.05,
    "spAcc": 66.15,
    "woAcc": 91.28,
    "mocAcc": 93.1,
    "spAp": 0.0,
    "woAp": 55.94,
    "mocAp": 58.29,
    "slatAri": 4.69,
    "slatMocAri": 73.28,
    "spSteps": null,
    "woSteps": 75.0,
    "mocSteps": 75.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 0.49,
        "std": 0.37
      },
      {
        "step": 50,
        "f1": 0.29,
        "std": 0.21
      },
      {
        "step": 75,
        "f1": 0.3,
        "std": 0.21
      },
      {
        "step": 100,
        "f1": 0.42,
        "std": 0.36
      },
      {
        "step": 150,
        "f1": 0.39,
        "std": 0.32
      },
      {
        "step": 200,
        "f1": 0.39,
        "std": 0.32
      },
      {
        "step": 300,
        "f1": 0.46,
        "std": 0.33
      },
      {
        "step": 450,
        "f1": 0.51,
        "std": 0.4
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 22.57,
        "std": 31.91
      },
      {
        "step": 75,
        "f1": 58.74,
        "std": 41.58
      },
      {
        "step": 100,
        "f1": 92.47,
        "std": 0.4
      },
      {
        "step": 150,
        "f1": 95.71,
        "std": 0.53
      },
      {
        "step": 200,
        "f1": 96.99,
        "std": 0.63
      },
      {
        "step": 300,
        "f1": 97.6,
        "std": 0.59
      },
      {
        "step": 450,
        "f1": 97.74,
        "std": 0.4
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 22.57,
        "std": 31.91
      },
      {
        "step": 75,
        "f1": 58.96,
        "std": 41.8
      },
      {
        "step": 100,
        "f1": 91.89,
        "std": 0.53
      },
      {
        "step": 150,
        "f1": 96.09,
        "std": 0.84
      },
      {
        "step": 200,
        "f1": 97.15,
        "std": 0.91
      },
      {
        "step": 300,
        "f1": 98.28,
        "std": 0.52
      },
      {
        "step": 450,
        "f1": 98.21,
        "std": 0.05
      }
    ],
    "spAmi": 24.77,
    "woAmi": 100.0,
    "mocAmi": 100.0,
    "slatAmi": 0.0,
    "slatMocAmi": 100.0,
    "fsa1": [
      30.85,
      92.18,
      99.97
    ],
    "fsa4": [
      31.33,
      99.1,
      100.0
    ],
    "fsa16": [
      31.55,
      100.0,
      100.0
    ],
    "fsa64": [
      31.82,
      100.0,
      100.0
    ],
    "cluster": [
      30.99,
      100.0,
      100.0
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      100.0,
      100.0,
      100.0,
      100.0
    ],
    "spApS": 0.0,
    "woApS": 2.61,
    "mocApS": 0.38,
    "slatAriS": 0.01,
    "slatMocAriS": 4.41,
    "spAmiS": 35.03,
    "woAmiS": 0.0,
    "mocAmiS": 0.0,
    "slatAmiS": 0.0,
    "slatMocAmiS": 0.0,
    "fsa1S": [
      43.63,
      4.94,
      0.04
    ],
    "fsa4S": [
      44.31,
      1.02,
      0.0
    ],
    "fsa16S": [
      44.62,
      0.0,
      0.0
    ],
    "fsa64S": [
      45.0,
      0.0,
      0.0
    ],
    "clusterS": [
      43.83,
      0.0,
      0.0
    ]
  },
  {
    "id": "mspacman",
    "name": "Ms. Pacman",
    "short": "Ms. Pac.",
    "inJax15": true,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Pacman",
      "Ghost0",
      "Ghost1",
      "Ghost2",
      "Ghost3",
      "Fruit"
    ],
    "ofF1": 80.28,
    "spF1": 0.0,
    "spF1s": 0.0,
    "woF1": 75.96,
    "woF1s": 0.87,
    "mocF1": 75.02,
    "mocF1s": 0.31,
    "spAcc": 0.0,
    "woAcc": 15.88,
    "mocAcc": 14.19,
    "spAp": 0.0,
    "woAp": 28.12,
    "mocAp": 27.14,
    "slatAri": -3.12,
    "slatMocAri": 48.95,
    "spSteps": null,
    "woSteps": 150.0,
    "mocSteps": 133.3,
    "spCurve": [
      {
        "step": 25,
        "f1": 0.99,
        "std": 1.4
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 200,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 300,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 450,
        "f1": 0.0,
        "std": 0.0
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 13.71,
        "std": 19.17
      },
      {
        "step": 100,
        "f1": 31.93,
        "std": 25.29
      },
      {
        "step": 150,
        "f1": 60.15,
        "std": 7.38
      },
      {
        "step": 200,
        "f1": 69.66,
        "std": 1.69
      },
      {
        "step": 300,
        "f1": 71.92,
        "std": 0.76
      },
      {
        "step": 450,
        "f1": 75.96,
        "std": 0.87
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 26.65,
        "std": 18.86
      },
      {
        "step": 100,
        "f1": 41.93,
        "std": 10.51
      },
      {
        "step": 150,
        "f1": 61.97,
        "std": 5.17
      },
      {
        "step": 200,
        "f1": 67.97,
        "std": 2.79
      },
      {
        "step": 300,
        "f1": 71.87,
        "std": 0.84
      },
      {
        "step": 450,
        "f1": 75.02,
        "std": 0.31
      }
    ],
    "spAmi": 2.5,
    "woAmi": 11.98,
    "mocAmi": 29.8,
    "slatAmi": 0.0,
    "slatMocAmi": 62.84,
    "fsa1": [
      8.0,
      36.61,
      41.17
    ],
    "fsa4": [
      12.99,
      52.69,
      64.01
    ],
    "fsa16": [
      13.88,
      67.35,
      73.45
    ],
    "fsa64": [
      22.71,
      74.16,
      78.32
    ],
    "cluster": [
      30.62,
      32.93,
      48.38
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      33.88,
      75.72,
      77.97,
      86.41
    ],
    "spApS": 0.0,
    "woApS": 0.97,
    "mocApS": 0.34,
    "slatAriS": 0.56,
    "slatMocAriS": 23.45,
    "spAmiS": 3.54,
    "woAmiS": 1.6,
    "mocAmiS": 2.95,
    "slatAmiS": 0.0,
    "slatMocAmiS": 18.54,
    "fsa1S": [
      11.31,
      2.17,
      5.89
    ],
    "fsa4S": [
      18.38,
      2.64,
      4.71
    ],
    "fsa16S": [
      19.62,
      0.32,
      1.27
    ],
    "fsa64S": [
      32.12,
      2.97,
      0.67
    ],
    "clusterS": [
      43.3,
      0.58,
      3.18
    ]
  },
  {
    "id": "phoenix",
    "name": "Phoenix (Carnival eq.)",
    "short": "Phoenix*",
    "inJax15": true,
    "inMoc8": true,
    "isEquivalent": true,
    "equivalentFor": "Carnival",
    "classes": [
      "Player",
      "Enemy",
      "PlayerShot",
      "EnemyShot"
    ],
    "ofF1": 98.36,
    "spF1": 0.0,
    "spF1s": 0.0,
    "woF1": 92.72,
    "woF1s": 0.06,
    "mocF1": 92.56,
    "mocF1s": 0.28,
    "spAcc": 0.0,
    "woAcc": 64.06,
    "mocAcc": 62.76,
    "spAp": 0.0,
    "woAp": 43.24,
    "mocAp": 42.79,
    "slatAri": -1.46,
    "slatMocAri": 20.59,
    "spSteps": null,
    "woSteps": 50.0,
    "mocSteps": 50.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 2.94,
        "std": 0.68
      },
      {
        "step": 50,
        "f1": 1.91,
        "std": 2.7
      },
      {
        "step": 75,
        "f1": 1.99,
        "std": 2.81
      },
      {
        "step": 100,
        "f1": 1.99,
        "std": 2.81
      },
      {
        "step": 150,
        "f1": 2.03,
        "std": 2.88
      },
      {
        "step": 200,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 300,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 450,
        "f1": 0.0,
        "std": 0.0
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 25.37,
        "std": 35.88
      },
      {
        "step": 50,
        "f1": 57.38,
        "std": 40.69
      },
      {
        "step": 75,
        "f1": 84.16,
        "std": 6.57
      },
      {
        "step": 100,
        "f1": 89.74,
        "std": 0.28
      },
      {
        "step": 150,
        "f1": 90.37,
        "std": 0.31
      },
      {
        "step": 200,
        "f1": 90.89,
        "std": 0.58
      },
      {
        "step": 300,
        "f1": 91.39,
        "std": 0.48
      },
      {
        "step": 450,
        "f1": 92.72,
        "std": 0.06
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 28.37,
        "std": 40.13
      },
      {
        "step": 50,
        "f1": 55.86,
        "std": 39.58
      },
      {
        "step": 75,
        "f1": 85.17,
        "std": 5.22
      },
      {
        "step": 100,
        "f1": 89.69,
        "std": 0.19
      },
      {
        "step": 150,
        "f1": 90.28,
        "std": 0.15
      },
      {
        "step": 200,
        "f1": 90.74,
        "std": 0.36
      },
      {
        "step": 300,
        "f1": 91.52,
        "std": 0.3
      },
      {
        "step": 450,
        "f1": 92.56,
        "std": 0.28
      }
    ],
    "spAmi": -0.1,
    "woAmi": 51.83,
    "mocAmi": 60.11,
    "slatAmi": 7.25,
    "slatMocAmi": 5.33,
    "fsa1": [
      19.73,
      83.81,
      90.72
    ],
    "fsa4": [
      19.13,
      90.31,
      93.4
    ],
    "fsa16": [
      18.46,
      94.5,
      96.48
    ],
    "fsa64": [
      18.53,
      96.83,
      97.79
    ],
    "cluster": [
      31.36,
      91.5,
      96.76
    ],
    "slatFsa": [
      27.34,
      28.66,
      36.66,
      36.66
    ],
    "slatMocFsa": [
      41.34,
      45.98,
      48.28,
      48.97
    ],
    "spApS": 0.0,
    "woApS": 0.9,
    "mocApS": 1.37,
    "slatAriS": 1.44,
    "slatMocAriS": 7.48,
    "spAmiS": 0.15,
    "woAmiS": 2.18,
    "mocAmiS": 2.61,
    "slatAmiS": 7.25,
    "slatMocAmiS": 5.33,
    "fsa1S": [
      27.9,
      3.55,
      2.92
    ],
    "fsa4S": [
      27.05,
      1.61,
      2.6
    ],
    "fsa16S": [
      26.11,
      0.71,
      0.79
    ],
    "fsa64S": [
      26.2,
      0.31,
      0.55
    ],
    "clusterS": [
      44.35,
      4.24,
      0.42
    ]
  },
  {
    "id": "pong",
    "name": "Pong",
    "short": "Pong",
    "inJax15": true,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy",
      "Ball"
    ],
    "ofF1": 99.61,
    "spF1": 0.75,
    "spF1s": 1.07,
    "woF1": 85.79,
    "woF1s": 4.19,
    "mocF1": 81.91,
    "mocF1s": 6.6,
    "spAcc": 0.0,
    "woAcc": 92.58,
    "mocAcc": 92.97,
    "spAp": 0.24,
    "woAp": 19.42,
    "mocAp": 19.98,
    "slatAri": -2.37,
    "slatMocAri": 90.01,
    "spSteps": null,
    "woSteps": 183.3,
    "mocSteps": 233.3,
    "spCurve": [
      {
        "step": 25,
        "f1": 1.17,
        "std": 0.84
      },
      {
        "step": 50,
        "f1": 1.19,
        "std": 0.84
      },
      {
        "step": 75,
        "f1": 0.45,
        "std": 0.64
      },
      {
        "step": 100,
        "f1": 0.51,
        "std": 0.72
      },
      {
        "step": 150,
        "f1": 0.69,
        "std": 0.98
      },
      {
        "step": 200,
        "f1": 0.71,
        "std": 1.0
      },
      {
        "step": 300,
        "f1": 0.69,
        "std": 0.98
      },
      {
        "step": 450,
        "f1": 0.75,
        "std": 1.07
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 21.92,
        "std": 31.0
      },
      {
        "step": 150,
        "f1": 48.63,
        "std": 34.43
      },
      {
        "step": 200,
        "f1": 47.82,
        "std": 33.82
      },
      {
        "step": 300,
        "f1": 79.93,
        "std": 6.54
      },
      {
        "step": 450,
        "f1": 85.79,
        "std": 4.19
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 24.76,
        "std": 35.01
      },
      {
        "step": 150,
        "f1": 49.04,
        "std": 34.75
      },
      {
        "step": 200,
        "f1": 50.34,
        "std": 35.93
      },
      {
        "step": 300,
        "f1": 52.07,
        "std": 37.11
      },
      {
        "step": 450,
        "f1": 81.91,
        "std": 6.6
      }
    ],
    "spAmi": 3.21,
    "woAmi": 81.78,
    "mocAmi": 86.34,
    "slatAmi": 0.0,
    "slatMocAmi": 0.0,
    "fsa1": [
      12.13,
      90.48,
      96.36
    ],
    "fsa4": [
      15.16,
      93.71,
      96.93
    ],
    "fsa16": [
      19.76,
      98.91,
      98.53
    ],
    "fsa64": [
      23.26,
      99.53,
      99.4
    ],
    "cluster": [
      9.35,
      93.24,
      95.41
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "spApS": 0.33,
    "woApS": 0.95,
    "mocApS": 2.65,
    "slatAriS": 1.45,
    "slatMocAriS": 0.43,
    "spAmiS": 4.53,
    "woAmiS": 2.53,
    "mocAmiS": 5.89,
    "slatAmiS": 0.0,
    "slatMocAmiS": 0.0,
    "fsa1S": [
      17.16,
      4.87,
      1.63
    ],
    "fsa4S": [
      21.43,
      2.02,
      2.02
    ],
    "fsa16S": [
      27.94,
      0.17,
      0.48
    ],
    "fsa64S": [
      32.89,
      0.06,
      0.4
    ],
    "clusterS": [
      13.23,
      1.77,
      2.73
    ]
  },
  {
    "id": "riverraid",
    "name": "Riverraid",
    "short": "Riverraid",
    "inJax15": false,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy",
      "FuelTank",
      "Building",
      "Shot"
    ],
    "ofF1": 87.1,
    "spF1": 6.35,
    "spF1s": 3.72,
    "woF1": 79.46,
    "woF1s": 1.05,
    "mocF1": 79.27,
    "mocF1s": 1.22,
    "spAcc": 0.13,
    "woAcc": 50.52,
    "mocAcc": 49.48,
    "spAp": 0.61,
    "woAp": 32.34,
    "mocAp": 31.84,
    "slatAri": 0.03,
    "slatMocAri": 51.29,
    "spSteps": null,
    "woSteps": 166.7,
    "mocSteps": 150.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 5.22,
        "std": 1.78
      },
      {
        "step": 50,
        "f1": 6.11,
        "std": 2.6
      },
      {
        "step": 75,
        "f1": 5.64,
        "std": 2.37
      },
      {
        "step": 100,
        "f1": 5.4,
        "std": 3.35
      },
      {
        "step": 150,
        "f1": 6.37,
        "std": 3.73
      },
      {
        "step": 200,
        "f1": 6.29,
        "std": 3.75
      },
      {
        "step": 300,
        "f1": 6.39,
        "std": 3.7
      },
      {
        "step": 450,
        "f1": 6.35,
        "std": 3.72
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 7.01,
        "std": 9.91
      },
      {
        "step": 150,
        "f1": 57.73,
        "std": 6.06
      },
      {
        "step": 200,
        "f1": 66.06,
        "std": 1.77
      },
      {
        "step": 300,
        "f1": 76.67,
        "std": 1.12
      },
      {
        "step": 450,
        "f1": 79.46,
        "std": 1.05
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 7.04,
        "std": 9.96
      },
      {
        "step": 150,
        "f1": 57.45,
        "std": 4.64
      },
      {
        "step": 200,
        "f1": 68.42,
        "std": 3.79
      },
      {
        "step": 300,
        "f1": 75.68,
        "std": 1.22
      },
      {
        "step": 450,
        "f1": 79.27,
        "std": 1.22
      }
    ],
    "spAmi": 5.04,
    "woAmi": 59.02,
    "mocAmi": 59.77,
    "slatAmi": 0.0,
    "slatMocAmi": 45.84,
    "fsa1": [
      42.87,
      56.16,
      64.25
    ],
    "fsa4": [
      47.15,
      75.76,
      80.54
    ],
    "fsa16": [
      48.68,
      90.24,
      91.74
    ],
    "fsa64": [
      60.11,
      92.42,
      93.99
    ],
    "cluster": [
      83.34,
      80.37,
      82.45
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      40.23,
      77.82,
      88.9,
      92.41
    ],
    "spApS": 0.44,
    "woApS": 3.01,
    "mocApS": 3.1,
    "slatAriS": 0.11,
    "slatMocAriS": 10.08,
    "spAmiS": 3.91,
    "woAmiS": 0.55,
    "mocAmiS": 0.96,
    "slatAmiS": 0.0,
    "slatMocAmiS": 8.5,
    "fsa1S": [
      15.24,
      4.01,
      3.04
    ],
    "fsa4S": [
      14.45,
      2.56,
      1.39
    ],
    "fsa16S": [
      18.91,
      0.93,
      0.7
    ],
    "fsa64S": [
      11.84,
      0.14,
      0.69
    ],
    "clusterS": [
      8.0,
      0.3,
      0.99
    ]
  },
  {
    "id": "seaquest",
    "name": "Seaquest",
    "short": "Seaquest",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy",
      "Diver",
      "Projectile"
    ],
    "ofF1": 70.14,
    "spF1": 0.31,
    "spF1s": 0.43,
    "woF1": 68.61,
    "woF1s": 0.48,
    "mocF1": 69.44,
    "mocF1s": 0.88,
    "spAcc": 0.78,
    "woAcc": 35.55,
    "mocAcc": 35.16,
    "spAp": 0.16,
    "woAp": 25.38,
    "mocAp": 25.55,
    "slatAri": 22.79,
    "slatMocAri": 20.8,
    "spSteps": null,
    "woSteps": 150.0,
    "mocSteps": 150.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 1.84,
        "std": 1.35
      },
      {
        "step": 50,
        "f1": 0.5,
        "std": 0.38
      },
      {
        "step": 75,
        "f1": 0.69,
        "std": 0.98
      },
      {
        "step": 100,
        "f1": 0.91,
        "std": 0.91
      },
      {
        "step": 150,
        "f1": 1.43,
        "std": 2.02
      },
      {
        "step": 200,
        "f1": 0.46,
        "std": 0.65
      },
      {
        "step": 300,
        "f1": 0.31,
        "std": 0.43
      },
      {
        "step": 450,
        "f1": 0.31,
        "std": 0.43
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 2.57,
        "std": 3.64
      },
      {
        "step": 150,
        "f1": 57.52,
        "std": 4.56
      },
      {
        "step": 200,
        "f1": 69.1,
        "std": 4.46
      },
      {
        "step": 300,
        "f1": 71.99,
        "std": 2.11
      },
      {
        "step": 450,
        "f1": 68.61,
        "std": 0.48
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 5.93,
        "std": 4.21
      },
      {
        "step": 150,
        "f1": 58.97,
        "std": 1.23
      },
      {
        "step": 200,
        "f1": 70.22,
        "std": 3.06
      },
      {
        "step": 300,
        "f1": 68.43,
        "std": 1.36
      },
      {
        "step": 450,
        "f1": 69.44,
        "std": 0.88
      }
    ],
    "spAmi": 30.41,
    "woAmi": 51.87,
    "mocAmi": 62.44,
    "slatAmi": 0.0,
    "slatMocAmi": 45.97,
    "fsa1": [
      44.75,
      58.33,
      70.4
    ],
    "fsa4": [
      48.48,
      71.72,
      82.7
    ],
    "fsa16": [
      55.09,
      82.07,
      91.97
    ],
    "fsa64": [
      56.55,
      91.83,
      94.23
    ],
    "cluster": [
      58.09,
      79.54,
      83.6
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      80.94,
      91.96,
      93.19,
      96.42
    ],
    "spApS": 0.12,
    "woApS": 0.69,
    "mocApS": 0.05,
    "slatAriS": 22.59,
    "slatMocAriS": 4.69,
    "spAmiS": 21.6,
    "woAmiS": 8.1,
    "mocAmiS": 2.32,
    "slatAmiS": 0.0,
    "slatMocAmiS": 38.73,
    "fsa1S": [
      35.18,
      2.88,
      2.5
    ],
    "fsa4S": [
      35.94,
      3.79,
      4.35
    ],
    "fsa16S": [
      39.05,
      0.78,
      1.33
    ],
    "fsa64S": [
      40.0,
      1.98,
      0.59
    ],
    "clusterS": [
      41.09,
      1.37,
      2.7
    ]
  },
  {
    "id": "skiing",
    "name": "Skiing",
    "short": "Skiing",
    "inJax15": true,
    "inMoc8": false,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Skier",
      "Flag",
      "Tree",
      "Mogul"
    ],
    "ofF1": 79.58,
    "spF1": 4.53,
    "spF1s": 3.21,
    "woF1": 77.25,
    "woF1s": 0.61,
    "mocF1": 77.01,
    "mocF1s": 0.6,
    "spAcc": 0.0,
    "woAcc": 25.39,
    "mocAcc": 25.78,
    "spAp": 0.86,
    "woAp": 36.04,
    "mocAp": 35.81,
    "slatAri": 0.52,
    "slatMocAri": 14.49,
    "spSteps": null,
    "woSteps": 108.3,
    "mocSteps": 116.7,
    "spCurve": [
      {
        "step": 25,
        "f1": 6.96,
        "std": 0.58
      },
      {
        "step": 50,
        "f1": 4.85,
        "std": 2.57
      },
      {
        "step": 75,
        "f1": 4.89,
        "std": 2.71
      },
      {
        "step": 100,
        "f1": 4.85,
        "std": 2.76
      },
      {
        "step": 150,
        "f1": 4.53,
        "std": 3.21
      },
      {
        "step": 200,
        "f1": 4.53,
        "std": 3.21
      },
      {
        "step": 300,
        "f1": 4.53,
        "std": 3.21
      },
      {
        "step": 450,
        "f1": 4.53,
        "std": 3.21
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 31.55,
        "std": 22.72
      },
      {
        "step": 100,
        "f1": 46.71,
        "std": 33.06
      },
      {
        "step": 150,
        "f1": 73.9,
        "std": 0.65
      },
      {
        "step": 200,
        "f1": 75.53,
        "std": 0.69
      },
      {
        "step": 300,
        "f1": 76.59,
        "std": 0.56
      },
      {
        "step": 450,
        "f1": 77.25,
        "std": 0.61
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 31.18,
        "std": 22.17
      },
      {
        "step": 100,
        "f1": 46.63,
        "std": 33.03
      },
      {
        "step": 150,
        "f1": 74.02,
        "std": 0.77
      },
      {
        "step": 200,
        "f1": 75.34,
        "std": 0.72
      },
      {
        "step": 300,
        "f1": 76.42,
        "std": 0.92
      },
      {
        "step": 450,
        "f1": 77.01,
        "std": 0.6
      }
    ],
    "spAmi": 0.0,
    "woAmi": 63.81,
    "mocAmi": 65.12,
    "slatAmi": 32.05,
    "slatMocAmi": 28.38,
    "fsa1": [
      0.0,
      76.97,
      76.95
    ],
    "fsa4": [
      0.0,
      88.95,
      86.58
    ],
    "fsa16": [
      0.0,
      95.61,
      95.67
    ],
    "fsa64": [
      0.0,
      97.32,
      97.39
    ],
    "cluster": [
      0.0,
      75.39,
      77.19
    ],
    "slatFsa": [
      38.15,
      35.19,
      41.36,
      41.36
    ],
    "slatMocFsa": [
      34.14,
      45.95,
      48.16,
      51.09
    ],
    "spApS": 0.87,
    "woApS": 2.29,
    "mocApS": 1.16,
    "slatAriS": 0.62,
    "slatMocAriS": 2.88,
    "spAmiS": 0.0,
    "woAmiS": 0.63,
    "mocAmiS": 1.09,
    "slatAmiS": 32.05,
    "slatMocAmiS": 7.59,
    "fsa1S": [
      0.0,
      1.33,
      0.88
    ],
    "fsa4S": [
      0.0,
      2.07,
      4.13
    ],
    "fsa16S": [
      0.0,
      0.24,
      0.41
    ],
    "fsa64S": [
      0.0,
      0.18,
      0.29
    ],
    "clusterS": [
      0.0,
      3.41,
      1.09
    ]
  },
  {
    "id": "spaceinvaders",
    "name": "Space Invaders",
    "short": "Sp. Inv.",
    "inJax15": false,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "InvaderRow0",
      "InvaderRow1",
      "InvaderRow2",
      "InvaderRow3",
      "InvaderRow4",
      "InvaderRow5",
      "Bullet",
      "UFO"
    ],
    "ofF1": 91.95,
    "spF1": 0.15,
    "spF1s": 0.21,
    "woF1": 92.73,
    "woF1s": 0.43,
    "mocF1": 92.75,
    "mocF1s": 0.07,
    "spAcc": 0.0,
    "woAcc": 19.66,
    "mocAcc": 18.75,
    "spAp": 0.0,
    "woAp": 41.33,
    "mocAp": 40.81,
    "slatAri": -0.27,
    "slatMocAri": 5.82,
    "spSteps": null,
    "woSteps": 25.0,
    "mocSteps": 25.0,
    "spCurve": [
      {
        "step": 25,
        "f1": 13.46,
        "std": 5.61
      },
      {
        "step": 50,
        "f1": 2.25,
        "std": 1.59
      },
      {
        "step": 75,
        "f1": 2.33,
        "std": 1.66
      },
      {
        "step": 100,
        "f1": 1.21,
        "std": 1.67
      },
      {
        "step": 150,
        "f1": 1.16,
        "std": 1.61
      },
      {
        "step": 200,
        "f1": 1.35,
        "std": 1.65
      },
      {
        "step": 300,
        "f1": 0.14,
        "std": 0.2
      },
      {
        "step": 450,
        "f1": 0.15,
        "std": 0.21
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 88.41,
        "std": 0.73
      },
      {
        "step": 50,
        "f1": 92.88,
        "std": 0.97
      },
      {
        "step": 75,
        "f1": 93.39,
        "std": 1.06
      },
      {
        "step": 100,
        "f1": 92.11,
        "std": 2.77
      },
      {
        "step": 150,
        "f1": 92.41,
        "std": 1.9
      },
      {
        "step": 200,
        "f1": 93.69,
        "std": 0.7
      },
      {
        "step": 300,
        "f1": 93.24,
        "std": 0.45
      },
      {
        "step": 450,
        "f1": 92.73,
        "std": 0.43
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 89.01,
        "std": 1.71
      },
      {
        "step": 50,
        "f1": 91.99,
        "std": 1.51
      },
      {
        "step": 75,
        "f1": 94.39,
        "std": 0.8
      },
      {
        "step": 100,
        "f1": 91.43,
        "std": 1.98
      },
      {
        "step": 150,
        "f1": 92.65,
        "std": 1.02
      },
      {
        "step": 200,
        "f1": 93.92,
        "std": 0.24
      },
      {
        "step": 300,
        "f1": 93.24,
        "std": 0.65
      },
      {
        "step": 450,
        "f1": 92.75,
        "std": 0.07
      }
    ],
    "spAmi": 0.0,
    "woAmi": 61.41,
    "mocAmi": 68.09,
    "slatAmi": 0.03,
    "slatMocAmi": 50.93,
    "fsa1": [
      0.0,
      59.47,
      57.56
    ],
    "fsa4": [
      0.0,
      78.33,
      81.03
    ],
    "fsa16": [
      0.0,
      91.57,
      91.71
    ],
    "fsa64": [
      0.0,
      95.32,
      95.22
    ],
    "cluster": [
      0.0,
      68.96,
      73.29
    ],
    "slatFsa": [
      50.0,
      50.0,
      50.0,
      50.0
    ],
    "slatMocFsa": [
      72.67,
      81.4,
      86.28,
      89.76
    ],
    "spApS": 0.0,
    "woApS": 0.5,
    "mocApS": 0.11,
    "slatAriS": 0.25,
    "slatMocAriS": 0.6,
    "spAmiS": 0.0,
    "woAmiS": 1.08,
    "mocAmiS": 0.35,
    "slatAmiS": 0.03,
    "slatMocAmiS": 24.11,
    "fsa1S": [
      0.0,
      1.62,
      4.72
    ],
    "fsa4S": [
      0.0,
      2.27,
      0.22
    ],
    "fsa16S": [
      0.0,
      1.2,
      1.38
    ],
    "fsa64S": [
      0.0,
      0.53,
      0.55
    ],
    "clusterS": [
      0.0,
      3.45,
      1.48
    ]
  },
  {
    "id": "tennis",
    "name": "Tennis",
    "short": "Tennis",
    "inJax15": true,
    "inMoc8": true,
    "isEquivalent": false,
    "equivalentFor": null,
    "classes": [
      "Player",
      "Enemy",
      "Ball"
    ],
    "ofF1": 85.97,
    "spF1": 0.0,
    "spF1s": 0.0,
    "woF1": 78.41,
    "woF1s": 1.56,
    "mocF1": 78.34,
    "mocF1s": 1.62,
    "spAcc": 0.0,
    "woAcc": 9.24,
    "mocAcc": 10.02,
    "spAp": 0.0,
    "woAp": 24.52,
    "mocAp": 25.79,
    "slatAri": 0.12,
    "slatMocAri": 72.44,
    "spSteps": null,
    "woSteps": 91.7,
    "mocSteps": 91.7,
    "spCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 100,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 150,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 200,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 300,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 450,
        "f1": 0.0,
        "std": 0.0
      }
    ],
    "woCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 19.7,
        "std": 27.86
      },
      {
        "step": 100,
        "f1": 73.22,
        "std": 2.25
      },
      {
        "step": 150,
        "f1": 76.94,
        "std": 0.5
      },
      {
        "step": 200,
        "f1": 77.86,
        "std": 0.43
      },
      {
        "step": 300,
        "f1": 79.05,
        "std": 0.34
      },
      {
        "step": 450,
        "f1": 78.41,
        "std": 1.56
      }
    ],
    "mocCurve": [
      {
        "step": 25,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 50,
        "f1": 0.0,
        "std": 0.0
      },
      {
        "step": 75,
        "f1": 19.83,
        "std": 28.04
      },
      {
        "step": 100,
        "f1": 72.22,
        "std": 0.21
      },
      {
        "step": 150,
        "f1": 77.02,
        "std": 0.51
      },
      {
        "step": 200,
        "f1": 77.46,
        "std": 0.82
      },
      {
        "step": 300,
        "f1": 79.15,
        "std": 0.03
      },
      {
        "step": 450,
        "f1": 78.34,
        "std": 1.62
      }
    ],
    "spAmi": 0.0,
    "woAmi": 56.72,
    "mocAmi": 80.3,
    "slatAmi": 0.0,
    "slatMocAmi": 56.94,
    "fsa1": [
      0.0,
      71.98,
      75.72
    ],
    "fsa4": [
      0.0,
      85.21,
      81.88
    ],
    "fsa16": [
      0.0,
      89.35,
      89.67
    ],
    "fsa64": [
      0.0,
      93.52,
      91.39
    ],
    "cluster": [
      0.0,
      88.61,
      83.31
    ],
    "slatFsa": [
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "slatMocFsa": [
      89.64,
      93.71,
      98.75,
      99.16
    ],
    "spApS": 0.0,
    "woApS": 0.98,
    "mocApS": 1.09,
    "slatAriS": 0.04,
    "slatMocAriS": 3.09,
    "spAmiS": 0.0,
    "woAmiS": 10.88,
    "mocAmiS": 6.0,
    "slatAmiS": 0.0,
    "slatMocAmiS": 5.59,
    "fsa1S": [
      0.0,
      8.48,
      7.34
    ],
    "fsa4S": [
      0.0,
      3.53,
      2.7
    ],
    "fsa16S": [
      0.0,
      2.56,
      4.01
    ],
    "fsa64S": [
      0.0,
      1.84,
      3.83
    ],
    "clusterS": [
      0.0,
      5.47,
      18.68
    ]
  }
];

export const JAX_FSA_AVG_ALL = {
  "space": [
    22.59,
    26.21,
    28.48,
    31.88
  ],
  "spaceWoOc": [
    75.54,
    85.36,
    91.83,
    94.71
  ],
  "spaceMoc": [
    80.93,
    88.63,
    93.51,
    95.47
  ],
  "slat": [
    7.62,
    7.97,
    8.71,
    9.1
  ],
  "slatMoc": [
    53.27,
    62.17,
    64.64,
    66.51
  ]
};

export const JAX_FSA_AVG_JAX15 = {
  "space": [
    24.55,
    28.0,
    30.82,
    34.3
  ],
  "spaceWoOc": [
    76.63,
    85.31,
    91.3,
    94.41
  ],
  "spaceMoc": [
    82.26,
    88.85,
    93.35,
    95.25
  ],
  "slat": [
    4.37,
    4.26,
    5.2,
    5.2
  ],
  "slatMoc": [
    48.7,
    55.7,
    57.55,
    59.47
  ]
};

export const JAX_FSA_AVG_MOC8 = {
  "space": [
    12.59,
    15.67,
    16.37,
    19.45
  ],
  "spaceWoOc": [
    71.1,
    83.02,
    90.68,
    93.43
  ],
  "spaceMoc": [
    75.97,
    85.91,
    91.82,
    94.0
  ],
  "slat": [
    13.33,
    14.53,
    15.52,
    16.44
  ],
  "slatMoc": [
    55.8,
    70.15,
    73.72,
    75.79
  ]
};

export const JAX_FSA_AVG = JAX_FSA_AVG_JAX15;

export const JAX_RL_ORDER = ["airraid", "asteroids", "beamrider", "boxing", "breakout", "enduro", "freeway", "frostbite", "gravitar", "kangaroo", "montezumarevenge", "mspacman", "phoenix", "pong", "riverraid", "seaquest", "skiing", "spaceinvaders", "tennis"];

export const JAX_RL_SUMMARY = {
  "airraid": {
    "name": "Air Raid",
    "inJax15": false,
    "inMoc8": true,
    "human": null,
    "avg": {
      "random": 563.33,
      "randomS": 254.6,
      "space": 241.67,
      "spaceS": 122.36,
      "woOc": 2485.0,
      "woOcS": 402.47,
      "moc": 2370.0,
      "mocS": 395.2,
      "info": 3711.67,
      "infoS": 359.27
    },
    "best": {
      "random": 655.0,
      "randomS": 234.2,
      "space": 310.0,
      "spaceS": 80.0,
      "woOc": 2565.0,
      "woOcS": 400.5,
      "moc": 2445.0,
      "mocS": 571.93,
      "info": 3865.0,
      "infoS": 226.72
    },
    "seeds": [
      {
        "seed": 0,
        "random": "515 \u00b1 159",
        "space": "195 \u00b1 168",
        "woOc": "2,420 \u00b1 422",
        "moc": "2,350 \u00b1 139",
        "info": "3,715 \u00b1 387"
      },
      {
        "seed": 1,
        "random": "520 \u00b1 319",
        "space": "310 \u00b1 80",
        "woOc": "2,565 \u00b1 400",
        "moc": "2,315 \u00b1 336",
        "info": "3,865 \u00b1 227"
      },
      {
        "seed": 2,
        "random": "655 \u00b1 234",
        "space": "220 \u00b1 53",
        "woOc": "2,470 \u00b1 369",
        "moc": "2,445 \u00b1 572",
        "info": "3,555 \u00b1 372"
      }
    ]
  },
  "asteroids": {
    "name": "Asteroids",
    "inJax15": true,
    "inMoc8": false,
    "human": 47388.7,
    "avg": {
      "random": 400.0,
      "randomS": 220.54,
      "space": 1004.67,
      "spaceS": 371.1,
      "woOc": 808.67,
      "woOcS": 282.06,
      "moc": 843.33,
      "mocS": 489.32,
      "info": 996.67,
      "infoS": 339.88
    },
    "best": {
      "random": 576.0,
      "randomS": 265.45,
      "space": 1322.0,
      "spaceS": 187.66,
      "woOc": 1024.0,
      "woOcS": 248.89,
      "moc": 1140.0,
      "mocS": 443.58,
      "info": 1170.0,
      "infoS": 278.14
    },
    "seeds": [
      {
        "seed": 0,
        "random": "368 \u00b1 87",
        "space": "1,322 \u00b1 188",
        "woOc": "1,024 \u00b1 249",
        "moc": "1,140 \u00b1 444",
        "info": "1,034 \u00b1 367"
      },
      {
        "seed": 1,
        "random": "576 \u00b1 265",
        "space": "582 \u00b1 175",
        "woOc": "602 \u00b1 202",
        "moc": "506 \u00b1 317",
        "info": "1,170 \u00b1 278"
      },
      {
        "seed": 2,
        "random": "256 \u00b1 123",
        "space": "1,110 \u00b1 238",
        "woOc": "800 \u00b1 216",
        "moc": "884 \u00b1 467",
        "info": "786 \u00b1 242"
      }
    ]
  },
  "beamrider": {
    "name": "Beamrider",
    "inJax15": true,
    "inMoc8": false,
    "human": 16926.5,
    "avg": {
      "random": 328.53,
      "randomS": 124.31,
      "space": 222.93,
      "spaceS": 136.77,
      "woOc": 384.27,
      "woOcS": 157.8,
      "moc": 357.87,
      "mocS": 149.74,
      "info": 712.8,
      "infoS": 111.52
    },
    "best": {
      "random": 352.0,
      "randomS": 190.78,
      "space": 316.8,
      "spaceS": 80.65,
      "woOc": 554.4,
      "woOcS": 90.6,
      "moc": 510.4,
      "mocS": 106.33,
      "info": 794.4,
      "infoS": 93.08
    },
    "seeds": [
      {
        "seed": 0,
        "random": "308 \u00b1 74",
        "space": "317 \u00b1 81",
        "woOc": "361 \u00b1 102",
        "moc": "299 \u00b1 70",
        "info": "794 \u00b1 93"
      },
      {
        "seed": 1,
        "random": "326 \u00b1 60",
        "space": "246 \u00b1 156",
        "woOc": "238 \u00b1 71",
        "moc": "510 \u00b1 106",
        "info": "692 \u00b1 129"
      },
      {
        "seed": 2,
        "random": "352 \u00b1 191",
        "space": "106 \u00b1 45",
        "woOc": "554 \u00b1 91",
        "moc": "264 \u00b1 124",
        "info": "652 \u00b1 34"
      }
    ]
  },
  "boxing": {
    "name": "Boxing",
    "inJax15": false,
    "inMoc8": true,
    "human": 12.1,
    "avg": {
      "random": -11.47,
      "randomS": 8.24,
      "space": -12.67,
      "spaceS": 16.26,
      "woOc": 92.0,
      "woOcS": 10.58,
      "moc": 95.0,
      "mocS": 7.7,
      "info": 96.27,
      "infoS": 2.67
    },
    "best": {
      "random": -8.2,
      "randomS": 8.8,
      "space": -4.4,
      "spaceS": 8.8,
      "woOc": 98.6,
      "woOcS": 1.02,
      "moc": 97.8,
      "mocS": 0.98,
      "info": 98.0,
      "infoS": 1.67
    },
    "seeds": [
      {
        "seed": 0,
        "random": "-8.2 \u00b1 8.8",
        "space": "-8.4 \u00b1 16.8",
        "woOc": "+98.0 \u00b1 1.3",
        "moc": "+97.8 \u00b1 1.0",
        "info": "+96.0 \u00b1 2.8"
      },
      {
        "seed": 1,
        "random": "-14.4 \u00b1 5.8",
        "space": "-25.2 \u00b1 13.8",
        "woOc": "+79.4 \u00b1 9.7",
        "moc": "+89.4 \u00b1 11.1",
        "info": "+94.8 \u00b1 2.4"
      },
      {
        "seed": 2,
        "random": "-11.8 \u00b1 8.6",
        "space": "-4.4 \u00b1 8.8",
        "woOc": "+98.6 \u00b1 1.0",
        "moc": "+97.8 \u00b1 2.4",
        "info": "+98.0 \u00b1 1.7"
      }
    ]
  },
  "breakout": {
    "name": "Breakout",
    "inJax15": true,
    "inMoc8": false,
    "human": 30.5,
    "avg": {
      "random": 1.0,
      "randomS": 1.15,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 18.33,
      "woOcS": 12.97,
      "moc": 11.67,
      "mocS": 4.5,
      "info": 76.0,
      "infoS": 12.19
    },
    "best": {
      "random": 1.2,
      "randomS": 0.98,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 28.0,
      "woOcS": 0.0,
      "moc": 17.0,
      "mocS": 0.0,
      "info": 87.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "+1.2 \u00b1 1.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "0.0 \u00b1 0.0",
        "moc": "+6.0 \u00b1 0.0",
        "info": "+82.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "+1.2 \u00b1 1.6",
        "space": "0.0 \u00b1 0.0",
        "woOc": "+28.0 \u00b1 0.0",
        "moc": "+12.0 \u00b1 0.0",
        "info": "+59.0 \u00b1 0.0"
      },
      {
        "seed": 2,
        "random": "+0.6 \u00b1 0.5",
        "space": "0.0 \u00b1 0.0",
        "woOc": "+27.0 \u00b1 0.0",
        "moc": "+17.0 \u00b1 0.0",
        "info": "+87.0 \u00b1 0.0"
      }
    ]
  },
  "enduro": {
    "name": "Enduro",
    "inJax15": true,
    "inMoc8": false,
    "human": 860.5,
    "avg": {
      "random": 0.0,
      "randomS": 0.0,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 47.0,
      "woOcS": 14.14,
      "moc": 47.33,
      "mocS": 11.56,
      "info": 42.33,
      "infoS": 18.08
    },
    "best": {
      "random": 0.0,
      "randomS": 0.0,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 57.0,
      "woOcS": 0.0,
      "moc": 56.0,
      "mocS": 0.0,
      "info": 58.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "+57.0 \u00b1 0.0",
        "moc": "+55.0 \u00b1 0.0",
        "info": "+52.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "+27.0 \u00b1 0.0",
        "moc": "+31.0 \u00b1 0.0",
        "info": "+17.0 \u00b1 0.0"
      },
      {
        "seed": 2,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "+57.0 \u00b1 0.0",
        "moc": "+56.0 \u00b1 0.0",
        "info": "+58.0 \u00b1 0.0"
      }
    ]
  },
  "freeway": {
    "name": "Freeway",
    "inJax15": true,
    "inMoc8": false,
    "human": 29.6,
    "avg": {
      "random": 0.0,
      "randomS": 0.0,
      "space": 14.0,
      "spaceS": 0.0,
      "woOc": 11.67,
      "woOcS": 1.7,
      "moc": 12.33,
      "mocS": 1.25,
      "info": 13.67,
      "infoS": 0.47
    },
    "best": {
      "random": 0.0,
      "randomS": 0.0,
      "space": 14.0,
      "spaceS": 0.0,
      "woOc": 14.0,
      "woOcS": 0.0,
      "moc": 14.0,
      "mocS": 0.0,
      "info": 14.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "0.0 \u00b1 0.0",
        "space": "+14.0 \u00b1 0.0",
        "woOc": "+11.0 \u00b1 0.0",
        "moc": "+12.0 \u00b1 0.0",
        "info": "+13.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "0.0 \u00b1 0.0",
        "space": "+14.0 \u00b1 0.0",
        "woOc": "+14.0 \u00b1 0.0",
        "moc": "+14.0 \u00b1 0.0",
        "info": "+14.0 \u00b1 0.0"
      },
      {
        "seed": 2,
        "random": "0.0 \u00b1 0.0",
        "space": "+14.0 \u00b1 0.0",
        "woOc": "+10.0 \u00b1 0.0",
        "moc": "+11.0 \u00b1 0.0",
        "info": "+14.0 \u00b1 0.0"
      }
    ]
  },
  "frostbite": {
    "name": "Frostbite",
    "inJax15": true,
    "inMoc8": false,
    "human": 4334.7,
    "avg": {
      "random": 101.33,
      "randomS": 30.52,
      "space": 30.67,
      "spaceS": 11.81,
      "woOc": 152.67,
      "woOcS": 25.16,
      "moc": 124.0,
      "mocS": 47.86,
      "info": 172.0,
      "infoS": 21.97
    },
    "best": {
      "random": 122.0,
      "randomS": 30.59,
      "space": 40.0,
      "spaceS": 6.32,
      "woOc": 162.0,
      "woOcS": 26.38,
      "moc": 150.0,
      "mocS": 30.33,
      "info": 190.0,
      "infoS": 29.66
    },
    "seeds": [
      {
        "seed": 0,
        "random": "+86.0 \u00b1 21.5",
        "space": "+16.0 \u00b1 4.9",
        "woOc": "150 \u00b1 22",
        "moc": "130 \u00b1 48",
        "info": "160 \u00b1 0"
      },
      {
        "seed": 1,
        "random": "122 \u00b1 31",
        "space": "+36.0 \u00b1 4.9",
        "woOc": "146 \u00b1 24",
        "moc": "+92.0 \u00b1 44.0",
        "info": "166 \u00b1 8"
      },
      {
        "seed": 2,
        "random": "+96.0 \u00b1 26.5",
        "space": "+40.0 \u00b1 6.3",
        "woOc": "162 \u00b1 26",
        "moc": "150 \u00b1 30",
        "info": "190 \u00b1 30"
      }
    ]
  },
  "gravitar": {
    "name": "Gravitar",
    "inJax15": true,
    "inMoc8": false,
    "human": 3351.4,
    "avg": {
      "random": 176.67,
      "randomS": 131.49,
      "space": 136.67,
      "spaceS": 174.61,
      "woOc": 366.67,
      "woOcS": 500.56,
      "moc": 253.33,
      "mocS": 165.8,
      "info": 346.67,
      "infoS": 347.12
    },
    "best": {
      "random": 210.0,
      "randomS": 156.2,
      "space": 300.0,
      "spaceS": 197.48,
      "woOc": 550.0,
      "woOcS": 731.44,
      "moc": 360.0,
      "mocS": 159.37,
      "info": 460.0,
      "infoS": 397.99
    },
    "seeds": [
      {
        "seed": 0,
        "random": "200 \u00b1 100",
        "space": "+40.0 \u00b1 49.0",
        "woOc": "360 \u00b1 302",
        "moc": "220 \u00b1 169",
        "info": "360 \u00b1 309"
      },
      {
        "seed": 1,
        "random": "120 \u00b1 112",
        "space": "+70.0 \u00b1 98.0",
        "woOc": "190 \u00b1 246",
        "moc": "180 \u00b1 103",
        "info": "220 \u00b1 280"
      },
      {
        "seed": 2,
        "random": "210 \u00b1 156",
        "space": "300 \u00b1 197",
        "woOc": "550 \u00b1 731",
        "moc": "360 \u00b1 159",
        "info": "460 \u00b1 398"
      }
    ]
  },
  "kangaroo": {
    "name": "Kangaroo",
    "inJax15": true,
    "inMoc8": false,
    "human": 3035.0,
    "avg": {
      "random": 13.33,
      "randomS": 49.89,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 133.33,
      "woOcS": 188.56,
      "moc": 333.33,
      "mocS": 471.4,
      "info": 1200.0,
      "infoS": 848.53
    },
    "best": {
      "random": 40.0,
      "randomS": 80.0,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 400.0,
      "woOcS": 0.0,
      "moc": 1000.0,
      "mocS": 0.0,
      "info": 1800.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "+40.0 \u00b1 80.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "400 \u00b1 0",
        "moc": "1,000 \u00b1 0",
        "info": "0.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "0.0 \u00b1 0.0",
        "moc": "0.0 \u00b1 0.0",
        "info": "1,800 \u00b1 0"
      },
      {
        "seed": 2,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "0.0 \u00b1 0.0",
        "moc": "0.0 \u00b1 0.0",
        "info": "1,800 \u00b1 0"
      }
    ]
  },
  "montezumarevenge": {
    "name": "Montezuma\u2019s Revenge",
    "inJax15": true,
    "inMoc8": false,
    "human": 4753.3,
    "avg": {
      "random": 0.0,
      "randomS": 0.0,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 0.0,
      "woOcS": 0.0,
      "moc": 0.0,
      "mocS": 0.0,
      "info": 0.0,
      "infoS": 0.0
    },
    "best": {
      "random": 0.0,
      "randomS": 0.0,
      "space": 0.0,
      "spaceS": 0.0,
      "woOc": 0.0,
      "woOcS": 0.0,
      "moc": 0.0,
      "mocS": 0.0,
      "info": 0.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "0.0 \u00b1 0.0",
        "moc": "0.0 \u00b1 0.0",
        "info": "0.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "0.0 \u00b1 0.0",
        "moc": "0.0 \u00b1 0.0",
        "info": "0.0 \u00b1 0.0"
      },
      {
        "seed": 2,
        "random": "0.0 \u00b1 0.0",
        "space": "0.0 \u00b1 0.0",
        "woOc": "0.0 \u00b1 0.0",
        "moc": "0.0 \u00b1 0.0",
        "info": "0.0 \u00b1 0.0"
      }
    ]
  },
  "mspacman": {
    "name": "Ms. Pacman",
    "inJax15": true,
    "inMoc8": true,
    "human": 6951.6,
    "avg": {
      "random": 152.67,
      "randomS": 51.31,
      "space": 308.0,
      "spaceS": 52.31,
      "woOc": 340.67,
      "woOcS": 249.97,
      "moc": 403.33,
      "mocS": 315.06,
      "info": 1076.67,
      "infoS": 445.03
    },
    "best": {
      "random": 168.0,
      "randomS": 64.0,
      "space": 330.0,
      "spaceS": 28.28,
      "woOc": 592.0,
      "woOcS": 238.7,
      "moc": 566.0,
      "mocS": 414.47,
      "info": 1282.0,
      "infoS": 555.86
    },
    "seeds": [
      {
        "seed": 0,
        "random": "126 \u00b1 14",
        "space": "320 \u00b1 54",
        "woOc": "592 \u00b1 239",
        "moc": "566 \u00b1 414",
        "info": "1,180 \u00b1 347"
      },
      {
        "seed": 1,
        "random": "164 \u00b1 50",
        "space": "330 \u00b1 28",
        "woOc": "202 \u00b1 122",
        "moc": "232 \u00b1 149",
        "info": "768 \u00b1 130"
      },
      {
        "seed": 2,
        "random": "168 \u00b1 64",
        "space": "274 \u00b1 52",
        "woOc": "228 \u00b1 143",
        "moc": "412 \u00b1 219",
        "info": "1,282 \u00b1 556"
      }
    ]
  },
  "phoenix": {
    "name": "Phoenix*",
    "inJax15": true,
    "inMoc8": true,
    "human": 7242.6,
    "avg": {
      "random": 376.0,
      "randomS": 163.33,
      "space": 289.33,
      "spaceS": 122.39,
      "woOc": 993.33,
      "woOcS": 709.77,
      "moc": 1101.33,
      "mocS": 934.59,
      "info": 1085.33,
      "infoS": 684.1
    },
    "best": {
      "random": 424.0,
      "randomS": 168.48,
      "space": 332.0,
      "spaceS": 179.6,
      "woOc": 1272.0,
      "woOcS": 876.3,
      "moc": 2036.0,
      "mocS": 838.2,
      "info": 1640.0,
      "infoS": 618.09
    },
    "seeds": [
      {
        "seed": 0,
        "random": "424 \u00b1 168",
        "space": "264 \u00b1 73",
        "woOc": "826 \u00b1 314",
        "moc": "2,036 \u00b1 838",
        "info": "1,640 \u00b1 618"
      },
      {
        "seed": 1,
        "random": "360 \u00b1 159",
        "space": "272 \u00b1 68",
        "woOc": "882 \u00b1 726",
        "moc": "448 \u00b1 250",
        "info": "1,096 \u00b1 502"
      },
      {
        "seed": 2,
        "random": "344 \u00b1 151",
        "space": "332 \u00b1 180",
        "woOc": "1,272 \u00b1 876",
        "moc": "820 \u00b1 690",
        "info": "520 \u00b1 378"
      }
    ]
  },
  "pong": {
    "name": "Pong",
    "inJax15": true,
    "inMoc8": true,
    "human": 14.6,
    "avg": {
      "random": -19.53,
      "randomS": 0.81,
      "space": -21.0,
      "spaceS": 0.0,
      "woOc": 11.0,
      "woOcS": 8.83,
      "moc": 13.0,
      "mocS": 5.35,
      "info": 19.67,
      "infoS": 0.47
    },
    "best": {
      "random": -18.8,
      "randomS": 0.75,
      "space": -21.0,
      "spaceS": 0.0,
      "woOc": 20.0,
      "woOcS": 0.0,
      "moc": 20.0,
      "mocS": 0.0,
      "info": 20.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "-18.8 \u00b1 0.7",
        "space": "-21.0 \u00b1 0.0",
        "woOc": "+14.0 \u00b1 0.0",
        "moc": "+7.0 \u00b1 0.0",
        "info": "+19.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "-19.8 \u00b1 0.4",
        "space": "-21.0 \u00b1 0.0",
        "woOc": "-1.0 \u00b1 0.0",
        "moc": "+12.0 \u00b1 0.0",
        "info": "+20.0 \u00b1 0.0"
      },
      {
        "seed": 2,
        "random": "-20.0 \u00b1 0.6",
        "space": "-21.0 \u00b1 0.0",
        "woOc": "+20.0 \u00b1 0.0",
        "moc": "+20.0 \u00b1 0.0",
        "info": "+20.0 \u00b1 0.0"
      }
    ]
  },
  "riverraid": {
    "name": "Riverraid",
    "inJax15": false,
    "inMoc8": true,
    "human": 17118.0,
    "avg": {
      "random": 1421.33,
      "randomS": 733.93,
      "space": 1084.67,
      "spaceS": 250.54,
      "woOc": 1294.0,
      "woOcS": 345.37,
      "moc": 1807.33,
      "mocS": 966.99,
      "info": 1619.33,
      "infoS": 970.56
    },
    "best": {
      "random": 1646.0,
      "randomS": 664.85,
      "space": 1264.0,
      "spaceS": 64.06,
      "woOc": 1378.0,
      "woOcS": 332.29,
      "moc": 2192.0,
      "mocS": 853.12,
      "info": 2164.0,
      "infoS": 1253.88
    },
    "seeds": [
      {
        "seed": 0,
        "random": "1,206 \u00b1 404",
        "space": "1,264 \u00b1 64",
        "woOc": "1,378 \u00b1 332",
        "moc": "2,192 \u00b1 853",
        "info": "2,164 \u00b1 1,254"
      },
      {
        "seed": 1,
        "random": "1,646 \u00b1 665",
        "space": "1,150 \u00b1 97",
        "woOc": "1,272 \u00b1 304",
        "moc": "1,294 \u00b1 522",
        "info": "1,168 \u00b1 285"
      },
      {
        "seed": 2,
        "random": "1,412 \u00b1 956",
        "space": "840 \u00b1 280",
        "woOc": "1,232 \u00b1 379",
        "moc": "1,936 \u00b1 1,173",
        "info": "1,526 \u00b1 815"
      }
    ]
  },
  "seaquest": {
    "name": "Seaquest",
    "inJax15": true,
    "inMoc8": false,
    "human": 42054.7,
    "avg": {
      "random": 36.0,
      "randomS": 49.64,
      "space": 209.33,
      "spaceS": 24.07,
      "woOc": 429.33,
      "woOcS": 171.09,
      "moc": 574.67,
      "mocS": 289.96,
      "info": 1016.0,
      "infoS": 40.13
    },
    "best": {
      "random": 56.0,
      "randomS": 73.1,
      "space": 236.0,
      "spaceS": 8.0,
      "woOc": 540.0,
      "woOcS": 162.48,
      "moc": 812.0,
      "mocS": 81.58,
      "info": 1040.0,
      "infoS": 17.89
    },
    "seeds": [
      {
        "seed": 0,
        "random": "+32.0 \u00b1 27.1",
        "space": "188 \u00b1 10",
        "woOc": "332 \u00b1 122",
        "moc": "632 \u00b1 291",
        "info": "996 \u00b1 59"
      },
      {
        "seed": 1,
        "random": "+20.0 \u00b1 25.3",
        "space": "236 \u00b1 8",
        "woOc": "540 \u00b1 162",
        "moc": "812 \u00b1 82",
        "info": "1,040 \u00b1 18"
      },
      {
        "seed": 2,
        "random": "+56.0 \u00b1 73.1",
        "space": "204 \u00b1 20",
        "woOc": "416 \u00b1 157",
        "moc": "280 \u00b1 121",
        "info": "1,012 \u00b1 10"
      }
    ]
  },
  "skiing": {
    "name": "Skiing",
    "inJax15": true,
    "inMoc8": false,
    "human": -4336.9,
    "avg": {
      "random": -7147.93,
      "randomS": 820.07,
      "space": -7537.67,
      "spaceS": 1231.31,
      "woOc": -6667.0,
      "woOcS": 0.0,
      "moc": -6667.0,
      "mocS": 0.0,
      "info": -6667.0,
      "infoS": 0.0
    },
    "best": {
      "random": -7008.8,
      "randomS": 831.69,
      "space": -6667.0,
      "spaceS": 0.0,
      "woOc": -6667.0,
      "woOcS": 0.0,
      "moc": -6667.0,
      "mocS": 0.0,
      "info": -6667.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "-7,009 \u00b1 832",
        "space": "-6,667 \u00b1 0",
        "woOc": "-6,667 \u00b1 0",
        "moc": "-6,667 \u00b1 0",
        "info": "-6,667 \u00b1 0"
      },
      {
        "seed": 1,
        "random": "-7,349 \u00b1 1,028",
        "space": "-6,667 \u00b1 0",
        "woOc": "-6,667 \u00b1 0",
        "moc": "-6,667 \u00b1 0",
        "info": "-6,667 \u00b1 0"
      },
      {
        "seed": 2,
        "random": "-7,086 \u00b1 454",
        "space": "-9,279 \u00b1 0",
        "woOc": "-6,667 \u00b1 0",
        "moc": "-6,667 \u00b1 0",
        "info": "-6,667 \u00b1 0"
      }
    ]
  },
  "spaceinvaders": {
    "name": "Space Invaders",
    "inJax15": false,
    "inMoc8": true,
    "human": 1668.7,
    "avg": {
      "random": 233.67,
      "randomS": 117.72,
      "space": 224.67,
      "spaceS": 137.19,
      "woOc": 169.0,
      "woOcS": 91.22,
      "moc": 199.67,
      "mocS": 89.66,
      "info": 221.67,
      "infoS": 123.26
    },
    "best": {
      "random": 254.0,
      "randomS": 107.49,
      "space": 328.0,
      "spaceS": 90.53,
      "woOc": 205.0,
      "woOcS": 105.78,
      "moc": 277.0,
      "mocS": 83.04,
      "info": 242.0,
      "infoS": 163.08
    },
    "seeds": [
      {
        "seed": 0,
        "random": "254 \u00b1 107",
        "space": "230 \u00b1 151",
        "woOc": "180 \u00b1 80",
        "moc": "277 \u00b1 83",
        "info": "213 \u00b1 99"
      },
      {
        "seed": 1,
        "random": "254 \u00b1 129",
        "space": "328 \u00b1 91",
        "woOc": "205 \u00b1 106",
        "moc": "171 \u00b1 49",
        "info": "242 \u00b1 163"
      },
      {
        "seed": 2,
        "random": "193 \u00b1 105",
        "space": "116 \u00b1 53",
        "woOc": "122 \u00b1 61",
        "moc": "151 \u00b1 75",
        "info": "210 \u00b1 93"
      }
    ]
  },
  "tennis": {
    "name": "Tennis",
    "inJax15": true,
    "inMoc8": true,
    "human": -8.3,
    "avg": {
      "random": -12.67,
      "randomS": 1.81,
      "space": -4.67,
      "spaceS": 5.19,
      "woOc": -11.0,
      "woOcS": 4.97,
      "moc": -11.33,
      "mocS": 4.71,
      "info": 0.67,
      "infoS": 0.47
    },
    "best": {
      "random": -11.6,
      "randomS": 2.06,
      "space": -1.0,
      "spaceS": 0.0,
      "woOc": -7.0,
      "woOcS": 0.0,
      "moc": -8.0,
      "mocS": 0.0,
      "info": 1.0,
      "infoS": 0.0
    },
    "seeds": [
      {
        "seed": 0,
        "random": "-12.8 \u00b1 1.0",
        "space": "-1.0 \u00b1 0.0",
        "woOc": "-18.0 \u00b1 0.0",
        "moc": "-18.0 \u00b1 0.0",
        "info": "+1.0 \u00b1 0.0"
      },
      {
        "seed": 1,
        "random": "-13.6 \u00b1 1.6",
        "space": "-12.0 \u00b1 0.0",
        "woOc": "-7.0 \u00b1 0.0",
        "moc": "-8.0 \u00b1 0.0",
        "info": "0.0 \u00b1 0.0"
      },
      {
        "seed": 2,
        "random": "-11.6 \u00b1 2.1",
        "space": "-1.0 \u00b1 0.0",
        "woOc": "-8.0 \u00b1 0.0",
        "moc": "-8.0 \u00b1 0.0",
        "info": "+1.0 \u00b1 0.0"
      }
    ]
  }
};

export const JAX_MOC_VISUALS = {"airraid": {"name": "Air Raid", "classes": ["Player", "Enemy", "Building", "PlayerShot", "EnemyShot"], "samples": [{"frame": "airraid_f0.png", "h": 250, "w": 160, "gt_boxes": [[0.624, 0.672, 0.1375, 0.225], [0.372, 0.436, 0.1875, 0.275], [0.372, 0.428, 0.5, 0.5875], [0.372, 0.436, 0.8125, 0.9], [0.712, 0.84, 0.2, 0.4], [0.712, 0.84, 0.7, 0.9]], "gt_labels": [0, 1, 1, 1, 2, 2]}, {"frame": "airraid_f1.png", "h": 250, "w": 160, "gt_boxes": [[0.624, 0.672, 0.2875, 0.375], [0.42, 0.484, 0.1875, 0.275], [0.42, 0.476, 0.5, 0.5875], [0.42, 0.484, 0.8125, 0.9], [0.712, 0.84, 0.425, 0.625], [0.712, 0.84, 0.925, 1.0], [0.192, 0.2, 0.1562, 0.1688]], "gt_labels": [0, 1, 1, 1, 2, 2, 3]}], "predBoxes": {"space": [[[0.6482, 0.9105, 0.191, 0.4054, 0.9998], [0.6472, 0.9115, 0.6931, 0.9095, 0.9998]], [[0.6464, 0.9128, 0.4154, 0.6319, 0.9998], [0.6545, 0.8983, 0.9108, 1.0, 0.9958]]], "space+m": [[[0.3656, 0.4441, 0.1839, 0.2777, 0.9998], [0.3601, 0.4373, 0.4958, 0.5893, 0.9998], [0.3644, 0.4458, 0.8158, 0.9065, 0.9997], [0.6168, 0.6956, 0.1062, 0.224, 0.9969], [0.7159, 0.8443, 0.1996, 0.3889, 0.9998], [0.7152, 0.8447, 0.7076, 0.8963, 0.9998]], [[0.4127, 0.491, 0.1861, 0.2775, 0.9998], [0.4117, 0.4839, 0.4986, 0.5867, 0.9997], [0.4106, 0.4914, 0.8164, 0.9068, 0.9998], [0.6183, 0.6914, 0.288, 0.38, 0.9998], [0.7156, 0.8441, 0.4308, 0.6196, 0.9998], [0.7135, 0.8444, 0.9244, 1.0, 0.9993]]], "space+moc": [[[0.3646, 0.4413, 0.1818, 0.2771, 0.9997], [0.3597, 0.4376, 0.4938, 0.5882, 0.9998], [0.3643, 0.4438, 0.8139, 0.9075, 0.9996], [0.6118, 0.6926, 0.105, 0.2296, 0.9877], [0.7144, 0.8443, 0.2002, 0.3915, 0.9998], [0.7135, 0.8444, 0.7075, 0.8991, 0.9998]], [[0.4122, 0.4898, 0.1835, 0.2745, 0.9998], [0.4101, 0.4836, 0.4969, 0.5854, 0.9997], [0.4102, 0.4903, 0.813, 0.9062, 0.9998], [0.6132, 0.6879, 0.2825, 0.3764, 0.9998], [0.714, 0.8435, 0.4302, 0.6217, 0.9998], [0.711, 0.8451, 0.9251, 1.0, 0.9989]]]}, "pca": {"space": [{"x": -0.675, "y": -0.296, "cls": 2}, {"x": -0.568, "y": 0.278, "cls": 2}, {"x": -0.461, "y": -0.491, "cls": 2}, {"x": 0.055, "y": 1.154, "cls": 2}, {"x": 4.194, "y": -0.135, "cls": 2}, {"x": -0.229, "y": 0.162, "cls": 2}, {"x": -0.509, "y": -0.533, "cls": 2}, {"x": -0.558, "y": -0.086, "cls": 2}, {"x": -0.468, "y": -0.313, "cls": 2}, {"x": -0.712, "y": -0.551, "cls": 2}, {"x": -0.583, "y": -0.414, "cls": 2}, {"x": -0.608, "y": -0.214, "cls": 2}, {"x": -0.705, "y": -0.164, "cls": 2}, {"x": -0.542, "y": -0.562, "cls": 2}, {"x": -0.53, "y": -0.195, "cls": 2}, {"x": 1.109, "y": 3.417, "cls": 2}, {"x": -0.592, "y": -0.4, "cls": 2}, {"x": 1.791, "y": 5.12, "cls": 2}, {"x": -0.706, "y": -0.543, "cls": 2}, {"x": -0.57, "y": -0.585, "cls": 2}, {"x": -0.599, "y": -0.261, "cls": 2}, {"x": -0.587, "y": 0.347, "cls": 2}, {"x": -0.536, "y": 0.084, "cls": 2}, {"x": -0.574, "y": -0.074, "cls": 2}, {"x": 4.165, "y": 0.577, "cls": 2}, {"x": -0.136, "y": 1.704, "cls": 2}, {"x": -0.443, "y": -0.015, "cls": 2}, {"x": -0.596, "y": -0.301, "cls": 2}, {"x": -0.287, "y": -0.905, "cls": 2}, {"x": -0.382, "y": 1.155, "cls": 2}, {"x": 4.004, "y": -0.782, "cls": 2}, {"x": -0.628, "y": -0.114, "cls": 2}, {"x": -0.618, "y": 0.207, "cls": 2}, {"x": -0.354, "y": 1.346, "cls": 2}, {"x": -0.378, "y": 1.149, "cls": 2}, {"x": -0.684, "y": -0.353, "cls": 2}, {"x": -0.355, "y": -0.201, "cls": 2}, {"x": -0.247, "y": -0.449, "cls": 2}, {"x": -0.335, "y": -0.699, "cls": 2}, {"x": 4.098, "y": 0.265, "cls": 2}, {"x": -0.371, "y": 0.24, "cls": 2}, {"x": -0.566, "y": -0.39, "cls": 2}, {"x": -0.398, "y": 0.603, "cls": 2}, {"x": 0.799, "y": 5.131, "cls": 2}, {"x": -0.512, "y": 0.43, "cls": 2}, {"x": 3.927, "y": -0.769, "cls": 2}, {"x": -0.709, "y": 0.067, "cls": 2}, {"x": -0.612, "y": -0.207, "cls": 2}, {"x": -0.444, "y": -0.38, "cls": 2}, {"x": -0.56, "y": 0.308, "cls": 2}, {"x": 4.036, "y": 0.023, "cls": 2}, {"x": -0.597, "y": 0.11, "cls": 2}, {"x": 4.196, "y": -0.419, "cls": 2}, {"x": -0.617, "y": -0.13, "cls": 2}, {"x": -0.519, "y": -0.462, "cls": 2}, {"x": -0.624, "y": -0.33, "cls": 2}, {"x": -0.7, "y": -0.275, "cls": 2}, {"x": -0.543, "y": -0.489, "cls": 2}, {"x": -0.591, "y": 0.16, "cls": 2}, {"x": 0.663, "y": 5.989, "cls": 2}, {"x": -0.42, "y": 0.824, "cls": 2}, {"x": -0.272, "y": -0.059, "cls": 2}, {"x": -0.453, "y": 0.098, "cls": 2}, {"x": -0.385, "y": -0.329, "cls": 2}, {"x": 0.185, "y": -0.623, "cls": 2}, {"x": -0.755, "y": -0.601, "cls": 2}, {"x": 3.792, "y": -1.08, "cls": 2}, {"x": 4.176, "y": -0.562, "cls": 2}, {"x": -0.294, "y": -0.127, "cls": 2}, {"x": -0.734, "y": -0.754, "cls": 2}, {"x": -0.589, "y": -0.548, "cls": 2}, {"x": -0.61, "y": -0.216, "cls": 2}, {"x": -0.364, "y": -0.212, "cls": 2}, {"x": -0.281, "y": -0.911, "cls": 2}, {"x": -0.27, "y": -0.105, "cls": 2}, {"x": -0.61, "y": 0.175, "cls": 2}, {"x": -0.752, "y": -0.535, "cls": 2}, {"x": -0.756, "y": -0.598, "cls": 2}, {"x": -0.715, "y": -0.142, "cls": 2}, {"x": -0.573, "y": -0.453, "cls": 2}, {"x": -0.429, "y": -0.527, "cls": 2}, {"x": -0.479, "y": -0.164, "cls": 2}, {"x": -0.658, "y": -0.655, "cls": 2}, {"x": 0.061, "y": -0.254, "cls": 2}, {"x": -0.491, "y": -0.173, "cls": 2}, {"x": -0.617, "y": -0.55, "cls": 2}, {"x": -0.632, "y": 0.241, "cls": 2}, {"x": 4.015, "y": -0.509, "cls": 2}, {"x": 4.113, "y": -1.036, "cls": 2}, {"x": -0.251, "y": -0.131, "cls": 2}, {"x": 4.137, "y": -0.806, "cls": 2}, {"x": -0.486, "y": 0.722, "cls": 2}, {"x": -0.582, "y": -0.452, "cls": 2}, {"x": -0.585, "y": 0.313, "cls": 2}, {"x": -0.45, "y": -0.249, "cls": 2}, {"x": -0.45, "y": 0.566, "cls": 2}, {"x": -0.596, "y": -0.453, "cls": 2}, {"x": -0.286, "y": -0.905, "cls": 2}, {"x": -0.174, "y": -0.715, "cls": 2}, {"x": -0.794, "y": -0.419, "cls": 2}, {"x": -0.634, "y": 0.356, "cls": 2}, {"x": -0.456, "y": -0.252, "cls": 2}, {"x": -0.287, "y": -0.91, "cls": 2}, {"x": -0.331, "y": 1.391, "cls": 2}, {"x": -0.504, "y": -0.131, "cls": 2}, {"x": 4.138, "y": -0.724, "cls": 2}, {"x": -0.471, "y": -0.093, "cls": 2}, {"x": -0.564, "y": 0.138, "cls": 2}, {"x": -0.676, "y": -0.56, "cls": 2}, {"x": -0.431, "y": -0.621, "cls": 2}], "space+m": [{"x": 3.453, "y": -0.747, "cls": 2}, {"x": -1.417, "y": -2.113, "cls": 1}, {"x": 3.498, "y": -0.479, "cls": 2}, {"x": -1.399, "y": -0.33, "cls": 1}, {"x": -2.103, "y": -0.598, "cls": 0}, {"x": -2.211, "y": -0.11, "cls": 0}, {"x": 1.427, "y": 2.645, "cls": 2}, {"x": 3.616, "y": -0.974, "cls": 2}, {"x": -1.689, "y": 0.454, "cls": 1}, {"x": -1.473, "y": -2.31, "cls": 3}, {"x": -1.615, "y": 1.104, "cls": 1}, {"x": 3.49, "y": -0.751, "cls": 2}, {"x": 3.533, "y": -0.081, "cls": 2}, {"x": -1.92, "y": 1.22, "cls": 1}, {"x": -1.764, "y": -1.491, "cls": 0}, {"x": 3.669, "y": -0.724, "cls": 2}, {"x": -2.106, "y": -0.374, "cls": 0}, {"x": -1.768, "y": -0.023, "cls": 1}, {"x": -2.313, "y": -0.129, "cls": 1}, {"x": -1.283, "y": 0.425, "cls": 1}, {"x": -1.614, "y": 1.239, "cls": 1}, {"x": 3.525, "y": -0.496, "cls": 2}, {"x": -1.341, "y": 0.535, "cls": 1}, {"x": -1.651, "y": -2.105, "cls": 3}, {"x": 3.529, "y": -0.849, "cls": 2}, {"x": -2.248, "y": -0.017, "cls": 1}, {"x": -2.023, "y": -0.491, "cls": 1}, {"x": 1.451, "y": 2.526, "cls": 2}, {"x": -1.401, "y": -0.477, "cls": 1}, {"x": -1.962, "y": -0.134, "cls": 1}, {"x": -1.966, "y": -1.94, "cls": 0}, {"x": -1.024, "y": -0.982, "cls": 1}, {"x": -1.712, "y": 0.9, "cls": 1}, {"x": -1.635, "y": 0.054, "cls": 1}, {"x": -1.568, "y": 0.723, "cls": 1}, {"x": -1.97, "y": 0.003, "cls": 1}, {"x": -2.042, "y": -0.908, "cls": 0}, {"x": -2.073, "y": -0.059, "cls": 0}, {"x": -2.026, "y": -0.077, "cls": 1}, {"x": 3.62, "y": -0.755, "cls": 2}, {"x": -1.553, "y": -2.799, "cls": 3}, {"x": -1.831, "y": 1.432, "cls": 1}, {"x": -1.957, "y": -0.069, "cls": 1}, {"x": 3.515, "y": -0.751, "cls": 2}, {"x": -1.913, "y": -1.722, "cls": 0}, {"x": -2.42, "y": -0.33, "cls": 1}, {"x": -1.992, "y": 0.917, "cls": 1}, {"x": 2.977, "y": 0.321, "cls": 2}, {"x": 3.412, "y": -0.182, "cls": 2}, {"x": -1.917, "y": -0.062, "cls": 1}, {"x": -1.275, "y": -1.985, "cls": 1}, {"x": 3.378, "y": -0.031, "cls": 2}, {"x": 3.762, "y": -1.053, "cls": 2}, {"x": -2.018, "y": 0.145, "cls": 1}, {"x": -1.404, "y": 0.997, "cls": 1}, {"x": -1.619, "y": 0.315, "cls": 1}, {"x": -1.407, "y": 0.967, "cls": 1}, {"x": -1.571, "y": 0.907, "cls": 1}, {"x": 3.552, "y": -0.297, "cls": 2}, {"x": 3.49, "y": -0.286, "cls": 2}, {"x": 3.3, "y": 0.666, "cls": 2}, {"x": -1.696, "y": 1.023, "cls": 1}, {"x": -1.419, "y": 0.031, "cls": 1}, {"x": 3.522, "y": -0.07, "cls": 2}, {"x": -2.141, "y": -0.295, "cls": 0}, {"x": -1.509, "y": 0.354, "cls": 1}, {"x": -2.147, "y": -1.547, "cls": 1}, {"x": -1.259, "y": 0.176, "cls": 1}, {"x": -1.366, "y": 1.068, "cls": 1}, {"x": -1.275, "y": -0.698, "cls": 1}, {"x": -2.138, "y": -0.297, "cls": 0}, {"x": -1.547, "y": 1.327, "cls": 1}, {"x": -2.182, "y": -0.127, "cls": 1}, {"x": 3.693, "y": -1.369, "cls": 2}, {"x": -1.572, "y": 1.363, "cls": 1}, {"x": 3.598, "y": -0.461, "cls": 2}, {"x": -1.887, "y": -0.355, "cls": 1}, {"x": -2.428, "y": -0.818, "cls": 1}, {"x": -2.174, "y": -0.465, "cls": 1}, {"x": -2.143, "y": -0.304, "cls": 0}, {"x": 3.444, "y": 0.308, "cls": 2}, {"x": 3.018, "y": 1.32, "cls": 2}, {"x": -1.527, "y": 0.276, "cls": 1}, {"x": -1.387, "y": 0.034, "cls": 1}, {"x": -2.35, "y": -0.486, "cls": 0}, {"x": -2.087, "y": 0.396, "cls": 1}, {"x": 0.996, "y": 2.315, "cls": 2}, {"x": 3.467, "y": -0.398, "cls": 2}, {"x": -1.525, "y": -0.011, "cls": 1}, {"x": -2.148, "y": -0.933, "cls": 0}, {"x": -2.148, "y": 0.029, "cls": 1}, {"x": -1.688, "y": 0.773, "cls": 1}, {"x": 3.526, "y": -0.315, "cls": 2}, {"x": -1.425, "y": 1.025, "cls": 1}, {"x": 3.639, "y": -0.692, "cls": 2}, {"x": 3.493, "y": -0.553, "cls": 2}, {"x": -1.912, "y": 0.431, "cls": 1}, {"x": -2.272, "y": -0.964, "cls": 0}, {"x": -1.714, "y": 0.918, "cls": 1}, {"x": -1.739, "y": 0.103, "cls": 1}, {"x": 3.24, "y": 0.567, "cls": 2}, {"x": -1.924, "y": 0.05, "cls": 1}, {"x": -1.438, "y": 1.358, "cls": 1}, {"x": -2.34, "y": -0.041, "cls": 1}, {"x": -1.183, "y": -1.798, "cls": 1}, {"x": 3.464, "y": -0.428, "cls": 2}, {"x": -1.678, "y": 1.217, "cls": 1}, {"x": 3.675, "y": -1.134, "cls": 2}, {"x": -2.046, "y": -2.126, "cls": 0}, {"x": 3.437, "y": -0.359, "cls": 2}], "space+moc": [{"x": 3.534, "y": 0.474, "cls": 2}, {"x": -1.62, "y": 1.154, "cls": 1}, {"x": 3.684, "y": 0.037, "cls": 2}, {"x": -1.677, "y": -3.056, "cls": 3}, {"x": 3.596, "y": 0.333, "cls": 2}, {"x": -2.426, "y": -0.701, "cls": 0}, {"x": -1.517, "y": -2.813, "cls": 3}, {"x": 3.75, "y": -0.547, "cls": 2}, {"x": -1.6, "y": 0.295, "cls": 1}, {"x": -1.745, "y": 0.052, "cls": 1}, {"x": -1.577, "y": 1.135, "cls": 1}, {"x": -1.589, "y": -0.347, "cls": 1}, {"x": -0.785, "y": 0.308, "cls": 1}, {"x": 3.818, "y": -0.186, "cls": 2}, {"x": 3.652, "y": -0.178, "cls": 2}, {"x": -1.476, "y": 1.114, "cls": 1}, {"x": -2.188, "y": 0.736, "cls": 1}, {"x": 3.904, "y": -0.75, "cls": 2}, {"x": -2.359, "y": -0.054, "cls": 1}, {"x": -1.866, "y": 0.908, "cls": 1}, {"x": -1.86, "y": 0.608, "cls": 1}, {"x": -1.825, "y": -0.678, "cls": 0}, {"x": 3.724, "y": -0.022, "cls": 2}, {"x": -1.971, "y": -0.508, "cls": 0}, {"x": -1.518, "y": 1.201, "cls": 1}, {"x": -2.223, "y": 0.231, "cls": 1}, {"x": -2.247, "y": -0.888, "cls": 0}, {"x": -1.487, "y": 1.055, "cls": 1}, {"x": 3.819, "y": -0.713, "cls": 2}, {"x": -2.111, "y": -0.758, "cls": 0}, {"x": 3.967, "y": -0.65, "cls": 2}, {"x": 3.669, "y": -0.294, "cls": 2}, {"x": -1.343, "y": 1.125, "cls": 1}, {"x": 3.812, "y": -0.228, "cls": 2}, {"x": 3.76, "y": -0.198, "cls": 2}, {"x": 3.677, "y": 0.006, "cls": 2}, {"x": 3.763, "y": -0.007, "cls": 2}, {"x": -1.044, "y": 0.711, "cls": 1}, {"x": 3.772, "y": -0.45, "cls": 2}, {"x": -2.08, "y": 0.254, "cls": 1}, {"x": -1.789, "y": -3.618, "cls": 3}, {"x": -1.459, "y": -0.428, "cls": 3}, {"x": -1.708, "y": 1.029, "cls": 1}, {"x": 3.683, "y": 0.05, "cls": 2}, {"x": 3.727, "y": 0.119, "cls": 2}, {"x": -0.088, "y": 0.628, "cls": 2}, {"x": -2.19, "y": 0.313, "cls": 1}, {"x": -1.838, "y": 0.768, "cls": 1}, {"x": -2.342, "y": -0.836, "cls": 0}, {"x": -1.991, "y": 0.498, "cls": 1}, {"x": -1.733, "y": 1.121, "cls": 1}, {"x": -1.434, "y": 0.469, "cls": 1}, {"x": 3.763, "y": 0.03, "cls": 2}, {"x": -2.137, "y": 0.345, "cls": 1}, {"x": -1.81, "y": -2.742, "cls": 3}, {"x": 3.811, "y": -0.15, "cls": 2}, {"x": -2.233, "y": -1.096, "cls": 0}, {"x": -1.568, "y": 1.209, "cls": 1}, {"x": 2.264, "y": 1.241, "cls": 2}, {"x": 3.837, "y": -0.459, "cls": 2}, {"x": -2.046, "y": 0.371, "cls": 1}, {"x": 3.827, "y": -0.237, "cls": 2}, {"x": -1.657, "y": 0.936, "cls": 1}, {"x": -1.899, "y": -1.823, "cls": 0}, {"x": -1.232, "y": 0.81, "cls": 1}, {"x": 3.699, "y": -0.019, "cls": 2}, {"x": 3.704, "y": -0.408, "cls": 2}, {"x": -1.446, "y": 0.281, "cls": 1}, {"x": -1.415, "y": 1.146, "cls": 1}, {"x": -2.346, "y": -1.141, "cls": 0}, {"x": -2.647, "y": -1.238, "cls": 0}, {"x": 3.642, "y": 0.215, "cls": 2}, {"x": 3.608, "y": -0.18, "cls": 2}, {"x": -2.012, "y": 0.39, "cls": 1}, {"x": 3.842, "y": -0.811, "cls": 2}, {"x": 3.836, "y": -0.281, "cls": 2}, {"x": -2.148, "y": 0.277, "cls": 1}, {"x": -0.987, "y": 0.705, "cls": 3}, {"x": 3.91, "y": -0.397, "cls": 2}, {"x": -1.658, "y": 0.843, "cls": 1}, {"x": 3.809, "y": -0.113, "cls": 2}, {"x": -1.975, "y": 0.62, "cls": 1}, {"x": 3.525, "y": 0.406, "cls": 2}, {"x": -1.826, "y": 0.563, "cls": 1}, {"x": -1.437, "y": 1.092, "cls": 1}, {"x": -1.921, "y": -0.759, "cls": 0}, {"x": 1.585, "y": 1.42, "cls": 2}, {"x": 3.65, "y": -0.306, "cls": 2}, {"x": -2.25, "y": 0.269, "cls": 1}, {"x": -2.387, "y": -1.247, "cls": 0}, {"x": 3.696, "y": -0.075, "cls": 2}, {"x": -2.465, "y": -1.216, "cls": 0}, {"x": -1.365, "y": 1.2, "cls": 1}, {"x": 1.596, "y": 1.005, "cls": 2}, {"x": 3.66, "y": 0.127, "cls": 2}, {"x": 3.681, "y": 0.092, "cls": 2}, {"x": -2.494, "y": -0.759, "cls": 0}, {"x": -2.43, "y": -0.862, "cls": 0}, {"x": 3.677, "y": 0.074, "cls": 2}, {"x": 3.917, "y": -0.532, "cls": 2}, {"x": -1.268, "y": 1.264, "cls": 1}, {"x": -1.413, "y": 1.09, "cls": 1}, {"x": -1.269, "y": -1.925, "cls": 2}, {"x": 3.626, "y": 0.219, "cls": 2}, {"x": 3.928, "y": -0.982, "cls": 2}, {"x": 3.739, "y": -0.355, "cls": 2}, {"x": -1.203, "y": -1.67, "cls": 1}, {"x": -1.745, "y": 0.224, "cls": 1}, {"x": -1.773, "y": -3.103, "cls": 3}, {"x": 3.603, "y": 0.076, "cls": 2}]}}, "asteroids": {"name": "Asteroids", "classes": ["Player", "Asteroid", "Missile"], "samples": [{"frame": "asteroids_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.8714, 1.0, 0.1, 0.2], [0.8143, 0.9476, 0.9, 1.0], [0.619, 0.7524, 0.175, 0.275], [0.2095, 0.3429, 0.9125, 1.0]], "gt_labels": [1, 1, 1, 1]}, {"frame": "asteroids_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.2, 0.3333, 0.0625, 0.1625], [0.6429, 0.7762, 0.9375, 1.0], [0.7905, 0.9238, 0.1375, 0.2375], [0.881, 1.0, 0.95, 1.0]], "gt_labels": [1, 1, 1, 1]}], "predBoxes": {"space": [[[0.0, 0.0856, 0.3975, 0.5033, 0.9992], [0.0, 0.0878, 0.8081, 0.9127, 0.9979], [0.203, 0.3394, 0.8777, 1.0, 0.9571], [0.209, 0.3642, 0.8753, 1.0, 0.9979], [0.6098, 0.7552, 0.1246, 0.2705, 0.9998], [0.817, 0.9487, 0.8627, 1.0, 0.9998], [0.863, 0.9625, 0.0688, 0.1939, 0.9971]], [[0.0, 0.0859, 0.3971, 0.5037, 0.9993], [0.0, 0.0881, 0.8073, 0.9138, 0.9991], [0.1892, 0.3328, 0.0093, 0.1548, 0.9996], [0.6415, 0.7778, 0.899, 1.0, 0.9996], [0.6643, 0.7789, 0.9, 1.0, 0.5497], [0.7903, 0.9344, 0.0844, 0.2293, 0.9998], [0.8655, 0.9616, 0.8975, 1.0, 0.9986]]], "space+m": [[[0.2055, 0.3466, 0.9167, 1.0, 0.9998], [0.6158, 0.7495, 0.1714, 0.276, 0.9998], [0.8195, 0.9497, 0.8979, 1.0, 0.7889], [0.8749, 0.9568, 0.1175, 0.1858, 0.9998], [0.811, 0.9326, 0.9021, 0.9949, 0.7218]], [[0.1963, 0.3335, 0.0486, 0.1634, 0.9998], [0.6458, 0.7782, 0.9335, 1.0, 0.9998], [0.7892, 0.9267, 0.132, 0.2418, 0.9998], [0.8742, 0.9523, 0.9671, 1.0, 0.9997]]], "space+moc": [[[0.2055, 0.3429, 0.9152, 1.0, 0.9998], [0.6148, 0.7475, 0.1683, 0.2781, 0.9998], [0.8205, 0.9465, 0.9014, 0.9999, 0.9845], [0.8753, 0.9562, 0.1163, 0.1846, 0.9998]], [[0.1963, 0.3332, 0.0513, 0.1675, 0.9998], [0.647, 0.775, 0.9302, 1.0, 0.9998], [0.7885, 0.924, 0.1316, 0.239, 0.9998], [0.8716, 0.9509, 0.9586, 1.0, 0.9997]]]}, "pca": {"space": [{"x": 3.05, "y": -1.074, "cls": 1}, {"x": -1.114, "y": 3.09, "cls": 1}, {"x": 4.352, "y": -1.25, "cls": 1}, {"x": 1.986, "y": -0.301, "cls": 1}, {"x": 0.163, "y": -2.752, "cls": 1}, {"x": -1.44, "y": -0.594, "cls": 1}, {"x": -0.908, "y": 2.957, "cls": 1}, {"x": 4.305, "y": -1.345, "cls": 1}, {"x": -1.904, "y": 2.946, "cls": 1}, {"x": -1.821, "y": -0.081, "cls": 1}, {"x": 3.652, "y": -0.36, "cls": 1}, {"x": 0.506, "y": 2.716, "cls": 1}, {"x": -1.684, "y": -2.212, "cls": 1}, {"x": -0.341, "y": -0.562, "cls": 1}, {"x": 0.097, "y": -0.359, "cls": 1}, {"x": -0.411, "y": -1.781, "cls": 1}, {"x": 4.082, "y": -1.618, "cls": 1}, {"x": -1.51, "y": 3.441, "cls": 1}, {"x": 0.322, "y": -1.621, "cls": 1}, {"x": 0.148, "y": -2.884, "cls": 1}, {"x": -1.331, "y": -1.43, "cls": 1}, {"x": -0.556, "y": 2.922, "cls": 1}, {"x": -1.855, "y": -1.391, "cls": 1}, {"x": 0.108, "y": 2.545, "cls": 1}, {"x": -1.886, "y": -0.726, "cls": 1}, {"x": 0.433, "y": -0.021, "cls": 1}, {"x": -0.486, "y": -0.629, "cls": 1}, {"x": -1.019, "y": 0.36, "cls": 1}, {"x": -1.877, "y": -1.181, "cls": 1}, {"x": -1.483, "y": -0.984, "cls": 1}, {"x": -1.331, "y": 3.23, "cls": 1}, {"x": -1.898, "y": -0.645, "cls": 1}, {"x": -2.177, "y": -0.116, "cls": 1}, {"x": 1.988, "y": 2.181, "cls": 1}, {"x": -0.81, "y": -1.206, "cls": 1}, {"x": -1.553, "y": -0.254, "cls": 1}, {"x": -1.773, "y": -1.5, "cls": 1}, {"x": -1.474, "y": -1.585, "cls": 1}, {"x": -1.011, "y": 2.794, "cls": 1}, {"x": -1.014, "y": -1.549, "cls": 1}, {"x": -2.064, "y": -0.599, "cls": 1}, {"x": -1.357, "y": 2.8, "cls": 1}, {"x": -0.228, "y": 1.206, "cls": 1}, {"x": -0.561, "y": -1.251, "cls": 1}, {"x": -0.591, "y": -0.127, "cls": 1}, {"x": 1.197, "y": -0.464, "cls": 1}, {"x": -0.805, "y": 2.959, "cls": 1}, {"x": -1.999, "y": -1.216, "cls": 1}, {"x": 0.966, "y": -0.173, "cls": 1}, {"x": -0.375, "y": -1.005, "cls": 1}, {"x": -1.658, "y": -0.644, "cls": 1}, {"x": 1.669, "y": -1.347, "cls": 1}, {"x": -1.606, "y": 3.339, "cls": 1}, {"x": -1.06, "y": -1.265, "cls": 1}, {"x": 2.029, "y": 2.22, "cls": 1}, {"x": 2.513, "y": -1.629, "cls": 1}, {"x": -0.813, "y": 2.046, "cls": 1}, {"x": 0.437, "y": -0.4, "cls": 1}, {"x": 0.043, "y": -1.876, "cls": 1}, {"x": -0.944, "y": -1.496, "cls": 1}, {"x": -1.684, "y": -0.478, "cls": 1}, {"x": -1.265, "y": -1.532, "cls": 1}, {"x": 2.814, "y": 1.902, "cls": 1}, {"x": -0.548, "y": 2.876, "cls": 1}, {"x": 1.974, "y": -0.892, "cls": 1}, {"x": -0.513, "y": 3.065, "cls": 1}, {"x": 0.477, "y": 0.699, "cls": 1}, {"x": -1.435, "y": 2.828, "cls": 1}, {"x": 1.875, "y": -1.759, "cls": 1}, {"x": -1.283, "y": -1.366, "cls": 1}, {"x": 1.545, "y": -0.315, "cls": 1}, {"x": -1.469, "y": -1.064, "cls": 1}, {"x": 0.44, "y": -1.727, "cls": 1}, {"x": 0.678, "y": -0.439, "cls": 1}, {"x": 4.253, "y": -1.555, "cls": 1}, {"x": 0.355, "y": 2.783, "cls": 1}, {"x": -1.467, "y": 3.213, "cls": 1}, {"x": 0.218, "y": -0.975, "cls": 1}, {"x": -1.224, "y": 3.225, "cls": 1}, {"x": 3.874, "y": 1.522, "cls": 0}, {"x": -0.24, "y": -0.531, "cls": 1}, {"x": 0.074, "y": -0.651, "cls": 1}, {"x": -0.419, "y": 0.503, "cls": 1}, {"x": 0.226, "y": -0.523, "cls": 1}, {"x": -1.273, "y": -1.938, "cls": 1}, {"x": 2.598, "y": -1.319, "cls": 1}, {"x": -1.877, "y": -1.181, "cls": 1}, {"x": 2.89, "y": 0.2, "cls": 1}, {"x": -0.792, "y": -2.806, "cls": 1}, {"x": 3.521, "y": -0.475, "cls": 1}, {"x": -1.831, "y": -0.937, "cls": 1}, {"x": -0.241, "y": 0.691, "cls": 1}, {"x": 0.629, "y": 2.408, "cls": 1}, {"x": 3.983, "y": -0.021, "cls": 1}, {"x": 0.155, "y": 0.093, "cls": 1}, {"x": 3.811, "y": -1.465, "cls": 1}, {"x": -0.719, "y": -0.445, "cls": 1}, {"x": -0.956, "y": 3.072, "cls": 1}, {"x": -1.806, "y": -0.304, "cls": 1}, {"x": -1.186, "y": -0.312, "cls": 1}, {"x": -0.389, "y": 2.928, "cls": 1}, {"x": 1.039, "y": -0.844, "cls": 1}, {"x": 0.522, "y": 0.166, "cls": 1}, {"x": -0.709, "y": 3.168, "cls": 1}, {"x": -1.899, "y": -0.649, "cls": 1}, {"x": 1.011, "y": -1.008, "cls": 1}, {"x": 2.832, "y": -0.465, "cls": 1}, {"x": -1.721, "y": -0.439, "cls": 1}, {"x": -0.755, "y": -1.121, "cls": 1}, {"x": -1.086, "y": -2.386, "cls": 1}], "space+m": [{"x": 0.444, "y": -1.822, "cls": 1}, {"x": 3.657, "y": -3.31, "cls": 1}, {"x": -0.87, "y": -0.146, "cls": 1}, {"x": 1.628, "y": 2.561, "cls": 1}, {"x": -2.915, "y": 0.164, "cls": 1}, {"x": -2.683, "y": -0.002, "cls": 1}, {"x": -2.352, "y": 0.357, "cls": 1}, {"x": 1.253, "y": -2.717, "cls": 1}, {"x": 1.454, "y": 2.611, "cls": 1}, {"x": 3.007, "y": -0.26, "cls": 1}, {"x": 1.385, "y": 2.843, "cls": 1}, {"x": -0.956, "y": -0.969, "cls": 1}, {"x": -1.301, "y": -0.944, "cls": 1}, {"x": -0.47, "y": -1.405, "cls": 1}, {"x": -2.247, "y": 0.259, "cls": 1}, {"x": 1.271, "y": 2.298, "cls": 1}, {"x": 1.423, "y": 2.68, "cls": 1}, {"x": -2.307, "y": 0.271, "cls": 1}, {"x": -2.642, "y": 0.325, "cls": 1}, {"x": 2.709, "y": -0.491, "cls": 1}, {"x": -0.822, "y": 0.125, "cls": 1}, {"x": 1.855, "y": 2.218, "cls": 1}, {"x": -2.332, "y": 0.001, "cls": 1}, {"x": -2.605, "y": -0.011, "cls": 1}, {"x": 2.163, "y": 0.702, "cls": 1}, {"x": -2.424, "y": -0.129, "cls": 1}, {"x": 1.579, "y": 2.598, "cls": 1}, {"x": 2.918, "y": 0.127, "cls": 1}, {"x": -2.566, "y": 0.314, "cls": 1}, {"x": -0.448, "y": -0.316, "cls": 1}, {"x": 1.607, "y": 2.595, "cls": 1}, {"x": -2.388, "y": 0.072, "cls": 1}, {"x": 1.25, "y": -3.656, "cls": 1}, {"x": 0.838, "y": -3.489, "cls": 1}, {"x": 1.543, "y": -2.707, "cls": 1}, {"x": 1.497, "y": 2.664, "cls": 1}, {"x": -0.183, "y": -1.453, "cls": 1}, {"x": -1.531, "y": -0.538, "cls": 1}, {"x": -0.756, "y": -0.155, "cls": 1}, {"x": -0.327, "y": -0.493, "cls": 1}, {"x": -1.614, "y": -0.693, "cls": 1}, {"x": 2.531, "y": 0.408, "cls": 1}, {"x": -2.432, "y": 0.34, "cls": 1}, {"x": -2.351, "y": -0.374, "cls": 1}, {"x": -0.326, "y": -0.264, "cls": 1}, {"x": -2.162, "y": 0.227, "cls": 1}, {"x": -0.225, "y": -0.648, "cls": 1}, {"x": -0.823, "y": -0.173, "cls": 1}, {"x": 1.733, "y": 2.529, "cls": 1}, {"x": 1.256, "y": 2.946, "cls": 1}, {"x": 1.989, "y": 1.513, "cls": 1}, {"x": 1.637, "y": 2.588, "cls": 1}, {"x": -2.196, "y": 0.154, "cls": 1}, {"x": -2.291, "y": 0.105, "cls": 1}, {"x": -0.494, "y": -0.401, "cls": 1}, {"x": 0.71, "y": -3.665, "cls": 1}, {"x": 0.93, "y": -1.975, "cls": 1}, {"x": 1.591, "y": 2.531, "cls": 1}, {"x": 4.067, "y": -0.218, "cls": 1}, {"x": -0.175, "y": -1.456, "cls": 1}, {"x": 1.095, "y": -2.532, "cls": 1}, {"x": 2.736, "y": 0.322, "cls": 1}, {"x": 2.487, "y": 1.257, "cls": 1}, {"x": -0.33, "y": -0.399, "cls": 1}, {"x": 0.912, "y": -0.353, "cls": 1}, {"x": -0.055, "y": -0.725, "cls": 1}, {"x": 1.348, "y": 2.787, "cls": 1}, {"x": -0.964, "y": -1.146, "cls": 1}, {"x": 1.966, "y": -2.638, "cls": 1}, {"x": 1.245, "y": 2.888, "cls": 1}, {"x": 0.938, "y": -2.107, "cls": 1}, {"x": 4.228, "y": -2.801, "cls": 1}, {"x": 2.013, "y": 2.167, "cls": 1}, {"x": 1.179, "y": 2.978, "cls": 1}, {"x": -2.26, "y": -0.359, "cls": 1}, {"x": 0.241, "y": -0.547, "cls": 1}, {"x": 3.393, "y": 0.709, "cls": 1}, {"x": -0.319, "y": -0.653, "cls": 1}, {"x": -2.672, "y": -0.012, "cls": 1}, {"x": 3.269, "y": -1.479, "cls": 0}, {"x": -0.588, "y": -0.346, "cls": 1}, {"x": 2.623, "y": 0.442, "cls": 1}, {"x": 3.631, "y": -0.555, "cls": 1}, {"x": 1.556, "y": 2.95, "cls": 1}, {"x": -2.642, "y": 0.292, "cls": 1}, {"x": 4.081, "y": -1.249, "cls": 1}, {"x": 1.672, "y": 2.366, "cls": 1}, {"x": 1.568, "y": 2.304, "cls": 1}, {"x": -1.9, "y": -0.859, "cls": 1}, {"x": -2.432, "y": 0.091, "cls": 1}, {"x": 0.435, "y": -1.813, "cls": 1}, {"x": -0.631, "y": -0.004, "cls": 1}, {"x": 1.801, "y": 2.413, "cls": 1}, {"x": 2.849, "y": 0.045, "cls": 1}, {"x": -2.517, "y": 0.162, "cls": 1}, {"x": -0.069, "y": -0.551, "cls": 1}, {"x": -0.991, "y": -0.741, "cls": 1}, {"x": -0.054, "y": -0.556, "cls": 1}, {"x": -1.107, "y": 0.172, "cls": 1}, {"x": -2.59, "y": 0.279, "cls": 1}, {"x": 0.155, "y": -2.348, "cls": 1}, {"x": 0.108, "y": -0.629, "cls": 1}, {"x": 1.574, "y": 2.484, "cls": 1}, {"x": -0.988, "y": -0.065, "cls": 1}, {"x": 1.334, "y": 2.909, "cls": 1}, {"x": 4.103, "y": -1.24, "cls": 1}, {"x": 3.332, "y": -2.815, "cls": 1}, {"x": -2.557, "y": -0.318, "cls": 1}, {"x": -1.323, "y": -1.184, "cls": 1}, {"x": 2.076, "y": 1.043, "cls": 1}], "space+moc": [{"x": -2.952, "y": -0.149, "cls": 1}, {"x": 4.497, "y": -2.175, "cls": 1}, {"x": -0.991, "y": 0.249, "cls": 1}, {"x": 1.557, "y": 2.306, "cls": 1}, {"x": -1.374, "y": 0.084, "cls": 1}, {"x": -2.425, "y": 0.013, "cls": 1}, {"x": -0.218, "y": -0.819, "cls": 1}, {"x": 1.346, "y": 2.855, "cls": 1}, {"x": 1.504, "y": 2.6, "cls": 1}, {"x": 1.591, "y": 2.435, "cls": 1}, {"x": 1.137, "y": 3.153, "cls": 1}, {"x": -1.057, "y": -1.639, "cls": 1}, {"x": -1.283, "y": -1.681, "cls": 1}, {"x": -1.126, "y": -0.726, "cls": 1}, {"x": -2.326, "y": 0.047, "cls": 1}, {"x": 3.61, "y": -0.359, "cls": 1}, {"x": -2.828, "y": -0.298, "cls": 1}, {"x": 1.326, "y": 2.971, "cls": 1}, {"x": 1.486, "y": 2.92, "cls": 1}, {"x": -2.693, "y": -0.426, "cls": 1}, {"x": -1.04, "y": 0.611, "cls": 1}, {"x": -3.013, "y": -0.144, "cls": 1}, {"x": -0.898, "y": 0.758, "cls": 1}, {"x": 1.267, "y": -3.408, "cls": 1}, {"x": 2.341, "y": 0.133, "cls": 1}, {"x": -2.648, "y": -0.508, "cls": 1}, {"x": 0.19, "y": -2.716, "cls": 1}, {"x": -1.619, "y": -1.597, "cls": 1}, {"x": -2.741, "y": -0.285, "cls": 1}, {"x": -2.289, "y": -0.743, "cls": 1}, {"x": 1.63, "y": 2.326, "cls": 1}, {"x": 2.838, "y": 1.729, "cls": 1}, {"x": 2.409, "y": -3.537, "cls": 1}, {"x": 3.17, "y": -0.616, "cls": 1}, {"x": 1.805, "y": -3.339, "cls": 1}, {"x": 1.546, "y": 2.359, "cls": 1}, {"x": -0.564, "y": 0.834, "cls": 1}, {"x": -1.968, "y": -1.176, "cls": 1}, {"x": -0.834, "y": 0.938, "cls": 1}, {"x": 0.763, "y": 3.121, "cls": 1}, {"x": 4.823, "y": -0.077, "cls": 1}, {"x": -0.504, "y": 0.293, "cls": 1}, {"x": -2.836, "y": 0.044, "cls": 1}, {"x": -2.706, "y": 0.07, "cls": 1}, {"x": 2.467, "y": 0.152, "cls": 1}, {"x": -2.306, "y": -0.177, "cls": 1}, {"x": 3.699, "y": -0.389, "cls": 0}, {"x": -2.497, "y": -1.115, "cls": 1}, {"x": -0.751, "y": 0.137, "cls": 1}, {"x": 1.472, "y": 2.63, "cls": 1}, {"x": -1.183, "y": 0.465, "cls": 1}, {"x": -1.001, "y": 0.481, "cls": 1}, {"x": -2.709, "y": -0.069, "cls": 1}, {"x": -0.169, "y": -0.739, "cls": 1}, {"x": 3.675, "y": 0.891, "cls": 1}, {"x": -2.621, "y": -0.764, "cls": 1}, {"x": 0.662, "y": -1.9, "cls": 1}, {"x": -2.542, "y": -0.273, "cls": 1}, {"x": -2.701, "y": -0.336, "cls": 1}, {"x": -1.207, "y": -0.524, "cls": 1}, {"x": 1.547, "y": 2.571, "cls": 1}, {"x": 3.617, "y": -0.452, "cls": 1}, {"x": -1.275, "y": -1.683, "cls": 1}, {"x": -0.686, "y": 0.098, "cls": 1}, {"x": 3.018, "y": -2.827, "cls": 1}, {"x": -0.369, "y": -0.682, "cls": 1}, {"x": 1.287, "y": 2.511, "cls": 1}, {"x": -0.634, "y": -1.917, "cls": 1}, {"x": 2.869, "y": -2.64, "cls": 1}, {"x": -0.204, "y": -0.688, "cls": 1}, {"x": 1.479, "y": -2.694, "cls": 1}, {"x": 5.156, "y": -2.103, "cls": 1}, {"x": 1.948, "y": 1.707, "cls": 1}, {"x": 1.219, "y": 2.83, "cls": 1}, {"x": -2.531, "y": -0.226, "cls": 1}, {"x": -0.516, "y": -0.449, "cls": 1}, {"x": -1.462, "y": -1.802, "cls": 1}, {"x": 1.484, "y": 2.519, "cls": 1}, {"x": -2.685, "y": -0.568, "cls": 1}, {"x": 4.476, "y": -1.389, "cls": 0}, {"x": -0.855, "y": 0.438, "cls": 1}, {"x": -0.709, "y": -2.091, "cls": 1}, {"x": 1.416, "y": 2.807, "cls": 1}, {"x": -0.803, "y": -0.352, "cls": 1}, {"x": -2.78, "y": -0.176, "cls": 1}, {"x": 1.834, "y": 2.009, "cls": 1}, {"x": -0.169, "y": -0.739, "cls": 1}, {"x": -2.289, "y": -0.415, "cls": 1}, {"x": -2.496, "y": -0.095, "cls": 1}, {"x": 1.264, "y": -3.408, "cls": 1}, {"x": 0.492, "y": -2.291, "cls": 1}, {"x": 1.414, "y": 1.822, "cls": 1}, {"x": 3.657, "y": -1.768, "cls": 1}, {"x": 2.2, "y": 1.686, "cls": 1}, {"x": 2.92, "y": 0.656, "cls": 1}, {"x": 1.249, "y": -3.107, "cls": 1}, {"x": -1.099, "y": 0.443, "cls": 1}, {"x": 1.255, "y": -3.11, "cls": 1}, {"x": -1.209, "y": 0.761, "cls": 1}, {"x": 2.843, "y": 1.731, "cls": 1}, {"x": 1.724, "y": 2.144, "cls": 1}, {"x": -2.464, "y": 0.05, "cls": 1}, {"x": 2.859, "y": -3.373, "cls": 1}, {"x": -1.164, "y": 0.511, "cls": 1}, {"x": -2.558, "y": 0.159, "cls": 1}, {"x": 4.528, "y": -0.323, "cls": 1}, {"x": 1.803, "y": 2.178, "cls": 1}, {"x": -2.564, "y": -0.39, "cls": 1}, {"x": 1.252, "y": 2.691, "cls": 1}, {"x": -2.449, "y": 0.341, "cls": 1}]}}, "beamrider": {"name": "Beamrider", "classes": ["Player", "Enemy", "PlayerShot", "EnemyShot", "Bonus"], "samples": [{"frame": "beamrider_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.781, 0.8571, 0.5437, 0.6375], [0.2048, 0.2095, 0.4875, 0.4938], [0.2048, 0.2095, 0.4875, 0.4938], [0.2048, 0.2095, 0.5562, 0.5625]], "gt_labels": [0, 1, 1, 1]}, {"frame": "beamrider_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.781, 0.8571, 0.8, 0.8938], [0.2048, 0.2095, 0.3625, 0.3688], [0.2048, 0.2095, 0.3625, 0.3688], [0.2048, 0.2095, 0.6812, 0.6875], [0.2905, 0.3048, 0.5938, 0.6125]], "gt_labels": [0, 1, 1, 1, 2]}], "predBoxes": {"space": [[[0.0, 0.4595, 0.0, 0.4807, 0.9998], [0.0, 0.4613, 0.5206, 1.0, 0.9998], [0.773, 0.9059, 0.5425, 0.6511, 0.9998]], [[0.0, 0.427, 0.0, 0.483, 0.9998], [0.0, 0.427, 0.5184, 1.0, 0.9998], [0.7713, 0.9077, 0.8021, 0.9117, 0.9998]]], "space+m": [[[0.1722, 0.2495, 0.4347, 0.5122, 0.9792], [0.7732, 0.8613, 0.5386, 0.6387, 0.9998]], [[0.1749, 0.2513, 0.3048, 0.3801, 0.9993], [0.174, 0.2471, 0.6196, 0.6891, 0.9994], [0.7712, 0.8602, 0.7989, 0.8995, 0.9998]]], "space+moc": [[[0.1794, 0.2593, 0.4335, 0.5075, 0.9955], [0.7681, 0.8628, 0.5421, 0.6381, 0.9998]], [[0.178, 0.2544, 0.3045, 0.378, 0.999], [0.1813, 0.2576, 0.6188, 0.6885, 0.9991], [0.7658, 0.8606, 0.8024, 0.8978, 0.9998]]]}, "pca": {"space": [{"x": 3.109, "y": 0.541, "cls": 0}, {"x": 3.036, "y": 0.435, "cls": 0}, {"x": 3.099, "y": 0.531, "cls": 0}, {"x": -1.938, "y": -2.227, "cls": 1}, {"x": 3.689, "y": -0.501, "cls": 1}, {"x": -2.986, "y": 2.312, "cls": 1}, {"x": -3.248, "y": 2.331, "cls": 1}, {"x": -3.351, "y": 2.23, "cls": 1}, {"x": 3.648, "y": 0.248, "cls": 0}, {"x": 3.643, "y": 0.306, "cls": 0}, {"x": 3.556, "y": 0.386, "cls": 0}, {"x": 3.022, "y": 0.671, "cls": 0}, {"x": -1.639, "y": -3.05, "cls": 1}, {"x": 3.08, "y": 0.713, "cls": 0}, {"x": -1.962, "y": -2.252, "cls": 1}, {"x": 3.661, "y": -0.758, "cls": 0}, {"x": 2.894, "y": 1.132, "cls": 0}, {"x": -3.263, "y": 2.108, "cls": 1}, {"x": -1.311, "y": -3.177, "cls": 1}, {"x": -1.59, "y": -2.35, "cls": 1}, {"x": -1.846, "y": -2.212, "cls": 1}, {"x": 3.579, "y": 0.375, "cls": 0}, {"x": 3.16, "y": 0.683, "cls": 0}, {"x": -3.222, "y": 2.139, "cls": 1}, {"x": 4.135, "y": -1.091, "cls": 0}, {"x": 3.184, "y": 0.295, "cls": 0}, {"x": -1.555, "y": -1.999, "cls": 1}, {"x": -1.159, "y": -2.861, "cls": 1}, {"x": -1.535, "y": -3.227, "cls": 1}, {"x": -0.915, "y": -2.977, "cls": 1}, {"x": -3.234, "y": 2.164, "cls": 1}, {"x": -3.564, "y": 1.965, "cls": 1}, {"x": 3.665, "y": -0.729, "cls": 0}, {"x": -2.964, "y": 2.297, "cls": 1}, {"x": -1.965, "y": -2.242, "cls": 1}, {"x": 3.099, "y": 0.515, "cls": 0}, {"x": -1.827, "y": -2.173, "cls": 1}, {"x": -2.962, "y": 2.275, "cls": 1}, {"x": 2.991, "y": 0.555, "cls": 0}, {"x": 3.642, "y": -1.077, "cls": 0}, {"x": 3.097, "y": 0.394, "cls": 0}, {"x": 3.054, "y": 0.82, "cls": 0}, {"x": 3.054, "y": 0.521, "cls": 0}, {"x": -3.259, "y": 2.238, "cls": 1}, {"x": -1.851, "y": -2.397, "cls": 1}, {"x": -1.994, "y": -2.527, "cls": 1}, {"x": 2.928, "y": 0.795, "cls": 0}, {"x": -1.948, "y": -2.219, "cls": 1}, {"x": -1.359, "y": -2.972, "cls": 1}, {"x": 3.09, "y": 0.682, "cls": 0}, {"x": -1.856, "y": -2.392, "cls": 1}, {"x": -1.956, "y": -2.261, "cls": 1}, {"x": -3.339, "y": 1.945, "cls": 1}, {"x": 3.238, "y": 0.418, "cls": 0}, {"x": 3.106, "y": 0.456, "cls": 0}, {"x": 3.687, "y": -1.574, "cls": 0}, {"x": -3.114, "y": 2.162, "cls": 1}, {"x": -3.543, "y": 2.06, "cls": 1}, {"x": -2.032, "y": -2.252, "cls": 1}, {"x": -3.21, "y": 2.318, "cls": 1}, {"x": -3.395, "y": 1.902, "cls": 1}, {"x": 2.946, "y": 1.012, "cls": 0}, {"x": 3.003, "y": 0.698, "cls": 0}, {"x": 3.059, "y": 0.543, "cls": 0}, {"x": 3.554, "y": -0.792, "cls": 0}, {"x": -1.612, "y": -2.311, "cls": 1}, {"x": 3.057, "y": 0.59, "cls": 0}, {"x": -3.205, "y": 2.3, "cls": 1}, {"x": 3.358, "y": 0.391, "cls": 0}, {"x": 3.012, "y": 0.301, "cls": 0}, {"x": 2.903, "y": 0.985, "cls": 0}, {"x": -1.22, "y": -2.94, "cls": 1}, {"x": -2.047, "y": -2.414, "cls": 1}, {"x": 3.003, "y": 0.791, "cls": 0}, {"x": -2.951, "y": 2.218, "cls": 1}, {"x": -1.395, "y": -3.25, "cls": 1}, {"x": 3.034, "y": 0.608, "cls": 0}, {"x": -3.002, "y": 2.167, "cls": 1}, {"x": -3.55, "y": 1.971, "cls": 1}, {"x": -1.579, "y": -3.182, "cls": 1}, {"x": -3.105, "y": 2.257, "cls": 1}, {"x": -3.203, "y": 2.267, "cls": 1}, {"x": -1.984, "y": -2.276, "cls": 1}, {"x": 3.072, "y": 0.726, "cls": 0}, {"x": 2.871, "y": 1.234, "cls": 0}, {"x": 2.908, "y": 1.21, "cls": 0}, {"x": -3.243, "y": 2.341, "cls": 1}, {"x": 3.588, "y": 0.399, "cls": 0}, {"x": -3.232, "y": 2.218, "cls": 1}, {"x": -3.264, "y": 2.237, "cls": 1}, {"x": -3.597, "y": 1.941, "cls": 1}, {"x": 3.091, "y": 0.54, "cls": 0}, {"x": 2.983, "y": 1.004, "cls": 0}, {"x": -3.288, "y": 2.018, "cls": 1}, {"x": 3.083, "y": 0.495, "cls": 0}, {"x": -1.849, "y": -2.393, "cls": 1}, {"x": -3.547, "y": 2.073, "cls": 2}, {"x": 2.934, "y": 0.991, "cls": 0}, {"x": 3.508, "y": -0.873, "cls": 0}, {"x": 2.928, "y": 0.867, "cls": 0}, {"x": -2.985, "y": 2.262, "cls": 1}, {"x": 3.223, "y": 0.755, "cls": 0}, {"x": 3.496, "y": 0.311, "cls": 0}, {"x": -1.165, "y": -2.912, "cls": 1}, {"x": 2.929, "y": 0.822, "cls": 0}, {"x": 3.411, "y": 0.429, "cls": 0}, {"x": -3.103, "y": 2.173, "cls": 1}, {"x": -3.253, "y": 2.252, "cls": 1}, {"x": -1.021, "y": -2.873, "cls": 1}, {"x": -1.981, "y": -2.225, "cls": 1}], "space+m": [{"x": 2.226, "y": -0.152, "cls": 0}, {"x": 2.185, "y": -0.513, "cls": 0}, {"x": 2.388, "y": -0.632, "cls": 0}, {"x": -1.988, "y": 0.019, "cls": 1}, {"x": 2.511, "y": -0.216, "cls": 0}, {"x": -1.929, "y": -0.03, "cls": 1}, {"x": -2.153, "y": -0.513, "cls": 1}, {"x": -2.099, "y": -0.438, "cls": 1}, {"x": -2.017, "y": -0.293, "cls": 1}, {"x": 2.573, "y": -0.382, "cls": 0}, {"x": 2.05, "y": 1.067, "cls": 0}, {"x": -2.059, "y": 1.049, "cls": 2}, {"x": -1.947, "y": -0.068, "cls": 1}, {"x": -0.671, "y": 3.578, "cls": 0}, {"x": 2.208, "y": 0.442, "cls": 0}, {"x": -2.155, "y": -0.42, "cls": 1}, {"x": -1.956, "y": 0.039, "cls": 1}, {"x": 2.556, "y": -0.376, "cls": 0}, {"x": -1.81, "y": -0.252, "cls": 1}, {"x": 2.124, "y": 0.866, "cls": 0}, {"x": -2.046, "y": -0.111, "cls": 1}, {"x": 2.472, "y": -0.082, "cls": 0}, {"x": 2.303, "y": -0.121, "cls": 0}, {"x": 2.327, "y": 0.315, "cls": 0}, {"x": 2.553, "y": -0.224, "cls": 0}, {"x": -1.985, "y": -0.05, "cls": 1}, {"x": 2.133, "y": 0.947, "cls": 0}, {"x": 2.228, "y": 0.128, "cls": 0}, {"x": 2.539, "y": -0.602, "cls": 0}, {"x": -2.008, "y": 0.402, "cls": 1}, {"x": 2.51, "y": -0.623, "cls": 0}, {"x": -2.002, "y": -0.084, "cls": 1}, {"x": -2.053, "y": -0.341, "cls": 1}, {"x": -2.116, "y": -0.349, "cls": 1}, {"x": 2.524, "y": -0.254, "cls": 0}, {"x": -1.96, "y": -0.501, "cls": 1}, {"x": 2.175, "y": -0.633, "cls": 0}, {"x": 2.116, "y": 0.981, "cls": 0}, {"x": -1.976, "y": -0.06, "cls": 1}, {"x": -2.104, "y": -0.356, "cls": 1}, {"x": 2.279, "y": 0.447, "cls": 0}, {"x": -2.117, "y": -0.328, "cls": 1}, {"x": -2.141, "y": -0.107, "cls": 1}, {"x": -2.076, "y": -0.438, "cls": 1}, {"x": 2.008, "y": 1.374, "cls": 0}, {"x": -2.154, "y": -0.402, "cls": 1}, {"x": -1.895, "y": -0.103, "cls": 1}, {"x": 2.19, "y": 0.672, "cls": 0}, {"x": -1.83, "y": -0.162, "cls": 1}, {"x": -2.144, "y": -0.46, "cls": 1}, {"x": 2.416, "y": -0.946, "cls": 0}, {"x": 2.392, "y": -0.165, "cls": 0}, {"x": 2.377, "y": -1.596, "cls": 0}, {"x": 2.556, "y": -0.376, "cls": 0}, {"x": -1.972, "y": -0.14, "cls": 1}, {"x": -1.958, "y": 0.483, "cls": 1}, {"x": -2.159, "y": 0.27, "cls": 1}, {"x": 2.329, "y": 0.066, "cls": 0}, {"x": -1.871, "y": -0.282, "cls": 1}, {"x": -2.147, "y": -0.507, "cls": 1}, {"x": -1.859, "y": -0.147, "cls": 1}, {"x": 2.391, "y": -0.483, "cls": 0}, {"x": -2.082, "y": -0.386, "cls": 1}, {"x": -2.034, "y": -0.376, "cls": 1}, {"x": 2.174, "y": -0.42, "cls": 0}, {"x": -2.078, "y": -0.445, "cls": 1}, {"x": 2.256, "y": 0.556, "cls": 0}, {"x": 2.028, "y": 0.994, "cls": 0}, {"x": -0.737, "y": 3.931, "cls": 0}, {"x": -2.101, "y": 0.196, "cls": 1}, {"x": 2.278, "y": -0.5, "cls": 0}, {"x": 2.472, "y": -0.082, "cls": 0}, {"x": -1.978, "y": -0.162, "cls": 1}, {"x": 2.372, "y": 0.091, "cls": 0}, {"x": -2.014, "y": -0.093, "cls": 1}, {"x": -1.986, "y": -0.034, "cls": 1}, {"x": 2.577, "y": -0.667, "cls": 0}, {"x": -1.968, "y": -0.356, "cls": 1}, {"x": -2.379, "y": 0.054, "cls": 1}, {"x": -1.99, "y": -0.239, "cls": 1}, {"x": -1.998, "y": -0.33, "cls": 1}, {"x": 2.158, "y": -0.776, "cls": 0}, {"x": -2.0, "y": -0.008, "cls": 1}, {"x": -1.094, "y": 2.583, "cls": 2}, {"x": 2.081, "y": 1.548, "cls": 0}, {"x": 2.566, "y": -0.651, "cls": 0}, {"x": 2.269, "y": 0.015, "cls": 0}, {"x": 2.486, "y": -0.026, "cls": 0}, {"x": -1.979, "y": -0.025, "cls": 1}, {"x": -2.15, "y": -0.413, "cls": 1}, {"x": -2.004, "y": -0.449, "cls": 1}, {"x": -2.16, "y": -0.491, "cls": 1}, {"x": 2.535, "y": -0.507, "cls": 0}, {"x": -1.901, "y": 0.113, "cls": 1}, {"x": 2.287, "y": -0.069, "cls": 0}, {"x": 2.218, "y": -0.458, "cls": 0}, {"x": 2.417, "y": -0.032, "cls": 0}, {"x": 1.825, "y": 0.758, "cls": 0}, {"x": -1.906, "y": -0.205, "cls": 1}, {"x": 2.169, "y": -0.244, "cls": 0}, {"x": -0.274, "y": 3.466, "cls": 0}, {"x": 2.535, "y": -0.507, "cls": 0}, {"x": 2.317, "y": 0.445, "cls": 0}, {"x": 2.53, "y": -0.124, "cls": 0}, {"x": 2.528, "y": -0.483, "cls": 0}, {"x": -2.091, "y": -0.46, "cls": 1}, {"x": 2.394, "y": -0.482, "cls": 0}, {"x": 2.225, "y": -0.375, "cls": 0}, {"x": -2.091, "y": -0.401, "cls": 1}, {"x": 2.271, "y": 0.394, "cls": 0}], "space+moc": [{"x": 2.305, "y": -0.218, "cls": 0}, {"x": -2.358, "y": 0.129, "cls": 1}, {"x": -2.174, "y": 0.041, "cls": 1}, {"x": -2.204, "y": 0.03, "cls": 1}, {"x": 2.458, "y": 0.081, "cls": 0}, {"x": -2.137, "y": 0.067, "cls": 1}, {"x": 2.372, "y": -0.097, "cls": 0}, {"x": 2.426, "y": 0.266, "cls": 0}, {"x": -2.425, "y": 0.128, "cls": 1}, {"x": 2.434, "y": 0.127, "cls": 0}, {"x": -2.384, "y": 0.065, "cls": 1}, {"x": -2.333, "y": 0.073, "cls": 1}, {"x": -2.195, "y": 0.056, "cls": 1}, {"x": -2.257, "y": 0.048, "cls": 1}, {"x": -1.55, "y": -1.144, "cls": 2}, {"x": -2.398, "y": 0.095, "cls": 1}, {"x": -2.252, "y": 0.047, "cls": 1}, {"x": 2.434, "y": 0.127, "cls": 0}, {"x": -2.326, "y": -0.324, "cls": 2}, {"x": -1.505, "y": -0.192, "cls": 2}, {"x": -2.42, "y": 0.11, "cls": 1}, {"x": 1.453, "y": 0.072, "cls": 0}, {"x": -2.053, "y": 0.153, "cls": 1}, {"x": 2.416, "y": 0.304, "cls": 0}, {"x": -2.245, "y": 0.063, "cls": 1}, {"x": -2.461, "y": 0.209, "cls": 1}, {"x": 2.412, "y": 0.064, "cls": 0}, {"x": 2.448, "y": -0.059, "cls": 0}, {"x": 2.424, "y": 0.3, "cls": 0}, {"x": -2.102, "y": 0.071, "cls": 1}, {"x": -2.374, "y": 0.07, "cls": 1}, {"x": 2.216, "y": 0.334, "cls": 0}, {"x": 2.464, "y": -0.123, "cls": 0}, {"x": -2.431, "y": 0.143, "cls": 1}, {"x": -2.234, "y": -0.001, "cls": 1}, {"x": -2.42, "y": 0.099, "cls": 1}, {"x": -2.212, "y": -0.285, "cls": 2}, {"x": -2.232, "y": 0.05, "cls": 1}, {"x": -2.291, "y": 0.038, "cls": 1}, {"x": -2.171, "y": 0.044, "cls": 1}, {"x": -2.364, "y": 0.006, "cls": 1}, {"x": 2.395, "y": -0.438, "cls": 0}, {"x": 2.433, "y": 0.142, "cls": 0}, {"x": -2.272, "y": 0.105, "cls": 1}, {"x": 2.284, "y": -0.415, "cls": 0}, {"x": -2.399, "y": 0.089, "cls": 1}, {"x": -2.174, "y": 0.023, "cls": 1}, {"x": -2.3, "y": 0.145, "cls": 1}, {"x": -2.38, "y": 0.186, "cls": 1}, {"x": -2.286, "y": 0.072, "cls": 1}, {"x": 2.281, "y": 0.254, "cls": 0}, {"x": -2.215, "y": 0.055, "cls": 1}, {"x": 2.296, "y": -0.265, "cls": 0}, {"x": 2.441, "y": 0.238, "cls": 0}, {"x": 2.415, "y": 0.206, "cls": 0}, {"x": 2.399, "y": 0.115, "cls": 0}, {"x": -2.354, "y": -0.3, "cls": 2}, {"x": -1.901, "y": 0.06, "cls": 1}, {"x": 2.176, "y": 0.337, "cls": 0}, {"x": 2.223, "y": 0.192, "cls": 0}, {"x": -2.166, "y": -0.235, "cls": 2}, {"x": 2.383, "y": 0.15, "cls": 0}, {"x": 2.389, "y": 0.134, "cls": 0}, {"x": 2.321, "y": 0.414, "cls": 0}, {"x": -2.13, "y": 0.039, "cls": 1}, {"x": -2.371, "y": 0.09, "cls": 1}, {"x": 2.407, "y": 0.232, "cls": 0}, {"x": 2.428, "y": 0.243, "cls": 0}, {"x": 2.297, "y": -0.13, "cls": 0}, {"x": -2.253, "y": 0.065, "cls": 1}, {"x": -1.771, "y": -0.637, "cls": 1}, {"x": -2.185, "y": 0.052, "cls": 1}, {"x": -1.359, "y": -0.783, "cls": 1}, {"x": 2.408, "y": 0.156, "cls": 0}, {"x": -2.152, "y": 0.321, "cls": 1}, {"x": -2.21, "y": -0.005, "cls": 1}, {"x": 2.425, "y": 0.228, "cls": 0}, {"x": 1.255, "y": -0.853, "cls": 0}, {"x": 2.334, "y": -0.214, "cls": 0}, {"x": 2.254, "y": -0.047, "cls": 0}, {"x": -2.41, "y": 0.105, "cls": 1}, {"x": 2.419, "y": -0.081, "cls": 0}, {"x": -2.272, "y": -0.263, "cls": 1}, {"x": 2.334, "y": -0.446, "cls": 0}, {"x": 2.414, "y": 0.213, "cls": 0}, {"x": 2.414, "y": 0.241, "cls": 0}, {"x": -2.334, "y": 0.013, "cls": 1}, {"x": 2.267, "y": -0.383, "cls": 0}, {"x": -2.227, "y": 0.169, "cls": 1}, {"x": 2.296, "y": 0.357, "cls": 0}, {"x": -2.433, "y": 0.122, "cls": 1}, {"x": -2.278, "y": 0.056, "cls": 1}, {"x": 2.429, "y": 0.135, "cls": 0}, {"x": 2.489, "y": -0.195, "cls": 0}, {"x": 2.318, "y": -0.129, "cls": 0}, {"x": 1.375, "y": -0.27, "cls": 0}, {"x": 1.378, "y": -0.355, "cls": 0}, {"x": 2.308, "y": -0.136, "cls": 0}, {"x": -2.365, "y": 0.071, "cls": 1}, {"x": -2.288, "y": 0.042, "cls": 1}, {"x": 2.39, "y": -0.188, "cls": 0}, {"x": 2.329, "y": -0.183, "cls": 0}, {"x": -2.338, "y": 0.1, "cls": 1}, {"x": 2.343, "y": -0.291, "cls": 0}, {"x": 2.468, "y": -0.111, "cls": 0}, {"x": -2.424, "y": 0.186, "cls": 1}, {"x": -2.234, "y": 0.022, "cls": 1}, {"x": 2.308, "y": -0.189, "cls": 0}, {"x": -2.457, "y": 0.182, "cls": 1}, {"x": -2.448, "y": 0.116, "cls": 1}]}}, "boxing": {"name": "Boxing", "classes": ["LeftBoxer", "RightBoxer"], "samples": [{"frame": "boxing_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.219, 0.4429, 0.2, 0.2875], [0.1619, 0.3857, 0.3313, 0.4187]], "gt_labels": [0, 1]}, {"frame": "boxing_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.2857, 0.5095, 0.225, 0.3125], [0.1714, 0.3952, 0.3688, 0.4563]], "gt_labels": [0, 1]}], "predBoxes": {"space": [[[0.0, 0.094, 0.0, 0.0404, 0.9998], [0.0496, 0.1686, 0.0, 0.0381, 0.9998], [0.1103, 0.2284, 0.0, 0.0379, 0.9998], [0.172, 0.2913, 0.0, 0.0383, 0.9998], [0.2351, 0.3542, 0.0, 0.0382, 0.9998], [0.2976, 0.4168, 0.0, 0.0383, 0.9998], [0.3604, 0.4798, 0.0, 0.0381, 0.9998], [0.4232, 0.5426, 0.0, 0.038, 0.9998], [0.4859, 0.6051, 0.0, 0.038, 0.9998], [0.5483, 0.6675, 0.0, 0.038, 0.9998], [0.6107, 0.7299, 0.0, 0.038, 0.9998], [0.6731, 0.7924, 0.0, 0.038, 0.9998], [0.7356, 0.8549, 0.0, 0.0379, 0.9998], [0.8028, 0.9236, 0.0, 0.038, 0.9998], [0.8803, 1.0, 0.0, 0.0378, 0.9998], [0.9426, 1.0, 0.0, 0.0348, 0.9997]], [[0.0, 0.094, 0.0, 0.0404, 0.9998], [0.0498, 0.1688, 0.0, 0.0382, 0.9998], [0.1109, 0.229, 0.0, 0.0378, 0.9998], [0.173, 0.2921, 0.0, 0.038, 0.9998], [0.2357, 0.3548, 0.0, 0.0381, 0.9998], [0.2982, 0.4172, 0.0, 0.038, 0.9998], [0.3606, 0.4797, 0.0, 0.038, 0.9998], [0.4232, 0.5423, 0.0, 0.038, 0.9998], [0.4857, 0.6049, 0.0, 0.038, 0.9998], [0.5484, 0.6675, 0.0, 0.0379, 0.9998], [0.6107, 0.73, 0.0, 0.038, 0.9998], [0.6732, 0.7924, 0.0, 0.038, 0.9998], [0.7356, 0.8549, 0.0, 0.0379, 0.9998], [0.8028, 0.9236, 0.0, 0.038, 0.9998], [0.8803, 1.0, 0.0, 0.0378, 0.9998], [0.9426, 1.0, 0.0, 0.0348, 0.9997]]], "space+m": [[[0.228, 0.4479, 0.193, 0.3068, 0.9998]], [[0.1791, 0.377, 0.3663, 0.464, 0.9998], [0.2932, 0.5092, 0.218, 0.3358, 0.9998]]], "space+moc": [[[0.2281, 0.4466, 0.1921, 0.3098, 0.9997]], [[0.1792, 0.3782, 0.3679, 0.4676, 0.9998], [0.2922, 0.5079, 0.2185, 0.3354, 0.9998]]]}, "pca": {"space+m": [{"x": -2.634, "y": 0.193, "cls": 1}, {"x": 2.514, "y": 1.893, "cls": 0}, {"x": -3.464, "y": -0.702, "cls": 1}, {"x": 2.814, "y": 0.867, "cls": 0}, {"x": 1.087, "y": -0.167, "cls": 1}, {"x": -3.406, "y": -0.077, "cls": 1}, {"x": 3.138, "y": 0.941, "cls": 0}, {"x": -3.005, "y": 0.257, "cls": 1}, {"x": 2.542, "y": 1.126, "cls": 0}, {"x": 2.666, "y": -2.7, "cls": 0}, {"x": 2.282, "y": 1.14, "cls": 0}, {"x": 2.237, "y": 1.31, "cls": 0}, {"x": 2.759, "y": 2.603, "cls": 0}, {"x": 3.093, "y": -3.341, "cls": 0}, {"x": -2.851, "y": 0.574, "cls": 1}, {"x": -2.389, "y": -2.423, "cls": 1}, {"x": -2.903, "y": 0.463, "cls": 1}, {"x": 3.349, "y": 0.198, "cls": 0}, {"x": 2.983, "y": -3.902, "cls": 0}, {"x": 3.208, "y": -0.16, "cls": 0}, {"x": -3.397, "y": -0.104, "cls": 1}, {"x": 2.727, "y": 2.386, "cls": 0}, {"x": -3.24, "y": 0.265, "cls": 1}, {"x": -3.551, "y": -0.315, "cls": 1}, {"x": -2.814, "y": 0.557, "cls": 1}, {"x": -2.843, "y": 0.396, "cls": 1}, {"x": 0.925, "y": 0.973, "cls": 0}, {"x": 2.11, "y": 0.628, "cls": 0}, {"x": 2.563, "y": -0.387, "cls": 0}, {"x": 2.431, "y": 1.867, "cls": 0}, {"x": -3.089, "y": 0.364, "cls": 1}, {"x": -1.452, "y": 0.881, "cls": 1}, {"x": 2.372, "y": 1.319, "cls": 0}, {"x": -3.362, "y": -0.035, "cls": 1}, {"x": -2.988, "y": 1.076, "cls": 1}, {"x": 2.337, "y": 0.227, "cls": 0}, {"x": 2.702, "y": -0.727, "cls": 0}, {"x": 3.094, "y": 1.313, "cls": 0}, {"x": 3.177, "y": 1.01, "cls": 0}, {"x": -2.121, "y": 0.55, "cls": 1}, {"x": -3.387, "y": -0.001, "cls": 1}, {"x": -3.213, "y": -0.697, "cls": 1}, {"x": 2.322, "y": -0.526, "cls": 0}, {"x": -3.082, "y": 0.162, "cls": 1}, {"x": -3.497, "y": -0.175, "cls": 1}, {"x": -2.2, "y": -3.37, "cls": 1}, {"x": -2.978, "y": 0.444, "cls": 1}, {"x": -3.526, "y": -0.374, "cls": 1}, {"x": -1.509, "y": 0.806, "cls": 1}, {"x": 3.295, "y": -1.392, "cls": 0}, {"x": -2.46, "y": -3.439, "cls": 1}, {"x": -2.913, "y": 0.658, "cls": 1}, {"x": 0.463, "y": -0.694, "cls": 1}, {"x": -2.788, "y": -1.561, "cls": 1}, {"x": 2.159, "y": -0.518, "cls": 0}, {"x": -2.234, "y": 0.241, "cls": 1}, {"x": -3.325, "y": -0.33, "cls": 1}, {"x": -2.667, "y": 0.533, "cls": 1}, {"x": 2.679, "y": -0.745, "cls": 0}, {"x": 2.384, "y": 0.683, "cls": 0}, {"x": -3.267, "y": -0.041, "cls": 1}, {"x": 2.627, "y": -0.151, "cls": 0}, {"x": 3.202, "y": 2.835, "cls": 0}, {"x": -3.167, "y": 0.194, "cls": 1}, {"x": 2.184, "y": -0.228, "cls": 1}, {"x": 3.42, "y": -1.599, "cls": 0}, {"x": 2.721, "y": -0.082, "cls": 0}, {"x": -2.167, "y": 1.019, "cls": 1}, {"x": 2.234, "y": 1.236, "cls": 0}, {"x": 2.246, "y": 1.221, "cls": 0}, {"x": -3.195, "y": -1.123, "cls": 1}, {"x": -3.17, "y": 0.172, "cls": 1}, {"x": -2.04, "y": -4.095, "cls": 1}, {"x": -2.908, "y": 0.337, "cls": 1}, {"x": 3.21, "y": -0.933, "cls": 0}, {"x": -3.44, "y": -0.023, "cls": 1}, {"x": 2.436, "y": 3.036, "cls": 0}, {"x": 2.519, "y": -3.981, "cls": 0}, {"x": 2.966, "y": -0.035, "cls": 0}, {"x": 3.199, "y": -1.417, "cls": 0}, {"x": -3.461, "y": -0.143, "cls": 1}, {"x": -1.869, "y": 0.396, "cls": 1}, {"x": 2.574, "y": 1.237, "cls": 0}, {"x": 2.752, "y": 0.233, "cls": 0}, {"x": 2.57, "y": 1.201, "cls": 0}, {"x": 1.704, "y": -4.068, "cls": 0}, {"x": -3.421, "y": -0.519, "cls": 1}, {"x": 3.186, "y": 1.161, "cls": 0}, {"x": 2.628, "y": 0.25, "cls": 0}, {"x": 2.667, "y": 2.007, "cls": 0}, {"x": 3.623, "y": -2.411, "cls": 0}, {"x": 2.143, "y": 1.355, "cls": 0}, {"x": 2.758, "y": -0.669, "cls": 0}, {"x": -2.335, "y": 0.843, "cls": 1}, {"x": 1.459, "y": 0.934, "cls": 0}, {"x": -1.19, "y": 0.836, "cls": 1}, {"x": -2.666, "y": 0.763, "cls": 1}, {"x": 2.57, "y": 1.226, "cls": 0}, {"x": -3.788, "y": -0.023, "cls": 1}, {"x": -1.551, "y": -0.003, "cls": 1}, {"x": 1.783, "y": 1.153, "cls": 0}, {"x": -3.13, "y": 0.126, "cls": 1}, {"x": -2.635, "y": 0.797, "cls": 1}, {"x": 2.533, "y": 1.28, "cls": 0}, {"x": 3.008, "y": -0.86, "cls": 0}, {"x": -3.315, "y": 0.274, "cls": 1}, {"x": -3.244, "y": -0.013, "cls": 1}, {"x": -2.891, "y": -1.199, "cls": 1}, {"x": 1.666, "y": -2.778, "cls": 1}, {"x": 2.449, "y": 0.993, "cls": 0}], "space+moc": [{"x": 2.873, "y": -4.492, "cls": 0}, {"x": 3.126, "y": -2.706, "cls": 0}, {"x": -3.904, "y": 0.115, "cls": 1}, {"x": 3.88, "y": 0.276, "cls": 0}, {"x": -4.063, "y": -0.031, "cls": 1}, {"x": -4.041, "y": -0.01, "cls": 1}, {"x": -3.906, "y": 0.127, "cls": 1}, {"x": 3.444, "y": 0.117, "cls": 0}, {"x": 2.831, "y": -3.649, "cls": 0}, {"x": -3.682, "y": 0.085, "cls": 1}, {"x": 3.315, "y": 0.869, "cls": 0}, {"x": -3.614, "y": 0.231, "cls": 1}, {"x": -3.672, "y": -0.157, "cls": 1}, {"x": 2.988, "y": -3.061, "cls": 0}, {"x": -3.493, "y": 0.303, "cls": 1}, {"x": -3.193, "y": -2.213, "cls": 1}, {"x": -3.715, "y": 0.114, "cls": 1}, {"x": -3.653, "y": 0.134, "cls": 1}, {"x": 2.766, "y": -3.813, "cls": 0}, {"x": -3.723, "y": 0.102, "cls": 1}, {"x": 4.037, "y": 0.263, "cls": 0}, {"x": 3.736, "y": 0.663, "cls": 0}, {"x": -3.93, "y": 0.09, "cls": 1}, {"x": 2.172, "y": -1.239, "cls": 0}, {"x": -3.73, "y": -0.418, "cls": 1}, {"x": 3.833, "y": 1.04, "cls": 0}, {"x": 3.314, "y": 0.252, "cls": 0}, {"x": 3.055, "y": 0.534, "cls": 0}, {"x": 3.344, "y": 0.24, "cls": 0}, {"x": 1.542, "y": -2.375, "cls": 1}, {"x": 4.296, "y": 2.745, "cls": 0}, {"x": 3.346, "y": 0.358, "cls": 0}, {"x": -4.018, "y": -0.192, "cls": 1}, {"x": 3.106, "y": 1.021, "cls": 0}, {"x": 3.636, "y": 0.186, "cls": 0}, {"x": -3.731, "y": 0.161, "cls": 1}, {"x": -4.012, "y": 0.029, "cls": 1}, {"x": -2.955, "y": -2.597, "cls": 1}, {"x": -3.907, "y": 0.04, "cls": 1}, {"x": 3.904, "y": 0.852, "cls": 0}, {"x": 3.016, "y": -3.454, "cls": 0}, {"x": -3.76, "y": -0.211, "cls": 1}, {"x": 2.825, "y": -3.683, "cls": 0}, {"x": 3.39, "y": 0.645, "cls": 0}, {"x": -3.27, "y": 0.236, "cls": 1}, {"x": -4.004, "y": 0.105, "cls": 1}, {"x": 3.82, "y": 0.634, "cls": 0}, {"x": 3.187, "y": 0.851, "cls": 0}, {"x": -3.694, "y": 0.166, "cls": 1}, {"x": 3.985, "y": 1.868, "cls": 0}, {"x": -3.975, "y": -0.214, "cls": 1}, {"x": 3.289, "y": 1.464, "cls": 0}, {"x": -2.424, "y": 0.444, "cls": 1}, {"x": -3.981, "y": -0.055, "cls": 1}, {"x": 3.242, "y": -0.109, "cls": 0}, {"x": 3.345, "y": 0.101, "cls": 0}, {"x": 3.214, "y": 0.973, "cls": 0}, {"x": -3.652, "y": 0.174, "cls": 1}, {"x": -3.417, "y": 0.35, "cls": 1}, {"x": 3.086, "y": -4.555, "cls": 0}, {"x": 2.784, "y": -4.279, "cls": 0}, {"x": 3.291, "y": 0.904, "cls": 0}, {"x": 3.303, "y": 0.596, "cls": 0}, {"x": 3.066, "y": -0.033, "cls": 0}, {"x": -3.746, "y": 0.247, "cls": 1}, {"x": 3.988, "y": 0.686, "cls": 0}, {"x": -3.673, "y": 0.188, "cls": 1}, {"x": 3.635, "y": 3.047, "cls": 0}, {"x": -3.746, "y": 0.163, "cls": 1}, {"x": 3.274, "y": 0.892, "cls": 0}, {"x": 2.859, "y": 1.395, "cls": 0}, {"x": -3.879, "y": -0.002, "cls": 1}, {"x": -3.366, "y": 0.302, "cls": 1}, {"x": -3.907, "y": 0.013, "cls": 1}, {"x": -2.5, "y": 0.348, "cls": 1}, {"x": -3.618, "y": 0.25, "cls": 1}, {"x": 3.791, "y": 0.706, "cls": 0}, {"x": 2.771, "y": -3.731, "cls": 0}, {"x": -4.036, "y": -0.036, "cls": 1}, {"x": 3.368, "y": 0.869, "cls": 0}, {"x": 2.781, "y": -4.412, "cls": 0}, {"x": -3.499, "y": 0.343, "cls": 1}, {"x": -3.482, "y": 0.343, "cls": 1}, {"x": -3.476, "y": 0.14, "cls": 1}, {"x": 3.742, "y": 2.773, "cls": 0}, {"x": -3.165, "y": -1.968, "cls": 1}, {"x": -3.216, "y": 0.898, "cls": 1}, {"x": 3.313, "y": 0.168, "cls": 0}, {"x": -3.927, "y": 0.064, "cls": 1}, {"x": 2.863, "y": 2.053, "cls": 0}, {"x": -4.069, "y": -0.042, "cls": 1}, {"x": -3.245, "y": 0.211, "cls": 1}, {"x": 3.938, "y": 1.101, "cls": 0}, {"x": 3.824, "y": 0.489, "cls": 0}, {"x": 3.314, "y": 0.757, "cls": 0}, {"x": -3.754, "y": 0.08, "cls": 1}, {"x": -3.336, "y": 1.169, "cls": 1}, {"x": 3.671, "y": 0.034, "cls": 0}, {"x": -4.187, "y": 0.413, "cls": 1}, {"x": -3.698, "y": -0.071, "cls": 1}, {"x": 2.963, "y": 0.809, "cls": 0}, {"x": 3.115, "y": 0.207, "cls": 0}, {"x": -3.836, "y": 0.195, "cls": 1}, {"x": 3.122, "y": 0.859, "cls": 0}, {"x": -3.989, "y": -0.328, "cls": 1}, {"x": -3.457, "y": 0.367, "cls": 1}, {"x": -2.166, "y": -0.267, "cls": 1}, {"x": -3.842, "y": -0.004, "cls": 1}, {"x": -4.053, "y": -0.033, "cls": 1}, {"x": -3.447, "y": 0.041, "cls": 1}]}}, "breakout": {"name": "Breakout", "classes": ["Player", "Ball"], "samples": [{"frame": "breakout_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.9, 0.919, 0.85, 0.95], [0.8476, 0.8667, 0.45, 0.4625]], "gt_labels": [0, 1]}, {"frame": "breakout_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.9, 0.919, 0.85, 0.95], [0.581, 0.6, 0.1, 0.1125]], "gt_labels": [0, 1]}], "predBoxes": {"space": [[], []], "space+m": [[[0.8329, 0.8799, 0.4306, 0.4806, 0.9998], [0.8865, 0.9426, 0.8531, 0.9568, 0.9998]], [[0.8879, 0.9428, 0.8544, 0.9562, 0.9998]]], "space+moc": [[[0.8306, 0.8785, 0.4345, 0.4887, 0.9998], [0.884, 0.9399, 0.8552, 0.9575, 0.9998]], [[0.8851, 0.9401, 0.8564, 0.9571, 0.9998]]]}, "pca": {"space+m": [{"x": 1.445, "y": -0.148, "cls": 0}, {"x": 1.467, "y": -0.254, "cls": 0}, {"x": 1.453, "y": 0.238, "cls": 0}, {"x": -1.799, "y": -0.985, "cls": 1}, {"x": 1.507, "y": 0.332, "cls": 0}, {"x": -2.39, "y": -0.58, "cls": 1}, {"x": 1.468, "y": -0.14, "cls": 0}, {"x": -2.249, "y": -0.902, "cls": 1}, {"x": -1.798, "y": -0.72, "cls": 1}, {"x": 1.414, "y": 0.429, "cls": 0}, {"x": -1.741, "y": 0.414, "cls": 1}, {"x": 1.462, "y": 0.131, "cls": 0}, {"x": 0.87, "y": 1.638, "cls": 0}, {"x": 1.389, "y": -0.467, "cls": 0}, {"x": 1.427, "y": 0.058, "cls": 0}, {"x": 1.37, "y": 0.602, "cls": 0}, {"x": 1.455, "y": 0.042, "cls": 0}, {"x": -1.455, "y": 1.032, "cls": 1}, {"x": -2.377, "y": 0.903, "cls": 1}, {"x": -1.857, "y": -0.081, "cls": 1}, {"x": 1.465, "y": -0.441, "cls": 0}, {"x": -2.178, "y": -0.699, "cls": 1}, {"x": -2.361, "y": -0.523, "cls": 1}, {"x": 1.39, "y": 0.511, "cls": 0}, {"x": -1.989, "y": 0.636, "cls": 1}, {"x": 1.311, "y": -0.771, "cls": 0}, {"x": -1.388, "y": -0.362, "cls": 1}, {"x": -2.109, "y": 0.589, "cls": 1}, {"x": 1.407, "y": 0.098, "cls": 0}, {"x": 1.43, "y": -0.66, "cls": 0}, {"x": 1.415, "y": 0.154, "cls": 0}, {"x": 1.427, "y": 0.143, "cls": 0}, {"x": -2.192, "y": -0.844, "cls": 1}, {"x": 1.444, "y": -0.195, "cls": 0}, {"x": -1.841, "y": 0.555, "cls": 1}, {"x": 1.528, "y": 0.074, "cls": 0}, {"x": -1.843, "y": -0.214, "cls": 1}, {"x": 1.438, "y": -0.072, "cls": 0}, {"x": 1.179, "y": 1.249, "cls": 0}, {"x": 1.467, "y": -0.407, "cls": 0}, {"x": 1.434, "y": -0.014, "cls": 0}, {"x": 1.446, "y": 0.294, "cls": 0}, {"x": 0.942, "y": -1.563, "cls": 0}, {"x": 1.45, "y": -0.011, "cls": 0}, {"x": -2.04, "y": 0.638, "cls": 1}, {"x": -1.999, "y": 0.404, "cls": 1}, {"x": -1.861, "y": -0.11, "cls": 1}, {"x": -1.467, "y": 0.103, "cls": 1}, {"x": -1.969, "y": -0.299, "cls": 1}, {"x": -2.103, "y": -0.687, "cls": 1}, {"x": 1.428, "y": 0.275, "cls": 0}, {"x": 1.429, "y": 0.173, "cls": 0}, {"x": 1.408, "y": -0.113, "cls": 0}, {"x": 1.374, "y": 0.272, "cls": 0}, {"x": 1.467, "y": -0.324, "cls": 0}, {"x": 1.445, "y": -0.078, "cls": 0}, {"x": -1.652, "y": -0.236, "cls": 1}, {"x": -2.07, "y": 1.369, "cls": 1}, {"x": 1.375, "y": 0.653, "cls": 0}, {"x": 1.474, "y": -0.173, "cls": 0}, {"x": 1.378, "y": -0.894, "cls": 0}, {"x": -2.323, "y": 0.735, "cls": 1}, {"x": -1.833, "y": -0.516, "cls": 1}, {"x": -1.843, "y": -0.598, "cls": 1}, {"x": -1.759, "y": 0.756, "cls": 1}, {"x": 1.467, "y": -0.298, "cls": 0}, {"x": 1.412, "y": 0.229, "cls": 0}, {"x": 1.396, "y": 0.292, "cls": 0}, {"x": 1.484, "y": 0.171, "cls": 0}, {"x": 1.102, "y": 1.418, "cls": 0}, {"x": -1.812, "y": -0.874, "cls": 1}, {"x": -2.464, "y": -0.621, "cls": 1}, {"x": 1.469, "y": -0.222, "cls": 0}, {"x": 0.792, "y": 2.112, "cls": 0}, {"x": 1.418, "y": 0.216, "cls": 0}, {"x": 1.415, "y": 0.095, "cls": 0}, {"x": 1.451, "y": 0.123, "cls": 0}, {"x": 1.428, "y": -0.528, "cls": 0}, {"x": -1.599, "y": -0.349, "cls": 1}, {"x": -1.93, "y": -0.382, "cls": 1}, {"x": -2.488, "y": 0.598, "cls": 1}, {"x": 1.393, "y": 0.27, "cls": 0}, {"x": 1.416, "y": 0.062, "cls": 0}, {"x": 1.461, "y": -0.53, "cls": 0}, {"x": -1.523, "y": -0.488, "cls": 1}, {"x": 1.397, "y": 0.249, "cls": 0}, {"x": 1.484, "y": 0.107, "cls": 0}, {"x": 1.478, "y": 0.255, "cls": 0}, {"x": 1.359, "y": 0.348, "cls": 0}, {"x": -2.151, "y": -0.652, "cls": 1}, {"x": 1.468, "y": -0.305, "cls": 0}, {"x": -1.575, "y": -0.547, "cls": 1}, {"x": -1.937, "y": -0.905, "cls": 1}, {"x": 1.431, "y": -0.035, "cls": 0}, {"x": 1.43, "y": 0.037, "cls": 0}, {"x": -1.558, "y": -0.839, "cls": 1}, {"x": 1.421, "y": 0.041, "cls": 0}, {"x": 1.442, "y": 0.314, "cls": 0}, {"x": -1.627, "y": 0.364, "cls": 1}, {"x": -1.545, "y": -0.202, "cls": 1}, {"x": 1.409, "y": 0.24, "cls": 0}, {"x": 1.437, "y": -0.04, "cls": 0}, {"x": 1.396, "y": 0.369, "cls": 0}, {"x": 1.382, "y": 0.453, "cls": 0}, {"x": -2.034, "y": 0.116, "cls": 1}, {"x": 1.464, "y": -0.426, "cls": 0}, {"x": -1.783, "y": -0.49, "cls": 1}, {"x": 1.389, "y": -0.627, "cls": 0}, {"x": 1.464, "y": -0.429, "cls": 0}, {"x": -2.289, "y": -0.731, "cls": 1}], "space+moc": [{"x": 1.73, "y": -0.162, "cls": 0}, {"x": -2.395, "y": 0.002, "cls": 1}, {"x": 1.589, "y": 0.135, "cls": 0}, {"x": 1.621, "y": 0.132, "cls": 0}, {"x": 1.624, "y": 0.052, "cls": 0}, {"x": 1.573, "y": -0.012, "cls": 0}, {"x": 1.651, "y": 0.032, "cls": 0}, {"x": -2.059, "y": 0.07, "cls": 1}, {"x": 1.665, "y": 0.038, "cls": 0}, {"x": 1.579, "y": -0.543, "cls": 0}, {"x": -2.173, "y": -0.007, "cls": 1}, {"x": 1.528, "y": 0.148, "cls": 0}, {"x": -2.389, "y": -0.042, "cls": 1}, {"x": -2.196, "y": 0.017, "cls": 1}, {"x": 1.397, "y": 0.65, "cls": 0}, {"x": -2.21, "y": 0.045, "cls": 1}, {"x": 1.652, "y": 0.083, "cls": 0}, {"x": -2.172, "y": -0.069, "cls": 1}, {"x": -2.58, "y": 0.064, "cls": 1}, {"x": 1.573, "y": 0.167, "cls": 0}, {"x": 1.625, "y": 0.133, "cls": 0}, {"x": 1.523, "y": 0.134, "cls": 0}, {"x": 1.575, "y": 0.047, "cls": 0}, {"x": -2.208, "y": 0.006, "cls": 1}, {"x": 1.419, "y": 0.376, "cls": 0}, {"x": 1.664, "y": -0.021, "cls": 0}, {"x": -2.062, "y": -0.026, "cls": 1}, {"x": -2.358, "y": 0.1, "cls": 1}, {"x": 1.618, "y": 0.005, "cls": 0}, {"x": 1.573, "y": 0.203, "cls": 0}, {"x": 1.579, "y": 0.072, "cls": 0}, {"x": 1.609, "y": -0.057, "cls": 0}, {"x": -2.303, "y": -0.042, "cls": 1}, {"x": 1.731, "y": -0.179, "cls": 0}, {"x": -2.291, "y": 0.076, "cls": 1}, {"x": 1.535, "y": 0.024, "cls": 0}, {"x": -2.189, "y": -0.04, "cls": 1}, {"x": -2.426, "y": 0.212, "cls": 1}, {"x": 1.475, "y": -0.066, "cls": 0}, {"x": 1.614, "y": -0.053, "cls": 0}, {"x": 1.712, "y": -0.111, "cls": 0}, {"x": 1.609, "y": 0.047, "cls": 0}, {"x": -2.234, "y": -0.103, "cls": 1}, {"x": 1.564, "y": -0.069, "cls": 0}, {"x": -2.253, "y": -0.011, "cls": 1}, {"x": 1.601, "y": 0.083, "cls": 0}, {"x": -2.224, "y": -0.007, "cls": 1}, {"x": -2.319, "y": -0.052, "cls": 1}, {"x": -2.442, "y": -0.006, "cls": 1}, {"x": -2.128, "y": -0.055, "cls": 1}, {"x": 1.537, "y": 0.001, "cls": 0}, {"x": 1.54, "y": 0.195, "cls": 0}, {"x": 1.643, "y": -0.213, "cls": 0}, {"x": -2.237, "y": -0.008, "cls": 1}, {"x": 1.547, "y": 0.108, "cls": 0}, {"x": 1.578, "y": 0.074, "cls": 0}, {"x": -2.109, "y": -0.067, "cls": 1}, {"x": 1.602, "y": 0.073, "cls": 0}, {"x": 1.694, "y": -0.06, "cls": 0}, {"x": 1.665, "y": 0.042, "cls": 0}, {"x": -2.101, "y": 0.022, "cls": 1}, {"x": -2.313, "y": -0.105, "cls": 1}, {"x": 1.544, "y": 0.007, "cls": 0}, {"x": 1.591, "y": -0.654, "cls": 0}, {"x": -2.024, "y": 0.063, "cls": 1}, {"x": 1.694, "y": -0.06, "cls": 0}, {"x": -2.106, "y": 0.127, "cls": 1}, {"x": -2.162, "y": -0.032, "cls": 1}, {"x": -2.082, "y": -0.047, "cls": 1}, {"x": -2.289, "y": 0.014, "cls": 1}, {"x": 1.525, "y": 0.149, "cls": 0}, {"x": -2.33, "y": -0.107, "cls": 1}, {"x": -2.225, "y": -0.082, "cls": 1}, {"x": -2.089, "y": 0.135, "cls": 1}, {"x": -2.358, "y": -0.091, "cls": 1}, {"x": -2.059, "y": -0.055, "cls": 1}, {"x": 1.631, "y": -0.7, "cls": 0}, {"x": 1.646, "y": -0.09, "cls": 0}, {"x": 1.664, "y": 0.014, "cls": 0}, {"x": 1.743, "y": -0.237, "cls": 0}, {"x": -2.438, "y": -0.02, "cls": 1}, {"x": -2.508, "y": 0.072, "cls": 1}, {"x": -2.293, "y": -0.013, "cls": 1}, {"x": 1.648, "y": -0.102, "cls": 0}, {"x": -2.471, "y": 0.044, "cls": 1}, {"x": -2.217, "y": -0.024, "cls": 1}, {"x": 1.592, "y": -0.698, "cls": 0}, {"x": 1.563, "y": 0.039, "cls": 0}, {"x": 1.679, "y": -0.165, "cls": 0}, {"x": -2.217, "y": 0.162, "cls": 1}, {"x": 1.538, "y": 0.024, "cls": 0}, {"x": 1.652, "y": -0.142, "cls": 0}, {"x": 1.492, "y": 0.222, "cls": 0}, {"x": 1.713, "y": -0.123, "cls": 0}, {"x": 1.604, "y": 0.084, "cls": 0}, {"x": -2.15, "y": 0.018, "cls": 1}, {"x": 1.705, "y": -0.105, "cls": 0}, {"x": 1.596, "y": 0.169, "cls": 0}, {"x": -2.208, "y": 0.196, "cls": 1}, {"x": -2.06, "y": -0.07, "cls": 1}, {"x": -2.432, "y": 0.008, "cls": 1}, {"x": 1.431, "y": 0.518, "cls": 0}, {"x": -2.238, "y": -0.042, "cls": 1}, {"x": -2.322, "y": -0.016, "cls": 1}, {"x": 1.589, "y": 0.111, "cls": 0}, {"x": 1.69, "y": -0.056, "cls": 0}, {"x": -2.369, "y": -0.067, "cls": 1}, {"x": 1.662, "y": -0.143, "cls": 0}, {"x": 1.69, "y": -0.053, "cls": 0}, {"x": 1.537, "y": 0.218, "cls": 0}]}}, "enduro": {"name": "Enduro", "classes": ["Player", "EnemyCar"], "samples": [{"frame": "enduro_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.6571, 0.7095, 0.4875, 0.5875], [0.7238, 0.7333, 0.3063, 0.3812]], "gt_labels": [0, 1]}, {"frame": "enduro_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.6524, 0.7048, 0.4, 0.5]], "gt_labels": [0]}], "predBoxes": {"space": [[[0.0, 0.2825, 0.0436, 0.1715, 0.9998], [0.0, 0.275, 0.1469, 0.2757, 0.9998], [0.0, 0.2481, 0.2335, 0.3483, 0.9998], [0.0, 0.2494, 0.2873, 0.3975, 0.9998], [0.0, 0.2617, 0.3398, 0.4445, 0.9998], [0.0, 0.2805, 0.3981, 0.5078, 0.9998], [0.0, 0.2814, 0.4678, 0.5803, 0.9998], [0.0, 0.2811, 0.5363, 0.6529, 0.9998], [0.0, 0.2681, 0.6059, 0.7258, 0.9998], [0.0, 0.2485, 0.6699, 0.7844, 0.9998], [0.0, 0.2543, 0.73, 0.8422, 0.9998], [0.0, 0.2798, 0.7847, 1.0, 0.9998], [0.4428, 0.9924, 0.1854, 0.5322, 0.9998], [0.5681, 0.8667, 0.3935, 0.5899, 0.9967], [0.4452, 0.9905, 0.361, 0.7128, 0.9997]], [[0.0, 0.2785, 0.0446, 0.1683, 0.9998], [0.0, 0.2823, 0.1399, 0.261, 0.9998], [0.0, 0.2774, 0.2263, 0.3451, 0.9998], [0.0, 0.2556, 0.2968, 0.416, 0.9998], [0.0, 0.2491, 0.3541, 0.4682, 0.9998], [0.0, 0.2546, 0.407, 0.5135, 0.9998], [0.0, 0.2756, 0.4612, 0.5698, 0.9998], [0.0, 0.2805, 0.5273, 0.6389, 0.9998], [0.0, 0.283, 0.5954, 0.7106, 0.9998], [0.0, 0.277, 0.6655, 0.7854, 0.9998], [0.0, 0.2535, 0.7402, 0.8601, 0.9998], [0.0, 0.2656, 0.7858, 1.0, 0.9998], [0.4432, 0.9932, 0.1862, 0.5282, 0.9998], [0.444, 0.9919, 0.3793, 0.7126, 0.9998]]], "space+m": [[[0.6457, 0.7187, 0.5012, 0.5841, 0.9995]], [[0.6388, 0.7094, 0.4149, 0.4908, 0.9998]]], "space+moc": [[[0.6454, 0.7158, 0.4992, 0.5829, 0.9996]], [[0.6403, 0.7067, 0.415, 0.4847, 0.9998]]]}, "pca": {"space": [{"x": -1.88, "y": -0.061, "cls": 0}, {"x": 1.674, "y": 0.718, "cls": 0}, {"x": -1.766, "y": 0.335, "cls": 0}, {"x": -1.947, "y": 0.249, "cls": 0}, {"x": -2.003, "y": 0.199, "cls": 0}, {"x": 2.465, "y": 1.061, "cls": 0}, {"x": 2.308, "y": 1.057, "cls": 0}, {"x": -2.354, "y": 0.149, "cls": 0}, {"x": 1.256, "y": -4.754, "cls": 0}, {"x": -2.91, "y": -0.212, "cls": 0}, {"x": 2.314, "y": 1.115, "cls": 0}, {"x": 0.15, "y": 1.706, "cls": 1}, {"x": -2.018, "y": 0.163, "cls": 0}, {"x": -1.868, "y": 0.307, "cls": 0}, {"x": -3.107, "y": -0.262, "cls": 0}, {"x": 0.489, "y": -4.511, "cls": 0}, {"x": 0.72, "y": -4.479, "cls": 0}, {"x": 2.032, "y": 1.076, "cls": 0}, {"x": 2.326, "y": 1.018, "cls": 0}, {"x": -2.034, "y": 0.278, "cls": 0}, {"x": -1.979, "y": 0.261, "cls": 0}, {"x": 2.496, "y": 1.047, "cls": 0}, {"x": 1.22, "y": -4.875, "cls": 0}, {"x": 2.497, "y": 1.057, "cls": 0}, {"x": 0.833, "y": 1.311, "cls": 1}, {"x": -2.014, "y": 0.189, "cls": 0}, {"x": -1.225, "y": -0.356, "cls": 0}, {"x": 1.259, "y": -4.781, "cls": 0}, {"x": 2.594, "y": 1.025, "cls": 0}, {"x": 1.416, "y": 0.509, "cls": 0}, {"x": 1.431, "y": -4.825, "cls": 0}, {"x": -2.064, "y": 0.251, "cls": 0}, {"x": 0.226, "y": 1.685, "cls": 1}, {"x": -1.915, "y": 0.425, "cls": 0}, {"x": -2.125, "y": 0.104, "cls": 0}, {"x": -2.106, "y": 0.187, "cls": 0}, {"x": 2.26, "y": 1.185, "cls": 0}, {"x": -1.967, "y": 0.253, "cls": 0}, {"x": -2.049, "y": 0.242, "cls": 0}, {"x": 2.553, "y": 1.068, "cls": 0}, {"x": 2.116, "y": 1.122, "cls": 0}, {"x": 1.523, "y": -4.588, "cls": 0}, {"x": -2.455, "y": 0.083, "cls": 0}, {"x": 2.482, "y": 1.048, "cls": 0}, {"x": -2.587, "y": -0.072, "cls": 0}, {"x": -1.975, "y": 0.185, "cls": 0}, {"x": -1.682, "y": 0.505, "cls": 0}, {"x": 1.862, "y": 0.843, "cls": 0}, {"x": 1.766, "y": 0.928, "cls": 0}, {"x": 2.559, "y": 1.042, "cls": 0}, {"x": -1.935, "y": 0.213, "cls": 0}, {"x": -1.551, "y": -0.319, "cls": 0}, {"x": -1.949, "y": 0.302, "cls": 0}, {"x": -3.098, "y": -0.23, "cls": 0}, {"x": 0.053, "y": 1.578, "cls": 1}, {"x": 0.106, "y": 1.683, "cls": 1}, {"x": 2.476, "y": 1.003, "cls": 0}, {"x": 0.223, "y": 1.594, "cls": 1}, {"x": 1.415, "y": -4.784, "cls": 0}, {"x": -1.655, "y": 0.491, "cls": 0}, {"x": -1.766, "y": 0.339, "cls": 0}, {"x": 2.128, "y": 1.123, "cls": 0}, {"x": 0.612, "y": 1.44, "cls": 1}, {"x": -2.674, "y": -0.001, "cls": 0}, {"x": 0.085, "y": 1.56, "cls": 1}, {"x": 2.077, "y": 1.189, "cls": 0}, {"x": 0.22, "y": 1.644, "cls": 1}, {"x": 2.203, "y": 1.153, "cls": 0}, {"x": 1.841, "y": 0.922, "cls": 0}, {"x": 2.552, "y": 1.108, "cls": 0}, {"x": -2.337, "y": 0.121, "cls": 0}, {"x": 0.175, "y": 1.657, "cls": 1}, {"x": 2.265, "y": 1.23, "cls": 0}, {"x": -1.907, "y": 0.384, "cls": 0}, {"x": 2.218, "y": 1.115, "cls": 0}, {"x": 1.318, "y": -4.754, "cls": 0}, {"x": -2.27, "y": -0.09, "cls": 0}, {"x": -2.676, "y": -0.04, "cls": 0}, {"x": 2.033, "y": 0.906, "cls": 0}, {"x": 0.132, "y": -0.266, "cls": 0}, {"x": 1.998, "y": 1.096, "cls": 0}, {"x": 0.585, "y": 1.405, "cls": 1}, {"x": -2.047, "y": 0.229, "cls": 0}, {"x": 0.223, "y": 1.579, "cls": 1}, {"x": 1.192, "y": -4.802, "cls": 0}, {"x": 0.972, "y": -4.732, "cls": 0}, {"x": -2.295, "y": 0.03, "cls": 0}, {"x": -1.683, "y": 0.072, "cls": 0}, {"x": 2.452, "y": 1.08, "cls": 0}, {"x": -2.225, "y": 0.094, "cls": 0}, {"x": 0.608, "y": -4.656, "cls": 0}, {"x": 1.5, "y": 0.423, "cls": 0}, {"x": 2.294, "y": 1.066, "cls": 0}, {"x": 2.155, "y": 1.088, "cls": 0}, {"x": -1.916, "y": -0.013, "cls": 0}, {"x": 0.443, "y": 1.543, "cls": 0}, {"x": 2.637, "y": 1.101, "cls": 0}, {"x": -2.002, "y": -0.085, "cls": 0}, {"x": -2.135, "y": 0.281, "cls": 0}, {"x": 2.28, "y": 1.077, "cls": 0}, {"x": 1.451, "y": 0.642, "cls": 0}, {"x": -1.725, "y": 0.299, "cls": 0}, {"x": 0.301, "y": 1.516, "cls": 1}, {"x": 0.273, "y": 1.595, "cls": 1}, {"x": 2.486, "y": 1.06, "cls": 0}, {"x": -2.031, "y": 0.092, "cls": 0}, {"x": 2.44, "y": 1.099, "cls": 0}, {"x": -1.829, "y": 0.328, "cls": 0}, {"x": 1.651, "y": 0.615, "cls": 0}, {"x": -1.675, "y": 0.506, "cls": 0}], "space+m": [{"x": 0.934, "y": 0.529, "cls": 0}, {"x": 1.361, "y": -1.157, "cls": 0}, {"x": 1.432, "y": 0.224, "cls": 0}, {"x": 1.499, "y": -0.122, "cls": 0}, {"x": 1.184, "y": 0.32, "cls": 0}, {"x": 1.044, "y": 0.837, "cls": 0}, {"x": 1.091, "y": -1.707, "cls": 0}, {"x": 0.959, "y": 0.88, "cls": 0}, {"x": -2.064, "y": -0.426, "cls": 1}, {"x": 1.345, "y": -0.116, "cls": 0}, {"x": -1.714, "y": -0.565, "cls": 1}, {"x": 1.372, "y": -0.521, "cls": 0}, {"x": 0.835, "y": 0.54, "cls": 0}, {"x": 1.279, "y": -0.454, "cls": 0}, {"x": -2.003, "y": -0.36, "cls": 1}, {"x": -2.348, "y": -1.735, "cls": 1}, {"x": 1.141, "y": -1.257, "cls": 0}, {"x": 1.476, "y": -0.526, "cls": 0}, {"x": 1.11, "y": -0.36, "cls": 0}, {"x": 1.286, "y": 0.455, "cls": 0}, {"x": 1.363, "y": -0.872, "cls": 0}, {"x": -2.554, "y": -0.472, "cls": 1}, {"x": 1.704, "y": 0.345, "cls": 0}, {"x": 1.345, "y": -0.111, "cls": 0}, {"x": -2.28, "y": 0.049, "cls": 1}, {"x": 1.057, "y": 0.608, "cls": 0}, {"x": -1.555, "y": 1.271, "cls": 1}, {"x": -1.359, "y": 1.353, "cls": 1}, {"x": 1.52, "y": -0.767, "cls": 0}, {"x": -2.599, "y": 1.234, "cls": 1}, {"x": -1.773, "y": -0.031, "cls": 1}, {"x": 1.297, "y": -0.159, "cls": 0}, {"x": -2.962, "y": 0.751, "cls": 1}, {"x": -1.604, "y": -1.037, "cls": 1}, {"x": 1.008, "y": 0.761, "cls": 0}, {"x": 1.178, "y": 0.193, "cls": 0}, {"x": -1.655, "y": 0.417, "cls": 1}, {"x": -1.901, "y": 0.112, "cls": 1}, {"x": 1.257, "y": -0.251, "cls": 0}, {"x": -1.767, "y": 0.01, "cls": 1}, {"x": 1.062, "y": 0.645, "cls": 0}, {"x": 1.568, "y": 0.434, "cls": 0}, {"x": -1.596, "y": 0.443, "cls": 1}, {"x": 1.386, "y": -0.148, "cls": 0}, {"x": 1.235, "y": -0.072, "cls": 0}, {"x": 1.456, "y": -0.408, "cls": 0}, {"x": 0.83, "y": 1.234, "cls": 0}, {"x": 1.144, "y": 0.524, "cls": 0}, {"x": 1.621, "y": 0.194, "cls": 0}, {"x": -2.741, "y": 0.476, "cls": 1}, {"x": -1.131, "y": -2.599, "cls": 1}, {"x": -1.908, "y": 0.441, "cls": 1}, {"x": 1.031, "y": 1.063, "cls": 0}, {"x": 1.311, "y": -0.148, "cls": 0}, {"x": 0.828, "y": 1.248, "cls": 0}, {"x": 1.064, "y": 0.46, "cls": 0}, {"x": 1.149, "y": -0.142, "cls": 0}, {"x": 1.432, "y": -0.907, "cls": 0}, {"x": 0.948, "y": -0.018, "cls": 0}, {"x": -2.572, "y": -0.898, "cls": 1}, {"x": 1.674, "y": 0.515, "cls": 0}, {"x": -2.016, "y": 0.604, "cls": 1}, {"x": -1.647, "y": 1.68, "cls": 1}, {"x": -1.379, "y": -2.021, "cls": 1}, {"x": 0.257, "y": 1.888, "cls": 0}, {"x": 1.317, "y": 0.226, "cls": 0}, {"x": -1.384, "y": 0.578, "cls": 1}, {"x": 0.984, "y": 0.545, "cls": 0}, {"x": 1.034, "y": -0.082, "cls": 0}, {"x": -1.846, "y": 1.739, "cls": 1}, {"x": 1.174, "y": 0.323, "cls": 0}, {"x": 1.11, "y": 0.295, "cls": 0}, {"x": -2.555, "y": -0.03, "cls": 1}, {"x": 1.059, "y": 0.439, "cls": 0}, {"x": -3.172, "y": -0.334, "cls": 1}, {"x": 1.279, "y": -0.383, "cls": 0}, {"x": -2.038, "y": -0.711, "cls": 1}, {"x": 1.249, "y": 0.187, "cls": 0}, {"x": 1.108, "y": -0.156, "cls": 0}, {"x": 1.127, "y": 0.651, "cls": 0}, {"x": -1.64, "y": -0.119, "cls": 1}, {"x": -1.973, "y": 0.294, "cls": 1}, {"x": -2.915, "y": -0.152, "cls": 1}, {"x": 0.326, "y": -0.79, "cls": 0}, {"x": -1.51, "y": 1.282, "cls": 1}, {"x": 0.919, "y": -0.284, "cls": 0}, {"x": 0.756, "y": 0.186, "cls": 0}, {"x": -1.283, "y": 0.02, "cls": 1}, {"x": 1.262, "y": -0.106, "cls": 0}, {"x": 1.389, "y": -0.419, "cls": 0}, {"x": 1.193, "y": 0.393, "cls": 0}, {"x": 1.213, "y": 0.636, "cls": 0}, {"x": 1.083, "y": 0.594, "cls": 0}, {"x": -1.398, "y": 1.805, "cls": 1}, {"x": 1.03, "y": -0.023, "cls": 0}, {"x": 1.123, "y": -0.201, "cls": 0}, {"x": 0.968, "y": -0.032, "cls": 0}, {"x": -1.702, "y": -0.187, "cls": 1}, {"x": 1.172, "y": 0.258, "cls": 0}, {"x": 1.181, "y": 0.326, "cls": 0}, {"x": 1.65, "y": -0.595, "cls": 0}, {"x": 0.858, "y": 0.161, "cls": 0}, {"x": 1.013, "y": -0.076, "cls": 0}, {"x": 0.861, "y": -0.573, "cls": 0}, {"x": 1.013, "y": -0.076, "cls": 0}, {"x": -2.832, "y": -0.328, "cls": 1}, {"x": -1.394, "y": -0.082, "cls": 1}, {"x": -1.888, "y": -0.788, "cls": 1}, {"x": -1.38, "y": 2.113, "cls": 1}, {"x": -1.612, "y": 0.609, "cls": 1}], "space+moc": [{"x": -1.419, "y": 0.188, "cls": 0}, {"x": -1.48, "y": -0.071, "cls": 0}, {"x": 3.199, "y": -0.643, "cls": 1}, {"x": -1.492, "y": -0.049, "cls": 0}, {"x": 1.098, "y": -0.127, "cls": 1}, {"x": -1.316, "y": 0.12, "cls": 0}, {"x": -1.442, "y": 0.078, "cls": 0}, {"x": 2.84, "y": -0.1, "cls": 1}, {"x": -1.504, "y": 0.045, "cls": 0}, {"x": -1.385, "y": 0.242, "cls": 0}, {"x": 3.152, "y": -0.671, "cls": 1}, {"x": 1.524, "y": 0.015, "cls": 1}, {"x": 2.816, "y": -0.399, "cls": 1}, {"x": 1.713, "y": 0.4, "cls": 1}, {"x": -1.381, "y": -0.089, "cls": 0}, {"x": -1.401, "y": -0.133, "cls": 0}, {"x": -1.154, "y": -0.508, "cls": 0}, {"x": -1.365, "y": -0.04, "cls": 0}, {"x": -1.439, "y": -0.188, "cls": 0}, {"x": -1.579, "y": 0.346, "cls": 0}, {"x": -1.376, "y": -0.185, "cls": 0}, {"x": 3.083, "y": -0.689, "cls": 1}, {"x": -1.514, "y": -0.181, "cls": 0}, {"x": -1.505, "y": -0.09, "cls": 0}, {"x": 3.054, "y": 0.422, "cls": 1}, {"x": -1.33, "y": 0.084, "cls": 0}, {"x": 1.515, "y": 0.589, "cls": 1}, {"x": 1.456, "y": 0.424, "cls": 1}, {"x": 3.11, "y": -0.424, "cls": 1}, {"x": 3.001, "y": 0.021, "cls": 1}, {"x": 1.396, "y": 0.605, "cls": 1}, {"x": -1.485, "y": -0.157, "cls": 0}, {"x": -0.971, "y": -0.462, "cls": 0}, {"x": 1.801, "y": -0.234, "cls": 1}, {"x": 3.071, "y": -0.699, "cls": 1}, {"x": -1.374, "y": -0.119, "cls": 0}, {"x": 2.048, "y": -0.129, "cls": 1}, {"x": -1.455, "y": -0.144, "cls": 0}, {"x": -1.365, "y": -0.121, "cls": 0}, {"x": 1.548, "y": 0.24, "cls": 1}, {"x": -1.356, "y": 0.187, "cls": 0}, {"x": -1.356, "y": 0.071, "cls": 0}, {"x": -1.323, "y": -0.228, "cls": 0}, {"x": -1.484, "y": -0.097, "cls": 0}, {"x": -1.575, "y": 0.178, "cls": 0}, {"x": 1.375, "y": 0.373, "cls": 1}, {"x": -1.382, "y": 0.345, "cls": 0}, {"x": -1.605, "y": 0.3, "cls": 0}, {"x": -1.544, "y": 0.003, "cls": 0}, {"x": -1.353, "y": -0.036, "cls": 0}, {"x": -1.537, "y": -0.148, "cls": 0}, {"x": 1.872, "y": 0.289, "cls": 1}, {"x": -1.443, "y": 0.296, "cls": 0}, {"x": -1.443, "y": -0.139, "cls": 0}, {"x": -1.38, "y": 0.319, "cls": 0}, {"x": -1.369, "y": 0.086, "cls": 0}, {"x": 1.854, "y": 0.476, "cls": 1}, {"x": 1.802, "y": 0.095, "cls": 1}, {"x": 2.355, "y": 0.185, "cls": 1}, {"x": 2.949, "y": -0.05, "cls": 1}, {"x": -1.345, "y": 0.093, "cls": 0}, {"x": -1.231, "y": -0.084, "cls": 0}, {"x": 2.102, "y": 0.443, "cls": 1}, {"x": 1.922, "y": -0.625, "cls": 1}, {"x": 2.164, "y": -0.089, "cls": 1}, {"x": -1.561, "y": 0.047, "cls": 0}, {"x": 1.95, "y": 0.93, "cls": 1}, {"x": 3.253, "y": 0.28, "cls": 1}, {"x": -1.391, "y": -0.137, "cls": 0}, {"x": 1.685, "y": 0.595, "cls": 1}, {"x": -1.404, "y": 0.075, "cls": 0}, {"x": -1.3, "y": 0.067, "cls": 0}, {"x": 2.919, "y": -0.191, "cls": 1}, {"x": -1.637, "y": 0.017, "cls": 0}, {"x": 3.482, "y": -0.579, "cls": 1}, {"x": -1.425, "y": 0.179, "cls": 0}, {"x": 1.947, "y": 0.175, "cls": 1}, {"x": -1.335, "y": 0.089, "cls": 0}, {"x": -1.598, "y": 0.243, "cls": 0}, {"x": 2.289, "y": -0.381, "cls": 1}, {"x": 2.013, "y": -0.167, "cls": 1}, {"x": 2.05, "y": 0.73, "cls": 1}, {"x": 3.18, "y": -0.566, "cls": 1}, {"x": 2.1, "y": 0.439, "cls": 1}, {"x": -1.316, "y": -0.27, "cls": 0}, {"x": -1.257, "y": -0.07, "cls": 0}, {"x": 2.833, "y": -0.056, "cls": 1}, {"x": -1.48, "y": -0.069, "cls": 0}, {"x": 1.999, "y": 0.043, "cls": 1}, {"x": -1.504, "y": -0.081, "cls": 0}, {"x": 2.446, "y": 0.209, "cls": 1}, {"x": -1.434, "y": -0.202, "cls": 0}, {"x": -1.418, "y": -0.07, "cls": 0}, {"x": 1.449, "y": 0.521, "cls": 1}, {"x": -1.457, "y": -0.195, "cls": 0}, {"x": -1.304, "y": 0.065, "cls": 0}, {"x": 3.252, "y": 0.016, "cls": 1}, {"x": 2.033, "y": -0.49, "cls": 1}, {"x": -1.378, "y": 0.113, "cls": 0}, {"x": -1.33, "y": 0.085, "cls": 0}, {"x": -1.381, "y": -0.029, "cls": 0}, {"x": 1.959, "y": 0.016, "cls": 1}, {"x": 2.992, "y": -0.092, "cls": 1}, {"x": -1.079, "y": -0.093, "cls": 0}, {"x": -1.369, "y": 0.016, "cls": 0}, {"x": 1.718, "y": 0.624, "cls": 1}, {"x": -1.368, "y": 0.042, "cls": 0}, {"x": -1.307, "y": -0.275, "cls": 0}, {"x": -1.433, "y": -0.134, "cls": 0}, {"x": -1.415, "y": -0.097, "cls": 0}]}}, "freeway": {"name": "Freeway", "classes": ["Chicken", "Car"], "samples": [{"frame": "freeway_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.8048, 0.8429, 0.275, 0.3125], [0.1286, 0.1762, 0.7812, 0.8313], [0.2048, 0.2524, 0.7312, 0.7812], [0.281, 0.3286, 0.65, 0.7], [0.3571, 0.4048, 0.4875, 0.5375], [0.5095, 0.5571, 0.9688, 1.0], [0.5857, 0.6333, 0.475, 0.525], [0.6619, 0.7095, 0.3125, 0.3625], [0.7381, 0.7857, 0.2313, 0.2812], [0.8143, 0.8619, 0.1813, 0.2313]], "gt_labels": [0, 1, 1, 1, 1, 1, 1, 1, 1, 1]}, {"frame": "freeway_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.7857, 0.8238, 0.275, 0.3125], [0.1286, 0.1762, 0.7375, 0.7875], [0.2048, 0.2524, 0.675, 0.725], [0.281, 0.3286, 0.575, 0.625], [0.3571, 0.4048, 0.375, 0.425], [0.4333, 0.481, 0.7688, 0.8188], [0.5095, 0.5571, 0.1937, 0.2438], [0.5857, 0.6333, 0.5875, 0.6375], [0.6619, 0.7095, 0.3875, 0.4375], [0.7381, 0.7857, 0.2875, 0.3375], [0.8143, 0.8619, 0.225, 0.275]], "gt_labels": [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}], "predBoxes": {"space": [[[0.9624, 1.0, 0.0, 0.0507, 0.9988], [0.9689, 1.0, 0.0281, 0.1257, 0.9997], [0.9717, 1.0, 0.1074, 0.2073, 0.9998], [0.9722, 1.0, 0.1788, 0.2776, 0.9998], [0.9725, 1.0, 0.2414, 0.341, 0.9997], [0.9707, 1.0, 0.3021, 0.3998, 0.9997], [0.9665, 1.0, 0.3615, 0.4576, 0.9997], [0.9643, 1.0, 0.4208, 0.5175, 0.9997], [0.9642, 1.0, 0.4824, 0.58, 0.9997], [0.9642, 1.0, 0.5451, 0.6427, 0.9997], [0.9642, 1.0, 0.6074, 0.7054, 0.9997], [0.9638, 1.0, 0.6696, 0.7677, 0.9997], [0.9641, 1.0, 0.7323, 0.8301, 0.9997], [0.9646, 1.0, 0.7956, 0.8934, 0.9997], [0.9604, 1.0, 0.864, 0.9639, 0.9997], [0.9371, 1.0, 0.9535, 1.0, 0.9998]], [[0.9623, 1.0, 0.0, 0.0507, 0.9988], [0.9687, 1.0, 0.028, 0.1259, 0.9997], [0.9717, 1.0, 0.1073, 0.2074, 0.9998], [0.9721, 1.0, 0.1785, 0.2777, 0.9998], [0.9724, 1.0, 0.2412, 0.341, 0.9997], [0.9706, 1.0, 0.3021, 0.3999, 0.9997], [0.9664, 1.0, 0.3615, 0.4573, 0.9997], [0.9643, 1.0, 0.4208, 0.5175, 0.9997], [0.9643, 1.0, 0.4824, 0.58, 0.9997], [0.9643, 1.0, 0.5451, 0.6427, 0.9997], [0.9642, 1.0, 0.6075, 0.7054, 0.9997], [0.9639, 1.0, 0.6696, 0.7677, 0.9997], [0.9641, 1.0, 0.7323, 0.8301, 0.9997], [0.9646, 1.0, 0.7956, 0.8934, 0.9997], [0.9604, 1.0, 0.864, 0.9639, 0.9997], [0.9371, 1.0, 0.9535, 1.0, 0.9998]]], "space+m": [[[0.1137, 0.1804, 0.7768, 0.8422, 0.9996], [0.1872, 0.2594, 0.7227, 0.7948, 0.9993], [0.2715, 0.337, 0.6469, 0.7118, 0.9997], [0.3434, 0.4113, 0.4743, 0.5437, 0.9994], [0.497, 0.5683, 0.95, 1.0, 0.9995], [0.5732, 0.6485, 0.4648, 0.5388, 0.9985], [0.654, 0.7213, 0.3046, 0.3698, 0.9997], [0.733, 0.8047, 0.2254, 0.2993, 0.9996], [0.8032, 0.8766, 0.159, 0.2373, 0.9331], [0.7885, 0.8601, 0.2568, 0.319, 0.999]], [[0.1143, 0.1817, 0.7352, 0.8, 0.9998], [0.1917, 0.2618, 0.6674, 0.7368, 0.9996], [0.2711, 0.3387, 0.5686, 0.6361, 0.9998], [0.3433, 0.4123, 0.3685, 0.4344, 0.9998], [0.4269, 0.4982, 0.7649, 0.8343, 0.9996], [0.4977, 0.5673, 0.1813, 0.2512, 0.9997], [0.5755, 0.6494, 0.5801, 0.6481, 0.9996], [0.6512, 0.7232, 0.3782, 0.446, 0.9996], [0.7403, 0.8048, 0.2751, 0.3352, 0.9998], [0.8009, 0.8747, 0.2157, 0.2883, 0.9958]]], "space+moc": [[[0.1127, 0.1812, 0.7774, 0.8425, 0.9996], [0.1877, 0.2602, 0.7236, 0.7957, 0.9993], [0.273, 0.3386, 0.6461, 0.7136, 0.9997], [0.3427, 0.4105, 0.4762, 0.5451, 0.9995], [0.4985, 0.569, 0.9462, 1.0, 0.9995], [0.5725, 0.6486, 0.4645, 0.5387, 0.9987], [0.6526, 0.7202, 0.3032, 0.3687, 0.9997], [0.7333, 0.8082, 0.2234, 0.2989, 0.9996], [0.8001, 0.8715, 0.1618, 0.2377, 0.9598], [0.7874, 0.8575, 0.2537, 0.3211, 0.999]], [[0.1132, 0.1804, 0.7338, 0.7986, 0.9998], [0.1913, 0.2612, 0.6669, 0.7368, 0.9996], [0.2714, 0.3402, 0.5689, 0.6363, 0.9998], [0.3423, 0.4105, 0.3677, 0.4345, 0.9998], [0.4269, 0.4979, 0.7653, 0.8341, 0.9995], [0.4975, 0.5666, 0.1799, 0.2509, 0.9997], [0.5765, 0.648, 0.581, 0.65, 0.9997], [0.6505, 0.7221, 0.3775, 0.4435, 0.9996], [0.741, 0.8045, 0.2778, 0.337, 0.9998], [0.7999, 0.8725, 0.2189, 0.2899, 0.9915]]]}, "pca": {"space+m": [{"x": -0.116, "y": -0.776, "cls": 1}, {"x": 2.322, "y": 0.439, "cls": 1}, {"x": -0.582, "y": -0.634, "cls": 1}, {"x": -0.519, "y": -0.451, "cls": 1}, {"x": -1.62, "y": -0.339, "cls": 1}, {"x": 2.2, "y": -1.757, "cls": 1}, {"x": -0.948, "y": 0.636, "cls": 1}, {"x": -0.211, "y": 0.999, "cls": 1}, {"x": 1.966, "y": -0.248, "cls": 1}, {"x": -0.054, "y": 0.524, "cls": 1}, {"x": 2.422, "y": 0.37, "cls": 1}, {"x": -0.328, "y": 1.348, "cls": 1}, {"x": -0.281, "y": 1.586, "cls": 1}, {"x": -0.192, "y": -0.892, "cls": 1}, {"x": -1.055, "y": -0.977, "cls": 1}, {"x": 2.154, "y": -0.3, "cls": 1}, {"x": 2.605, "y": 0.388, "cls": 1}, {"x": -0.213, "y": 0.903, "cls": 1}, {"x": -0.745, "y": -1.69, "cls": 0}, {"x": -0.587, "y": 0.396, "cls": 1}, {"x": 2.529, "y": 0.186, "cls": 1}, {"x": -0.17, "y": 0.311, "cls": 1}, {"x": -0.254, "y": 0.867, "cls": 1}, {"x": -0.903, "y": -2.65, "cls": 0}, {"x": 1.053, "y": -0.706, "cls": 1}, {"x": -0.867, "y": -1.984, "cls": 0}, {"x": -1.622, "y": -0.341, "cls": 1}, {"x": -0.792, "y": -1.06, "cls": 1}, {"x": -0.061, "y": 0.971, "cls": 1}, {"x": -0.049, "y": 0.817, "cls": 1}, {"x": -0.744, "y": -1.994, "cls": 0}, {"x": -0.865, "y": -0.735, "cls": 1}, {"x": -0.667, "y": 1.12, "cls": 1}, {"x": 2.497, "y": 0.414, "cls": 1}, {"x": 2.498, "y": 0.173, "cls": 1}, {"x": -0.328, "y": 1.581, "cls": 1}, {"x": -0.274, "y": 0.328, "cls": 1}, {"x": -0.489, "y": 0.154, "cls": 1}, {"x": -0.461, "y": 0.125, "cls": 1}, {"x": -0.842, "y": -1.614, "cls": 0}, {"x": -0.334, "y": 0.509, "cls": 1}, {"x": 2.279, "y": -0.854, "cls": 1}, {"x": -1.149, "y": -0.516, "cls": 1}, {"x": -0.141, "y": 0.865, "cls": 1}, {"x": -0.459, "y": 0.385, "cls": 1}, {"x": -0.779, "y": -0.941, "cls": 1}, {"x": -0.677, "y": -0.969, "cls": 1}, {"x": 0.304, "y": 0.194, "cls": 1}, {"x": -1.644, "y": -0.152, "cls": 1}, {"x": 2.354, "y": -0.31, "cls": 1}, {"x": 0.014, "y": -0.587, "cls": 1}, {"x": -0.737, "y": -0.253, "cls": 1}, {"x": -1.068, "y": -0.664, "cls": 1}, {"x": -0.639, "y": -0.957, "cls": 1}, {"x": -0.682, "y": 0.535, "cls": 1}, {"x": -1.035, "y": -0.61, "cls": 1}, {"x": -0.133, "y": -0.002, "cls": 1}, {"x": -0.524, "y": 0.196, "cls": 1}, {"x": -1.139, "y": -0.618, "cls": 1}, {"x": -0.149, "y": 1.763, "cls": 1}, {"x": -0.332, "y": -3.036, "cls": 0}, {"x": -0.16, "y": 0.153, "cls": 1}, {"x": 2.43, "y": -0.456, "cls": 1}, {"x": -0.082, "y": 0.912, "cls": 1}, {"x": -0.619, "y": 0.469, "cls": 1}, {"x": -0.975, "y": 0.461, "cls": 1}, {"x": -0.849, "y": -0.727, "cls": 1}, {"x": -0.374, "y": -1.202, "cls": 1}, {"x": -0.633, "y": 1.185, "cls": 1}, {"x": -0.399, "y": 1.186, "cls": 1}, {"x": -0.604, "y": -0.551, "cls": 1}, {"x": -1.012, "y": -2.612, "cls": 0}, {"x": -0.797, "y": -2.274, "cls": 0}, {"x": -1.057, "y": -0.87, "cls": 1}, {"x": -0.504, "y": 0.47, "cls": 1}, {"x": -0.322, "y": 1.592, "cls": 1}, {"x": 2.239, "y": -0.484, "cls": 1}, {"x": 2.031, "y": -0.239, "cls": 1}, {"x": -0.41, "y": 0.367, "cls": 1}, {"x": -0.434, "y": 1.674, "cls": 1}, {"x": -0.248, "y": 0.895, "cls": 1}, {"x": -1.462, "y": -0.477, "cls": 1}, {"x": -1.07, "y": -0.639, "cls": 1}, {"x": -0.142, "y": 1.578, "cls": 1}, {"x": -0.364, "y": 1.052, "cls": 1}, {"x": -0.434, "y": 0.092, "cls": 1}, {"x": -0.375, "y": 1.206, "cls": 1}, {"x": -0.704, "y": -0.977, "cls": 1}, {"x": -1.144, "y": -0.575, "cls": 1}, {"x": 2.463, "y": -0.685, "cls": 1}, {"x": 2.452, "y": -0.013, "cls": 1}, {"x": -1.252, "y": -2.253, "cls": 0}, {"x": 2.462, "y": 0.522, "cls": 1}, {"x": -0.607, "y": -1.12, "cls": 1}, {"x": -0.105, "y": 0.937, "cls": 1}, {"x": -0.602, "y": -2.663, "cls": 0}, {"x": -0.002, "y": 1.657, "cls": 1}, {"x": -0.316, "y": 0.445, "cls": 1}, {"x": 2.247, "y": -0.417, "cls": 1}, {"x": -0.63, "y": 0.971, "cls": 1}, {"x": 2.406, "y": -0.507, "cls": 1}, {"x": -0.443, "y": 0.308, "cls": 1}, {"x": -0.989, "y": -2.082, "cls": 0}, {"x": -0.217, "y": 1.254, "cls": 1}, {"x": 2.541, "y": -2.027, "cls": 1}, {"x": -0.825, "y": -0.834, "cls": 1}, {"x": 2.403, "y": -0.823, "cls": 1}, {"x": 0.749, "y": -3.213, "cls": 0}, {"x": -0.493, "y": 1.027, "cls": 1}, {"x": -0.65, "y": 1.2, "cls": 1}], "space+moc": [{"x": -0.855, "y": -0.872, "cls": 1}, {"x": -1.141, "y": -1.203, "cls": 1}, {"x": -1.032, "y": -0.817, "cls": 1}, {"x": -0.546, "y": 0.897, "cls": 1}, {"x": -1.177, "y": -1.092, "cls": 1}, {"x": -1.598, "y": -0.206, "cls": 1}, {"x": -0.756, "y": 1.059, "cls": 1}, {"x": -1.159, "y": -1.14, "cls": 1}, {"x": 2.295, "y": -0.786, "cls": 1}, {"x": 0.77, "y": -0.397, "cls": 1}, {"x": 2.745, "y": -0.577, "cls": 1}, {"x": -0.166, "y": 0.923, "cls": 1}, {"x": -1.02, "y": -0.484, "cls": 1}, {"x": -1.403, "y": -0.279, "cls": 1}, {"x": 0.213, "y": -2.376, "cls": 0}, {"x": 2.495, "y": -0.888, "cls": 1}, {"x": 2.732, "y": -0.608, "cls": 1}, {"x": 0.059, "y": 0.552, "cls": 1}, {"x": -1.435, "y": -1.722, "cls": 0}, {"x": -0.544, "y": 0.888, "cls": 1}, {"x": -0.628, "y": 0.899, "cls": 1}, {"x": -0.923, "y": -0.58, "cls": 1}, {"x": -0.635, "y": 1.035, "cls": 1}, {"x": -0.875, "y": -0.736, "cls": 1}, {"x": -0.681, "y": 0.96, "cls": 1}, {"x": -1.644, "y": -0.12, "cls": 1}, {"x": 0.335, "y": 1.575, "cls": 1}, {"x": -1.311, "y": -0.453, "cls": 1}, {"x": -1.081, "y": -0.918, "cls": 1}, {"x": 0.235, "y": 1.426, "cls": 1}, {"x": 2.759, "y": -0.502, "cls": 1}, {"x": -0.372, "y": 0.642, "cls": 1}, {"x": -0.169, "y": 0.746, "cls": 1}, {"x": 2.735, "y": -0.534, "cls": 1}, {"x": -0.424, "y": 0.625, "cls": 1}, {"x": 0.28, "y": 1.676, "cls": 1}, {"x": -0.463, "y": -1.691, "cls": 0}, {"x": -1.44, "y": -2.08, "cls": 0}, {"x": -0.997, "y": -0.605, "cls": 1}, {"x": 2.704, "y": -0.707, "cls": 1}, {"x": -1.029, "y": -1.151, "cls": 1}, {"x": 2.341, "y": -1.108, "cls": 1}, {"x": 2.469, "y": -0.889, "cls": 1}, {"x": 0.272, "y": 1.487, "cls": 1}, {"x": -0.595, "y": 0.802, "cls": 1}, {"x": -1.246, "y": -1.244, "cls": 1}, {"x": -1.438, "y": -1.945, "cls": 0}, {"x": -1.054, "y": -0.952, "cls": 1}, {"x": -1.717, "y": 0.323, "cls": 1}, {"x": -0.652, "y": 0.907, "cls": 1}, {"x": -0.02, "y": 1.334, "cls": 0}, {"x": -1.18, "y": -1.088, "cls": 1}, {"x": -1.412, "y": -0.247, "cls": 1}, {"x": 2.773, "y": -0.512, "cls": 1}, {"x": -1.461, "y": -0.126, "cls": 1}, {"x": 0.071, "y": 0.712, "cls": 1}, {"x": 2.851, "y": -0.355, "cls": 1}, {"x": -0.198, "y": 0.757, "cls": 1}, {"x": 1.273, "y": -1.577, "cls": 1}, {"x": -0.021, "y": 0.637, "cls": 1}, {"x": -0.891, "y": -0.603, "cls": 1}, {"x": 0.255, "y": 1.651, "cls": 1}, {"x": 2.54, "y": -1.137, "cls": 1}, {"x": 0.149, "y": 1.552, "cls": 1}, {"x": 0.33, "y": 1.585, "cls": 1}, {"x": -1.277, "y": -1.209, "cls": 1}, {"x": -0.863, "y": -0.596, "cls": 1}, {"x": 2.538, "y": -0.596, "cls": 1}, {"x": -1.426, "y": -0.308, "cls": 1}, {"x": -1.045, "y": -2.045, "cls": 0}, {"x": -0.204, "y": 0.662, "cls": 1}, {"x": -1.207, "y": -1.234, "cls": 1}, {"x": -1.508, "y": -1.906, "cls": 0}, {"x": -1.305, "y": -2.281, "cls": 0}, {"x": -0.748, "y": 1.132, "cls": 1}, {"x": 0.318, "y": 1.669, "cls": 1}, {"x": -0.077, "y": 0.798, "cls": 1}, {"x": -1.428, "y": -1.885, "cls": 0}, {"x": 2.562, "y": -0.384, "cls": 1}, {"x": -1.125, "y": -1.362, "cls": 1}, {"x": -0.317, "y": 0.32, "cls": 1}, {"x": 0.293, "y": 1.576, "cls": 1}, {"x": -1.352, "y": -0.624, "cls": 1}, {"x": -0.442, "y": 0.601, "cls": 1}, {"x": 2.439, "y": -0.83, "cls": 1}, {"x": -0.141, "y": 0.694, "cls": 1}, {"x": -1.613, "y": -0.04, "cls": 1}, {"x": -1.184, "y": -1.362, "cls": 1}, {"x": -1.368, "y": -0.352, "cls": 1}, {"x": 2.016, "y": -1.4, "cls": 1}, {"x": 0.303, "y": 1.589, "cls": 1}, {"x": -1.644, "y": -1.9, "cls": 0}, {"x": 2.658, "y": -0.565, "cls": 1}, {"x": 0.176, "y": 1.388, "cls": 1}, {"x": -0.657, "y": 1.226, "cls": 1}, {"x": -0.692, "y": -1.005, "cls": 1}, {"x": 0.214, "y": -1.693, "cls": 1}, {"x": -1.118, "y": -1.175, "cls": 1}, {"x": -0.86, "y": -0.594, "cls": 1}, {"x": 0.219, "y": 2.011, "cls": 1}, {"x": -0.153, "y": 0.808, "cls": 1}, {"x": 2.458, "y": -0.903, "cls": 1}, {"x": -1.68, "y": -2.11, "cls": 0}, {"x": -1.259, "y": -1.092, "cls": 1}, {"x": 2.148, "y": -2.389, "cls": 1}, {"x": 0.346, "y": 0.617, "cls": 1}, {"x": 2.3, "y": -1.235, "cls": 1}, {"x": -0.422, "y": 0.431, "cls": 1}, {"x": -0.691, "y": -0.687, "cls": 1}, {"x": -0.674, "y": 0.924, "cls": 1}]}}, "frostbite": {"name": "Frostbite", "classes": ["Bailey", "Obstacle", "Bear", "IceFloe"], "samples": [{"frame": "frostbite_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.4, 0.4857, 0.4125, 0.4625], [0.3905, 0.4286, 0.9812, 1.0], [0.5095, 0.5476, 0.9812, 1.0], [0.6286, 0.6667, 0.9812, 1.0], [0.7476, 0.7857, 0.9812, 1.0], [0.4667, 0.5048, 0.3812, 0.5312], [0.4667, 0.5048, 0.5813, 0.7312], [0.4667, 0.5048, 0.7812, 0.9312], [0.581, 0.619, 0.0, 0.1187], [0.581, 0.619, 0.1688, 0.3187], [0.581, 0.619, 0.3688, 0.5188], [0.7, 0.7381, 0.3812, 0.5312], [0.7, 0.7381, 0.5813, 0.7312], [0.7, 0.7381, 0.7812, 0.9312], [0.819, 0.8571, 0.0, 0.1187], [0.819, 0.8571, 0.1688, 0.3187], [0.819, 0.8571, 0.3688, 0.5188], [0.581, 0.619, 0.9187, 1.0], [0.819, 0.8571, 0.9187, 1.0]], "gt_labels": [0, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]}, {"frame": "frostbite_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.2667, 0.3524, 0.3625, 0.4125], [0.3905, 0.4286, 0.9375, 0.9875], [0.5095, 0.5476, 0.9375, 0.9875], [0.6286, 0.6667, 0.9375, 0.9875], [0.7476, 0.7857, 0.9375, 0.9875], [0.4667, 0.5048, 0.35, 0.5], [0.4667, 0.5048, 0.55, 0.7], [0.4667, 0.5048, 0.75, 0.9], [0.581, 0.619, 0.0, 0.15], [0.581, 0.619, 0.2, 0.35], [0.581, 0.619, 0.4, 0.55], [0.7, 0.7381, 0.35, 0.5], [0.7, 0.7381, 0.55, 0.7], [0.7, 0.7381, 0.75, 0.9], [0.819, 0.8571, 0.0, 0.15], [0.819, 0.8571, 0.2, 0.35], [0.819, 0.8571, 0.4, 0.55], [0.581, 0.619, 0.95, 1.0], [0.819, 0.8571, 0.95, 1.0]], "gt_labels": [0, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]}], "predBoxes": {"space": [[[0.7024, 0.8245, 0.0949, 0.1961, 0.9854], [0.6933, 0.8003, 0.1359, 0.2362, 0.9516]], [[0.7007, 0.8332, 0.1422, 0.2524, 0.9996]]], "space+m": [[[0.4058, 0.4985, 0.3946, 0.4851, 0.7321], [0.446, 0.5129, 0.7895, 0.9262, 0.9957], [0.4819, 0.5526, 0.9403, 1.0, 0.6171], [0.5638, 0.6292, 0.1722, 0.3165, 0.9982], [0.5642, 0.6271, 0.3782, 0.5178, 0.9997], [0.5652, 0.6267, 0.933, 1.0, 0.9998], [0.6087, 0.6869, 0.9405, 1.0, 0.5583], [0.6845, 0.7452, 0.3841, 0.5272, 0.9998], [0.6861, 0.747, 0.5887, 0.7289, 0.9998], [0.6871, 0.7458, 0.7914, 0.9347, 0.9998], [0.8038, 0.8685, 0.1753, 0.3132, 0.9964], [0.8059, 0.8682, 0.3709, 0.5123, 0.9998], [0.8048, 0.8676, 0.9303, 1.0, 0.9998]], [[0.3763, 0.4405, 0.9361, 1.0, 0.9995], [0.4414, 0.5073, 0.3474, 0.4631, 0.9945], [0.451, 0.5118, 0.5348, 0.6369, 0.9746], [0.4451, 0.5118, 0.7558, 0.8896, 0.9608], [0.4911, 0.5486, 0.9258, 0.9887, 0.9991], [0.5622, 0.6265, 0.2049, 0.3465, 0.9998], [0.5619, 0.6257, 0.404, 0.5469, 0.9998], [0.5712, 0.6271, 0.9579, 1.0, 0.9997], [0.6125, 0.6754, 0.9256, 0.9927, 0.998], [0.6849, 0.7456, 0.3515, 0.4925, 0.9997], [0.6839, 0.7451, 0.558, 0.695, 0.999], [0.6869, 0.7448, 0.7581, 0.8965, 0.9998], [0.7328, 0.7913, 0.9385, 1.0, 0.9993], [0.8052, 0.869, 0.2031, 0.3396, 0.9998], [0.8051, 0.8692, 0.4092, 0.5455, 0.9998], [0.81, 0.8696, 0.9624, 1.0, 0.9996]]], "space+moc": [[[0.4006, 0.4945, 0.3941, 0.4827, 0.7298], [0.4431, 0.5111, 0.7848, 0.9237, 0.9939], [0.4824, 0.5535, 0.9444, 1.0, 0.6276], [0.5646, 0.6276, 0.169, 0.3165, 0.9984], [0.5614, 0.6255, 0.3762, 0.5179, 0.9997], [0.5667, 0.6259, 0.93, 1.0, 0.9998], [0.6108, 0.6887, 0.9446, 1.0, 0.6425], [0.6835, 0.7439, 0.3813, 0.5264, 0.9998], [0.6852, 0.7454, 0.5858, 0.7302, 0.9998], [0.6857, 0.7442, 0.7896, 0.9349, 0.9998], [0.8036, 0.8679, 0.1728, 0.3145, 0.9952], [0.8056, 0.867, 0.3688, 0.5138, 0.9998], [0.8064, 0.8667, 0.9301, 1.0, 0.9998]], [[0.3755, 0.4381, 0.935, 1.0, 0.9995], [0.4376, 0.5047, 0.3435, 0.4574, 0.9935], [0.4462, 0.5075, 0.5323, 0.6299, 0.9829], [0.4432, 0.5116, 0.7526, 0.8878, 0.9477], [0.4905, 0.5478, 0.9229, 0.987, 0.9991], [0.5609, 0.6241, 0.2021, 0.3462, 0.9998], [0.5607, 0.6237, 0.4013, 0.5468, 0.9998], [0.5689, 0.6247, 0.9573, 1.0, 0.9998], [0.6131, 0.6775, 0.9249, 0.9945, 0.9983], [0.6839, 0.7433, 0.35, 0.4921, 0.9997], [0.6841, 0.7439, 0.553, 0.6958, 0.9989], [0.6862, 0.7441, 0.7556, 0.8976, 0.9998], [0.7344, 0.7918, 0.9319, 0.995, 0.9992], [0.805, 0.8674, 0.1994, 0.341, 0.9998], [0.8041, 0.8677, 0.4053, 0.5461, 0.9998], [0.8074, 0.8662, 0.9586, 1.0, 0.9997]]]}, "pca": {"space": [{"x": 1.221, "y": -0.214, "cls": 1}, {"x": -1.261, "y": -0.711, "cls": 1}, {"x": -0.633, "y": 1.203, "cls": 1}, {"x": 0.053, "y": 0.623, "cls": 1}, {"x": 1.525, "y": -0.441, "cls": 1}, {"x": 0.264, "y": 0.713, "cls": 1}, {"x": 0.035, "y": 0.546, "cls": 1}, {"x": -0.609, "y": 1.331, "cls": 1}, {"x": -1.088, "y": -0.44, "cls": 1}, {"x": -0.859, "y": 1.062, "cls": 1}, {"x": 0.72, "y": -0.21, "cls": 3}, {"x": -1.08, "y": -1.002, "cls": 1}, {"x": 0.757, "y": 0.014, "cls": 3}, {"x": -1.163, "y": -1.065, "cls": 1}, {"x": -0.921, "y": 1.1, "cls": 1}, {"x": 1.448, "y": -0.38, "cls": 1}, {"x": -1.222, "y": -0.745, "cls": 1}, {"x": 1.323, "y": -0.183, "cls": 1}, {"x": -0.088, "y": 0.764, "cls": 1}, {"x": -1.065, "y": -0.823, "cls": 1}, {"x": -0.971, "y": -0.996, "cls": 1}, {"x": -0.897, "y": -0.637, "cls": 1}, {"x": -0.088, "y": 0.764, "cls": 1}, {"x": 1.323, "y": -0.183, "cls": 1}, {"x": 1.326, "y": -0.283, "cls": 1}, {"x": 1.1, "y": -0.278, "cls": 1}, {"x": 1.292, "y": -0.364, "cls": 1}, {"x": -0.444, "y": 0.833, "cls": 1}], "space+m": [{"x": 2.024, "y": 0.14, "cls": 1}, {"x": -1.257, "y": 1.178, "cls": 3}, {"x": -0.285, "y": -1.491, "cls": 0}, {"x": -1.341, "y": -0.315, "cls": 3}, {"x": -1.232, "y": -0.288, "cls": 3}, {"x": 2.628, "y": 1.412, "cls": 1}, {"x": -1.173, "y": -0.259, "cls": 3}, {"x": 2.203, "y": 1.042, "cls": 1}, {"x": -1.201, "y": -0.133, "cls": 3}, {"x": -1.284, "y": 0.201, "cls": 3}, {"x": -1.029, "y": 1.24, "cls": 3}, {"x": -1.095, "y": 0.857, "cls": 3}, {"x": -0.687, "y": 1.247, "cls": 3}, {"x": -0.192, "y": 1.024, "cls": 3}, {"x": 2.603, "y": 0.739, "cls": 3}, {"x": -1.122, "y": -0.747, "cls": 3}, {"x": -1.331, "y": 0.249, "cls": 3}, {"x": 2.165, "y": -1.646, "cls": 1}, {"x": -1.266, "y": 0.698, "cls": 3}, {"x": 2.366, "y": 0.416, "cls": 1}, {"x": -1.237, "y": 0.465, "cls": 3}, {"x": -0.611, "y": -2.671, "cls": 3}, {"x": -0.709, "y": -1.489, "cls": 3}, {"x": -0.795, "y": -0.973, "cls": 3}, {"x": 2.043, "y": 0.37, "cls": 3}, {"x": -1.358, "y": 0.336, "cls": 3}, {"x": 2.346, "y": 0.955, "cls": 1}, {"x": -1.433, "y": 0.155, "cls": 3}, {"x": 2.005, "y": 1.716, "cls": 1}, {"x": -1.27, "y": 0.254, "cls": 3}, {"x": 2.168, "y": 1.173, "cls": 1}, {"x": -1.322, "y": 0.339, "cls": 3}, {"x": 2.265, "y": -0.284, "cls": 1}, {"x": 1.832, "y": -0.802, "cls": 3}, {"x": -1.273, "y": -0.028, "cls": 3}, {"x": -0.078, "y": -2.315, "cls": 0}, {"x": 1.438, "y": 1.468, "cls": 3}, {"x": -1.156, "y": -1.491, "cls": 3}, {"x": 1.842, "y": -1.248, "cls": 3}, {"x": -0.709, "y": 1.549, "cls": 3}, {"x": 2.165, "y": 1.167, "cls": 1}, {"x": 2.456, "y": 0.513, "cls": 1}, {"x": -1.361, "y": 0.013, "cls": 3}, {"x": -0.901, "y": -0.591, "cls": 3}, {"x": -0.983, "y": 0.858, "cls": 3}, {"x": -1.443, "y": 0.317, "cls": 3}, {"x": 2.021, "y": 0.215, "cls": 3}, {"x": 2.194, "y": 0.17, "cls": 1}, {"x": 1.721, "y": 1.717, "cls": 1}, {"x": 1.22, "y": -0.06, "cls": 3}, {"x": -1.346, "y": -1.041, "cls": 3}, {"x": -1.225, "y": 0.181, "cls": 3}, {"x": -0.817, "y": 0.394, "cls": 3}, {"x": -1.301, "y": -0.148, "cls": 3}, {"x": 2.184, "y": 1.269, "cls": 1}, {"x": -0.927, "y": -0.278, "cls": 3}, {"x": -1.257, "y": 0.29, "cls": 3}, {"x": 2.572, "y": 0.475, "cls": 3}, {"x": 2.388, "y": 0.906, "cls": 3}, {"x": 2.189, "y": 0.52, "cls": 3}, {"x": -1.309, "y": 0.695, "cls": 3}, {"x": -1.182, "y": 0.625, "cls": 3}, {"x": -1.052, "y": -0.104, "cls": 3}, {"x": -1.178, "y": 0.206, "cls": 3}, {"x": -0.55, "y": 1.704, "cls": 3}, {"x": -0.848, "y": -0.825, "cls": 3}, {"x": -0.967, "y": -1.1, "cls": 3}, {"x": -1.212, "y": -0.106, "cls": 3}, {"x": 2.14, "y": 1.363, "cls": 1}, {"x": 1.827, "y": -1.155, "cls": 3}, {"x": -0.614, "y": 1.854, "cls": 3}, {"x": -1.263, "y": -1.391, "cls": 3}, {"x": -1.345, "y": 0.185, "cls": 3}, {"x": -0.16, "y": 1.08, "cls": 3}, {"x": -1.194, "y": 0.169, "cls": 3}, {"x": -1.443, "y": 0.585, "cls": 3}, {"x": -0.817, "y": 0.663, "cls": 3}, {"x": 1.974, "y": 0.01, "cls": 1}, {"x": -1.438, "y": -1.372, "cls": 3}, {"x": 2.287, "y": 0.732, "cls": 3}, {"x": -1.13, "y": 0.02, "cls": 3}, {"x": -1.023, "y": -0.406, "cls": 3}, {"x": 1.79, "y": -1.361, "cls": 3}, {"x": 1.717, "y": -0.982, "cls": 3}, {"x": -1.38, "y": 0.325, "cls": 3}, {"x": -1.334, "y": -0.137, "cls": 3}, {"x": -1.144, "y": -0.33, "cls": 3}, {"x": 1.77, "y": -1.71, "cls": 3}, {"x": -1.347, "y": -0.087, "cls": 3}, {"x": -1.266, "y": -1.535, "cls": 3}, {"x": -1.389, "y": 1.432, "cls": 3}, {"x": 2.72, "y": 1.025, "cls": 1}, {"x": 1.761, "y": 1.214, "cls": 1}, {"x": -1.151, "y": -0.735, "cls": 3}, {"x": -1.376, "y": -0.304, "cls": 3}, {"x": -0.546, "y": 1.931, "cls": 3}, {"x": -0.338, "y": 1.727, "cls": 3}, {"x": 1.777, "y": -0.714, "cls": 1}, {"x": 2.491, "y": 0.597, "cls": 1}, {"x": 0.568, "y": -3.079, "cls": 0}, {"x": 2.656, "y": 0.646, "cls": 1}, {"x": 2.096, "y": -0.365, "cls": 3}, {"x": -1.272, "y": 0.182, "cls": 3}, {"x": -0.723, "y": 1.346, "cls": 3}, {"x": -0.946, "y": 0.757, "cls": 3}, {"x": -1.101, "y": -0.75, "cls": 3}, {"x": -0.363, "y": 1.807, "cls": 3}, {"x": -1.144, "y": 0.526, "cls": 3}, {"x": 2.663, "y": 1.401, "cls": 1}, {"x": -1.21, "y": 0.048, "cls": 3}], "space+moc": [{"x": -1.508, "y": 1.142, "cls": 3}, {"x": 2.299, "y": -2.049, "cls": 1}, {"x": 1.767, "y": -0.898, "cls": 3}, {"x": -1.503, "y": 0.279, "cls": 3}, {"x": -1.463, "y": -0.471, "cls": 3}, {"x": -1.265, "y": 0.362, "cls": 3}, {"x": -1.399, "y": -0.905, "cls": 3}, {"x": -1.378, "y": -0.37, "cls": 3}, {"x": -1.463, "y": -1.288, "cls": 3}, {"x": -1.444, "y": -0.579, "cls": 3}, {"x": 2.295, "y": -1.244, "cls": 1}, {"x": 0.015, "y": -2.555, "cls": 0}, {"x": -1.465, "y": 0.071, "cls": 3}, {"x": -1.389, "y": -0.633, "cls": 3}, {"x": -1.274, "y": 1.056, "cls": 3}, {"x": 2.566, "y": -0.859, "cls": 1}, {"x": -1.371, "y": -0.366, "cls": 3}, {"x": 2.295, "y": -1.244, "cls": 1}, {"x": -1.394, "y": 0.938, "cls": 3}, {"x": -0.879, "y": -2.251, "cls": 3}, {"x": 1.853, "y": -0.123, "cls": 3}, {"x": -1.509, "y": 0.131, "cls": 3}, {"x": -1.239, "y": 0.639, "cls": 3}, {"x": 2.468, "y": -0.526, "cls": 1}, {"x": -1.321, "y": 0.517, "cls": 3}, {"x": 1.841, "y": 1.57, "cls": 3}, {"x": 2.366, "y": 0.536, "cls": 1}, {"x": -0.216, "y": 1.494, "cls": 3}, {"x": -1.331, "y": -0.333, "cls": 3}, {"x": -1.39, "y": -0.307, "cls": 3}, {"x": 0.859, "y": -1.178, "cls": 0}, {"x": -1.465, "y": 0.071, "cls": 3}, {"x": -1.278, "y": 0.834, "cls": 3}, {"x": 2.451, "y": -0.087, "cls": 1}, {"x": -1.479, "y": -0.447, "cls": 3}, {"x": -1.303, "y": 0.103, "cls": 3}, {"x": 1.355, "y": 1.945, "cls": 3}, {"x": 2.005, "y": -1.472, "cls": 1}, {"x": -0.123, "y": 1.468, "cls": 3}, {"x": -0.624, "y": -1.253, "cls": 0}, {"x": 1.84, "y": 0.16, "cls": 3}, {"x": 2.636, "y": -0.312, "cls": 1}, {"x": -1.182, "y": -0.107, "cls": 3}, {"x": -1.222, "y": 0.166, "cls": 3}, {"x": -0.808, "y": -0.967, "cls": 3}, {"x": -1.388, "y": -0.097, "cls": 3}, {"x": 2.604, "y": -0.49, "cls": 1}, {"x": -1.505, "y": 0.8, "cls": 3}, {"x": -1.416, "y": 0.205, "cls": 3}, {"x": -0.573, "y": 0.54, "cls": 0}, {"x": 2.157, "y": 0.481, "cls": 3}, {"x": -1.185, "y": -1.521, "cls": 3}, {"x": 2.657, "y": -0.493, "cls": 1}, {"x": -1.242, "y": 0.045, "cls": 3}, {"x": 2.862, "y": 0.414, "cls": 3}, {"x": 2.371, "y": -1.171, "cls": 1}, {"x": -0.684, "y": 1.524, "cls": 3}, {"x": -1.397, "y": -0.878, "cls": 3}, {"x": -0.029, "y": -1.141, "cls": 0}, {"x": 2.576, "y": -0.634, "cls": 1}, {"x": -1.378, "y": -0.799, "cls": 3}, {"x": -1.241, "y": -0.678, "cls": 3}, {"x": 2.431, "y": -0.723, "cls": 1}, {"x": -1.381, "y": -0.68, "cls": 3}, {"x": 1.934, "y": 0.637, "cls": 3}, {"x": -1.461, "y": 0.045, "cls": 3}, {"x": -0.043, "y": -2.44, "cls": 0}, {"x": 1.824, "y": 0.264, "cls": 3}, {"x": 2.004, "y": -0.816, "cls": 3}, {"x": 2.582, "y": -0.776, "cls": 1}, {"x": -1.356, "y": -0.686, "cls": 3}, {"x": -1.065, "y": 1.781, "cls": 3}, {"x": 2.583, "y": -0.488, "cls": 1}, {"x": 1.879, "y": 0.278, "cls": 3}, {"x": -1.476, "y": -0.432, "cls": 3}, {"x": -1.439, "y": -0.74, "cls": 3}, {"x": -1.5, "y": 1.001, "cls": 3}, {"x": 2.598, "y": -0.155, "cls": 1}, {"x": -0.834, "y": -2.598, "cls": 3}, {"x": 1.918, "y": 1.343, "cls": 3}, {"x": 2.499, "y": 0.13, "cls": 1}, {"x": -0.506, "y": 0.687, "cls": 3}, {"x": -1.425, "y": -0.287, "cls": 3}, {"x": -1.45, "y": 0.421, "cls": 3}, {"x": -1.46, "y": 1.178, "cls": 3}, {"x": -0.936, "y": 0.722, "cls": 3}, {"x": 1.894, "y": 0.505, "cls": 3}, {"x": -1.432, "y": -0.513, "cls": 3}, {"x": 2.782, "y": 0.433, "cls": 3}, {"x": 1.828, "y": 0.647, "cls": 3}, {"x": 1.946, "y": 0.527, "cls": 3}, {"x": -1.402, "y": 0.341, "cls": 3}, {"x": 2.335, "y": -0.25, "cls": 1}, {"x": -1.199, "y": -1.09, "cls": 3}, {"x": -1.412, "y": -0.768, "cls": 3}, {"x": -1.383, "y": 0.805, "cls": 3}, {"x": 0.049, "y": 3.145, "cls": 3}, {"x": -1.275, "y": -1.661, "cls": 3}, {"x": -1.41, "y": -0.67, "cls": 3}, {"x": -1.381, "y": -0.102, "cls": 3}, {"x": 2.823, "y": 0.546, "cls": 1}, {"x": -1.517, "y": -0.89, "cls": 3}, {"x": 2.326, "y": 0.307, "cls": 1}, {"x": -1.137, "y": -1.524, "cls": 3}, {"x": -1.11, "y": -0.203, "cls": 3}, {"x": 1.901, "y": 0.161, "cls": 3}, {"x": -1.407, "y": -1.017, "cls": 3}, {"x": -1.346, "y": 1.199, "cls": 3}, {"x": -1.278, "y": 0.294, "cls": 3}, {"x": -1.237, "y": -0.054, "cls": 3}]}}, "gravitar": {"name": "Gravitar", "classes": ["Ship", "Enemy", "FuelTank", "Projectile"], "samples": [{"frame": "gravitar_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.6048, 0.6381, 0.4688, 0.4875]], "gt_labels": [0]}, {"frame": "gravitar_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.6, 0.6333, 0.4812, 0.5]], "gt_labels": [0]}], "predBoxes": {"space": [[[0.0, 0.1194, 0.0201, 0.2804, 0.9996], [0.0, 0.4602, 0.5098, 1.0, 0.9998]], [[0.0, 0.1176, 0.02, 0.2809, 0.9996], [0.0, 0.4599, 0.5101, 1.0, 0.9998]]], "space+m": [[[0.5669, 0.6379, 0.4543, 0.5188, 0.9977]], [[0.3541, 0.4373, 0.5577, 0.6303, 0.9944], [0.5796, 0.6365, 0.454, 0.5055, 0.9996]]], "space+moc": [[[0.5734, 0.6414, 0.4456, 0.5185, 0.992]], [[0.3542, 0.423, 0.5749, 0.6452, 0.9934], [0.5807, 0.6405, 0.4487, 0.5109, 0.9995]]]}, "pca": {"space": [{"x": -1.703, "y": 0.034, "cls": 0}, {"x": 4.122, "y": 0.401, "cls": 1}, {"x": -1.711, "y": 0.119, "cls": 0}, {"x": -1.509, "y": -0.321, "cls": 0}, {"x": -1.681, "y": 0.12, "cls": 0}, {"x": 4.11, "y": 0.394, "cls": 1}, {"x": 4.122, "y": 0.401, "cls": 1}, {"x": -1.583, "y": 0.091, "cls": 0}, {"x": -1.658, "y": 0.122, "cls": 0}, {"x": -1.695, "y": 0.121, "cls": 0}, {"x": -1.683, "y": 0.078, "cls": 3}, {"x": 4.119, "y": 0.398, "cls": 1}, {"x": -1.674, "y": 0.052, "cls": 3}, {"x": -1.697, "y": 0.107, "cls": 0}, {"x": -1.699, "y": 0.12, "cls": 0}, {"x": -1.797, "y": 0.156, "cls": 0}, {"x": -1.704, "y": 0.124, "cls": 0}, {"x": -1.664, "y": 0.119, "cls": 0}, {"x": 4.116, "y": 0.396, "cls": 1}, {"x": 4.12, "y": 0.4, "cls": 1}, {"x": -1.69, "y": 0.079, "cls": 0}, {"x": -1.511, "y": -0.184, "cls": 0}, {"x": 4.116, "y": 0.397, "cls": 1}, {"x": -1.696, "y": 0.099, "cls": 0}, {"x": 2.452, "y": -2.433, "cls": 0}, {"x": 4.119, "y": 0.399, "cls": 1}, {"x": -1.799, "y": 0.221, "cls": 0}, {"x": -1.704, "y": 0.099, "cls": 0}, {"x": -1.824, "y": 0.16, "cls": 0}, {"x": -1.687, "y": 0.109, "cls": 0}, {"x": -1.7, "y": 0.103, "cls": 0}, {"x": -1.667, "y": 0.118, "cls": 0}, {"x": 4.082, "y": 0.391, "cls": 1}, {"x": -1.524, "y": -0.143, "cls": 0}, {"x": 2.773, "y": -1.979, "cls": 0}, {"x": -1.688, "y": 0.11, "cls": 0}, {"x": 4.118, "y": 0.399, "cls": 1}, {"x": -1.825, "y": 0.124, "cls": 0}, {"x": -1.701, "y": 0.1, "cls": 0}, {"x": -1.692, "y": 0.108, "cls": 0}, {"x": 4.119, "y": 0.399, "cls": 1}, {"x": -1.703, "y": 0.041, "cls": 0}, {"x": -1.698, "y": 0.098, "cls": 3}, {"x": -1.675, "y": 0.061, "cls": 3}, {"x": -1.694, "y": 0.021, "cls": 0}, {"x": -1.696, "y": 0.097, "cls": 0}, {"x": -1.697, "y": 0.114, "cls": 0}, {"x": -1.703, "y": 0.104, "cls": 0}, {"x": 4.121, "y": 0.4, "cls": 1}, {"x": 4.118, "y": 0.398, "cls": 1}, {"x": -1.707, "y": 0.07, "cls": 0}, {"x": -1.7, "y": 0.106, "cls": 0}, {"x": 4.115, "y": 0.397, "cls": 1}, {"x": -1.659, "y": 0.089, "cls": 3}, {"x": -1.693, "y": 0.036, "cls": 0}, {"x": -1.581, "y": -0.059, "cls": 0}, {"x": 2.501, "y": -2.422, "cls": 0}, {"x": 4.117, "y": 0.397, "cls": 1}, {"x": -1.678, "y": 0.094, "cls": 0}, {"x": -1.696, "y": 0.102, "cls": 0}, {"x": -1.615, "y": 0.005, "cls": 0}, {"x": -1.768, "y": 0.19, "cls": 0}, {"x": 4.121, "y": 0.399, "cls": 1}, {"x": -1.542, "y": -0.246, "cls": 0}, {"x": 4.112, "y": 0.395, "cls": 1}, {"x": -1.69, "y": 0.067, "cls": 0}, {"x": -1.791, "y": 0.103, "cls": 0}, {"x": -1.702, "y": 0.097, "cls": 3}, {"x": 4.123, "y": 0.401, "cls": 1}, {"x": -1.656, "y": 0.123, "cls": 0}, {"x": -1.723, "y": 0.061, "cls": 0}, {"x": 4.116, "y": 0.398, "cls": 1}, {"x": -1.637, "y": 0.118, "cls": 0}, {"x": -1.694, "y": 0.114, "cls": 3}, {"x": -1.699, "y": 0.107, "cls": 3}, {"x": -1.522, "y": -0.261, "cls": 0}, {"x": 4.12, "y": 0.4, "cls": 1}, {"x": 4.12, "y": 0.4, "cls": 1}, {"x": 1.576, "y": -2.916, "cls": 0}, {"x": -1.566, "y": -0.0, "cls": 0}, {"x": -1.71, "y": 0.069, "cls": 0}, {"x": -1.702, "y": 0.097, "cls": 0}, {"x": 4.117, "y": 0.398, "cls": 1}, {"x": -1.707, "y": 0.105, "cls": 0}, {"x": 4.121, "y": 0.399, "cls": 1}, {"x": -1.685, "y": 0.063, "cls": 3}, {"x": -1.692, "y": 0.087, "cls": 3}, {"x": -1.63, "y": 0.026, "cls": 0}, {"x": -1.658, "y": 0.05, "cls": 0}, {"x": 2.394, "y": -1.673, "cls": 0}, {"x": 4.116, "y": 0.398, "cls": 1}, {"x": -1.701, "y": 0.094, "cls": 0}, {"x": -1.577, "y": 0.009, "cls": 0}, {"x": -1.7, "y": 0.1, "cls": 0}, {"x": -1.693, "y": 0.108, "cls": 0}, {"x": 2.011, "y": -2.642, "cls": 0}, {"x": -1.704, "y": 0.104, "cls": 3}], "space+m": [{"x": 1.56, "y": -1.022, "cls": 0}, {"x": -1.889, "y": -0.237, "cls": 0}, {"x": -1.259, "y": -0.033, "cls": 0}, {"x": 0.155, "y": -0.29, "cls": 1}, {"x": -1.215, "y": 0.768, "cls": 0}, {"x": -2.194, "y": 1.569, "cls": 3}, {"x": -0.598, "y": -0.488, "cls": 1}, {"x": -1.327, "y": -1.568, "cls": 1}, {"x": -0.317, "y": -2.672, "cls": 0}, {"x": -1.274, "y": -1.244, "cls": 1}, {"x": -0.443, "y": -0.662, "cls": 3}, {"x": -0.372, "y": -1.369, "cls": 1}, {"x": 3.381, "y": 1.564, "cls": 1}, {"x": 3.386, "y": 1.562, "cls": 1}, {"x": -0.93, "y": -1.146, "cls": 1}, {"x": -1.66, "y": 0.31, "cls": 0}, {"x": -1.062, "y": 2.036, "cls": 0}, {"x": 3.382, "y": 1.565, "cls": 1}, {"x": -1.359, "y": -1.144, "cls": 1}, {"x": -0.83, "y": 0.67, "cls": 0}, {"x": -2.316, "y": 0.688, "cls": 0}, {"x": -1.247, "y": -0.874, "cls": 1}, {"x": 0.521, "y": -1.868, "cls": 0}, {"x": -1.804, "y": -0.142, "cls": 0}, {"x": -0.273, "y": -2.458, "cls": 0}, {"x": 0.518, "y": -2.132, "cls": 0}, {"x": -2.234, "y": 1.407, "cls": 3}, {"x": 0.418, "y": -2.998, "cls": 0}, {"x": -0.719, "y": -1.189, "cls": 3}, {"x": 4.42, "y": 0.338, "cls": 2}, {"x": -1.521, "y": -0.784, "cls": 0}, {"x": 4.303, "y": -0.448, "cls": 1}, {"x": -1.053, "y": -1.59, "cls": 1}, {"x": -2.218, "y": 1.243, "cls": 3}, {"x": -0.727, "y": -2.625, "cls": 0}, {"x": 3.556, "y": 0.494, "cls": 1}, {"x": -2.276, "y": 1.447, "cls": 3}, {"x": -1.876, "y": 1.763, "cls": 0}, {"x": -1.121, "y": -1.182, "cls": 1}, {"x": -1.184, "y": -0.718, "cls": 1}, {"x": -1.515, "y": 0.571, "cls": 0}, {"x": -1.986, "y": 0.192, "cls": 0}, {"x": -1.109, "y": 0.919, "cls": 0}, {"x": -0.917, "y": -0.993, "cls": 1}, {"x": -0.581, "y": 0.168, "cls": 0}, {"x": -0.869, "y": -2.716, "cls": 0}, {"x": 0.276, "y": -1.506, "cls": 0}, {"x": -2.043, "y": 1.1, "cls": 0}, {"x": -2.307, "y": 1.364, "cls": 3}, {"x": -1.897, "y": 1.884, "cls": 0}, {"x": 4.556, "y": 1.023, "cls": 2}, {"x": -2.131, "y": 1.624, "cls": 3}, {"x": -2.221, "y": 1.362, "cls": 3}, {"x": -0.814, "y": -3.013, "cls": 0}, {"x": 0.686, "y": -1.634, "cls": 0}, {"x": -1.832, "y": 0.0, "cls": 0}, {"x": 3.555, "y": 0.496, "cls": 1}, {"x": 4.555, "y": 1.021, "cls": 2}, {"x": -1.097, "y": 2.076, "cls": 3}, {"x": -0.579, "y": -0.563, "cls": 1}, {"x": 4.548, "y": 1.023, "cls": 2}, {"x": -0.973, "y": -0.741, "cls": 1}, {"x": -2.109, "y": 0.071, "cls": 0}, {"x": -1.637, "y": -0.797, "cls": 1}, {"x": -0.928, "y": -1.495, "cls": 1}, {"x": -1.399, "y": 1.642, "cls": 0}, {"x": -1.219, "y": -1.108, "cls": 1}, {"x": -0.437, "y": -0.696, "cls": 1}, {"x": 4.314, "y": -0.449, "cls": 1}, {"x": -0.027, "y": -1.896, "cls": 0}, {"x": 4.548, "y": 1.023, "cls": 2}, {"x": -2.083, "y": 1.603, "cls": 3}, {"x": -2.018, "y": 0.045, "cls": 0}, {"x": 3.389, "y": 1.575, "cls": 1}, {"x": -1.307, "y": -0.834, "cls": 1}, {"x": -0.442, "y": 0.528, "cls": 0}, {"x": -0.089, "y": 0.855, "cls": 0}, {"x": -1.897, "y": 0.859, "cls": 0}, {"x": 4.552, "y": 1.023, "cls": 2}, {"x": 3.39, "y": 1.578, "cls": 1}, {"x": -0.999, "y": 1.466, "cls": 0}, {"x": -1.186, "y": -1.371, "cls": 1}, {"x": 3.558, "y": 0.479, "cls": 1}, {"x": 4.315, "y": -0.448, "cls": 1}, {"x": -0.647, "y": 0.597, "cls": 0}, {"x": -1.111, "y": 1.017, "cls": 0}, {"x": -2.226, "y": 1.539, "cls": 3}, {"x": -0.528, "y": -2.832, "cls": 0}, {"x": -0.503, "y": -2.898, "cls": 0}, {"x": 4.546, "y": 1.021, "cls": 2}, {"x": -2.223, "y": 1.392, "cls": 3}, {"x": 4.417, "y": 0.338, "cls": 2}, {"x": -0.421, "y": -2.917, "cls": 0}, {"x": -1.156, "y": -0.84, "cls": 1}, {"x": 3.386, "y": 1.554, "cls": 1}, {"x": -1.607, "y": -1.643, "cls": 1}, {"x": -0.445, "y": -0.274, "cls": 1}, {"x": -0.503, "y": -2.661, "cls": 0}, {"x": -0.539, "y": -1.633, "cls": 3}, {"x": 4.414, "y": 0.336, "cls": 2}, {"x": -0.212, "y": -2.236, "cls": 0}, {"x": -2.527, "y": 0.616, "cls": 0}, {"x": -2.334, "y": 0.983, "cls": 0}, {"x": -0.89, "y": -0.083, "cls": 0}, {"x": -1.179, "y": -0.467, "cls": 1}, {"x": 3.56, "y": 0.477, "cls": 1}, {"x": 3.557, "y": 0.474, "cls": 1}, {"x": -0.829, "y": 1.539, "cls": 0}, {"x": -1.676, "y": 1.952, "cls": 0}, {"x": 3.388, "y": 1.56, "cls": 1}], "space+moc": [{"x": 0.435, "y": 0.531, "cls": 0}, {"x": 1.283, "y": 0.89, "cls": 3}, {"x": 0.76, "y": 0.077, "cls": 0}, {"x": 0.932, "y": 1.048, "cls": 3}, {"x": -0.4, "y": -0.52, "cls": 1}, {"x": 1.28, "y": 1.02, "cls": 3}, {"x": -0.364, "y": -0.685, "cls": 1}, {"x": 1.22, "y": 0.848, "cls": 3}, {"x": 0.859, "y": 0.694, "cls": 0}, {"x": -0.507, "y": 0.006, "cls": 1}, {"x": 1.158, "y": 0.914, "cls": 3}, {"x": 1.06, "y": -0.054, "cls": 0}, {"x": 1.182, "y": -1.951, "cls": 0}, {"x": 0.937, "y": 0.525, "cls": 0}, {"x": 1.156, "y": 0.934, "cls": 3}, {"x": 0.795, "y": 0.125, "cls": 0}, {"x": -0.546, "y": -2.251, "cls": 0}, {"x": 1.585, "y": 1.112, "cls": 3}, {"x": -0.459, "y": -0.467, "cls": 1}, {"x": 1.013, "y": 0.615, "cls": 0}, {"x": 1.126, "y": -0.476, "cls": 0}, {"x": -0.848, "y": -0.303, "cls": 1}, {"x": 0.005, "y": -2.231, "cls": 0}, {"x": 1.321, "y": 0.994, "cls": 3}, {"x": -0.603, "y": -0.53, "cls": 1}, {"x": -0.314, "y": -2.273, "cls": 0}, {"x": 1.43, "y": 1.097, "cls": 3}, {"x": -0.368, "y": -0.537, "cls": 1}, {"x": 1.314, "y": 0.948, "cls": 3}, {"x": 1.319, "y": 0.96, "cls": 3}, {"x": -0.735, "y": -0.369, "cls": 1}, {"x": -0.461, "y": -0.77, "cls": 1}, {"x": 1.443, "y": 0.839, "cls": 0}, {"x": 1.303, "y": 0.972, "cls": 3}, {"x": 0.93, "y": 0.562, "cls": 0}, {"x": 1.177, "y": 0.073, "cls": 0}, {"x": -0.648, "y": -0.646, "cls": 1}, {"x": 0.884, "y": 0.959, "cls": 0}, {"x": -0.375, "y": -2.139, "cls": 0}, {"x": 0.549, "y": 0.69, "cls": 0}, {"x": 1.169, "y": 1.005, "cls": 3}, {"x": 0.235, "y": -1.493, "cls": 0}, {"x": 0.13, "y": -0.179, "cls": 0}, {"x": 0.985, "y": -0.162, "cls": 0}, {"x": -0.018, "y": -0.365, "cls": 0}, {"x": 1.36, "y": 0.978, "cls": 3}, {"x": 0.626, "y": -0.059, "cls": 0}, {"x": -1.332, "y": -1.752, "cls": 0}, {"x": -0.451, "y": -0.817, "cls": 1}, {"x": 1.144, "y": 0.574, "cls": 0}, {"x": 1.135, "y": 1.001, "cls": 0}, {"x": 0.546, "y": 0.685, "cls": 0}, {"x": 1.188, "y": 0.901, "cls": 3}, {"x": -0.656, "y": -0.683, "cls": 1}, {"x": -0.325, "y": -0.855, "cls": 1}, {"x": 1.108, "y": 0.157, "cls": 0}, {"x": -3.507, "y": 1.843, "cls": 1}, {"x": -3.062, "y": 1.573, "cls": 1}, {"x": -0.475, "y": -0.964, "cls": 1}, {"x": 0.758, "y": 0.083, "cls": 0}, {"x": -3.511, "y": 1.838, "cls": 1}, {"x": -0.238, "y": -0.825, "cls": 1}, {"x": -0.896, "y": -0.141, "cls": 1}, {"x": 1.282, "y": 0.966, "cls": 3}, {"x": 1.202, "y": 0.85, "cls": 3}, {"x": 0.808, "y": 0.238, "cls": 0}, {"x": 0.629, "y": -0.289, "cls": 0}, {"x": 1.308, "y": 1.007, "cls": 3}, {"x": -0.859, "y": -0.198, "cls": 1}, {"x": -0.326, "y": -1.97, "cls": 0}, {"x": 0.775, "y": 0.069, "cls": 0}, {"x": 0.78, "y": 0.637, "cls": 0}, {"x": -0.581, "y": -0.645, "cls": 1}, {"x": -3.509, "y": 1.841, "cls": 1}, {"x": -0.351, "y": -1.038, "cls": 1}, {"x": 0.331, "y": 0.283, "cls": 0}, {"x": 1.11, "y": 0.226, "cls": 0}, {"x": -0.519, "y": -1.847, "cls": 0}, {"x": -1.365, "y": -1.547, "cls": 0}, {"x": 1.217, "y": 0.351, "cls": 0}, {"x": 1.236, "y": 0.927, "cls": 3}, {"x": 1.269, "y": 0.986, "cls": 3}, {"x": -0.581, "y": -0.749, "cls": 1}, {"x": 0.681, "y": 0.451, "cls": 0}, {"x": 1.327, "y": 0.37, "cls": 0}, {"x": 1.215, "y": 0.925, "cls": 3}, {"x": 1.359, "y": -0.003, "cls": 0}, {"x": -1.161, "y": -1.427, "cls": 0}, {"x": -0.222, "y": -2.338, "cls": 0}, {"x": -0.37, "y": -0.772, "cls": 1}, {"x": 0.867, "y": 0.542, "cls": 0}, {"x": 0.674, "y": 0.753, "cls": 0}, {"x": 1.204, "y": 0.975, "cls": 3}, {"x": -0.791, "y": -1.22, "cls": 0}, {"x": -0.744, "y": -2.092, "cls": 0}, {"x": -3.071, "y": 1.584, "cls": 1}, {"x": 0.845, "y": 0.142, "cls": 0}, {"x": 1.197, "y": 0.944, "cls": 3}, {"x": -0.553, "y": -0.495, "cls": 1}, {"x": 1.007, "y": 0.325, "cls": 0}, {"x": 1.463, "y": 1.025, "cls": 3}, {"x": -3.07, "y": 1.582, "cls": 1}, {"x": 0.866, "y": 0.695, "cls": 0}, {"x": 0.623, "y": -0.223, "cls": 0}, {"x": 1.196, "y": 0.871, "cls": 3}, {"x": -0.363, "y": -0.692, "cls": 1}, {"x": 1.335, "y": 0.947, "cls": 3}, {"x": -0.355, "y": -2.119, "cls": 0}, {"x": 1.26, "y": 0.971, "cls": 3}, {"x": -3.504, "y": 1.839, "cls": 1}]}}, "kangaroo": {"name": "Kangaroo", "classes": ["Player", "Monkey", "Coconut"], "samples": [{"frame": "kangaroo_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.6286, 0.7381, 0.1, 0.15]], "gt_labels": [0]}, {"frame": "kangaroo_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.6286, 0.7381, 0.1, 0.15]], "gt_labels": [0]}], "predBoxes": {"space": [[[0.0126, 0.1908, 0.8822, 1.0, 0.9998], [0.1232, 0.2177, 0.92, 1.0, 0.9984], [0.0179, 0.3066, 0.0, 0.106, 0.9998], [0.1793, 0.2938, 0.8864, 1.0, 0.9998], [0.2488, 0.3634, 0.8866, 1.0, 0.9998], [0.3061, 0.4132, 0.8976, 1.0, 0.9997], [0.3102, 0.3988, 0.0218, 0.0879, 0.9987], [0.3619, 0.4794, 0.8861, 1.0, 0.9998], [0.4339, 0.5467, 0.8897, 1.0, 0.9998], [0.4916, 0.6035, 0.8901, 1.0, 0.9998], [0.5523, 0.6695, 0.8873, 1.0, 0.9998], [0.622, 0.7307, 0.8918, 1.0, 0.9998], [0.6787, 0.802, 0.8854, 1.0, 0.9998], [0.7691, 0.9109, 0.8256, 1.0, 0.9998]], [[0.0134, 0.1938, 0.8812, 1.0, 0.9998], [0.1228, 0.2192, 0.9189, 1.0, 0.9986], [0.0178, 0.3067, 0.0, 0.106, 0.9998], [0.1799, 0.2939, 0.8861, 1.0, 0.9998], [0.2489, 0.3641, 0.8865, 1.0, 0.9998], [0.3062, 0.4132, 0.8975, 1.0, 0.9997], [0.3103, 0.3987, 0.0217, 0.088, 0.9987], [0.3619, 0.4794, 0.8861, 1.0, 0.9998], [0.4339, 0.5466, 0.8897, 1.0, 0.9998], [0.4915, 0.6034, 0.8901, 1.0, 0.9998], [0.5523, 0.6694, 0.8874, 1.0, 0.9998], [0.622, 0.7306, 0.8919, 1.0, 0.9998], [0.6787, 0.802, 0.8855, 1.0, 0.9998], [0.7691, 0.9109, 0.8256, 1.0, 0.9998]]], "space+m": [[[0.0533, 0.1315, 0.7923, 0.8551, 0.9998], [0.6327, 0.7432, 0.0879, 0.1531, 0.9996]], [[0.0487, 0.1256, 0.7448, 0.8074, 0.9998], [0.6213, 0.7157, 0.0885, 0.1519, 0.9998]]], "space+moc": [[[0.0533, 0.1296, 0.792, 0.8544, 0.9998], [0.631, 0.7445, 0.0885, 0.1553, 0.9993]], [[0.0478, 0.124, 0.7447, 0.8085, 0.9998], [0.6197, 0.7108, 0.0896, 0.1546, 0.9997]]]}, "pca": {"space+m": [{"x": -2.564, "y": -1.303, "cls": 0}, {"x": 2.456, "y": -0.726, "cls": 0}, {"x": 1.895, "y": 0.974, "cls": 0}, {"x": 0.071, "y": 1.289, "cls": 1}, {"x": 2.101, "y": -2.096, "cls": 0}, {"x": -1.865, "y": -0.685, "cls": 0}, {"x": 0.186, "y": 1.515, "cls": 1}, {"x": 1.347, "y": -0.571, "cls": 0}, {"x": -2.739, "y": -1.234, "cls": 0}, {"x": 0.108, "y": 1.21, "cls": 1}, {"x": -2.141, "y": -1.233, "cls": 0}, {"x": -2.33, "y": -1.227, "cls": 0}, {"x": 0.112, "y": 1.298, "cls": 1}, {"x": 0.169, "y": 1.516, "cls": 1}, {"x": 0.197, "y": 1.587, "cls": 1}, {"x": -1.993, "y": -0.912, "cls": 0}, {"x": 1.128, "y": -3.122, "cls": 0}, {"x": 0.136, "y": 1.836, "cls": 1}, {"x": -2.488, "y": -1.304, "cls": 0}, {"x": 0.169, "y": 1.382, "cls": 1}, {"x": 2.313, "y": -1.124, "cls": 0}, {"x": -1.78, "y": -0.792, "cls": 0}, {"x": 1.882, "y": -1.216, "cls": 0}, {"x": 1.468, "y": 0.391, "cls": 0}, {"x": 1.522, "y": -0.717, "cls": 0}, {"x": 1.765, "y": 0.766, "cls": 0}, {"x": 1.993, "y": -1.304, "cls": 0}, {"x": 1.449, "y": 0.401, "cls": 0}, {"x": 0.221, "y": 1.191, "cls": 1}, {"x": 1.955, "y": -1.887, "cls": 0}, {"x": -1.883, "y": 1.101, "cls": 0}, {"x": -1.718, "y": -0.871, "cls": 0}, {"x": 0.037, "y": 1.706, "cls": 1}, {"x": 0.053, "y": 1.88, "cls": 1}, {"x": 2.048, "y": -1.912, "cls": 0}, {"x": 2.172, "y": -1.415, "cls": 0}, {"x": 2.047, "y": -0.473, "cls": 0}, {"x": 1.78, "y": -1.482, "cls": 0}, {"x": -1.452, "y": -0.5, "cls": 0}, {"x": 0.154, "y": 1.952, "cls": 1}, {"x": 1.539, "y": 0.943, "cls": 0}, {"x": -1.733, "y": -0.888, "cls": 0}, {"x": -2.275, "y": -1.64, "cls": 0}, {"x": 0.078, "y": 1.927, "cls": 1}, {"x": -1.853, "y": -0.677, "cls": 0}, {"x": -1.833, "y": -0.61, "cls": 0}, {"x": 2.031, "y": -1.421, "cls": 0}, {"x": 0.179, "y": 1.204, "cls": 1}, {"x": 0.983, "y": -2.58, "cls": 0}, {"x": 1.892, "y": 0.534, "cls": 0}, {"x": 2.578, "y": 0.141, "cls": 0}, {"x": 2.485, "y": 0.648, "cls": 0}, {"x": -2.313, "y": -0.978, "cls": 0}, {"x": 0.312, "y": 1.632, "cls": 1}, {"x": 0.081, "y": 1.485, "cls": 1}, {"x": -2.511, "y": -1.307, "cls": 0}, {"x": -2.279, "y": -1.099, "cls": 0}, {"x": -1.444, "y": -0.559, "cls": 0}, {"x": -1.585, "y": -0.751, "cls": 0}, {"x": -2.966, "y": -0.457, "cls": 0}, {"x": -1.756, "y": -0.782, "cls": 0}, {"x": 0.077, "y": 1.483, "cls": 1}, {"x": 0.093, "y": 1.474, "cls": 1}, {"x": 0.43, "y": 1.713, "cls": 1}, {"x": 1.212, "y": -2.301, "cls": 0}, {"x": -1.51, "y": -0.134, "cls": 0}, {"x": -1.234, "y": 1.839, "cls": 0}, {"x": 0.177, "y": 1.32, "cls": 1}, {"x": -1.665, "y": 1.062, "cls": 0}, {"x": 1.427, "y": -0.607, "cls": 0}, {"x": -1.591, "y": -0.625, "cls": 0}, {"x": -1.866, "y": -0.621, "cls": 0}, {"x": -1.881, "y": -0.864, "cls": 0}, {"x": 2.473, "y": -0.418, "cls": 0}, {"x": 1.747, "y": 0.415, "cls": 0}, {"x": 2.365, "y": -1.079, "cls": 0}, {"x": 1.317, "y": -2.254, "cls": 0}, {"x": 0.401, "y": 1.78, "cls": 1}, {"x": 1.826, "y": -0.726, "cls": 0}, {"x": 1.493, "y": -0.861, "cls": 0}, {"x": 1.822, "y": -0.313, "cls": 0}, {"x": 0.224, "y": 1.81, "cls": 1}, {"x": 0.069, "y": 1.88, "cls": 1}, {"x": 0.136, "y": 1.496, "cls": 1}, {"x": 0.204, "y": 1.503, "cls": 1}, {"x": -1.601, "y": -0.671, "cls": 0}, {"x": 1.649, "y": -0.291, "cls": 0}, {"x": -2.214, "y": -1.101, "cls": 0}, {"x": 0.148, "y": 1.664, "cls": 1}, {"x": -3.092, "y": -0.516, "cls": 0}, {"x": 1.866, "y": -0.72, "cls": 0}, {"x": -2.323, "y": -1.041, "cls": 0}, {"x": -2.678, "y": -1.352, "cls": 0}, {"x": -1.346, "y": 1.703, "cls": 0}, {"x": -1.674, "y": 1.32, "cls": 0}, {"x": 1.315, "y": -0.647, "cls": 0}, {"x": 0.17, "y": 1.212, "cls": 1}, {"x": 1.215, "y": -3.087, "cls": 0}, {"x": -2.098, "y": -1.215, "cls": 0}, {"x": -1.847, "y": -0.797, "cls": 0}, {"x": 2.018, "y": -1.944, "cls": 0}, {"x": 0.186, "y": 1.357, "cls": 1}, {"x": -2.174, "y": -1.092, "cls": 0}, {"x": 1.293, "y": -0.127, "cls": 0}, {"x": 1.845, "y": -1.13, "cls": 0}, {"x": 2.491, "y": -0.48, "cls": 0}, {"x": 0.189, "y": 1.256, "cls": 1}, {"x": 0.171, "y": 1.316, "cls": 1}, {"x": 0.186, "y": 1.63, "cls": 1}, {"x": 0.162, "y": 1.504, "cls": 1}], "space+moc": [{"x": 1.777, "y": -1.187, "cls": 0}, {"x": 0.957, "y": 1.585, "cls": 0}, {"x": -2.416, "y": 0.02, "cls": 1}, {"x": -2.434, "y": 0.06, "cls": 1}, {"x": 1.604, "y": -1.059, "cls": 0}, {"x": 1.079, "y": -1.004, "cls": 0}, {"x": 1.04, "y": -0.86, "cls": 0}, {"x": 0.904, "y": 1.066, "cls": 0}, {"x": 0.745, "y": 1.504, "cls": 0}, {"x": -2.58, "y": 0.059, "cls": 1}, {"x": -2.636, "y": 0.037, "cls": 1}, {"x": -2.783, "y": -0.091, "cls": 1}, {"x": -2.429, "y": 0.018, "cls": 1}, {"x": -2.5, "y": 0.009, "cls": 1}, {"x": -2.438, "y": 0.002, "cls": 1}, {"x": -2.673, "y": 0.007, "cls": 1}, {"x": 1.32, "y": -0.969, "cls": 0}, {"x": 0.46, "y": -1.022, "cls": 0}, {"x": 1.73, "y": -1.253, "cls": 0}, {"x": -2.51, "y": 0.029, "cls": 1}, {"x": 1.213, "y": -1.066, "cls": 0}, {"x": -2.452, "y": 0.041, "cls": 1}, {"x": -2.382, "y": 0.019, "cls": 1}, {"x": 1.153, "y": 1.434, "cls": 0}, {"x": -2.437, "y": 0.024, "cls": 1}, {"x": 0.646, "y": -0.824, "cls": 0}, {"x": 1.138, "y": 1.336, "cls": 0}, {"x": 1.192, "y": 1.448, "cls": 0}, {"x": -2.397, "y": 0.077, "cls": 1}, {"x": 1.604, "y": 1.165, "cls": 0}, {"x": 1.811, "y": 1.014, "cls": 0}, {"x": 0.8, "y": -0.749, "cls": 0}, {"x": 1.291, "y": -0.941, "cls": 0}, {"x": -2.768, "y": -0.117, "cls": 1}, {"x": 0.708, "y": -0.957, "cls": 0}, {"x": 1.357, "y": 1.336, "cls": 0}, {"x": 1.172, "y": -1.294, "cls": 0}, {"x": -2.597, "y": 0.002, "cls": 1}, {"x": 1.22, "y": -0.965, "cls": 0}, {"x": -2.607, "y": -0.074, "cls": 1}, {"x": 0.988, "y": 1.032, "cls": 0}, {"x": 1.38, "y": -1.02, "cls": 0}, {"x": 1.27, "y": 1.26, "cls": 0}, {"x": -0.184, "y": 1.26, "cls": 0}, {"x": 1.069, "y": -0.997, "cls": 0}, {"x": 0.907, "y": 0.947, "cls": 0}, {"x": 1.403, "y": 1.264, "cls": 0}, {"x": 1.461, "y": 1.184, "cls": 0}, {"x": 2.028, "y": 0.864, "cls": 0}, {"x": -2.61, "y": -0.077, "cls": 1}, {"x": -2.595, "y": 0.038, "cls": 1}, {"x": -2.615, "y": -0.09, "cls": 1}, {"x": 1.485, "y": -0.999, "cls": 0}, {"x": -2.656, "y": 0.01, "cls": 1}, {"x": -2.45, "y": 0.005, "cls": 1}, {"x": 1.057, "y": 1.121, "cls": 0}, {"x": -2.374, "y": 0.072, "cls": 1}, {"x": 1.62, "y": -1.161, "cls": 0}, {"x": -2.39, "y": 0.072, "cls": 1}, {"x": 1.376, "y": 1.399, "cls": 0}, {"x": 0.686, "y": -1.019, "cls": 0}, {"x": 0.983, "y": 1.037, "cls": 0}, {"x": 1.87, "y": 0.969, "cls": 0}, {"x": -2.554, "y": 0.048, "cls": 1}, {"x": 1.126, "y": -1.123, "cls": 0}, {"x": 1.103, "y": 1.515, "cls": 0}, {"x": 1.027, "y": -0.72, "cls": 0}, {"x": -2.676, "y": 0.028, "cls": 1}, {"x": 1.526, "y": -1.197, "cls": 0}, {"x": 1.373, "y": -1.51, "cls": 0}, {"x": 1.342, "y": -1.063, "cls": 0}, {"x": 1.296, "y": -0.994, "cls": 0}, {"x": 0.02, "y": 1.825, "cls": 0}, {"x": 0.715, "y": 1.249, "cls": 0}, {"x": 1.569, "y": -1.016, "cls": 0}, {"x": 1.102, "y": 1.467, "cls": 0}, {"x": 1.659, "y": 1.066, "cls": 0}, {"x": 1.296, "y": 1.439, "cls": 0}, {"x": 1.753, "y": -1.223, "cls": 0}, {"x": 1.133, "y": 1.284, "cls": 0}, {"x": -2.664, "y": -0.021, "cls": 1}, {"x": -2.573, "y": 0.059, "cls": 1}, {"x": 1.239, "y": 1.503, "cls": 0}, {"x": 1.406, "y": -1.105, "cls": 0}, {"x": 0.733, "y": 1.653, "cls": 0}, {"x": -2.614, "y": -0.07, "cls": 1}, {"x": -2.681, "y": 0.024, "cls": 1}, {"x": 1.032, "y": 1.488, "cls": 0}, {"x": 0.778, "y": -0.867, "cls": 0}, {"x": 1.014, "y": -1.293, "cls": 0}, {"x": 0.857, "y": 1.589, "cls": 0}, {"x": -0.032, "y": 1.789, "cls": 0}, {"x": 0.762, "y": 1.394, "cls": 0}, {"x": 1.435, "y": 1.403, "cls": 0}, {"x": 0.704, "y": 1.272, "cls": 0}, {"x": 1.863, "y": -1.355, "cls": 0}, {"x": -2.769, "y": -0.131, "cls": 1}, {"x": 1.134, "y": -1.465, "cls": 0}, {"x": 1.114, "y": 1.215, "cls": 0}, {"x": 1.575, "y": -1.138, "cls": 0}, {"x": 1.07, "y": 1.084, "cls": 0}, {"x": -2.549, "y": 0.02, "cls": 1}, {"x": 1.602, "y": -1.148, "cls": 0}, {"x": 0.909, "y": 0.949, "cls": 0}, {"x": -2.435, "y": 0.021, "cls": 1}, {"x": 1.176, "y": -1.225, "cls": 0}, {"x": -2.375, "y": 0.077, "cls": 1}, {"x": -2.579, "y": 0.028, "cls": 1}, {"x": 1.06, "y": -0.854, "cls": 0}, {"x": 1.601, "y": -1.159, "cls": 0}]}}, "montezumarevenge": {"name": "Montezuma\u2019s Revenge", "classes": ["Player", "Enemy"], "samples": [{"frame": "montezumarevenge_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.3476, 0.4429, 0.625, 0.675], [0.7905, 0.8524, 0.4125, 0.4625]], "gt_labels": [0, 1]}, {"frame": "montezumarevenge_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.5381, 0.6333, 0.6125, 0.6625], [0.7905, 0.8524, 0.375, 0.425]], "gt_labels": [0, 1]}], "predBoxes": {"space": [[[0.063, 0.5208, 0.043, 0.2802, 0.9998], [0.0751, 0.5051, 0.5395, 1.0, 0.9998]], [[0.0626, 0.5212, 0.043, 0.2804, 0.9998], [0.0796, 0.5013, 0.5382, 1.0, 0.9998]]], "space+m": [[[0.3462, 0.4457, 0.6202, 0.6848, 0.9998], [0.7924, 0.8646, 0.4031, 0.4744, 0.9951]], [[0.5633, 0.6401, 0.6075, 0.6722, 0.9997], [0.7927, 0.8615, 0.3636, 0.4333, 0.9997]]], "space+moc": [[[0.3451, 0.4448, 0.6187, 0.6837, 0.9998], [0.7895, 0.8614, 0.4048, 0.4734, 0.9985]], [[0.5645, 0.6388, 0.6069, 0.6724, 0.9997], [0.7911, 0.8596, 0.3655, 0.4331, 0.9997]]]}, "pca": {"space+m": [{"x": 1.56, "y": 0.615, "cls": 0}, {"x": 2.166, "y": -0.856, "cls": 0}, {"x": 2.35, "y": -0.939, "cls": 0}, {"x": 1.773, "y": 0.266, "cls": 0}, {"x": -1.863, "y": 1.786, "cls": 1}, {"x": 2.742, "y": 0.236, "cls": 0}, {"x": 0.787, "y": 0.545, "cls": 0}, {"x": 1.407, "y": 0.485, "cls": 0}, {"x": 1.544, "y": 0.798, "cls": 0}, {"x": 2.524, "y": -0.753, "cls": 0}, {"x": -1.569, "y": 2.402, "cls": 1}, {"x": 1.489, "y": -0.306, "cls": 0}, {"x": -1.85, "y": 2.038, "cls": 1}, {"x": -0.808, "y": 1.255, "cls": 1}, {"x": 1.609, "y": 0.489, "cls": 0}, {"x": 1.983, "y": -1.055, "cls": 0}, {"x": 1.685, "y": 0.886, "cls": 0}, {"x": -1.843, "y": 1.78, "cls": 1}, {"x": 2.7, "y": 0.55, "cls": 0}, {"x": 1.168, "y": 0.471, "cls": 0}, {"x": -1.878, "y": -1.93, "cls": 1}, {"x": -2.119, "y": -2.13, "cls": 1}, {"x": -2.351, "y": -0.217, "cls": 1}, {"x": 1.564, "y": 0.576, "cls": 0}, {"x": 1.347, "y": 1.179, "cls": 0}, {"x": 2.186, "y": 0.142, "cls": 0}, {"x": -2.005, "y": -0.098, "cls": 1}, {"x": -1.996, "y": -1.634, "cls": 1}, {"x": -1.5, "y": 2.707, "cls": 1}, {"x": 2.616, "y": -0.552, "cls": 0}, {"x": -1.753, "y": -2.415, "cls": 1}, {"x": 2.863, "y": -0.825, "cls": 0}, {"x": 1.28, "y": 0.605, "cls": 0}, {"x": 0.816, "y": 0.897, "cls": 0}, {"x": 2.571, "y": 0.697, "cls": 0}, {"x": 1.746, "y": -0.953, "cls": 0}, {"x": -1.599, "y": -2.34, "cls": 1}, {"x": -1.797, "y": 1.759, "cls": 1}, {"x": 2.267, "y": -1.088, "cls": 0}, {"x": 1.004, "y": 0.662, "cls": 0}, {"x": 2.399, "y": 0.188, "cls": 0}, {"x": -1.496, "y": -0.142, "cls": 1}, {"x": 1.778, "y": 0.121, "cls": 0}, {"x": -1.436, "y": 1.64, "cls": 1}, {"x": -2.243, "y": 1.901, "cls": 1}, {"x": -1.739, "y": 1.679, "cls": 1}, {"x": 1.176, "y": 0.832, "cls": 0}, {"x": 2.503, "y": -0.757, "cls": 0}, {"x": 2.386, "y": -0.663, "cls": 0}, {"x": -2.133, "y": -2.003, "cls": 1}, {"x": -1.096, "y": -0.083, "cls": 1}, {"x": -1.71, "y": -1.901, "cls": 1}, {"x": -2.27, "y": 1.866, "cls": 1}, {"x": 1.546, "y": 0.851, "cls": 0}, {"x": -1.6, "y": -2.344, "cls": 1}, {"x": -1.927, "y": -0.038, "cls": 1}, {"x": -1.61, "y": -1.729, "cls": 1}, {"x": -1.729, "y": -1.741, "cls": 1}, {"x": 2.323, "y": -0.358, "cls": 0}, {"x": 1.479, "y": -0.9, "cls": 0}, {"x": 2.684, "y": -0.715, "cls": 0}, {"x": -1.397, "y": -0.368, "cls": 1}, {"x": -1.524, "y": -0.386, "cls": 1}, {"x": 2.346, "y": 0.484, "cls": 0}, {"x": -1.922, "y": -0.042, "cls": 1}, {"x": 1.396, "y": -0.977, "cls": 0}, {"x": -1.381, "y": 1.555, "cls": 1}, {"x": -1.63, "y": -0.254, "cls": 1}, {"x": -1.99, "y": -0.101, "cls": 1}, {"x": 2.769, "y": 0.22, "cls": 0}, {"x": -1.92, "y": 2.051, "cls": 1}, {"x": -1.736, "y": -2.56, "cls": 1}, {"x": -1.298, "y": 1.8, "cls": 1}, {"x": 2.268, "y": 0.268, "cls": 0}, {"x": 1.854, "y": 0.682, "cls": 0}, {"x": -2.328, "y": 1.818, "cls": 1}, {"x": -2.329, "y": -0.216, "cls": 1}, {"x": -1.69, "y": -1.893, "cls": 1}, {"x": 1.721, "y": -0.898, "cls": 0}, {"x": 2.782, "y": -0.666, "cls": 0}, {"x": -1.519, "y": 1.735, "cls": 1}, {"x": -1.902, "y": 2.038, "cls": 1}, {"x": -1.511, "y": -0.145, "cls": 1}, {"x": -2.127, "y": -2.135, "cls": 1}, {"x": 1.347, "y": 1.179, "cls": 0}, {"x": 1.619, "y": -0.246, "cls": 0}, {"x": 1.807, "y": -1.066, "cls": 0}, {"x": 1.7, "y": -1.05, "cls": 0}, {"x": -1.682, "y": -2.334, "cls": 1}, {"x": -1.909, "y": 1.66, "cls": 1}, {"x": -0.641, "y": 1.358, "cls": 1}, {"x": 1.992, "y": -0.68, "cls": 0}, {"x": -2.122, "y": -2.129, "cls": 1}, {"x": -1.644, "y": -0.245, "cls": 1}, {"x": -1.509, "y": 2.748, "cls": 1}, {"x": -2.322, "y": -0.226, "cls": 1}, {"x": -1.831, "y": 1.747, "cls": 1}, {"x": 2.054, "y": 0.535, "cls": 0}, {"x": 2.485, "y": -0.68, "cls": 0}, {"x": -1.781, "y": 2.035, "cls": 1}, {"x": -1.4, "y": 1.557, "cls": 1}, {"x": -1.642, "y": -1.897, "cls": 1}, {"x": -1.68, "y": -1.901, "cls": 1}, {"x": 0.737, "y": 0.605, "cls": 0}, {"x": 1.396, "y": -0.686, "cls": 0}, {"x": 2.167, "y": 0.285, "cls": 0}, {"x": 1.619, "y": -0.246, "cls": 0}, {"x": -1.908, "y": -0.034, "cls": 1}, {"x": -1.542, "y": 2.408, "cls": 1}, {"x": -1.641, "y": -0.449, "cls": 1}], "space+moc": [{"x": 1.859, "y": 0.31, "cls": 0}, {"x": -2.008, "y": -0.161, "cls": 1}, {"x": -2.033, "y": 1.182, "cls": 1}, {"x": 2.48, "y": 0.191, "cls": 0}, {"x": -2.259, "y": 1.023, "cls": 1}, {"x": -2.132, "y": 1.67, "cls": 1}, {"x": 1.666, "y": 0.266, "cls": 0}, {"x": 2.081, "y": 0.283, "cls": 0}, {"x": 2.169, "y": 0.441, "cls": 0}, {"x": -2.141, "y": -0.018, "cls": 1}, {"x": 2.633, "y": 0.633, "cls": 0}, {"x": 2.168, "y": 0.443, "cls": 0}, {"x": 2.905, "y": 0.161, "cls": 0}, {"x": 2.3, "y": -0.912, "cls": 0}, {"x": 2.462, "y": -0.295, "cls": 0}, {"x": 2.474, "y": -0.531, "cls": 0}, {"x": -2.105, "y": -1.388, "cls": 1}, {"x": -2.183, "y": -1.49, "cls": 1}, {"x": -2.29, "y": -1.451, "cls": 1}, {"x": -2.197, "y": 1.148, "cls": 1}, {"x": 2.929, "y": -0.514, "cls": 0}, {"x": -2.293, "y": -1.318, "cls": 1}, {"x": 2.499, "y": 0.349, "cls": 0}, {"x": 1.744, "y": 0.552, "cls": 0}, {"x": 1.749, "y": 0.777, "cls": 0}, {"x": 2.657, "y": -0.446, "cls": 0}, {"x": -2.327, "y": 1.161, "cls": 1}, {"x": -2.345, "y": -0.907, "cls": 1}, {"x": 1.665, "y": -0.288, "cls": 0}, {"x": 2.723, "y": -0.46, "cls": 0}, {"x": 1.759, "y": 0.505, "cls": 0}, {"x": 2.973, "y": -0.61, "cls": 0}, {"x": 2.05, "y": 0.371, "cls": 0}, {"x": 1.937, "y": 0.449, "cls": 0}, {"x": 2.725, "y": 0.416, "cls": 0}, {"x": -2.133, "y": 1.69, "cls": 1}, {"x": -2.031, "y": -0.062, "cls": 1}, {"x": -2.302, "y": 1.141, "cls": 1}, {"x": 1.759, "y": 0.505, "cls": 0}, {"x": -2.126, "y": -1.515, "cls": 1}, {"x": 2.517, "y": 0.034, "cls": 0}, {"x": 1.814, "y": -0.447, "cls": 0}, {"x": 2.365, "y": 0.218, "cls": 0}, {"x": -2.074, "y": 0.019, "cls": 1}, {"x": -2.275, "y": 1.178, "cls": 1}, {"x": -2.164, "y": 1.03, "cls": 1}, {"x": 1.972, "y": 0.385, "cls": 0}, {"x": -2.027, "y": -1.362, "cls": 1}, {"x": 2.643, "y": -0.452, "cls": 0}, {"x": -2.344, "y": -1.202, "cls": 1}, {"x": -2.101, "y": -0.198, "cls": 1}, {"x": 2.483, "y": 0.161, "cls": 0}, {"x": 1.744, "y": 0.552, "cls": 0}, {"x": -2.164, "y": 1.119, "cls": 1}, {"x": -2.096, "y": -1.445, "cls": 1}, {"x": -2.125, "y": -1.48, "cls": 1}, {"x": -2.216, "y": -1.096, "cls": 1}, {"x": 1.853, "y": 0.327, "cls": 0}, {"x": 2.461, "y": -0.3, "cls": 0}, {"x": 2.406, "y": -0.396, "cls": 0}, {"x": -1.849, "y": 0.816, "cls": 1}, {"x": -2.052, "y": -0.039, "cls": 1}, {"x": -2.045, "y": -0.155, "cls": 1}, {"x": -2.073, "y": 0.022, "cls": 1}, {"x": -2.071, "y": 0.011, "cls": 1}, {"x": 2.367, "y": -0.527, "cls": 0}, {"x": -2.1, "y": -0.279, "cls": 1}, {"x": -2.135, "y": 0.882, "cls": 1}, {"x": 2.458, "y": 0.509, "cls": 0}, {"x": -2.349, "y": -0.006, "cls": 1}, {"x": 2.908, "y": 0.153, "cls": 0}, {"x": 1.787, "y": 0.308, "cls": 0}, {"x": -2.146, "y": 1.744, "cls": 1}, {"x": 2.547, "y": 0.199, "cls": 0}, {"x": 2.528, "y": 0.464, "cls": 0}, {"x": -2.299, "y": 1.182, "cls": 1}, {"x": -2.334, "y": -0.257, "cls": 1}, {"x": 1.708, "y": 0.564, "cls": 0}, {"x": 2.586, "y": -0.687, "cls": 0}, {"x": 2.433, "y": -0.33, "cls": 0}, {"x": -2.181, "y": 1.14, "cls": 1}, {"x": -2.214, "y": 1.379, "cls": 1}, {"x": -2.09, "y": -0.149, "cls": 1}, {"x": 2.054, "y": 0.187, "cls": 0}, {"x": 1.749, "y": 0.777, "cls": 0}, {"x": 1.418, "y": -0.278, "cls": 0}, {"x": 2.442, "y": -0.46, "cls": 0}, {"x": -2.378, "y": -1.202, "cls": 1}, {"x": -2.123, "y": -1.514, "cls": 1}, {"x": -2.334, "y": 0.981, "cls": 1}, {"x": 2.628, "y": -0.418, "cls": 0}, {"x": 2.023, "y": -0.504, "cls": 0}, {"x": -2.294, "y": -1.318, "cls": 1}, {"x": -2.095, "y": -0.274, "cls": 1}, {"x": -2.089, "y": 1.635, "cls": 1}, {"x": 2.645, "y": -0.453, "cls": 0}, {"x": 2.601, "y": 0.25, "cls": 0}, {"x": 2.658, "y": 0.367, "cls": 0}, {"x": -2.309, "y": 1.145, "cls": 1}, {"x": 2.762, "y": -0.295, "cls": 0}, {"x": -2.213, "y": 0.949, "cls": 1}, {"x": 2.052, "y": 0.314, "cls": 0}, {"x": 1.781, "y": 0.723, "cls": 0}, {"x": -2.127, "y": -1.788, "cls": 1}, {"x": -2.3, "y": 1.126, "cls": 1}, {"x": 2.46, "y": 0.118, "cls": 0}, {"x": 1.418, "y": -0.278, "cls": 0}, {"x": -2.073, "y": 0.021, "cls": 1}, {"x": -2.142, "y": 1.725, "cls": 1}, {"x": 2.601, "y": -0.08, "cls": 0}]}}, "mspacman": {"name": "Ms. Pacman", "classes": ["Pacman", "Ghost0", "Ghost1", "Ghost2", "Ghost3", "Fruit"], "samples": [{"frame": "mspacman_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.481, 0.5286, 0.4688, 0.525], [0.2524, 0.3, 0.4688, 0.525], [0.3524, 0.4, 0.4688, 0.525], [0.3524, 0.4, 0.4688, 0.525], [0.3524, 0.4, 0.4688, 0.525]], "gt_labels": [0, 1, 2, 3, 4]}, {"frame": "mspacman_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.481, 0.5286, 0.3562, 0.4125], [0.2524, 0.3, 0.3562, 0.4125], [0.3524, 0.4, 0.4688, 0.525], [0.3524, 0.4, 0.4688, 0.525], [0.3381, 0.3857, 0.4688, 0.525]], "gt_labels": [0, 1, 2, 3, 4]}], "predBoxes": {"space": [[], []], "space+m": [[[0.2416, 0.31, 0.4613, 0.5294, 0.9995], [0.3388, 0.4119, 0.4627, 0.5331, 0.9992], [0.4739, 0.5388, 0.4657, 0.5319, 0.9998]], [[0.2428, 0.3093, 0.3442, 0.4182, 0.9997], [0.3189, 0.3992, 0.4543, 0.5257, 0.9992], [0.3346, 0.4139, 0.464, 0.5426, 0.9649], [0.4747, 0.5384, 0.352, 0.4251, 0.9998]]], "space+moc": [[[0.2351, 0.3033, 0.457, 0.5293, 0.9997], [0.3496, 0.4263, 0.4649, 0.5298, 0.9994], [0.4666, 0.5335, 0.4615, 0.5318, 0.9997]], [[0.2392, 0.3067, 0.3438, 0.4192, 0.9997], [0.3428, 0.4225, 0.4656, 0.5375, 0.9949], [0.4707, 0.5359, 0.3469, 0.4236, 0.9998]]]}, "pca": {"space+m": [{"x": -0.149, "y": -1.018, "cls": 1}, {"x": 0.732, "y": -0.006, "cls": 1}, {"x": -0.461, "y": -2.066, "cls": 4}, {"x": 0.619, "y": -0.376, "cls": 2}, {"x": 1.414, "y": 1.507, "cls": 0}, {"x": -0.98, "y": 0.721, "cls": 0}, {"x": 0.424, "y": 2.504, "cls": 0}, {"x": 0.398, "y": -1.108, "cls": 1}, {"x": -0.764, "y": -1.239, "cls": 2}, {"x": 1.076, "y": 1.385, "cls": 1}, {"x": 0.989, "y": -0.992, "cls": 1}, {"x": -0.627, "y": 0.052, "cls": 1}, {"x": -3.079, "y": 1.143, "cls": 0}, {"x": -0.747, "y": 0.632, "cls": 0}, {"x": 0.006, "y": -1.825, "cls": 2}, {"x": 1.138, "y": -2.021, "cls": 2}, {"x": -0.913, "y": -2.117, "cls": 1}, {"x": -2.063, "y": -0.123, "cls": 2}, {"x": -0.132, "y": 1.22, "cls": 3}, {"x": -1.345, "y": 1.026, "cls": 4}, {"x": 0.877, "y": -0.486, "cls": 2}, {"x": -1.076, "y": 0.72, "cls": 1}, {"x": -1.82, "y": 1.941, "cls": 4}, {"x": -2.168, "y": 0.797, "cls": 4}, {"x": 0.755, "y": -0.276, "cls": 2}, {"x": 0.773, "y": 0.034, "cls": 1}, {"x": 1.096, "y": 0.298, "cls": 3}, {"x": 0.127, "y": -1.922, "cls": 0}, {"x": 0.14, "y": -0.608, "cls": 4}, {"x": 0.751, "y": -0.308, "cls": 2}, {"x": 1.088, "y": -1.327, "cls": 2}, {"x": -0.3, "y": 1.521, "cls": 4}, {"x": 0.701, "y": -0.598, "cls": 2}, {"x": 0.116, "y": -0.296, "cls": 0}, {"x": -1.075, "y": 0.787, "cls": 0}, {"x": 0.433, "y": 0.18, "cls": 2}, {"x": -0.926, "y": 0.484, "cls": 0}, {"x": -0.747, "y": 0.632, "cls": 0}, {"x": 1.599, "y": 0.796, "cls": 0}, {"x": 0.755, "y": -0.276, "cls": 2}, {"x": -0.133, "y": -1.152, "cls": 0}, {"x": -1.268, "y": 1.029, "cls": 4}, {"x": -0.506, "y": -0.264, "cls": 3}, {"x": 0.803, "y": 0.373, "cls": 3}, {"x": -1.179, "y": -2.601, "cls": 0}, {"x": 0.961, "y": 0.143, "cls": 1}, {"x": 0.183, "y": -0.793, "cls": 2}, {"x": 0.646, "y": 0.105, "cls": 1}, {"x": -0.99, "y": 1.121, "cls": 0}, {"x": 0.879, "y": -1.213, "cls": 2}, {"x": -0.739, "y": 1.975, "cls": 2}, {"x": -0.037, "y": -0.241, "cls": 0}, {"x": 2.302, "y": 1.066, "cls": 0}, {"x": -0.513, "y": 2.043, "cls": 0}, {"x": -0.22, "y": 0.795, "cls": 2}, {"x": -1.688, "y": 0.115, "cls": 0}, {"x": -0.967, "y": 0.312, "cls": 0}, {"x": 1.392, "y": 0.665, "cls": 0}, {"x": -0.183, "y": -0.642, "cls": 4}, {"x": 0.193, "y": -0.713, "cls": 2}, {"x": -0.967, "y": 0.312, "cls": 0}, {"x": 1.139, "y": -2.011, "cls": 2}, {"x": 0.922, "y": 1.695, "cls": 0}, {"x": 0.703, "y": -2.028, "cls": 2}, {"x": 1.138, "y": -2.021, "cls": 2}, {"x": -1.064, "y": -0.173, "cls": 3}, {"x": 1.207, "y": -0.72, "cls": 2}, {"x": -1.203, "y": 0.245, "cls": 0}, {"x": -0.847, "y": 1.658, "cls": 4}, {"x": 1.211, "y": 0.849, "cls": 1}, {"x": 0.169, "y": 3.042, "cls": 1}, {"x": 0.808, "y": -0.505, "cls": 2}, {"x": -2.876, "y": -1.687, "cls": 2}, {"x": -1.429, "y": 2.025, "cls": 1}, {"x": 1.138, "y": -2.021, "cls": 2}, {"x": 0.145, "y": -0.133, "cls": 0}, {"x": 0.517, "y": 2.357, "cls": 4}, {"x": -2.159, "y": -0.815, "cls": 1}, {"x": 1.076, "y": 1.385, "cls": 1}, {"x": 0.256, "y": 2.232, "cls": 4}, {"x": -0.215, "y": 0.94, "cls": 0}, {"x": -0.462, "y": 0.789, "cls": 1}, {"x": 0.961, "y": 0.143, "cls": 1}, {"x": 2.165, "y": 2.479, "cls": 0}, {"x": 0.178, "y": 0.084, "cls": 2}, {"x": -0.589, "y": 0.142, "cls": 0}, {"x": 0.371, "y": -1.798, "cls": 4}, {"x": 0.226, "y": -0.202, "cls": 0}, {"x": 0.226, "y": -0.202, "cls": 0}, {"x": 0.169, "y": 3.042, "cls": 1}, {"x": 0.879, "y": -1.213, "cls": 2}, {"x": 0.359, "y": 0.159, "cls": 2}, {"x": 0.851, "y": -2.006, "cls": 2}, {"x": -0.505, "y": -0.979, "cls": 1}, {"x": 0.686, "y": 0.562, "cls": 2}, {"x": -4.272, "y": -0.911, "cls": 3}, {"x": 1.256, "y": 0.197, "cls": 3}, {"x": 0.619, "y": -0.376, "cls": 2}, {"x": -2.656, "y": -0.355, "cls": 1}, {"x": 1.076, "y": 1.385, "cls": 1}, {"x": -0.841, "y": -0.972, "cls": 0}, {"x": -0.194, "y": -0.123, "cls": 2}, {"x": -1.82, "y": 0.218, "cls": 2}, {"x": 0.831, "y": -1.751, "cls": 2}, {"x": -0.081, "y": -0.293, "cls": 0}, {"x": 0.446, "y": -0.194, "cls": 0}, {"x": 0.219, "y": -0.191, "cls": 0}, {"x": -1.358, "y": 0.585, "cls": 0}, {"x": -1.51, "y": -1.667, "cls": 1}, {"x": 0.732, "y": -0.006, "cls": 1}], "space+moc": [{"x": 0.366, "y": -0.754, "cls": 1}, {"x": 1.571, "y": 0.103, "cls": 0}, {"x": 0.28, "y": 0.146, "cls": 1}, {"x": 1.605, "y": 0.495, "cls": 0}, {"x": 0.569, "y": -0.5, "cls": 0}, {"x": 1.649, "y": -0.069, "cls": 4}, {"x": -2.302, "y": 1.588, "cls": 0}, {"x": 1.747, "y": -1.116, "cls": 0}, {"x": 0.173, "y": 0.248, "cls": 0}, {"x": 0.485, "y": 0.355, "cls": 3}, {"x": 2.341, "y": 0.137, "cls": 4}, {"x": 0.358, "y": -0.669, "cls": 0}, {"x": 1.072, "y": 0.166, "cls": 4}, {"x": 2.122, "y": 0.023, "cls": 0}, {"x": 1.0, "y": 0.179, "cls": 4}, {"x": 1.605, "y": 0.495, "cls": 0}, {"x": 0.277, "y": 0.069, "cls": 3}, {"x": -0.385, "y": -0.334, "cls": 2}, {"x": 2.696, "y": -1.539, "cls": 0}, {"x": -0.586, "y": 0.348, "cls": 4}, {"x": -3.745, "y": 0.147, "cls": 2}, {"x": -1.727, "y": 0.056, "cls": 0}, {"x": -0.594, "y": 1.16, "cls": 4}, {"x": 0.42, "y": -0.289, "cls": 1}, {"x": 2.221, "y": -0.111, "cls": 0}, {"x": 2.221, "y": -0.111, "cls": 0}, {"x": -0.614, "y": -0.386, "cls": 3}, {"x": 1.689, "y": -0.387, "cls": 0}, {"x": 0.634, "y": -0.799, "cls": 0}, {"x": -3.845, "y": 0.186, "cls": 2}, {"x": 1.164, "y": 0.376, "cls": 0}, {"x": 1.975, "y": 2.309, "cls": 1}, {"x": 0.802, "y": -1.336, "cls": 3}, {"x": 0.18, "y": -0.355, "cls": 3}, {"x": -3.776, "y": 0.292, "cls": 2}, {"x": -0.573, "y": -1.884, "cls": 0}, {"x": -3.745, "y": 0.147, "cls": 2}, {"x": 2.033, "y": 0.025, "cls": 1}, {"x": 0.18, "y": -0.355, "cls": 3}, {"x": 2.002, "y": 0.072, "cls": 1}, {"x": 0.815, "y": -0.264, "cls": 0}, {"x": 0.512, "y": -0.99, "cls": 3}, {"x": -2.611, "y": -0.947, "cls": 2}, {"x": 0.371, "y": -0.831, "cls": 1}, {"x": 0.156, "y": -0.802, "cls": 0}, {"x": 1.282, "y": -0.233, "cls": 1}, {"x": -3.689, "y": 0.03, "cls": 2}, {"x": 2.203, "y": -0.091, "cls": 0}, {"x": 1.102, "y": 0.559, "cls": 3}, {"x": 2.064, "y": -0.137, "cls": 1}, {"x": 1.984, "y": -0.116, "cls": 0}, {"x": 0.475, "y": -1.194, "cls": 1}, {"x": -0.233, "y": 0.243, "cls": 2}, {"x": 1.436, "y": 0.653, "cls": 4}, {"x": -0.0, "y": 0.16, "cls": 1}, {"x": -2.739, "y": -0.068, "cls": 2}, {"x": 2.064, "y": -0.137, "cls": 1}, {"x": 1.473, "y": -0.043, "cls": 3}, {"x": 2.035, "y": 0.065, "cls": 1}, {"x": 2.075, "y": -0.298, "cls": 1}, {"x": 1.454, "y": -0.084, "cls": 0}, {"x": 1.518, "y": 0.361, "cls": 0}, {"x": -1.02, "y": 1.847, "cls": 1}, {"x": -2.933, "y": -0.974, "cls": 2}, {"x": -3.695, "y": -0.561, "cls": 2}, {"x": -1.901, "y": 0.462, "cls": 0}, {"x": -2.871, "y": -0.345, "cls": 2}, {"x": -3.34, "y": -0.783, "cls": 2}, {"x": -3.155, "y": -0.743, "cls": 2}, {"x": 0.56, "y": 1.178, "cls": 4}, {"x": 1.975, "y": 2.309, "cls": 1}, {"x": 1.454, "y": -0.084, "cls": 0}, {"x": 1.159, "y": 0.033, "cls": 1}, {"x": 1.453, "y": 0.928, "cls": 1}, {"x": 1.858, "y": 0.007, "cls": 0}, {"x": 2.023, "y": 0.067, "cls": 0}, {"x": -1.23, "y": 2.02, "cls": 0}, {"x": 1.518, "y": 0.361, "cls": 0}, {"x": -2.185, "y": -0.962, "cls": 4}, {"x": 0.812, "y": 1.831, "cls": 4}, {"x": 1.535, "y": 0.839, "cls": 4}, {"x": 0.194, "y": 0.514, "cls": 0}, {"x": 2.221, "y": -0.111, "cls": 0}, {"x": -0.903, "y": 1.71, "cls": 2}, {"x": 0.674, "y": 1.199, "cls": 2}, {"x": -3.727, "y": -0.774, "cls": 2}, {"x": 1.132, "y": 0.574, "cls": 3}, {"x": 2.062, "y": -0.16, "cls": 1}, {"x": 2.035, "y": 0.065, "cls": 1}, {"x": -3.932, "y": -0.082, "cls": 2}, {"x": -4.042, "y": -0.011, "cls": 2}, {"x": -3.921, "y": 0.273, "cls": 2}, {"x": 1.943, "y": 0.65, "cls": 4}, {"x": -2.991, "y": 0.506, "cls": 2}, {"x": -3.798, "y": 0.4, "cls": 2}, {"x": 2.141, "y": -0.004, "cls": 0}, {"x": 1.971, "y": -0.83, "cls": 3}, {"x": -0.838, "y": 0.472, "cls": 4}, {"x": -0.467, "y": -0.865, "cls": 0}, {"x": -2.185, "y": -0.962, "cls": 4}, {"x": 2.08, "y": 0.005, "cls": 1}, {"x": 1.938, "y": -1.477, "cls": 4}, {"x": 1.001, "y": -0.922, "cls": 0}, {"x": -3.315, "y": -1.105, "cls": 2}, {"x": 0.439, "y": -0.085, "cls": 4}, {"x": 2.002, "y": 0.05, "cls": 1}, {"x": -4.079, "y": -0.011, "cls": 2}, {"x": 2.058, "y": 0.059, "cls": 1}, {"x": -0.459, "y": -0.988, "cls": 1}, {"x": -3.728, "y": 0.182, "cls": 2}]}}, "phoenix": {"name": "Phoenix (Carnival eq.)", "classes": ["Player", "Enemy", "PlayerShot", "EnemyShot"], "samples": [{"frame": "phoenix_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.8238, 0.8714, 0.5625, 0.6062], [0.1571, 0.2, 0.1625, 0.2125], [0.1571, 0.2, 0.3125, 0.3625], [0.2429, 0.2857, 0.0812, 0.1312], [0.2429, 0.2857, 0.4, 0.45], [0.3286, 0.3714, 0.0812, 0.1312], [0.3286, 0.3714, 0.4, 0.45], [0.6571, 0.7, 0.3375, 0.3875], [0.7905, 0.8095, 0.5063, 0.5125], [0.6762, 0.6952, 0.4875, 0.4938]], "gt_labels": [0, 1, 1, 1, 1, 1, 1, 1, 3, 3]}, {"frame": "phoenix_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.8238, 0.8714, 0.4563, 0.5], [0.1571, 0.2, 0.1063, 0.1562], [0.1571, 0.2, 0.2562, 0.3063], [0.2429, 0.2857, 0.025, 0.075], [0.2429, 0.2857, 0.3438, 0.3938], [0.3286, 0.3714, 0.025, 0.075], [0.3286, 0.3714, 0.3438, 0.3938], [0.719, 0.7619, 0.3313, 0.3812]], "gt_labels": [0, 1, 1, 1, 1, 1, 1, 1]}], "predBoxes": {"space": [[], []], "space+m": [[[0.144, 0.2082, 0.1534, 0.2176, 0.9989], [0.1445, 0.2057, 0.3053, 0.3663, 0.9998], [0.2329, 0.2934, 0.0753, 0.1347, 0.9997], [0.2279, 0.2898, 0.3997, 0.4578, 0.9998], [0.3203, 0.3808, 0.0725, 0.1333, 0.9998], [0.3185, 0.3784, 0.3986, 0.4563, 0.9998], [0.6515, 0.7115, 0.3252, 0.3828, 0.9998], [0.7539, 0.819, 0.4898, 0.5494, 0.9997], [0.8129, 0.8811, 0.5566, 0.6188, 0.9998]], [[0.1416, 0.2043, 0.0941, 0.1614, 0.9998], [0.1445, 0.206, 0.2491, 0.3142, 0.9998], [0.2316, 0.2925, 0.0132, 0.0766, 0.9997], [0.2289, 0.295, 0.3328, 0.4028, 0.9968], [0.314, 0.3799, 0.012, 0.0777, 0.9997], [0.3154, 0.3809, 0.3368, 0.4029, 0.999], [0.7146, 0.7747, 0.3211, 0.378, 0.9998], [0.812, 0.8823, 0.4464, 0.506, 0.9998]]], "space+moc": [[[0.1426, 0.2063, 0.1542, 0.2177, 0.9989], [0.1446, 0.2061, 0.3048, 0.3658, 0.9998], [0.2325, 0.2929, 0.0749, 0.1319, 0.9998], [0.2297, 0.2921, 0.4008, 0.4555, 0.9998], [0.3194, 0.3808, 0.0722, 0.1324, 0.9998], [0.3176, 0.3782, 0.3992, 0.4549, 0.9998], [0.6523, 0.7125, 0.325, 0.3812, 0.9998], [0.7536, 0.8222, 0.488, 0.5482, 0.9996], [0.8117, 0.8797, 0.554, 0.616, 0.9998]], [[0.1404, 0.2034, 0.0938, 0.1615, 0.9998], [0.1439, 0.2063, 0.2478, 0.3136, 0.9998], [0.2318, 0.2975, 0.0131, 0.0758, 0.9997], [0.2303, 0.2968, 0.3346, 0.4008, 0.9984], [0.3135, 0.3793, 0.0103, 0.0767, 0.9996], [0.3147, 0.3803, 0.3357, 0.4011, 0.9991], [0.7155, 0.776, 0.3205, 0.3753, 0.9998], [0.8117, 0.8802, 0.4457, 0.5049, 0.9998]]]}, "pca": {"space+m": [{"x": -1.83, "y": 1.347, "cls": 0}, {"x": 1.069, "y": 0.117, "cls": 1}, {"x": 0.437, "y": -0.228, "cls": 1}, {"x": 0.671, "y": -0.138, "cls": 1}, {"x": 0.169, "y": -0.278, "cls": 1}, {"x": 0.717, "y": -0.573, "cls": 1}, {"x": -1.028, "y": 0.558, "cls": 1}, {"x": -1.765, "y": 1.657, "cls": 0}, {"x": -2.544, "y": -1.496, "cls": 3}, {"x": 0.524, "y": -0.062, "cls": 1}, {"x": -0.069, "y": 0.491, "cls": 1}, {"x": 0.629, "y": -0.575, "cls": 1}, {"x": -1.615, "y": 1.228, "cls": 1}, {"x": -0.302, "y": 0.525, "cls": 1}, {"x": 0.426, "y": 0.379, "cls": 1}, {"x": -2.753, "y": -0.659, "cls": 3}, {"x": 0.105, "y": -0.727, "cls": 1}, {"x": 0.254, "y": 0.518, "cls": 1}, {"x": 0.318, "y": 0.074, "cls": 1}, {"x": 0.524, "y": 0.243, "cls": 1}, {"x": 0.09, "y": -0.01, "cls": 1}, {"x": 0.578, "y": -0.075, "cls": 1}, {"x": -2.543, "y": -1.169, "cls": 3}, {"x": 0.44, "y": -0.553, "cls": 1}, {"x": 0.559, "y": -0.86, "cls": 1}, {"x": -2.715, "y": -0.635, "cls": 3}, {"x": 1.204, "y": -0.494, "cls": 1}, {"x": -0.264, "y": -0.336, "cls": 1}, {"x": -1.734, "y": 1.058, "cls": 0}, {"x": 0.299, "y": 0.388, "cls": 1}, {"x": -0.274, "y": -0.062, "cls": 1}, {"x": 0.533, "y": 0.403, "cls": 1}, {"x": 0.671, "y": 0.066, "cls": 1}, {"x": -1.705, "y": 1.49, "cls": 0}, {"x": 0.908, "y": -0.284, "cls": 1}, {"x": 0.184, "y": -0.39, "cls": 1}, {"x": 1.303, "y": -0.803, "cls": 1}, {"x": -1.117, "y": 1.337, "cls": 0}, {"x": -2.167, "y": -0.871, "cls": 3}, {"x": 0.581, "y": -0.482, "cls": 1}, {"x": -0.034, "y": -0.601, "cls": 1}, {"x": 1.317, "y": -0.634, "cls": 1}, {"x": 0.727, "y": -0.553, "cls": 1}, {"x": -1.578, "y": 0.922, "cls": 0}, {"x": -1.912, "y": -1.157, "cls": 3}, {"x": -0.216, "y": 1.109, "cls": 1}, {"x": 0.639, "y": 0.248, "cls": 1}, {"x": 1.078, "y": -0.551, "cls": 1}, {"x": -0.003, "y": 0.091, "cls": 1}, {"x": -0.668, "y": 0.995, "cls": 1}, {"x": 1.131, "y": -0.166, "cls": 1}, {"x": 0.998, "y": 0.605, "cls": 1}, {"x": -1.567, "y": 1.729, "cls": 0}, {"x": 1.348, "y": -0.454, "cls": 1}, {"x": -0.325, "y": -0.57, "cls": 1}, {"x": 1.204, "y": -0.487, "cls": 1}, {"x": 0.163, "y": 1.237, "cls": 1}, {"x": 1.114, "y": -0.369, "cls": 1}, {"x": -2.472, "y": -0.728, "cls": 3}, {"x": 1.432, "y": -0.451, "cls": 1}, {"x": -0.836, "y": 0.23, "cls": 1}, {"x": 0.545, "y": 0.001, "cls": 1}, {"x": 1.163, "y": -0.013, "cls": 1}, {"x": -2.385, "y": -0.614, "cls": 3}, {"x": -1.105, "y": 1.227, "cls": 0}, {"x": -1.273, "y": 1.036, "cls": 1}, {"x": 0.6, "y": -1.133, "cls": 1}, {"x": 0.553, "y": 0.603, "cls": 1}, {"x": 0.776, "y": 0.094, "cls": 1}, {"x": -0.158, "y": 1.152, "cls": 1}, {"x": -1.116, "y": 1.88, "cls": 0}, {"x": 0.007, "y": -0.526, "cls": 1}, {"x": 0.355, "y": -0.071, "cls": 1}, {"x": -1.254, "y": 1.351, "cls": 0}, {"x": 1.141, "y": 0.066, "cls": 1}, {"x": -1.648, "y": 2.208, "cls": 0}, {"x": -2.772, "y": -0.9, "cls": 3}, {"x": 0.768, "y": -0.267, "cls": 1}, {"x": 1.256, "y": 0.233, "cls": 1}, {"x": 0.433, "y": 0.387, "cls": 1}, {"x": -2.33, "y": -1.685, "cls": 3}, {"x": 0.835, "y": 0.3, "cls": 1}, {"x": 0.554, "y": 0.503, "cls": 1}, {"x": 0.117, "y": -0.418, "cls": 1}, {"x": 1.346, "y": -0.297, "cls": 1}, {"x": 0.608, "y": -0.524, "cls": 1}, {"x": 0.08, "y": 0.034, "cls": 1}, {"x": 0.408, "y": -0.634, "cls": 1}, {"x": 0.604, "y": 0.053, "cls": 1}, {"x": 0.08, "y": 0.419, "cls": 1}, {"x": 0.967, "y": 0.095, "cls": 1}, {"x": 1.082, "y": -0.498, "cls": 1}, {"x": 1.272, "y": -0.345, "cls": 1}, {"x": -1.075, "y": 1.255, "cls": 0}, {"x": 0.767, "y": -0.038, "cls": 1}, {"x": 0.45, "y": 0.062, "cls": 1}, {"x": 0.526, "y": -0.11, "cls": 1}, {"x": 0.138, "y": -0.066, "cls": 1}, {"x": 0.279, "y": -0.232, "cls": 1}, {"x": 0.355, "y": -0.827, "cls": 1}, {"x": -0.399, "y": -0.48, "cls": 1}, {"x": 0.632, "y": 0.542, "cls": 1}, {"x": 0.972, "y": -1.019, "cls": 1}, {"x": -0.006, "y": -0.36, "cls": 1}, {"x": -2.949, "y": -0.82, "cls": 3}, {"x": 1.185, "y": -0.051, "cls": 1}, {"x": -0.188, "y": 0.858, "cls": 1}, {"x": 0.442, "y": -0.811, "cls": 1}, {"x": -1.677, "y": 1.974, "cls": 0}, {"x": -0.002, "y": -0.06, "cls": 1}], "space+moc": [{"x": -1.587, "y": 1.864, "cls": 0}, {"x": 0.499, "y": 0.11, "cls": 1}, {"x": -1.475, "y": 1.951, "cls": 0}, {"x": 0.533, "y": 0.23, "cls": 1}, {"x": 0.405, "y": 0.247, "cls": 1}, {"x": -2.95, "y": -1.108, "cls": 3}, {"x": -0.124, "y": 0.603, "cls": 1}, {"x": -2.968, "y": -0.711, "cls": 3}, {"x": 0.599, "y": -0.17, "cls": 1}, {"x": 0.584, "y": -0.089, "cls": 1}, {"x": 0.925, "y": -0.895, "cls": 1}, {"x": -1.493, "y": 1.805, "cls": 0}, {"x": 0.534, "y": 0.255, "cls": 1}, {"x": 0.447, "y": 0.169, "cls": 1}, {"x": 0.21, "y": 0.297, "cls": 1}, {"x": 0.596, "y": -0.075, "cls": 1}, {"x": 0.722, "y": -0.285, "cls": 1}, {"x": 0.548, "y": -0.321, "cls": 1}, {"x": -0.034, "y": 0.015, "cls": 1}, {"x": 0.506, "y": 0.254, "cls": 1}, {"x": 0.324, "y": 0.401, "cls": 1}, {"x": 0.595, "y": -0.158, "cls": 1}, {"x": -2.824, "y": -0.891, "cls": 3}, {"x": 0.615, "y": 0.2, "cls": 1}, {"x": -1.487, "y": 2.033, "cls": 0}, {"x": 0.928, "y": -0.796, "cls": 1}, {"x": 0.798, "y": -0.347, "cls": 1}, {"x": 0.461, "y": -0.241, "cls": 1}, {"x": 0.591, "y": 0.168, "cls": 1}, {"x": 0.388, "y": 0.408, "cls": 1}, {"x": 0.582, "y": -0.302, "cls": 1}, {"x": 0.72, "y": -0.64, "cls": 1}, {"x": 0.856, "y": -0.933, "cls": 1}, {"x": -1.624, "y": 1.598, "cls": 0}, {"x": -2.865, "y": -0.759, "cls": 3}, {"x": 0.795, "y": -0.346, "cls": 1}, {"x": -1.832, "y": 1.108, "cls": 0}, {"x": -3.14, "y": -0.74, "cls": 3}, {"x": 0.686, "y": -0.101, "cls": 1}, {"x": 0.62, "y": -0.218, "cls": 1}, {"x": 0.575, "y": -0.455, "cls": 1}, {"x": 0.625, "y": 0.196, "cls": 1}, {"x": 0.62, "y": -0.298, "cls": 1}, {"x": 0.704, "y": -0.55, "cls": 1}, {"x": 0.571, "y": -0.22, "cls": 1}, {"x": 0.567, "y": -0.102, "cls": 1}, {"x": 0.083, "y": 0.5, "cls": 1}, {"x": 0.667, "y": 0.032, "cls": 1}, {"x": 0.3, "y": 0.428, "cls": 1}, {"x": 0.8, "y": -0.344, "cls": 1}, {"x": 0.786, "y": -0.78, "cls": 1}, {"x": -1.451, "y": 1.947, "cls": 0}, {"x": 0.409, "y": 0.298, "cls": 1}, {"x": 0.872, "y": -0.582, "cls": 1}, {"x": 0.509, "y": -0.401, "cls": 1}, {"x": 0.146, "y": 0.235, "cls": 1}, {"x": 0.467, "y": 0.259, "cls": 1}, {"x": 0.427, "y": -0.217, "cls": 1}, {"x": -2.759, "y": -0.584, "cls": 3}, {"x": 0.863, "y": -0.481, "cls": 1}, {"x": -2.882, "y": -0.611, "cls": 3}, {"x": 0.405, "y": 0.546, "cls": 1}, {"x": 0.794, "y": -0.509, "cls": 1}, {"x": 0.679, "y": -0.292, "cls": 1}, {"x": -1.228, "y": 1.529, "cls": 0}, {"x": 0.867, "y": -0.384, "cls": 1}, {"x": 0.423, "y": 0.242, "cls": 1}, {"x": 0.734, "y": -0.243, "cls": 1}, {"x": 0.503, "y": 0.439, "cls": 1}, {"x": -2.733, "y": -1.145, "cls": 3}, {"x": 0.767, "y": -0.403, "cls": 1}, {"x": -3.239, "y": -0.88, "cls": 3}, {"x": 0.371, "y": 0.835, "cls": 1}, {"x": 0.761, "y": -0.288, "cls": 1}, {"x": -0.594, "y": 1.509, "cls": 1}, {"x": -1.772, "y": 1.768, "cls": 0}, {"x": 0.249, "y": -0.273, "cls": 1}, {"x": 0.63, "y": 0.096, "cls": 1}, {"x": 0.651, "y": -0.533, "cls": 1}, {"x": 0.506, "y": -0.059, "cls": 1}, {"x": 0.45, "y": -0.121, "cls": 1}, {"x": 0.351, "y": 0.441, "cls": 1}, {"x": 0.704, "y": -0.383, "cls": 1}, {"x": 0.914, "y": -0.628, "cls": 1}, {"x": 0.905, "y": -0.789, "cls": 1}, {"x": 0.424, "y": 0.397, "cls": 1}, {"x": -0.113, "y": -0.258, "cls": 1}, {"x": 0.612, "y": -0.258, "cls": 1}, {"x": 0.849, "y": -0.478, "cls": 1}, {"x": -1.359, "y": 2.07, "cls": 0}, {"x": 0.657, "y": -0.057, "cls": 1}, {"x": 0.632, "y": -0.071, "cls": 1}, {"x": -3.179, "y": -0.879, "cls": 2}, {"x": 0.709, "y": -0.204, "cls": 1}, {"x": 0.8, "y": -0.504, "cls": 1}, {"x": 0.679, "y": 0.101, "cls": 1}, {"x": -1.229, "y": 1.499, "cls": 0}, {"x": -3.337, "y": -0.645, "cls": 2}, {"x": 0.709, "y": -0.285, "cls": 1}, {"x": 0.286, "y": -0.799, "cls": 1}, {"x": -2.955, "y": -1.148, "cls": 3}, {"x": 0.509, "y": -0.389, "cls": 1}, {"x": 0.558, "y": 0.042, "cls": 1}, {"x": 0.475, "y": -0.162, "cls": 1}, {"x": -2.981, "y": -1.492, "cls": 3}, {"x": 0.781, "y": -0.299, "cls": 1}, {"x": 0.461, "y": 0.055, "cls": 1}, {"x": -2.764, "y": -1.063, "cls": 3}, {"x": 0.57, "y": -0.118, "cls": 1}, {"x": 0.464, "y": 0.052, "cls": 1}]}}, "pong": {"name": "Pong", "classes": ["Player", "Enemy", "Ball"], "samples": [{"frame": "pong_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.5453, 0.6215, 0.875, 0.9], [0.5952, 0.6714, 0.1, 0.125], [0.6, 0.619, 0.5562, 0.5688]], "gt_labels": [0, 1, 2]}, {"frame": "pong_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.4531, 0.5293, 0.875, 0.9], [0.7857, 0.8619, 0.1, 0.125], [0.7905, 0.8095, 0.8062, 0.8188]], "gt_labels": [0, 1, 2]}], "predBoxes": {"space": [[], []], "space+m": [[[0.5741, 0.6359, 0.5401, 0.6004, 0.9977], [0.5473, 0.6325, 0.8631, 0.9244, 0.9997], [0.5902, 0.6738, 0.0867, 0.146, 0.9989]], [[0.45, 0.5354, 0.8606, 0.9235, 0.9991], [0.7631, 0.828, 0.787, 0.8484, 0.9957], [0.7858, 0.8656, 0.0855, 0.1465, 0.9995]]], "space+moc": [[[0.5622, 0.6241, 0.539, 0.5999, 0.9967], [0.549, 0.6326, 0.8641, 0.9293, 0.9987], [0.5879, 0.6737, 0.0937, 0.1569, 0.9955]], [[0.4471, 0.5347, 0.8599, 0.9277, 0.9947], [0.7516, 0.8157, 0.7862, 0.8495, 0.9942], [0.7834, 0.8623, 0.0945, 0.1563, 0.9978]]]}, "pca": {"space+m": [{"x": 1.463, "y": 1.168, "cls": 2}, {"x": -2.429, "y": -0.03, "cls": 1}, {"x": -2.56, "y": 0.562, "cls": 1}, {"x": 1.596, "y": 1.098, "cls": 2}, {"x": 1.811, "y": 1.272, "cls": 2}, {"x": 1.806, "y": 1.272, "cls": 2}, {"x": -2.412, "y": -0.027, "cls": 1}, {"x": -2.676, "y": 0.617, "cls": 1}, {"x": 1.864, "y": 1.296, "cls": 2}, {"x": 0.994, "y": 0.889, "cls": 2}, {"x": 1.943, "y": -1.614, "cls": 0}, {"x": 0.264, "y": 1.329, "cls": 2}, {"x": 1.184, "y": -0.076, "cls": 2}, {"x": -0.197, "y": 2.215, "cls": 2}, {"x": 1.808, "y": 1.261, "cls": 2}, {"x": 0.454, "y": -1.961, "cls": 0}, {"x": 1.452, "y": 1.793, "cls": 2}, {"x": 0.88, "y": -1.921, "cls": 0}, {"x": 0.908, "y": -2.314, "cls": 0}, {"x": 1.147, "y": -2.321, "cls": 0}, {"x": -1.977, "y": 0.53, "cls": 1}, {"x": 1.974, "y": 0.673, "cls": 0}, {"x": 0.704, "y": 0.985, "cls": 2}, {"x": 0.813, "y": -2.091, "cls": 0}, {"x": -2.432, "y": -0.024, "cls": 1}, {"x": -2.54, "y": 0.069, "cls": 1}, {"x": -2.107, "y": 0.371, "cls": 1}, {"x": -2.226, "y": 0.139, "cls": 1}, {"x": 1.862, "y": 1.278, "cls": 2}, {"x": -2.104, "y": -0.735, "cls": 1}, {"x": 2.013, "y": 0.709, "cls": 0}, {"x": -2.298, "y": 0.06, "cls": 1}, {"x": 1.032, "y": -2.01, "cls": 0}, {"x": 1.776, "y": 1.067, "cls": 0}, {"x": -2.403, "y": -0.039, "cls": 1}, {"x": -2.354, "y": 0.488, "cls": 1}, {"x": 1.823, "y": -1.924, "cls": 2}, {"x": -2.432, "y": -0.033, "cls": 1}, {"x": 0.752, "y": 1.217, "cls": 2}, {"x": 1.763, "y": 1.263, "cls": 2}, {"x": 1.73, "y": -1.732, "cls": 0}, {"x": -2.21, "y": 0.051, "cls": 1}, {"x": 1.119, "y": 1.51, "cls": 2}, {"x": 1.777, "y": 1.259, "cls": 2}, {"x": -2.465, "y": 0.084, "cls": 1}, {"x": 1.776, "y": 1.067, "cls": 0}, {"x": 0.846, "y": 1.22, "cls": 2}, {"x": 1.822, "y": 1.285, "cls": 2}, {"x": 0.458, "y": 0.41, "cls": 2}, {"x": 1.794, "y": 1.257, "cls": 2}, {"x": -2.422, "y": -0.024, "cls": 1}, {"x": 1.332, "y": -2.229, "cls": 0}, {"x": 1.273, "y": 1.067, "cls": 2}, {"x": 1.862, "y": 1.278, "cls": 2}, {"x": -0.468, "y": 2.132, "cls": 2}, {"x": -2.498, "y": 0.729, "cls": 1}, {"x": 1.977, "y": 0.618, "cls": 0}, {"x": 1.296, "y": 0.804, "cls": 2}, {"x": 0.242, "y": -1.947, "cls": 0}, {"x": -2.396, "y": 1.074, "cls": 1}, {"x": 1.99, "y": 0.62, "cls": 0}, {"x": 0.465, "y": -2.022, "cls": 0}, {"x": 0.729, "y": 1.449, "cls": 2}, {"x": 1.831, "y": -1.411, "cls": 0}, {"x": -2.443, "y": 0.16, "cls": 1}, {"x": -2.465, "y": 0.023, "cls": 1}, {"x": 0.774, "y": 1.072, "cls": 2}, {"x": 2.067, "y": -1.031, "cls": 0}, {"x": 1.154, "y": 1.535, "cls": 2}, {"x": 1.979, "y": 0.622, "cls": 0}, {"x": -2.253, "y": 0.134, "cls": 1}, {"x": 1.498, "y": 0.861, "cls": 2}, {"x": 1.281, "y": -1.861, "cls": 0}, {"x": 1.184, "y": -1.982, "cls": 0}, {"x": 2.185, "y": -0.289, "cls": 0}, {"x": -2.373, "y": 0.093, "cls": 1}, {"x": 1.032, "y": 1.405, "cls": 2}, {"x": -2.298, "y": 0.054, "cls": 1}, {"x": 0.73, "y": -2.132, "cls": 0}, {"x": 0.486, "y": -2.123, "cls": 0}, {"x": -2.236, "y": -0.027, "cls": 1}, {"x": 1.13, "y": -2.161, "cls": 0}, {"x": -2.413, "y": -0.039, "cls": 1}, {"x": 1.2, "y": 1.731, "cls": 2}, {"x": -2.42, "y": -0.025, "cls": 1}, {"x": 1.831, "y": -1.411, "cls": 0}, {"x": 1.801, "y": 1.274, "cls": 2}, {"x": 1.549, "y": 1.632, "cls": 2}, {"x": 0.877, "y": -2.116, "cls": 0}, {"x": 1.115, "y": 1.248, "cls": 2}, {"x": -2.323, "y": 0.05, "cls": 1}, {"x": -2.181, "y": 0.037, "cls": 1}, {"x": 0.733, "y": -2.085, "cls": 0}, {"x": -2.414, "y": -0.038, "cls": 1}, {"x": -2.405, "y": 0.061, "cls": 1}, {"x": 0.972, "y": 0.892, "cls": 2}, {"x": -2.459, "y": 0.286, "cls": 1}, {"x": 0.891, "y": -2.126, "cls": 0}, {"x": 2.011, "y": 0.704, "cls": 0}, {"x": 0.499, "y": -2.017, "cls": 0}, {"x": 1.01, "y": 1.233, "cls": 2}, {"x": -2.284, "y": 0.87, "cls": 1}, {"x": 1.982, "y": 0.625, "cls": 0}, {"x": 1.131, "y": -2.076, "cls": 0}, {"x": -2.265, "y": 0.025, "cls": 1}, {"x": -2.375, "y": 0.647, "cls": 1}, {"x": 1.773, "y": 1.261, "cls": 2}, {"x": 1.241, "y": -2.142, "cls": 0}, {"x": 1.848, "y": -0.523, "cls": 0}, {"x": 0.729, "y": -2.174, "cls": 0}], "space+moc": [{"x": 1.579, "y": -2.04, "cls": 0}, {"x": 1.888, "y": 1.562, "cls": 2}, {"x": -2.862, "y": -0.221, "cls": 1}, {"x": -3.149, "y": -0.043, "cls": 1}, {"x": 1.904, "y": 1.622, "cls": 2}, {"x": -3.157, "y": -0.043, "cls": 1}, {"x": 1.539, "y": -2.236, "cls": 0}, {"x": -2.31, "y": -0.688, "cls": 1}, {"x": 1.229, "y": 0.87, "cls": 0}, {"x": 1.674, "y": 1.553, "cls": 2}, {"x": 1.893, "y": 1.594, "cls": 2}, {"x": 1.042, "y": 1.243, "cls": 2}, {"x": 1.856, "y": -2.033, "cls": 0}, {"x": -2.9, "y": -0.301, "cls": 1}, {"x": 2.18, "y": -1.658, "cls": 0}, {"x": 1.381, "y": -2.234, "cls": 0}, {"x": 2.248, "y": 0.401, "cls": 0}, {"x": -2.922, "y": -0.284, "cls": 1}, {"x": -2.823, "y": -0.001, "cls": 1}, {"x": -2.66, "y": 0.035, "cls": 1}, {"x": -0.986, "y": -0.322, "cls": 1}, {"x": 1.571, "y": 0.641, "cls": 0}, {"x": 1.4, "y": 1.272, "cls": 2}, {"x": -2.638, "y": 0.022, "cls": 1}, {"x": 1.89, "y": 1.414, "cls": 2}, {"x": 0.821, "y": 1.415, "cls": 2}, {"x": 1.869, "y": -2.019, "cls": 0}, {"x": 1.999, "y": -1.423, "cls": 0}, {"x": -3.213, "y": 0.121, "cls": 1}, {"x": -3.034, "y": 0.148, "cls": 1}, {"x": -2.477, "y": -0.644, "cls": 1}, {"x": -2.908, "y": -0.027, "cls": 1}, {"x": 1.893, "y": 1.524, "cls": 2}, {"x": 1.174, "y": 2.219, "cls": 2}, {"x": 1.785, "y": -1.923, "cls": 0}, {"x": -3.158, "y": -0.041, "cls": 1}, {"x": 3.137, "y": -0.774, "cls": 2}, {"x": -3.169, "y": -0.021, "cls": 1}, {"x": 1.153, "y": -2.217, "cls": 0}, {"x": 1.849, "y": 1.356, "cls": 2}, {"x": -2.857, "y": 0.085, "cls": 1}, {"x": -2.695, "y": 0.049, "cls": 1}, {"x": 2.89, "y": 0.03, "cls": 0}, {"x": -3.158, "y": -0.04, "cls": 1}, {"x": 1.288, "y": 1.752, "cls": 2}, {"x": -3.205, "y": 0.089, "cls": 1}, {"x": -3.108, "y": 0.01, "cls": 1}, {"x": -3.138, "y": -0.05, "cls": 1}, {"x": 2.144, "y": 0.158, "cls": 0}, {"x": 1.884, "y": 1.417, "cls": 2}, {"x": 1.111, "y": -2.231, "cls": 0}, {"x": -3.102, "y": -0.075, "cls": 1}, {"x": 2.167, "y": -1.787, "cls": 0}, {"x": -3.213, "y": 0.121, "cls": 1}, {"x": 1.55, "y": -2.01, "cls": 0}, {"x": 1.172, "y": 1.944, "cls": 2}, {"x": 0.562, "y": 1.281, "cls": 2}, {"x": 1.601, "y": -2.203, "cls": 0}, {"x": 1.269, "y": 1.829, "cls": 2}, {"x": -2.89, "y": 0.659, "cls": 1}, {"x": 2.26, "y": 0.402, "cls": 0}, {"x": -3.21, "y": 0.112, "cls": 1}, {"x": -2.942, "y": -0.152, "cls": 1}, {"x": 1.978, "y": -1.909, "cls": 0}, {"x": 1.897, "y": 1.613, "cls": 2}, {"x": 1.901, "y": 1.645, "cls": 2}, {"x": 1.272, "y": 0.873, "cls": 0}, {"x": 1.461, "y": 1.066, "cls": 2}, {"x": -3.157, "y": 0.148, "cls": 1}, {"x": 1.601, "y": -1.984, "cls": 0}, {"x": 1.36, "y": 1.346, "cls": 2}, {"x": -3.155, "y": -0.005, "cls": 1}, {"x": -3.015, "y": 0.701, "cls": 1}, {"x": -3.015, "y": -0.261, "cls": 1}, {"x": 1.899, "y": 1.541, "cls": 2}, {"x": -3.164, "y": 0.065, "cls": 1}, {"x": 2.161, "y": -1.565, "cls": 0}, {"x": -3.026, "y": 0.064, "cls": 1}, {"x": 1.528, "y": -2.242, "cls": 0}, {"x": 1.099, "y": -2.331, "cls": 0}, {"x": -2.919, "y": -0.001, "cls": 1}, {"x": 1.295, "y": 1.459, "cls": 2}, {"x": 1.009, "y": -2.209, "cls": 0}, {"x": 1.024, "y": 1.474, "cls": 2}, {"x": 0.797, "y": 2.37, "cls": 2}, {"x": 2.31, "y": -0.444, "cls": 0}, {"x": 1.884, "y": 1.502, "cls": 2}, {"x": 1.063, "y": 2.194, "cls": 2}, {"x": -3.16, "y": -0.0, "cls": 1}, {"x": 1.71, "y": 0.976, "cls": 2}, {"x": -3.067, "y": -0.119, "cls": 1}, {"x": 2.521, "y": -1.119, "cls": 0}, {"x": 1.415, "y": 1.965, "cls": 2}, {"x": 1.046, "y": -2.191, "cls": 0}, {"x": 1.369, "y": 1.223, "cls": 2}, {"x": 1.683, "y": 1.554, "cls": 2}, {"x": 1.36, "y": 1.805, "cls": 2}, {"x": 1.192, "y": -2.199, "cls": 0}, {"x": 1.351, "y": 1.812, "cls": 2}, {"x": 1.768, "y": 1.654, "cls": 2}, {"x": -2.709, "y": -0.133, "cls": 1}, {"x": -3.135, "y": 0.029, "cls": 1}, {"x": 2.249, "y": 0.393, "cls": 0}, {"x": 1.667, "y": -2.024, "cls": 0}, {"x": -3.186, "y": 0.061, "cls": 1}, {"x": 1.143, "y": -2.31, "cls": 0}, {"x": -3.147, "y": -0.014, "cls": 1}, {"x": 2.179, "y": -1.81, "cls": 0}, {"x": 1.699, "y": 1.867, "cls": 2}, {"x": 1.845, "y": 1.324, "cls": 2}]}}, "riverraid": {"name": "Riverraid", "classes": ["Player", "Enemy", "FuelTank", "Building", "Shot"], "samples": [{"frame": "riverraid_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.7381, 0.8048, 0.5063, 0.5375], [0.3476, 0.3857, 0.6313, 0.7312], [0.0, 0.0476, 0.3187, 0.3625], [0.4476, 0.5381, 0.0125, 0.1125], [0.2048, 0.2952, 0.8875, 0.9875], [0.0381, 0.1286, 0.8875, 0.9875], [0.5238, 0.5619, 0.5312, 0.5375]], "gt_labels": [0, 1, 2, 3, 3, 3, 4]}, {"frame": "riverraid_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.7381, 0.8, 0.575, 0.6187], [0.5, 0.5381, 0.6375, 0.7375], [0.0857, 0.2, 0.3187, 0.3625], [0.6, 0.6905, 0.0125, 0.1125], [0.3571, 0.4476, 0.8875, 0.9875], [0.1905, 0.281, 0.8875, 0.9875], [0.0619, 0.1524, 0.0125, 0.1125], [0.6429, 0.681, 0.5938, 0.6]], "gt_labels": [0, 1, 2, 3, 3, 3, 3, 4]}], "predBoxes": {"space": [[[0.0, 0.1292, 0.0, 0.2094, 0.9998], [0.0, 0.1263, 0.805, 0.9885, 0.9998], [0.0449, 0.2083, 0.0011, 0.1728, 0.9998], [0.061, 0.2277, 0.8216, 0.9725, 0.9998], [0.0884, 0.2561, 0.0, 0.1702, 0.9995], [0.1404, 0.2749, 0.8278, 0.9269, 0.9946], [0.1564, 0.312, 0.0, 0.1717, 0.9995], [0.2047, 0.3288, 0.8186, 0.9242, 0.9888], [0.2271, 0.398, 0.0, 0.1763, 0.9997], [0.2682, 0.3996, 0.8301, 0.9361, 0.9995], [0.3053, 0.4482, 0.0, 0.1677, 0.999], [0.3325, 0.4598, 0.8281, 0.9448, 0.9997], [0.3889, 0.5311, 0.8242, 0.958, 0.9997], [0.4169, 0.5532, 0.0145, 0.1441, 0.9338], [0.4749, 0.6097, 0.0, 0.1978, 0.9998], [0.5221, 0.6368, 0.743, 0.8885, 0.9982], [0.5654, 0.7279, 0.0, 0.2633, 0.9998], [0.5625, 0.7809, 0.7138, 0.9588, 0.9998], [0.7122, 0.8239, 0.0, 0.232, 0.9998], [0.7065, 0.8226, 0.757, 0.8972, 0.9995]], [[0.0, 0.0976, 0.0, 0.1732, 0.9991], [0.0, 0.1151, 0.818, 0.9753, 0.9997], [0.0175, 0.1721, 0.0, 0.211, 0.9998], [0.0661, 0.1793, 0.8176, 0.9441, 0.9847], [0.0942, 0.2568, 0.0, 0.197, 0.9998], [0.0877, 0.2293, 0.7765, 0.9576, 0.9968], [0.1828, 0.3215, 0.0, 0.1789, 0.9997], [0.1698, 0.325, 0.809, 0.9645, 0.9997], [0.2285, 0.374, 0.0, 0.1717, 0.9995], [0.2668, 0.4047, 0.8322, 0.9384, 0.9997], [0.2861, 0.4348, 0.0, 0.1708, 0.9995], [0.3348, 0.4529, 0.8232, 0.9333, 0.9989], [0.3478, 0.4988, 0.0, 0.1716, 0.9996], [0.3908, 0.5229, 0.8247, 0.9403, 0.9993], [0.4172, 0.5791, 0.0, 0.1782, 0.9997], [0.4562, 0.5844, 0.8233, 0.9523, 0.9997], [0.4868, 0.6245, 0.0027, 0.1587, 0.9935], [0.5179, 0.6508, 0.8223, 0.9602, 0.9998], [0.578, 0.7207, 0.8312, 0.955, 0.9989], [0.5734, 0.7297, 0.0089, 0.1599, 0.9987], [0.6799, 0.8233, 0.0, 0.258, 0.9998], [0.6775, 0.7968, 0.7498, 0.9138, 0.8909]]], "space+m": [[[0.0, 0.0738, 0.294, 0.3624, 0.9997], [0.0306, 0.1209, 0.8847, 0.9856, 0.9993], [0.2033, 0.2944, 0.8898, 0.9852, 0.8907], [0.2018, 0.2872, 0.8935, 0.9801, 0.9818], [0.326, 0.4083, 0.6614, 0.7442, 0.9871], [0.4392, 0.5313, 0.0034, 0.1056, 0.9995], [0.4993, 0.5785, 0.4899, 0.5708, 0.9927], [0.7176, 0.7825, 0.4927, 0.548, 0.9994]], [[0.0603, 0.1503, 0.0035, 0.1081, 0.9994], [0.1104, 0.2196, 0.3168, 0.3843, 0.6365], [0.188, 0.2763, 0.8908, 0.9854, 0.9996], [0.3509, 0.439, 0.8911, 0.9817, 0.9987], [0.4865, 0.574, 0.656, 0.7422, 0.9831], [0.5936, 0.6862, 0.0, 0.104, 0.9995], [0.6231, 0.6956, 0.5481, 0.619, 0.992], [0.719, 0.7844, 0.5753, 0.6296, 0.9994]]], "space+moc": [[[0.0, 0.0668, 0.297, 0.3592, 0.9997], [0.0352, 0.1267, 0.89, 0.9873, 0.9991], [0.2041, 0.2964, 0.8911, 0.9889, 0.9527], [0.2027, 0.2895, 0.8927, 0.9822, 0.9475], [0.3306, 0.4123, 0.66, 0.7459, 0.9961], [0.4429, 0.5323, 0.0041, 0.1046, 0.9996], [0.5033, 0.5804, 0.4885, 0.5702, 0.9952], [0.7186, 0.7844, 0.4903, 0.5488, 0.9996]], [[0.0614, 0.15, 0.004, 0.1061, 0.9996], [0.1084, 0.2192, 0.3189, 0.3849, 0.9383], [0.1883, 0.2776, 0.8945, 0.987, 0.9996], [0.3512, 0.4407, 0.8923, 0.984, 0.9986], [0.4892, 0.5807, 0.6318, 0.72, 0.5326], [0.4896, 0.5768, 0.6571, 0.7435, 0.9911], [0.5964, 0.6892, 0.0028, 0.1055, 0.9995], [0.6242, 0.6974, 0.5494, 0.6232, 0.9952], [0.7193, 0.786, 0.5744, 0.631, 0.9996]]]}, "pca": {"space": [{"x": -1.427, "y": 0.645, "cls": 3}, {"x": 1.439, "y": -0.171, "cls": 3}, {"x": 0.944, "y": -1.798, "cls": 3}, {"x": -2.235, "y": 0.166, "cls": 3}, {"x": -0.156, "y": -1.684, "cls": 3}, {"x": 0.716, "y": -1.427, "cls": 3}, {"x": -2.898, "y": 0.135, "cls": 3}, {"x": 2.356, "y": 0.804, "cls": 1}, {"x": -0.948, "y": 0.985, "cls": 3}, {"x": -0.852, "y": 1.15, "cls": 3}, {"x": 0.531, "y": 0.362, "cls": 3}, {"x": 1.68, "y": 2.37, "cls": 3}, {"x": 0.432, "y": 0.026, "cls": 3}, {"x": 1.323, "y": -0.463, "cls": 3}, {"x": 1.013, "y": 0.479, "cls": 3}, {"x": 0.643, "y": -0.392, "cls": 3}, {"x": 0.716, "y": -1.427, "cls": 3}, {"x": 0.544, "y": 0.953, "cls": 3}, {"x": 0.267, "y": -0.476, "cls": 3}, {"x": 0.225, "y": 1.741, "cls": 3}, {"x": 0.424, "y": -0.744, "cls": 3}, {"x": 1.117, "y": 3.23, "cls": 3}, {"x": 0.225, "y": 1.741, "cls": 3}, {"x": -1.962, "y": 0.5, "cls": 3}, {"x": 0.997, "y": -1.233, "cls": 3}, {"x": -0.465, "y": -0.685, "cls": 3}, {"x": 0.716, "y": -1.427, "cls": 3}, {"x": -0.802, "y": 0.043, "cls": 3}, {"x": 0.755, "y": -0.528, "cls": 3}, {"x": 0.924, "y": 3.024, "cls": 3}, {"x": 0.289, "y": 0.002, "cls": 3}, {"x": 1.193, "y": -1.406, "cls": 3}, {"x": -2.71, "y": 0.06, "cls": 3}, {"x": 1.228, "y": -1.734, "cls": 3}, {"x": 0.976, "y": 2.525, "cls": 3}, {"x": 0.694, "y": -0.658, "cls": 3}, {"x": 2.247, "y": 0.904, "cls": 1}, {"x": -1.226, "y": 0.122, "cls": 3}, {"x": 0.803, "y": 1.382, "cls": 3}, {"x": 0.786, "y": -0.389, "cls": 3}, {"x": 0.827, "y": -2.161, "cls": 3}, {"x": 0.225, "y": 1.741, "cls": 3}, {"x": 0.965, "y": -1.923, "cls": 3}, {"x": 0.863, "y": -0.478, "cls": 3}, {"x": -2.361, "y": -0.115, "cls": 3}, {"x": 1.337, "y": 2.906, "cls": 3}, {"x": -1.753, "y": 0.063, "cls": 3}, {"x": 1.358, "y": -0.383, "cls": 3}, {"x": 0.267, "y": -0.476, "cls": 3}, {"x": 1.019, "y": 0.325, "cls": 3}, {"x": 0.796, "y": 0.177, "cls": 3}, {"x": 0.225, "y": 1.741, "cls": 3}, {"x": -2.849, "y": -0.105, "cls": 3}, {"x": 0.703, "y": -0.232, "cls": 3}, {"x": -0.12, "y": 0.294, "cls": 1}, {"x": 0.54, "y": 0.062, "cls": 3}, {"x": 1.227, "y": 1.655, "cls": 3}, {"x": 0.695, "y": -0.658, "cls": 3}, {"x": -0.265, "y": 0.242, "cls": 3}, {"x": 0.927, "y": 0.328, "cls": 3}, {"x": 0.818, "y": -0.373, "cls": 3}, {"x": -0.802, "y": 0.043, "cls": 3}, {"x": 1.056, "y": 2.222, "cls": 1}, {"x": 0.214, "y": -0.646, "cls": 3}, {"x": -2.177, "y": 0.549, "cls": 3}, {"x": -2.339, "y": -0.225, "cls": 3}, {"x": 0.929, "y": -0.274, "cls": 1}, {"x": 0.741, "y": -0.457, "cls": 3}, {"x": 1.386, "y": -0.455, "cls": 3}, {"x": -0.259, "y": -1.633, "cls": 3}, {"x": -1.549, "y": 1.291, "cls": 3}, {"x": 0.372, "y": -1.313, "cls": 3}, {"x": 0.134, "y": 1.336, "cls": 3}, {"x": 1.261, "y": -0.28, "cls": 3}, {"x": -1.866, "y": 0.245, "cls": 3}, {"x": 0.69, "y": -0.192, "cls": 3}, {"x": -0.89, "y": 0.119, "cls": 1}, {"x": 0.225, "y": 1.741, "cls": 3}, {"x": 1.429, "y": -1.772, "cls": 4}, {"x": -2.395, "y": 0.472, "cls": 3}, {"x": 0.915, "y": 1.383, "cls": 3}, {"x": -0.491, "y": -1.502, "cls": 3}, {"x": 2.307, "y": 0.606, "cls": 1}, {"x": -2.739, "y": 0.526, "cls": 3}, {"x": 1.294, "y": 0.105, "cls": 3}, {"x": 1.117, "y": 3.23, "cls": 3}, {"x": 1.561, "y": 1.6, "cls": 3}, {"x": 2.073, "y": 0.974, "cls": 1}, {"x": 0.663, "y": 0.071, "cls": 1}, {"x": 0.731, "y": -1.21, "cls": 3}, {"x": 1.27, "y": -0.427, "cls": 3}, {"x": 1.019, "y": 0.325, "cls": 3}, {"x": 0.88, "y": 0.373, "cls": 3}, {"x": -0.802, "y": 0.043, "cls": 3}, {"x": -1.226, "y": 0.122, "cls": 3}, {"x": 2.061, "y": 0.819, "cls": 1}, {"x": -2.197, "y": -0.34, "cls": 3}, {"x": 0.877, "y": 1.406, "cls": 1}, {"x": 1.056, "y": 2.222, "cls": 1}, {"x": 0.728, "y": 1.418, "cls": 3}, {"x": 0.079, "y": -0.257, "cls": 3}, {"x": 0.21, "y": 0.182, "cls": 3}, {"x": -2.361, "y": -0.115, "cls": 3}, {"x": 0.993, "y": -1.633, "cls": 3}, {"x": 0.271, "y": -1.482, "cls": 3}, {"x": -1.632, "y": -0.128, "cls": 3}, {"x": 1.117, "y": 3.23, "cls": 3}, {"x": -3.017, "y": 0.461, "cls": 3}, {"x": 1.386, "y": -0.455, "cls": 3}, {"x": 1.284, "y": -0.533, "cls": 3}], "space+m": [{"x": -1.423, "y": -0.491, "cls": 2}, {"x": 0.04, "y": -0.419, "cls": 2}, {"x": -0.961, "y": 2.212, "cls": 0}, {"x": -1.183, "y": 2.05, "cls": 0}, {"x": 1.31, "y": -1.889, "cls": 3}, {"x": 2.411, "y": -0.384, "cls": 3}, {"x": 1.523, "y": -1.8, "cls": 3}, {"x": 2.173, "y": -1.625, "cls": 3}, {"x": -0.851, "y": 2.387, "cls": 0}, {"x": -0.897, "y": 2.353, "cls": 0}, {"x": 2.75, "y": 0.536, "cls": 3}, {"x": -1.238, "y": -0.47, "cls": 4}, {"x": 2.126, "y": -1.856, "cls": 3}, {"x": -0.034, "y": -0.73, "cls": 2}, {"x": 2.279, "y": -0.571, "cls": 3}, {"x": -2.315, "y": -2.077, "cls": 1}, {"x": -0.635, "y": 2.56, "cls": 0}, {"x": 1.519, "y": -2.228, "cls": 3}, {"x": -1.048, "y": 2.103, "cls": 0}, {"x": -2.205, "y": -0.123, "cls": 4}, {"x": 1.594, "y": 0.01, "cls": 3}, {"x": 2.489, "y": -0.62, "cls": 3}, {"x": 2.411, "y": -0.384, "cls": 3}, {"x": -1.075, "y": -3.44, "cls": 1}, {"x": -1.817, "y": 0.327, "cls": 4}, {"x": -0.312, "y": -1.487, "cls": 3}, {"x": -0.956, "y": 2.284, "cls": 0}, {"x": 1.886, "y": -1.607, "cls": 3}, {"x": 0.929, "y": -2.737, "cls": 3}, {"x": -1.192, "y": 2.112, "cls": 0}, {"x": -1.484, "y": -0.516, "cls": 4}, {"x": -2.906, "y": -2.606, "cls": 1}, {"x": -1.233, "y": 0.451, "cls": 4}, {"x": -1.233, "y": 0.451, "cls": 4}, {"x": -1.455, "y": -0.187, "cls": 4}, {"x": -1.635, "y": 0.852, "cls": 4}, {"x": -0.972, "y": 2.137, "cls": 0}, {"x": 2.902, "y": -0.029, "cls": 3}, {"x": -1.099, "y": -0.153, "cls": 4}, {"x": 2.648, "y": -0.891, "cls": 3}, {"x": -0.712, "y": 2.579, "cls": 0}, {"x": -0.01, "y": -2.989, "cls": 1}, {"x": -0.988, "y": 2.23, "cls": 0}, {"x": 1.608, "y": -1.588, "cls": 3}, {"x": 2.411, "y": -0.384, "cls": 3}, {"x": 1.332, "y": 1.915, "cls": 3}, {"x": 1.448, "y": -1.711, "cls": 3}, {"x": 2.3, "y": -0.766, "cls": 3}, {"x": -2.149, "y": -2.84, "cls": 1}, {"x": 2.957, "y": 0.358, "cls": 3}, {"x": -1.13, "y": -2.313, "cls": 3}, {"x": -1.911, "y": 0.349, "cls": 4}, {"x": 2.89, "y": -0.053, "cls": 3}, {"x": -0.264, "y": -2.979, "cls": 1}, {"x": -1.961, "y": -0.243, "cls": 4}, {"x": -1.24, "y": -0.303, "cls": 4}, {"x": -1.528, "y": -2.783, "cls": 1}, {"x": 1.545, "y": 2.036, "cls": 3}, {"x": -0.729, "y": 2.521, "cls": 0}, {"x": 2.264, "y": -0.066, "cls": 3}, {"x": 2.583, "y": -0.899, "cls": 3}, {"x": -1.671, "y": -1.167, "cls": 1}, {"x": -1.93, "y": 0.043, "cls": 4}, {"x": -0.917, "y": 2.084, "cls": 0}, {"x": 1.355, "y": -1.684, "cls": 3}, {"x": -2.007, "y": -0.012, "cls": 4}, {"x": -0.935, "y": 2.226, "cls": 0}, {"x": -1.125, "y": 1.859, "cls": 0}, {"x": 2.454, "y": 0.486, "cls": 3}, {"x": 1.411, "y": 1.282, "cls": 3}, {"x": 2.289, "y": -1.242, "cls": 3}, {"x": 2.609, "y": 0.019, "cls": 3}, {"x": -2.484, "y": -3.039, "cls": 1}, {"x": -1.129, "y": 2.148, "cls": 0}, {"x": 1.33, "y": 1.63, "cls": 2}, {"x": -2.03, "y": 0.519, "cls": 4}, {"x": 2.581, "y": 0.257, "cls": 3}, {"x": -0.644, "y": 2.562, "cls": 0}, {"x": -3.417, "y": -1.333, "cls": 1}, {"x": -0.481, "y": 1.499, "cls": 4}, {"x": 2.572, "y": 0.022, "cls": 3}, {"x": -0.977, "y": 2.253, "cls": 0}, {"x": 2.419, "y": 0.795, "cls": 3}, {"x": -1.176, "y": -3.016, "cls": 1}, {"x": -1.892, "y": 0.077, "cls": 4}, {"x": 1.922, "y": -0.487, "cls": 3}, {"x": -0.651, "y": 2.225, "cls": 0}, {"x": -0.878, "y": 2.188, "cls": 0}, {"x": -1.011, "y": 1.78, "cls": 0}, {"x": -0.629, "y": 1.305, "cls": 0}, {"x": 2.579, "y": -0.319, "cls": 3}, {"x": -1.448, "y": -0.372, "cls": 4}, {"x": -1.042, "y": 2.308, "cls": 0}, {"x": -0.201, "y": -2.158, "cls": 1}, {"x": 1.341, "y": -1.716, "cls": 3}, {"x": -1.021, "y": 2.256, "cls": 0}, {"x": -1.197, "y": 2.072, "cls": 0}, {"x": 2.75, "y": -0.285, "cls": 3}, {"x": 0.686, "y": -2.366, "cls": 1}, {"x": -2.473, "y": 0.144, "cls": 1}, {"x": -1.09, "y": 2.157, "cls": 0}, {"x": -1.49, "y": 0.595, "cls": 4}, {"x": -0.544, "y": 2.539, "cls": 0}, {"x": -1.948, "y": 0.406, "cls": 4}, {"x": -2.439, "y": 0.386, "cls": 1}, {"x": -0.565, "y": -2.811, "cls": 1}, {"x": -1.787, "y": 0.377, "cls": 4}, {"x": -3.479, "y": -2.959, "cls": 3}, {"x": 0.38, "y": -0.631, "cls": 2}, {"x": -1.357, "y": -0.318, "cls": 4}], "space+moc": [{"x": -0.831, "y": 0.895, "cls": 2}, {"x": -2.579, "y": 2.252, "cls": 1}, {"x": -0.638, "y": -2.63, "cls": 0}, {"x": -0.738, "y": -2.559, "cls": 0}, {"x": 2.562, "y": -0.883, "cls": 3}, {"x": 1.251, "y": 0.387, "cls": 3}, {"x": -0.913, "y": -1.885, "cls": 3}, {"x": -2.803, "y": -0.11, "cls": 1}, {"x": -0.443, "y": -2.941, "cls": 0}, {"x": -1.098, "y": 0.283, "cls": 1}, {"x": 2.493, "y": 0.925, "cls": 3}, {"x": -1.819, "y": -0.409, "cls": 4}, {"x": -0.286, "y": -2.909, "cls": 0}, {"x": 2.125, "y": -0.461, "cls": 3}, {"x": -0.489, "y": -2.814, "cls": 0}, {"x": 2.251, "y": -0.076, "cls": 3}, {"x": -0.257, "y": -2.951, "cls": 0}, {"x": 1.883, "y": -0.807, "cls": 3}, {"x": 1.603, "y": 2.333, "cls": 3}, {"x": -0.942, "y": 1.063, "cls": 2}, {"x": 3.065, "y": 0.887, "cls": 3}, {"x": 1.999, "y": 0.176, "cls": 3}, {"x": 2.71, "y": 1.298, "cls": 3}, {"x": -1.763, "y": 2.647, "cls": 1}, {"x": -1.815, "y": -0.472, "cls": 4}, {"x": -0.472, "y": -2.065, "cls": 0}, {"x": -0.6, "y": -2.761, "cls": 0}, {"x": 2.506, "y": 1.743, "cls": 3}, {"x": -1.811, "y": 0.106, "cls": 4}, {"x": -0.233, "y": 1.97, "cls": 1}, {"x": -1.762, "y": -0.893, "cls": 4}, {"x": -1.18, "y": 0.811, "cls": 1}, {"x": -2.811, "y": 1.145, "cls": 1}, {"x": 2.824, "y": 0.428, "cls": 3}, {"x": -1.522, "y": 0.238, "cls": 4}, {"x": -1.099, "y": -0.691, "cls": 4}, {"x": -0.709, "y": -2.637, "cls": 0}, {"x": 2.242, "y": -0.574, "cls": 3}, {"x": 3.081, "y": 1.083, "cls": 3}, {"x": -2.797, "y": 1.503, "cls": 1}, {"x": -2.19, "y": 2.237, "cls": 1}, {"x": -2.703, "y": 2.021, "cls": 1}, {"x": -0.674, "y": -2.648, "cls": 0}, {"x": 3.007, "y": 1.255, "cls": 3}, {"x": 1.251, "y": 0.387, "cls": 3}, {"x": -0.431, "y": -2.943, "cls": 0}, {"x": -0.066, "y": 0.625, "cls": 2}, {"x": 2.66, "y": -0.009, "cls": 3}, {"x": 2.397, "y": 1.164, "cls": 3}, {"x": -0.68, "y": -2.568, "cls": 0}, {"x": 2.908, "y": 0.622, "cls": 3}, {"x": -1.857, "y": -0.508, "cls": 4}, {"x": 1.68, "y": 0.862, "cls": 3}, {"x": 2.482, "y": 1.174, "cls": 3}, {"x": -1.835, "y": 0.504, "cls": 4}, {"x": -1.025, "y": -2.385, "cls": 0}, {"x": -1.289, "y": 0.523, "cls": 2}, {"x": -0.301, "y": -0.779, "cls": 4}, {"x": -0.288, "y": -2.843, "cls": 0}, {"x": 0.492, "y": 0.33, "cls": 2}, {"x": -1.643, "y": -0.448, "cls": 3}, {"x": -2.036, "y": 0.762, "cls": 1}, {"x": -1.876, "y": 0.086, "cls": 4}, {"x": -2.491, "y": 2.132, "cls": 1}, {"x": 2.026, "y": -0.505, "cls": 2}, {"x": -1.912, "y": 0.344, "cls": 4}, {"x": -0.584, "y": -2.093, "cls": 0}, {"x": -1.73, "y": 0.418, "cls": 4}, {"x": 3.474, "y": 0.994, "cls": 3}, {"x": 2.548, "y": 0.663, "cls": 3}, {"x": -0.72, "y": -2.602, "cls": 0}, {"x": 0.942, "y": -0.493, "cls": 3}, {"x": 1.968, "y": -0.271, "cls": 3}, {"x": -1.381, "y": -1.579, "cls": 3}, {"x": -0.491, "y": -2.079, "cls": 4}, {"x": -3.008, "y": 1.162, "cls": 1}, {"x": -0.431, "y": -2.841, "cls": 0}, {"x": -0.255, "y": -2.951, "cls": 0}, {"x": -0.675, "y": -2.424, "cls": 0}, {"x": 0.056, "y": -1.947, "cls": 0}, {"x": 1.947, "y": 0.077, "cls": 3}, {"x": 2.4, "y": -0.285, "cls": 3}, {"x": 2.702, "y": 1.148, "cls": 3}, {"x": -0.617, "y": -2.123, "cls": 0}, {"x": -0.693, "y": 1.778, "cls": 3}, {"x": 1.249, "y": 0.204, "cls": 2}, {"x": -0.285, "y": -1.76, "cls": 0}, {"x": -1.716, "y": -0.03, "cls": 4}, {"x": -0.085, "y": -2.901, "cls": 4}, {"x": -0.344, "y": -1.484, "cls": 0}, {"x": -0.597, "y": -2.12, "cls": 0}, {"x": -1.757, "y": 0.545, "cls": 4}, {"x": 2.86, "y": 0.344, "cls": 3}, {"x": -0.751, "y": 2.032, "cls": 1}, {"x": 1.791, "y": 0.244, "cls": 3}, {"x": -1.882, "y": 0.191, "cls": 1}, {"x": -0.721, "y": -2.563, "cls": 0}, {"x": 0.211, "y": -0.473, "cls": 2}, {"x": -1.189, "y": 1.736, "cls": 3}, {"x": -2.378, "y": 0.214, "cls": 1}, {"x": -0.444, "y": -2.332, "cls": 0}, {"x": -1.849, "y": 0.013, "cls": 4}, {"x": -1.779, "y": -0.46, "cls": 4}, {"x": -1.826, "y": -0.482, "cls": 4}, {"x": -1.642, "y": 0.391, "cls": 4}, {"x": 1.015, "y": 0.924, "cls": 3}, {"x": 2.019, "y": -0.382, "cls": 3}, {"x": -3.802, "y": 2.239, "cls": 3}, {"x": 0.066, "y": -0.254, "cls": 2}, {"x": 2.829, "y": 0.671, "cls": 3}]}}, "seaquest": {"name": "Seaquest", "classes": ["Player", "Enemy", "Diver", "Projectile"], "samples": [{"frame": "seaquest_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.2238, 0.2762, 0.0, 0.1]], "gt_labels": [0]}, {"frame": "seaquest_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.219, 0.2714, 0.475, 0.575], [0.5571, 0.6095, 0.025, 0.075], [0.6714, 0.7238, 0.975, 1.0]], "gt_labels": [0, 2, 2]}], "predBoxes": {"space": [[[0.0, 0.3056, 0.0, 0.1102, 0.9998], [0.0, 0.2957, 0.0464, 0.1761, 0.9998], [0.0, 0.2945, 0.1297, 0.2476, 0.9998], [0.0, 0.2956, 0.1995, 0.3153, 0.9998], [0.0, 0.2951, 0.2708, 0.3695, 0.9998], [0.0, 0.2951, 0.3394, 0.4391, 0.9998], [0.0, 0.2955, 0.3938, 0.5104, 0.9998], [0.0, 0.2955, 0.4505, 0.5711, 0.9998], [0.0, 0.2953, 0.5207, 0.6184, 0.9998], [0.0, 0.2912, 0.5875, 0.6973, 0.9998], [0.0, 0.2973, 0.6264, 0.7585, 0.9998], [0.0, 0.2931, 0.7058, 0.8138, 0.9998], [0.0, 0.2956, 0.7645, 0.8806, 0.9998], [0.0, 0.2947, 0.8278, 0.9446, 0.9998], [0.0, 0.2955, 0.89, 1.0, 0.9998], [0.0008, 0.1, 0.9117, 1.0, 0.9958], [0.4115, 0.9029, 0.0, 0.098, 0.9998]], [[0.0, 0.3058, 0.0, 0.1105, 0.9998], [0.0, 0.296, 0.0468, 0.1769, 0.9998], [0.0, 0.2947, 0.1302, 0.248, 0.9998], [0.0, 0.2956, 0.2, 0.3152, 0.9998], [0.0, 0.2952, 0.2712, 0.3695, 0.9998], [0.0, 0.2939, 0.3389, 0.4409, 0.9998], [0.0, 0.2957, 0.3899, 0.5134, 0.9998], [0.0, 0.2971, 0.449, 0.566, 0.9998], [0.0, 0.2959, 0.5234, 0.6206, 0.9998], [0.0, 0.2913, 0.5866, 0.6984, 0.9998], [0.0, 0.2973, 0.6272, 0.7583, 0.9998], [0.0, 0.2932, 0.7059, 0.8141, 0.9998], [0.0, 0.2956, 0.7647, 0.8808, 0.9998], [0.0, 0.2947, 0.828, 0.9448, 0.9998], [0.0, 0.2955, 0.8901, 1.0, 0.9998], [0.0008, 0.1005, 0.9122, 1.0, 0.9958], [0.4111, 0.9021, 0.0, 0.099, 0.9998]]], "space+m": [[], [[0.5472, 0.6246, 0.0294, 0.1134, 0.8165], [0.6593, 0.7348, 0.9274, 1.0, 0.9986]]], "space+moc": [[], [[0.5509, 0.6294, 0.0286, 0.1109, 0.734], [0.6624, 0.7396, 0.9264, 1.0, 0.9894]]]}, "pca": {"space": [{"x": -0.844, "y": 0.415, "cls": 0}, {"x": -0.844, "y": 0.41, "cls": 0}, {"x": -0.852, "y": 0.086, "cls": 0}, {"x": -0.842, "y": 0.294, "cls": 0}, {"x": -0.864, "y": -0.364, "cls": 0}, {"x": -0.842, "y": 0.294, "cls": 0}, {"x": -0.847, "y": 0.297, "cls": 0}, {"x": 3.24, "y": -2.224, "cls": 0}, {"x": -0.842, "y": 0.297, "cls": 0}, {"x": -0.844, "y": 0.406, "cls": 0}, {"x": -0.86, "y": -0.473, "cls": 0}, {"x": -0.844, "y": 0.034, "cls": 0}, {"x": 3.247, "y": -2.224, "cls": 0}, {"x": -0.786, "y": -0.575, "cls": 0}, {"x": 3.24, "y": -2.222, "cls": 0}, {"x": -0.882, "y": 0.45, "cls": 0}, {"x": -0.86, "y": -0.475, "cls": 0}, {"x": -0.892, "y": -0.588, "cls": 0}, {"x": -0.785, "y": -0.674, "cls": 0}, {"x": -0.8, "y": -0.727, "cls": 3}, {"x": -0.87, "y": -0.325, "cls": 0}, {"x": 3.892, "y": 1.382, "cls": 2}, {"x": -0.924, "y": -0.166, "cls": 0}, {"x": -0.807, "y": 0.367, "cls": 0}, {"x": -0.789, "y": -0.569, "cls": 0}, {"x": -0.864, "y": -0.37, "cls": 0}, {"x": -0.801, "y": 0.371, "cls": 0}, {"x": -0.864, "y": -0.37, "cls": 0}, {"x": 3.889, "y": 1.368, "cls": 2}, {"x": -0.898, "y": -0.064, "cls": 0}, {"x": -0.788, "y": -0.498, "cls": 0}, {"x": -0.847, "y": 0.3, "cls": 0}, {"x": -0.439, "y": 1.885, "cls": 0}, {"x": -0.864, "y": -0.364, "cls": 0}, {"x": -0.857, "y": -0.491, "cls": 0}, {"x": -0.823, "y": -0.43, "cls": 3}, {"x": -0.786, "y": -0.573, "cls": 0}, {"x": -0.842, "y": 0.294, "cls": 0}, {"x": -0.804, "y": 0.916, "cls": 0}, {"x": -0.833, "y": 0.134, "cls": 0}, {"x": -0.785, "y": -0.674, "cls": 0}, {"x": -0.848, "y": 0.089, "cls": 0}, {"x": -0.864, "y": -0.451, "cls": 3}, {"x": -0.847, "y": 0.293, "cls": 0}, {"x": -0.864, "y": -0.37, "cls": 0}, {"x": -0.893, "y": -0.42, "cls": 0}, {"x": 3.893, "y": 1.379, "cls": 2}, {"x": 3.888, "y": 1.376, "cls": 2}, {"x": -0.844, "y": 0.414, "cls": 0}, {"x": -0.805, "y": -0.787, "cls": 3}, {"x": -0.896, "y": -0.254, "cls": 0}, {"x": -0.86, "y": -0.473, "cls": 0}, {"x": -0.864, "y": -0.364, "cls": 0}, {"x": -0.438, "y": 1.752, "cls": 0}, {"x": -0.938, "y": 0.351, "cls": 0}, {"x": -0.911, "y": 0.021, "cls": 0}, {"x": -0.395, "y": 1.675, "cls": 0}, {"x": -0.816, "y": -0.598, "cls": 3}, {"x": -0.788, "y": 1.077, "cls": 0}, {"x": -0.882, "y": 0.452, "cls": 0}, {"x": 3.248, "y": -2.217, "cls": 0}, {"x": -0.881, "y": 0.331, "cls": 0}, {"x": 3.893, "y": 0.947, "cls": 1}, {"x": -0.804, "y": 0.497, "cls": 0}, {"x": -0.785, "y": -0.674, "cls": 0}, {"x": -0.868, "y": -0.35, "cls": 0}, {"x": -0.789, "y": -0.58, "cls": 0}, {"x": -0.785, "y": -0.67, "cls": 0}, {"x": -0.847, "y": 0.294, "cls": 0}, {"x": 3.239, "y": -2.227, "cls": 0}, {"x": -0.84, "y": 0.404, "cls": 0}, {"x": -0.864, "y": -0.364, "cls": 0}, {"x": -0.804, "y": 0.494, "cls": 0}, {"x": -0.426, "y": 1.772, "cls": 0}, {"x": -0.854, "y": -0.363, "cls": 0}, {"x": 3.248, "y": -2.22, "cls": 0}, {"x": -0.864, "y": -0.37, "cls": 0}, {"x": -0.786, "y": -0.676, "cls": 0}, {"x": 3.881, "y": 1.355, "cls": 2}, {"x": -0.467, "y": 1.757, "cls": 0}, {"x": 3.914, "y": 1.123, "cls": 1}, {"x": -0.903, "y": -0.236, "cls": 0}, {"x": -0.857, "y": -0.485, "cls": 0}, {"x": -0.784, "y": -0.599, "cls": 3}, {"x": 3.239, "y": -2.227, "cls": 0}, {"x": -0.412, "y": 1.782, "cls": 0}, {"x": 3.248, "y": -2.221, "cls": 0}, {"x": -0.809, "y": -0.619, "cls": 3}, {"x": -0.816, "y": -0.451, "cls": 3}, {"x": -0.844, "y": 0.414, "cls": 0}, {"x": -0.847, "y": 0.297, "cls": 0}, {"x": -0.848, "y": 0.297, "cls": 0}, {"x": -0.786, "y": -0.583, "cls": 0}, {"x": -0.84, "y": 0.408, "cls": 0}, {"x": -0.857, "y": -0.487, "cls": 0}, {"x": -0.842, "y": 0.295, "cls": 0}, {"x": -0.847, "y": 0.297, "cls": 0}, {"x": -0.801, "y": 0.372, "cls": 0}, {"x": -0.807, "y": 0.366, "cls": 0}, {"x": -0.845, "y": 0.411, "cls": 0}, {"x": -0.838, "y": -0.19, "cls": 0}, {"x": -0.865, "y": 0.911, "cls": 0}, {"x": -0.786, "y": -0.676, "cls": 0}, {"x": -0.815, "y": -0.472, "cls": 3}, {"x": -0.895, "y": -0.624, "cls": 0}, {"x": -0.857, "y": -0.484, "cls": 0}, {"x": 3.248, "y": -2.217, "cls": 0}, {"x": -0.843, "y": -0.513, "cls": 0}, {"x": -0.857, "y": -0.491, "cls": 0}, {"x": -0.785, "y": -0.672, "cls": 0}], "space+m": [{"x": 1.551, "y": 0.776, "cls": 2}, {"x": 1.401, "y": -0.232, "cls": 2}, {"x": 0.729, "y": -0.563, "cls": 2}, {"x": 1.098, "y": 0.43, "cls": 2}, {"x": 0.904, "y": 0.789, "cls": 2}, {"x": 1.457, "y": -0.222, "cls": 2}, {"x": 1.346, "y": -0.256, "cls": 2}, {"x": 1.022, "y": -1.67, "cls": 1}, {"x": 1.507, "y": 0.864, "cls": 2}, {"x": -2.828, "y": -2.327, "cls": 3}, {"x": 0.269, "y": -0.312, "cls": 2}, {"x": -2.152, "y": -1.382, "cls": 1}, {"x": 1.545, "y": 0.379, "cls": 2}, {"x": -0.976, "y": -2.447, "cls": 0}, {"x": -3.821, "y": -0.938, "cls": 0}, {"x": -0.375, "y": 2.91, "cls": 0}, {"x": -2.038, "y": 1.977, "cls": 0}, {"x": 1.416, "y": -0.255, "cls": 2}, {"x": 1.379, "y": -0.318, "cls": 2}, {"x": 1.539, "y": 0.001, "cls": 2}, {"x": 1.624, "y": -2.297, "cls": 1}, {"x": 1.276, "y": 0.893, "cls": 2}, {"x": -2.051, "y": 1.954, "cls": 0}, {"x": 0.691, "y": -0.472, "cls": 2}, {"x": -2.018, "y": -0.124, "cls": 1}, {"x": 1.327, "y": -0.251, "cls": 2}, {"x": 0.53, "y": -0.575, "cls": 2}, {"x": -3.585, "y": -0.751, "cls": 0}, {"x": 1.258, "y": 0.887, "cls": 2}, {"x": -1.623, "y": 2.801, "cls": 0}, {"x": -1.764, "y": -1.556, "cls": 1}, {"x": -1.982, "y": 2.086, "cls": 0}, {"x": 1.513, "y": 0.89, "cls": 2}, {"x": -1.756, "y": 1.316, "cls": 0}, {"x": 1.156, "y": -0.383, "cls": 0}, {"x": 0.087, "y": -0.274, "cls": 2}, {"x": 0.346, "y": -2.675, "cls": 1}, {"x": 1.461, "y": 0.078, "cls": 2}, {"x": -2.231, "y": -2.145, "cls": 0}, {"x": -1.439, "y": -2.714, "cls": 0}, {"x": -1.627, "y": -3.358, "cls": 0}, {"x": -3.302, "y": -1.86, "cls": 0}, {"x": -3.55, "y": -0.542, "cls": 0}, {"x": 0.206, "y": -0.01, "cls": 2}, {"x": 0.913, "y": 2.199, "cls": 0}, {"x": -2.06, "y": 1.988, "cls": 0}, {"x": 1.535, "y": 0.785, "cls": 2}, {"x": -0.277, "y": -3.26, "cls": 0}, {"x": 0.414, "y": -0.426, "cls": 2}, {"x": 0.221, "y": -0.211, "cls": 2}, {"x": 1.343, "y": -0.279, "cls": 2}, {"x": 0.458, "y": -0.318, "cls": 2}, {"x": -2.435, "y": -2.794, "cls": 3}, {"x": 1.83, "y": 0.657, "cls": 2}, {"x": 0.81, "y": -0.618, "cls": 2}, {"x": -2.06, "y": 1.974, "cls": 0}, {"x": 0.166, "y": 0.041, "cls": 2}, {"x": 1.106, "y": 0.454, "cls": 2}, {"x": -2.164, "y": 0.045, "cls": 0}, {"x": 1.481, "y": 0.072, "cls": 2}, {"x": 1.157, "y": -1.222, "cls": 1}, {"x": 1.188, "y": -0.443, "cls": 2}, {"x": -2.636, "y": 0.106, "cls": 0}, {"x": 1.851, "y": 0.317, "cls": 2}, {"x": 1.512, "y": 0.891, "cls": 2}, {"x": -2.956, "y": 1.33, "cls": 0}, {"x": -2.176, "y": -0.092, "cls": 0}, {"x": 0.567, "y": -0.452, "cls": 2}, {"x": -2.27, "y": -0.179, "cls": 1}, {"x": -2.454, "y": -2.267, "cls": 0}, {"x": 1.473, "y": 0.092, "cls": 2}, {"x": 0.894, "y": -0.329, "cls": 2}, {"x": 0.582, "y": -0.487, "cls": 2}, {"x": 0.583, "y": -0.453, "cls": 2}, {"x": 0.823, "y": -1.355, "cls": 3}, {"x": 0.947, "y": 0.203, "cls": 2}, {"x": 1.037, "y": -0.528, "cls": 2}, {"x": 1.515, "y": 0.889, "cls": 2}, {"x": -1.025, "y": -2.509, "cls": 0}, {"x": 1.096, "y": 0.425, "cls": 2}, {"x": -0.446, "y": -1.831, "cls": 1}, {"x": 0.651, "y": -0.397, "cls": 2}, {"x": 0.885, "y": 0.417, "cls": 2}, {"x": 0.742, "y": -0.59, "cls": 2}, {"x": -2.344, "y": 1.312, "cls": 0}, {"x": -1.563, "y": -1.978, "cls": 0}, {"x": -1.932, "y": 2.167, "cls": 0}, {"x": -0.986, "y": -1.929, "cls": 1}, {"x": 1.524, "y": 0.602, "cls": 2}, {"x": 0.984, "y": -0.606, "cls": 2}, {"x": 0.435, "y": -0.754, "cls": 1}, {"x": -2.088, "y": 0.261, "cls": 1}, {"x": 1.41, "y": -0.11, "cls": 2}, {"x": 1.266, "y": 0.255, "cls": 2}, {"x": -2.197, "y": -2.462, "cls": 0}, {"x": 1.294, "y": -0.256, "cls": 2}, {"x": 1.66, "y": 0.205, "cls": 2}, {"x": 0.052, "y": -2.206, "cls": 0}, {"x": 1.397, "y": -0.092, "cls": 2}, {"x": 1.238, "y": 0.295, "cls": 2}, {"x": -3.345, "y": -1.742, "cls": 0}, {"x": -1.863, "y": -1.203, "cls": 1}, {"x": 0.845, "y": -0.528, "cls": 2}, {"x": -0.273, "y": 2.866, "cls": 0}, {"x": -2.039, "y": 1.994, "cls": 0}, {"x": -0.79, "y": 0.96, "cls": 3}, {"x": -0.124, "y": 0.626, "cls": 2}, {"x": -0.242, "y": 1.028, "cls": 1}, {"x": 2.168, "y": 0.017, "cls": 1}, {"x": -0.051, "y": 0.534, "cls": 2}], "space+moc": [{"x": -0.021, "y": 1.285, "cls": 2}, {"x": -0.311, "y": 1.311, "cls": 2}, {"x": -0.231, "y": 0.85, "cls": 2}, {"x": -0.472, "y": -4.001, "cls": 0}, {"x": -0.332, "y": 1.009, "cls": 2}, {"x": -0.227, "y": 0.904, "cls": 2}, {"x": -0.007, "y": 1.276, "cls": 2}, {"x": -0.004, "y": 1.318, "cls": 2}, {"x": 2.878, "y": -0.972, "cls": 0}, {"x": -2.534, "y": -3.29, "cls": 0}, {"x": -0.266, "y": 0.928, "cls": 2}, {"x": -2.538, "y": 0.083, "cls": 1}, {"x": 2.887, "y": -1.01, "cls": 0}, {"x": -2.215, "y": -2.582, "cls": 0}, {"x": -2.723, "y": 0.314, "cls": 1}, {"x": -0.284, "y": 1.069, "cls": 2}, {"x": -0.233, "y": 1.31, "cls": 2}, {"x": -0.315, "y": 1.327, "cls": 2}, {"x": -0.344, "y": 1.289, "cls": 2}, {"x": -0.215, "y": 1.303, "cls": 2}, {"x": -1.498, "y": -1.834, "cls": 1}, {"x": 2.48, "y": -0.566, "cls": 0}, {"x": 2.875, "y": -1.002, "cls": 0}, {"x": -2.795, "y": -2.858, "cls": 0}, {"x": -2.774, "y": 0.325, "cls": 1}, {"x": -0.146, "y": 0.979, "cls": 2}, {"x": -0.31, "y": 0.944, "cls": 2}, {"x": 2.892, "y": -0.88, "cls": 0}, {"x": -0.262, "y": 1.377, "cls": 2}, {"x": -1.629, "y": 1.369, "cls": 1}, {"x": -1.626, "y": -1.79, "cls": 1}, {"x": 0.029, "y": 1.298, "cls": 2}, {"x": -0.317, "y": 1.0, "cls": 2}, {"x": 2.166, "y": -0.952, "cls": 0}, {"x": -0.051, "y": 1.155, "cls": 2}, {"x": -0.366, "y": 1.066, "cls": 2}, {"x": -2.368, "y": 0.373, "cls": 1}, {"x": 0.347, "y": 0.23, "cls": 3}, {"x": -1.947, "y": -3.005, "cls": 0}, {"x": -1.514, "y": -3.321, "cls": 0}, {"x": -2.78, "y": -3.248, "cls": 0}, {"x": -0.025, "y": 1.305, "cls": 2}, {"x": 2.399, "y": -0.861, "cls": 0}, {"x": -0.007, "y": 1.276, "cls": 2}, {"x": -0.383, "y": 1.309, "cls": 2}, {"x": -0.054, "y": 1.331, "cls": 2}, {"x": -1.733, "y": -3.369, "cls": 0}, {"x": -1.536, "y": -2.805, "cls": 0}, {"x": -0.321, "y": 0.965, "cls": 2}, {"x": 0.434, "y": 0.196, "cls": 1}, {"x": -0.322, "y": 1.028, "cls": 2}, {"x": 2.818, "y": -1.08, "cls": 0}, {"x": -0.037, "y": 1.324, "cls": 2}, {"x": 0.005, "y": 1.315, "cls": 2}, {"x": -1.939, "y": -3.397, "cls": 0}, {"x": -0.015, "y": 1.347, "cls": 2}, {"x": -0.215, "y": 0.933, "cls": 2}, {"x": -0.04, "y": 1.182, "cls": 2}, {"x": -1.859, "y": 0.974, "cls": 1}, {"x": -0.371, "y": 1.296, "cls": 2}, {"x": 2.96, "y": -0.978, "cls": 0}, {"x": -3.0, "y": -2.368, "cls": 0}, {"x": 2.921, "y": -0.869, "cls": 0}, {"x": -0.023, "y": 1.297, "cls": 2}, {"x": -1.961, "y": -0.424, "cls": 1}, {"x": -0.695, "y": 0.58, "cls": 3}, {"x": 2.116, "y": -1.014, "cls": 0}, {"x": -0.381, "y": 1.007, "cls": 2}, {"x": -0.724, "y": -2.011, "cls": 1}, {"x": -0.324, "y": 1.015, "cls": 2}, {"x": -0.348, "y": 1.384, "cls": 2}, {"x": -0.1, "y": 1.245, "cls": 2}, {"x": -0.001, "y": 1.311, "cls": 2}, {"x": 0.022, "y": 1.29, "cls": 2}, {"x": -2.295, "y": 0.27, "cls": 1}, {"x": -0.158, "y": 1.239, "cls": 2}, {"x": -1.065, "y": 0.506, "cls": 3}, {"x": -0.339, "y": 0.919, "cls": 2}, {"x": 0.266, "y": 1.161, "cls": 0}, {"x": 2.303, "y": -0.765, "cls": 0}, {"x": 0.923, "y": -3.439, "cls": 3}, {"x": -0.329, "y": 0.913, "cls": 2}, {"x": -1.659, "y": -1.771, "cls": 1}, {"x": 2.115, "y": -1.039, "cls": 0}, {"x": -1.278, "y": 0.746, "cls": 3}, {"x": -0.908, "y": -3.348, "cls": 0}, {"x": -0.401, "y": 1.349, "cls": 2}, {"x": -2.478, "y": -0.676, "cls": 1}, {"x": -0.264, "y": 1.368, "cls": 2}, {"x": 2.849, "y": -1.072, "cls": 0}, {"x": -0.025, "y": 1.345, "cls": 2}, {"x": -1.554, "y": -3.479, "cls": 0}, {"x": -0.306, "y": 0.96, "cls": 2}, {"x": 3.079, "y": -1.286, "cls": 0}, {"x": -0.254, "y": -2.105, "cls": 1}, {"x": 2.861, "y": -1.021, "cls": 0}, {"x": -0.114, "y": 1.188, "cls": 2}, {"x": -1.106, "y": 1.019, "cls": 3}, {"x": 0.378, "y": -3.759, "cls": 0}, {"x": -0.317, "y": 1.121, "cls": 2}, {"x": -2.624, "y": -2.975, "cls": 3}, {"x": 0.013, "y": 1.123, "cls": 2}, {"x": 2.828, "y": -1.105, "cls": 0}, {"x": 2.1, "y": -1.091, "cls": 0}, {"x": -0.294, "y": 1.403, "cls": 2}, {"x": 0.136, "y": 0.488, "cls": 3}, {"x": -0.141, "y": 0.906, "cls": 2}, {"x": -2.223, "y": 0.315, "cls": 1}, {"x": -3.135, "y": -2.345, "cls": 0}, {"x": -2.348, "y": -2.158, "cls": 0}]}}, "skiing": {"name": "Skiing", "classes": ["Skier", "Flag", "Tree", "Mogul"], "samples": [{"frame": "skiing_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.1762, 0.2619, 0.5375, 0.6], [0.0619, 0.1952, 0.3313, 0.3938], [0.6524, 0.7857, 0.4125, 0.475], [0.7619, 0.9048, 0.0, 0.1], [0.2381, 0.381, 0.325, 0.425], [0.3476, 0.4905, 0.1375, 0.2375], [0.0, 0.0333, 0.325, 0.425], [0.5762, 0.6095, 0.5125, 0.6125]], "gt_labels": [0, 1, 1, 2, 2, 2, 3, 3]}, {"frame": "skiing_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.1762, 0.2619, 0.5938, 0.6562], [0.0143, 0.1476, 0.3313, 0.3938], [0.6048, 0.7381, 0.4125, 0.475], [0.7143, 0.8571, 0.0, 0.1], [0.8952, 1.0, 0.1187, 0.2188], [0.1905, 0.3333, 0.325, 0.425], [0.3, 0.4429, 0.1375, 0.2375], [0.5286, 0.5619, 0.5125, 0.6125]], "gt_labels": [0, 1, 1, 2, 2, 2, 2, 3]}], "predBoxes": {"space": [[[0.0, 0.052, 0.0, 0.0587, 0.9998], [0.0, 0.1112, 0.0, 0.0611, 0.9998], [0.066, 0.1767, 0.0, 0.0608, 0.9998], [0.1284, 0.2372, 0.0, 0.0611, 0.9998], [0.1905, 0.2993, 0.0, 0.0613, 0.9998], [0.2535, 0.3615, 0.0, 0.0612, 0.9998], [0.3162, 0.4248, 0.0, 0.061, 0.9998], [0.3785, 0.4871, 0.0, 0.061, 0.9998], [0.4419, 0.5493, 0.0, 0.0604, 0.9998], [0.5036, 0.6122, 0.0, 0.0604, 0.9998], [0.5658, 0.6757, 0.0, 0.0606, 0.9998], [0.6285, 0.7382, 0.0, 0.0611, 0.9998], [0.692, 0.803, 0.0, 0.0615, 0.9998], [0.7489, 0.8609, 0.0, 0.0676, 0.9998], [0.8143, 0.9252, 0.0, 0.0646, 0.9998], [0.8984, 1.0, 0.0, 0.0595, 0.9998]], [[0.0, 0.052, 0.0, 0.0587, 0.9998], [0.0, 0.1112, 0.0, 0.0611, 0.9998], [0.0659, 0.1767, 0.0, 0.0608, 0.9998], [0.1282, 0.237, 0.0, 0.0613, 0.9998], [0.1908, 0.2989, 0.0, 0.0614, 0.9998], [0.2535, 0.362, 0.0, 0.0613, 0.9998], [0.3165, 0.4245, 0.0, 0.0606, 0.9998], [0.3792, 0.4867, 0.0, 0.0603, 0.9998], [0.4412, 0.5496, 0.0, 0.0604, 0.9998], [0.5032, 0.6131, 0.0, 0.0609, 0.9998], [0.5655, 0.6761, 0.0, 0.0606, 0.9998], [0.6301, 0.7407, 0.0, 0.0609, 0.9998], [0.6911, 0.8043, 0.0, 0.0654, 0.9998], [0.7451, 0.8568, 0.0, 0.0769, 0.9998], [0.814, 0.9241, 0.0, 0.0655, 0.9998], [0.8988, 1.0, 0.0, 0.0591, 0.9998]]], "space+m": [[[0.1745, 0.2657, 0.523, 0.6019, 0.9792], [0.2415, 0.3784, 0.3237, 0.4221, 0.9994], [0.3579, 0.4929, 0.1381, 0.2321, 0.9997], [0.5692, 0.6234, 0.517, 0.6128, 0.9998], [0.6873, 0.7568, 0.4189, 0.4741, 0.9998], [0.6873, 0.7579, 0.6231, 0.6783, 0.9998], [0.7542, 0.8479, 0.0436, 0.1179, 0.6502]], [[0.1822, 0.2731, 0.5744, 0.6533, 0.9878], [0.1919, 0.3277, 0.3249, 0.42, 0.9998], [0.3095, 0.4461, 0.1376, 0.2368, 0.9992], [0.5173, 0.5762, 0.5166, 0.611, 0.9998], [0.6392, 0.7086, 0.4189, 0.4749, 0.9998], [0.6414, 0.7061, 0.6175, 0.677, 0.9998], [0.7473, 0.8576, 0.0384, 0.1012, 0.9997]]], "space+moc": [[[0.1724, 0.2667, 0.5217, 0.6013, 0.7666], [0.2446, 0.3765, 0.3223, 0.4211, 0.9995], [0.3564, 0.487, 0.1375, 0.2321, 0.9997], [0.5661, 0.6216, 0.515, 0.6136, 0.9998], [0.6864, 0.7582, 0.4153, 0.4721, 0.9998], [0.6874, 0.759, 0.62, 0.6767, 0.9998], [0.7569, 0.849, 0.048, 0.1233, 0.5861]], [[0.1794, 0.2715, 0.5721, 0.6548, 0.9953], [0.1897, 0.3279, 0.3258, 0.4199, 0.9998], [0.3092, 0.4407, 0.1368, 0.2362, 0.9991], [0.5176, 0.576, 0.5166, 0.613, 0.9997], [0.6391, 0.7109, 0.4168, 0.4736, 0.9998], [0.6392, 0.7064, 0.6172, 0.6771, 0.9998], [0.7454, 0.856, 0.0403, 0.1042, 0.9995]]]}, "pca": {"space+m": [{"x": -2.51, "y": -1.308, "cls": 2}, {"x": -2.296, "y": -0.972, "cls": 2}, {"x": 1.133, "y": 2.515, "cls": 3}, {"x": -1.724, "y": -0.542, "cls": 2}, {"x": -2.989, "y": -1.341, "cls": 2}, {"x": 1.14, "y": 2.496, "cls": 3}, {"x": 1.258, "y": 2.172, "cls": 3}, {"x": 0.263, "y": 2.048, "cls": 3}, {"x": 1.011, "y": -0.555, "cls": 0}, {"x": 0.742, "y": 2.458, "cls": 3}, {"x": 1.392, "y": 2.334, "cls": 3}, {"x": -1.644, "y": -0.325, "cls": 2}, {"x": 1.757, "y": -0.711, "cls": 1}, {"x": 0.375, "y": 2.205, "cls": 3}, {"x": 1.481, "y": -1.713, "cls": 0}, {"x": -2.718, "y": -0.985, "cls": 2}, {"x": 1.98, "y": -1.548, "cls": 1}, {"x": -3.213, "y": -0.671, "cls": 2}, {"x": 1.402, "y": 2.257, "cls": 3}, {"x": 1.001, "y": 2.503, "cls": 3}, {"x": -1.996, "y": 2.445, "cls": 2}, {"x": 1.644, "y": 1.298, "cls": 2}, {"x": 1.929, "y": -1.593, "cls": 1}, {"x": -2.945, "y": -0.669, "cls": 2}, {"x": 1.243, "y": -0.488, "cls": 0}, {"x": 1.904, "y": -1.572, "cls": 1}, {"x": -2.712, "y": -1.272, "cls": 2}, {"x": 1.647, "y": -1.151, "cls": 0}, {"x": 1.448, "y": 2.28, "cls": 3}, {"x": 1.31, "y": 2.209, "cls": 3}, {"x": -1.593, "y": 2.786, "cls": 2}, {"x": 1.322, "y": 2.239, "cls": 3}, {"x": 1.533, "y": 1.995, "cls": 3}, {"x": -1.649, "y": -0.377, "cls": 2}, {"x": 1.904, "y": -1.523, "cls": 1}, {"x": -0.416, "y": 0.419, "cls": 2}, {"x": -2.787, "y": -1.108, "cls": 2}, {"x": 1.82, "y": -1.319, "cls": 1}, {"x": -1.955, "y": -0.557, "cls": 2}, {"x": 1.488, "y": 1.962, "cls": 3}, {"x": 1.904, "y": -1.735, "cls": 1}, {"x": 1.083, "y": 0.403, "cls": 0}, {"x": -2.48, "y": -1.222, "cls": 2}, {"x": 1.222, "y": -0.782, "cls": 0}, {"x": 1.987, "y": 1.297, "cls": 3}, {"x": 1.874, "y": -1.384, "cls": 1}, {"x": -2.012, "y": 2.21, "cls": 2}, {"x": -1.558, "y": 2.621, "cls": 2}, {"x": 1.591, "y": 2.213, "cls": 3}, {"x": -2.832, "y": -0.468, "cls": 2}, {"x": 1.871, "y": -1.478, "cls": 1}, {"x": 1.325, "y": -0.441, "cls": 0}, {"x": -0.296, "y": 2.556, "cls": 2}, {"x": -1.815, "y": 2.523, "cls": 2}, {"x": -1.667, "y": 0.836, "cls": 2}, {"x": 1.815, "y": -1.489, "cls": 1}, {"x": -2.72, "y": -0.957, "cls": 2}, {"x": -0.565, "y": 1.871, "cls": 2}, {"x": 1.716, "y": -1.4, "cls": 1}, {"x": 1.335, "y": 1.512, "cls": 2}, {"x": 1.083, "y": 2.337, "cls": 3}, {"x": 1.11, "y": 2.244, "cls": 3}, {"x": 1.368, "y": -0.556, "cls": 0}, {"x": -2.668, "y": -0.375, "cls": 2}, {"x": -1.863, "y": 2.097, "cls": 2}, {"x": -2.608, "y": -0.37, "cls": 2}, {"x": -1.869, "y": -0.64, "cls": 2}, {"x": 1.006, "y": 2.43, "cls": 3}, {"x": -2.7, "y": -0.405, "cls": 2}, {"x": -1.814, "y": 2.646, "cls": 2}, {"x": -2.656, "y": -0.836, "cls": 2}, {"x": 1.328, "y": -0.911, "cls": 0}, {"x": 1.043, "y": -0.365, "cls": 0}, {"x": 0.67, "y": 2.314, "cls": 3}, {"x": 1.285, "y": 2.23, "cls": 3}, {"x": -2.574, "y": -1.056, "cls": 2}, {"x": -2.706, "y": -1.233, "cls": 2}, {"x": 2.099, "y": 1.0, "cls": 3}, {"x": 1.176, "y": -0.865, "cls": 0}, {"x": 1.002, "y": 2.501, "cls": 3}, {"x": -2.976, "y": -1.02, "cls": 2}, {"x": -1.709, "y": 0.016, "cls": 2}, {"x": -2.823, "y": -1.118, "cls": 2}, {"x": 1.918, "y": 0.977, "cls": 3}, {"x": 1.82, "y": -0.829, "cls": 0}, {"x": 1.736, "y": -1.643, "cls": 1}, {"x": 1.828, "y": -1.774, "cls": 1}, {"x": -1.439, "y": -0.115, "cls": 2}, {"x": -2.642, "y": -0.902, "cls": 2}, {"x": 2.114, "y": -0.322, "cls": 1}, {"x": 1.917, "y": 0.305, "cls": 1}, {"x": 1.913, "y": -1.779, "cls": 1}, {"x": -1.556, "y": -0.377, "cls": 2}, {"x": 1.825, "y": -0.775, "cls": 1}, {"x": -1.689, "y": -0.753, "cls": 2}, {"x": 1.691, "y": -1.647, "cls": 1}, {"x": 1.301, "y": 2.433, "cls": 3}, {"x": 1.126, "y": 2.24, "cls": 3}, {"x": 1.114, "y": 2.357, "cls": 3}, {"x": -1.485, "y": -0.235, "cls": 2}, {"x": 1.26, "y": -0.933, "cls": 0}, {"x": -2.819, "y": -1.088, "cls": 2}, {"x": 1.565, "y": -1.284, "cls": 0}, {"x": 1.874, "y": -1.613, "cls": 1}, {"x": -2.806, "y": -0.32, "cls": 2}, {"x": 1.754, "y": -1.555, "cls": 1}, {"x": -1.942, "y": 1.967, "cls": 2}, {"x": 1.311, "y": 2.253, "cls": 3}, {"x": 1.063, "y": -0.578, "cls": 0}, {"x": -0.309, "y": -0.043, "cls": 2}], "space+moc": [{"x": 2.95, "y": -1.01, "cls": 2}, {"x": -1.253, "y": -1.229, "cls": 0}, {"x": -1.397, "y": 2.456, "cls": 3}, {"x": -1.001, "y": 2.21, "cls": 2}, {"x": 0.495, "y": 0.159, "cls": 2}, {"x": -1.827, "y": -1.814, "cls": 1}, {"x": -1.633, "y": -1.743, "cls": 1}, {"x": -1.316, "y": 2.34, "cls": 3}, {"x": 3.507, "y": -0.271, "cls": 2}, {"x": -1.463, "y": 2.401, "cls": 3}, {"x": -1.767, "y": -1.721, "cls": 1}, {"x": -1.883, "y": -1.238, "cls": 1}, {"x": 1.71, "y": -0.071, "cls": 2}, {"x": -1.88, "y": 0.994, "cls": 2}, {"x": -1.123, "y": -1.289, "cls": 0}, {"x": -1.15, "y": -0.926, "cls": 0}, {"x": 1.477, "y": -0.185, "cls": 2}, {"x": -1.831, "y": -1.506, "cls": 1}, {"x": -1.84, "y": -1.492, "cls": 1}, {"x": -1.705, "y": 2.276, "cls": 3}, {"x": 1.568, "y": 2.887, "cls": 2}, {"x": 3.273, "y": -0.322, "cls": 2}, {"x": -1.791, "y": -1.679, "cls": 1}, {"x": -1.74, "y": -1.66, "cls": 1}, {"x": -1.753, "y": -1.633, "cls": 1}, {"x": 1.623, "y": 2.906, "cls": 2}, {"x": -1.704, "y": -1.476, "cls": 1}, {"x": 1.633, "y": -0.061, "cls": 2}, {"x": 0.019, "y": 0.272, "cls": 2}, {"x": 1.818, "y": -0.217, "cls": 2}, {"x": 1.714, "y": -0.15, "cls": 2}, {"x": -1.441, "y": 2.266, "cls": 3}, {"x": -1.071, "y": -1.035, "cls": 0}, {"x": -0.941, "y": -0.596, "cls": 0}, {"x": -1.797, "y": -1.584, "cls": 1}, {"x": 0.041, "y": 2.64, "cls": 2}, {"x": -1.76, "y": -1.043, "cls": 1}, {"x": 2.956, "y": -0.872, "cls": 2}, {"x": 1.9, "y": -0.249, "cls": 2}, {"x": -1.695, "y": 1.948, "cls": 3}, {"x": -1.838, "y": -1.84, "cls": 1}, {"x": 1.618, "y": -0.366, "cls": 2}, {"x": 2.852, "y": -0.955, "cls": 2}, {"x": 1.771, "y": 2.733, "cls": 2}, {"x": 1.842, "y": -0.273, "cls": 2}, {"x": -1.202, "y": -0.655, "cls": 0}, {"x": 1.682, "y": 2.77, "cls": 2}, {"x": 1.227, "y": 3.103, "cls": 2}, {"x": -1.814, "y": 2.126, "cls": 3}, {"x": 2.801, "y": -0.946, "cls": 2}, {"x": -2.021, "y": 1.783, "cls": 3}, {"x": -1.138, "y": -0.593, "cls": 0}, {"x": -0.398, "y": 2.322, "cls": 2}, {"x": -1.437, "y": -1.125, "cls": 0}, {"x": 1.507, "y": 0.025, "cls": 2}, {"x": 2.862, "y": -0.951, "cls": 2}, {"x": -1.8, "y": -1.794, "cls": 1}, {"x": 2.748, "y": -0.867, "cls": 2}, {"x": 3.562, "y": -0.365, "cls": 2}, {"x": -1.196, "y": -0.956, "cls": 0}, {"x": -1.725, "y": -1.497, "cls": 1}, {"x": 3.367, "y": -0.313, "cls": 2}, {"x": -1.213, "y": -0.829, "cls": 0}, {"x": 1.091, "y": -0.346, "cls": 2}, {"x": -1.803, "y": -1.577, "cls": 1}, {"x": -1.884, "y": -1.614, "cls": 1}, {"x": 1.898, "y": -0.363, "cls": 2}, {"x": -1.721, "y": -1.556, "cls": 1}, {"x": 3.597, "y": -0.465, "cls": 2}, {"x": -2.004, "y": 1.91, "cls": 3}, {"x": -1.789, "y": 2.036, "cls": 2}, {"x": -1.625, "y": -1.682, "cls": 1}, {"x": -1.967, "y": 0.258, "cls": 1}, {"x": -1.175, "y": -1.195, "cls": 0}, {"x": 3.21, "y": -0.212, "cls": 2}, {"x": 2.806, "y": -1.029, "cls": 2}, {"x": -1.665, "y": 1.916, "cls": 2}, {"x": -1.99, "y": 2.054, "cls": 3}, {"x": -1.828, "y": -1.766, "cls": 1}, {"x": 1.408, "y": 2.994, "cls": 2}, {"x": 3.103, "y": -0.934, "cls": 2}, {"x": -1.852, "y": -1.612, "cls": 1}, {"x": -1.837, "y": -1.825, "cls": 1}, {"x": 3.679, "y": -0.503, "cls": 2}, {"x": -1.76, "y": -1.646, "cls": 1}, {"x": 1.524, "y": -0.322, "cls": 2}, {"x": 3.18, "y": -0.038, "cls": 2}, {"x": 1.558, "y": 0.266, "cls": 2}, {"x": 3.351, "y": -0.409, "cls": 2}, {"x": -2.045, "y": -1.065, "cls": 1}, {"x": -1.882, "y": -1.417, "cls": 1}, {"x": 1.627, "y": -0.355, "cls": 2}, {"x": -1.712, "y": 2.116, "cls": 3}, {"x": 3.081, "y": -0.97, "cls": 2}, {"x": 1.728, "y": -0.526, "cls": 2}, {"x": 2.889, "y": -0.846, "cls": 2}, {"x": 1.483, "y": 2.814, "cls": 2}, {"x": 3.38, "y": -0.313, "cls": 2}, {"x": -2.029, "y": -1.171, "cls": 1}, {"x": 1.609, "y": 0.18, "cls": 2}, {"x": -1.834, "y": -1.465, "cls": 1}, {"x": -1.767, "y": -1.272, "cls": 1}, {"x": -1.381, "y": -1.993, "cls": 0}, {"x": 1.967, "y": -0.456, "cls": 2}, {"x": -1.744, "y": -1.513, "cls": 1}, {"x": 1.3, "y": 2.835, "cls": 2}, {"x": -1.828, "y": -1.602, "cls": 1}, {"x": 3.264, "y": -0.291, "cls": 2}, {"x": -0.842, "y": -0.774, "cls": 0}, {"x": -1.842, "y": -1.353, "cls": 1}]}}, "spaceinvaders": {"name": "Space Invaders", "classes": ["Player", "InvaderRow0", "InvaderRow1", "InvaderRow2", "InvaderRow3", "InvaderRow4", "InvaderRow5", "Bullet", "UFO"], "samples": [{"frame": "spaceinvaders_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.881, 0.9286, 0.2812, 0.325], [0.1476, 0.1952, 0.15, 0.2], [0.1476, 0.1952, 0.25, 0.3], [0.1476, 0.1952, 0.35, 0.4], [0.1476, 0.1952, 0.45, 0.5], [0.1476, 0.1952, 0.55, 0.6], [0.1476, 0.1952, 0.65, 0.7], [0.2333, 0.281, 0.15, 0.2], [0.2333, 0.281, 0.25, 0.3], [0.2333, 0.281, 0.35, 0.4], [0.2333, 0.281, 0.45, 0.5], [0.2333, 0.281, 0.55, 0.6], [0.2333, 0.281, 0.65, 0.7], [0.319, 0.3667, 0.15, 0.2], [0.319, 0.3667, 0.25, 0.3], [0.319, 0.3667, 0.35, 0.4], [0.319, 0.3667, 0.45, 0.5], [0.319, 0.3667, 0.55, 0.6], [0.319, 0.3667, 0.65, 0.7], [0.4048, 0.4524, 0.15, 0.2], [0.4048, 0.4524, 0.25, 0.3], [0.4048, 0.4524, 0.35, 0.4], [0.4048, 0.4524, 0.45, 0.5], [0.4048, 0.4524, 0.55, 0.6], [0.4048, 0.4524, 0.65, 0.7], [0.4905, 0.5381, 0.15, 0.2], [0.4905, 0.5381, 0.25, 0.3], [0.4905, 0.5381, 0.35, 0.4], [0.4905, 0.5381, 0.45, 0.5], [0.4905, 0.5381, 0.55, 0.6], [0.4905, 0.5381, 0.65, 0.7], [0.5762, 0.6238, 0.15, 0.2], [0.5762, 0.6238, 0.25, 0.3], [0.5762, 0.6238, 0.35, 0.4], [0.5762, 0.6238, 0.45, 0.5], [0.5762, 0.6238, 0.55, 0.6], [0.5762, 0.6238, 0.65, 0.7], [0.3952, 0.4429, 0.2375, 0.2438]], "gt_labels": [0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7]}, {"frame": "spaceinvaders_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.881, 0.9286, 0.275, 0.3187], [0.1476, 0.1952, 0.1625, 0.2125], [0.1476, 0.1952, 0.2625, 0.3125], [0.1476, 0.1952, 0.3625, 0.4125], [0.1476, 0.1952, 0.4625, 0.5125], [0.1476, 0.1952, 0.5625, 0.6125], [0.1476, 0.1952, 0.6625, 0.7125], [0.2333, 0.281, 0.1625, 0.2125], [0.2333, 0.281, 0.2625, 0.3125], [0.2333, 0.281, 0.3625, 0.4125], [0.2333, 0.281, 0.4625, 0.5125], [0.2333, 0.281, 0.5625, 0.6125], [0.2333, 0.281, 0.6625, 0.7125], [0.319, 0.3667, 0.1625, 0.2125], [0.319, 0.3667, 0.2625, 0.3125], [0.319, 0.3667, 0.3625, 0.4125], [0.319, 0.3667, 0.4625, 0.5125], [0.319, 0.3667, 0.5625, 0.6125], [0.319, 0.3667, 0.6625, 0.7125], [0.4048, 0.4524, 0.1625, 0.2125], [0.4048, 0.4524, 0.2625, 0.3125], [0.4048, 0.4524, 0.3625, 0.4125], [0.4048, 0.4524, 0.4625, 0.5125], [0.4048, 0.4524, 0.5625, 0.6125], [0.4048, 0.4524, 0.6625, 0.7125], [0.4905, 0.5381, 0.1625, 0.2125], [0.4905, 0.5381, 0.2625, 0.3125], [0.4905, 0.5381, 0.3625, 0.4125], [0.4905, 0.5381, 0.4625, 0.5125], [0.4905, 0.5381, 0.5625, 0.6125], [0.4905, 0.5381, 0.6625, 0.7125], [0.5762, 0.6238, 0.1625, 0.2125], [0.5762, 0.6238, 0.2625, 0.3125], [0.5762, 0.6238, 0.3625, 0.4125], [0.5762, 0.6238, 0.4625, 0.5125], [0.5762, 0.6238, 0.5625, 0.6125], [0.5762, 0.6238, 0.6625, 0.7125], [0.2238, 0.2714, 0.2375, 0.2438], [0.6667, 0.7143, 0.1813, 0.1875]], "gt_labels": [0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7]}], "predBoxes": {"space": [[[0.706, 0.8292, 0.1713, 0.2878, 0.9998]], [[0.7062, 0.8289, 0.1718, 0.288, 0.9998]]], "space+m": [[[0.1427, 0.2074, 0.1361, 0.2073, 0.9997], [0.1405, 0.2089, 0.2318, 0.3083, 0.9998], [0.1423, 0.2085, 0.3404, 0.4081, 0.9986], [0.141, 0.2111, 0.4398, 0.5107, 0.9997], [0.1381, 0.2108, 0.5393, 0.611, 0.9997], [0.1413, 0.2079, 0.6444, 0.7142, 0.9996], [0.2249, 0.2983, 0.133, 0.2201, 0.9954], [0.2237, 0.2988, 0.2361, 0.3164, 0.9972], [0.226, 0.2977, 0.3403, 0.4198, 0.9984], [0.2247, 0.2961, 0.4429, 0.5186, 0.9991], [0.2254, 0.2973, 0.5405, 0.6226, 0.9994], [0.2244, 0.2991, 0.6428, 0.7188, 0.9972], [0.3149, 0.3724, 0.1404, 0.2054, 0.9997], [0.313, 0.3778, 0.2417, 0.3026, 0.9923], [0.3136, 0.3706, 0.3431, 0.4068, 0.9996], [0.3137, 0.3774, 0.4471, 0.508, 0.9984], [0.3125, 0.3735, 0.5445, 0.6107, 0.9989], [0.3144, 0.3717, 0.6481, 0.7118, 0.9996], [0.3929, 0.4589, 0.1377, 0.2125, 0.986], [0.3924, 0.4597, 0.2427, 0.3187, 0.9272], [0.3953, 0.4566, 0.3432, 0.4119, 0.981], [0.3941, 0.455, 0.4393, 0.5094, 0.9977], [0.3951, 0.4585, 0.5427, 0.6087, 0.9994], [0.474, 0.5534, 0.1371, 0.219, 0.9916], [0.4787, 0.5501, 0.2341, 0.3187, 0.9994], [0.4814, 0.5498, 0.3409, 0.4172, 0.9998], [0.4796, 0.5486, 0.4433, 0.5154, 0.9997], [0.4789, 0.5482, 0.5429, 0.6219, 0.9997], [0.4799, 0.5538, 0.6419, 0.7198, 0.9975], [0.5626, 0.6316, 0.1392, 0.2177, 0.9993], [0.5655, 0.6347, 0.2348, 0.3087, 0.9997], [0.5647, 0.6321, 0.3379, 0.4138, 0.9998], [0.5663, 0.633, 0.4388, 0.5128, 0.9998], [0.564, 0.6342, 0.539, 0.6135, 0.9998], [0.5595, 0.634, 0.6404, 0.7193, 0.9978], [0.8761, 0.9519, 0.1995, 0.2643, 0.9808], [0.8834, 0.9527, 0.2594, 0.3291, 0.9995]], [[0.1405, 0.2076, 0.1491, 0.2227, 0.9982], [0.1419, 0.2102, 0.2511, 0.3213, 0.9998], [0.1392, 0.2079, 0.3522, 0.4214, 0.9996], [0.1407, 0.2074, 0.4538, 0.5279, 0.9997], [0.1376, 0.2088, 0.5522, 0.6252, 0.9998], [0.1387, 0.2088, 0.6563, 0.7303, 0.9983], [0.2244, 0.296, 0.1499, 0.2278, 0.9991], [0.2259, 0.2966, 0.2544, 0.3274, 0.9996], [0.2266, 0.2932, 0.3523, 0.4327, 0.9997], [0.2243, 0.2941, 0.4535, 0.5305, 0.9994], [0.2249, 0.2964, 0.5583, 0.6348, 0.9995], [0.226, 0.296, 0.6582, 0.7334, 0.9996], [0.311, 0.3712, 0.1545, 0.2213, 0.9994], [0.3124, 0.3754, 0.2571, 0.3189, 0.9992], [0.3128, 0.3739, 0.3539, 0.4183, 0.9992], [0.3138, 0.3714, 0.457, 0.5222, 0.9994], [0.3119, 0.3761, 0.5585, 0.6219, 0.9986], [0.309, 0.3709, 0.6594, 0.7291, 0.9996], [0.3928, 0.4571, 0.156, 0.222, 0.9978], [0.3938, 0.4551, 0.2544, 0.3218, 0.9995], [0.3951, 0.4546, 0.3555, 0.4233, 0.9996], [0.393, 0.459, 0.4537, 0.5271, 0.7741], [0.3903, 0.4676, 0.4543, 0.5402, 0.5138], [0.3925, 0.4577, 0.5557, 0.6241, 0.9982], [0.3949, 0.4571, 0.663, 0.7277, 0.9996], [0.4784, 0.5472, 0.1489, 0.2273, 0.9996], [0.479, 0.5521, 0.2545, 0.3268, 0.9997], [0.4802, 0.5422, 0.3538, 0.4246, 0.9998], [0.4818, 0.5494, 0.4537, 0.5249, 0.9998], [0.4797, 0.5471, 0.5566, 0.634, 0.9997], [0.4794, 0.5436, 0.6576, 0.7319, 0.9996], [0.5614, 0.6316, 0.1496, 0.2234, 0.9992], [0.5652, 0.6345, 0.2506, 0.3244, 0.9998], [0.5619, 0.6327, 0.3506, 0.4224, 0.9998], [0.5666, 0.631, 0.4525, 0.5235, 0.9998], [0.5639, 0.6334, 0.5574, 0.625, 0.9998], [0.5629, 0.6315, 0.6565, 0.7299, 0.9993], [0.704, 0.7809, 0.2639, 0.3427, 0.7017], [0.8741, 0.9551, 0.197, 0.2664, 0.8222], [0.8853, 0.9525, 0.2531, 0.3209, 0.9997]]], "space+moc": [[[0.1437, 0.2078, 0.1384, 0.2074, 0.9997], [0.1397, 0.2087, 0.2334, 0.3075, 0.9998], [0.142, 0.2091, 0.3427, 0.4093, 0.9994], [0.1403, 0.2091, 0.4417, 0.5108, 0.9997], [0.1396, 0.2108, 0.5404, 0.6116, 0.9997], [0.1405, 0.208, 0.6452, 0.7148, 0.9995], [0.2272, 0.2984, 0.1319, 0.2192, 0.997], [0.2255, 0.2986, 0.2387, 0.3188, 0.9977], [0.2255, 0.2977, 0.3393, 0.4192, 0.9985], [0.2248, 0.2959, 0.4437, 0.5186, 0.9994], [0.2269, 0.2977, 0.5394, 0.6205, 0.9995], [0.225, 0.2989, 0.64, 0.7171, 0.9966], [0.316, 0.3726, 0.1415, 0.2056, 0.9997], [0.3151, 0.3788, 0.2418, 0.3033, 0.9755], [0.3134, 0.371, 0.3428, 0.407, 0.9997], [0.3142, 0.3779, 0.4478, 0.5097, 0.9975], [0.3138, 0.3757, 0.5439, 0.6103, 0.9985], [0.315, 0.3714, 0.6471, 0.7113, 0.9995], [0.394, 0.4603, 0.1408, 0.2132, 0.9929], [0.3951, 0.4615, 0.245, 0.321, 0.9226], [0.3981, 0.4585, 0.3452, 0.4127, 0.9863], [0.3957, 0.4579, 0.4409, 0.5118, 0.9912], [0.3973, 0.4587, 0.5407, 0.6068, 0.9994], [0.3923, 0.4599, 0.6354, 0.7073, 0.5772], [0.4737, 0.552, 0.1367, 0.2197, 0.9887], [0.479, 0.5487, 0.237, 0.3185, 0.9994], [0.4817, 0.5484, 0.3418, 0.419, 0.9998], [0.4803, 0.5483, 0.4447, 0.5153, 0.9997], [0.4797, 0.5481, 0.5443, 0.6213, 0.9997], [0.4803, 0.5537, 0.6429, 0.7183, 0.9987], [0.5654, 0.6327, 0.1348, 0.2146, 0.9991], [0.5675, 0.6353, 0.2307, 0.3036, 0.9997], [0.5648, 0.6314, 0.333, 0.4101, 0.9998], [0.5676, 0.6322, 0.4369, 0.5092, 0.9998], [0.5657, 0.6331, 0.5344, 0.6081, 0.9998], [0.5621, 0.6341, 0.6389, 0.7168, 0.9982], [0.8776, 0.9519, 0.2011, 0.2656, 0.9593], [0.8842, 0.9535, 0.2613, 0.3306, 0.9993]], [[0.1413, 0.209, 0.1517, 0.2226, 0.9989], [0.1397, 0.2101, 0.2527, 0.3207, 0.9998], [0.1394, 0.2091, 0.3516, 0.4234, 0.9997], [0.1414, 0.2066, 0.4553, 0.5273, 0.9997], [0.1379, 0.2085, 0.5527, 0.6254, 0.9998], [0.1392, 0.2099, 0.6576, 0.73, 0.9976], [0.2243, 0.2956, 0.1497, 0.228, 0.9991], [0.2258, 0.2948, 0.2534, 0.3257, 0.9996], [0.2262, 0.295, 0.3512, 0.43, 0.9997], [0.2265, 0.2949, 0.454, 0.529, 0.9995], [0.226, 0.2961, 0.557, 0.6327, 0.9995], [0.2275, 0.2969, 0.6584, 0.7331, 0.9994], [0.3101, 0.3713, 0.156, 0.2215, 0.9996], [0.3127, 0.3753, 0.2573, 0.3201, 0.9987], [0.3135, 0.3744, 0.3532, 0.4183, 0.9989], [0.3149, 0.3727, 0.4565, 0.5226, 0.9988], [0.3142, 0.3773, 0.559, 0.6214, 0.9973], [0.311, 0.3711, 0.6594, 0.7288, 0.9996], [0.3941, 0.4579, 0.1572, 0.2244, 0.9983], [0.3954, 0.4575, 0.2549, 0.3236, 0.9994], [0.397, 0.4567, 0.3552, 0.4245, 0.9995], [0.3946, 0.4591, 0.4527, 0.5247, 0.797], [0.3937, 0.4589, 0.5569, 0.6258, 0.9975], [0.3969, 0.4584, 0.6631, 0.7274, 0.9996], [0.4781, 0.5471, 0.1479, 0.2276, 0.9994], [0.4784, 0.5513, 0.2531, 0.3252, 0.9997], [0.4809, 0.5435, 0.3545, 0.425, 0.9998], [0.4817, 0.549, 0.455, 0.525, 0.9998], [0.4798, 0.548, 0.557, 0.6329, 0.9997], [0.4801, 0.5444, 0.6587, 0.7325, 0.9995], [0.5615, 0.6322, 0.1478, 0.2223, 0.999], [0.5653, 0.6343, 0.2461, 0.3197, 0.9998], [0.5638, 0.6333, 0.3449, 0.4192, 0.9998], [0.568, 0.631, 0.4499, 0.52, 0.9998], [0.5648, 0.6316, 0.5528, 0.6197, 0.9998], [0.5635, 0.6309, 0.6552, 0.7293, 0.9993], [0.7059, 0.7829, 0.261, 0.3377, 0.6599], [0.8752, 0.9531, 0.1977, 0.2663, 0.7412], [0.8861, 0.9535, 0.2554, 0.3226, 0.9997]]]}, "pca": {"space+m": [{"x": -0.649, "y": -0.818, "cls": 1}, {"x": 1.2, "y": 1.301, "cls": 5}, {"x": -0.026, "y": 0.07, "cls": 4}, {"x": -0.031, "y": -0.41, "cls": 3}, {"x": 1.763, "y": 0.916, "cls": 6}, {"x": -0.292, "y": -1.444, "cls": 4}, {"x": 1.068, "y": 1.096, "cls": 5}, {"x": -0.006, "y": -1.192, "cls": 4}, {"x": 1.047, "y": -1.379, "cls": 5}, {"x": 1.022, "y": -0.744, "cls": 5}, {"x": 0.684, "y": -1.543, "cls": 5}, {"x": 1.756, "y": 0.897, "cls": 6}, {"x": -1.465, "y": -1.088, "cls": 2}, {"x": 0.703, "y": -0.221, "cls": 5}, {"x": 0.854, "y": 2.19, "cls": 4}, {"x": 0.075, "y": -0.577, "cls": 3}, {"x": -1.447, "y": -0.855, "cls": 2}, {"x": -0.621, "y": -0.992, "cls": 1}, {"x": 0.76, "y": 2.239, "cls": 1}, {"x": -0.057, "y": -0.672, "cls": 4}, {"x": -1.777, "y": 1.725, "cls": 2}, {"x": -2.015, "y": 0.005, "cls": 2}, {"x": -0.281, "y": -0.152, "cls": 4}, {"x": 0.659, "y": -0.87, "cls": 3}, {"x": 0.398, "y": -0.017, "cls": 5}, {"x": -1.703, "y": -0.546, "cls": 2}, {"x": 0.99, "y": 1.417, "cls": 5}, {"x": 1.022, "y": 0.88, "cls": 5}, {"x": -0.465, "y": -1.231, "cls": 1}, {"x": 0.446, "y": -0.234, "cls": 3}, {"x": -0.409, "y": -0.308, "cls": 1}, {"x": 0.958, "y": 1.099, "cls": 5}, {"x": 0.774, "y": 0.8, "cls": 5}, {"x": 1.261, "y": 0.998, "cls": 5}, {"x": 0.022, "y": -0.631, "cls": 3}, {"x": 1.196, "y": 0.314, "cls": 3}, {"x": -0.2, "y": -0.474, "cls": 4}, {"x": -0.247, "y": -1.749, "cls": 4}, {"x": -0.415, "y": -0.905, "cls": 1}, {"x": 0.286, "y": -0.851, "cls": 3}, {"x": -0.394, "y": 0.08, "cls": 1}, {"x": 1.819, "y": -1.157, "cls": 6}, {"x": -0.923, "y": 0.392, "cls": 3}, {"x": 0.588, "y": -0.998, "cls": 5}, {"x": 0.28, "y": -1.118, "cls": 3}, {"x": -1.34, "y": 0.096, "cls": 2}, {"x": 1.909, "y": 0.348, "cls": 6}, {"x": -2.006, "y": 1.236, "cls": 2}, {"x": -0.071, "y": -0.101, "cls": 4}, {"x": -0.569, "y": 0.614, "cls": 1}, {"x": 0.091, "y": -0.341, "cls": 4}, {"x": 1.988, "y": 0.888, "cls": 6}, {"x": -1.324, "y": -0.656, "cls": 2}, {"x": -0.403, "y": -1.171, "cls": 1}, {"x": -1.194, "y": -0.104, "cls": 3}, {"x": -0.46, "y": -0.326, "cls": 1}, {"x": 1.971, "y": 0.899, "cls": 6}, {"x": 0.434, "y": 0.553, "cls": 4}, {"x": -0.686, "y": -0.289, "cls": 0}, {"x": -1.057, "y": 0.085, "cls": 3}, {"x": 0.573, "y": -1.319, "cls": 3}, {"x": 0.828, "y": -1.641, "cls": 5}, {"x": -0.453, "y": -0.172, "cls": 1}, {"x": -0.643, "y": -0.49, "cls": 4}, {"x": -1.812, "y": 0.947, "cls": 2}, {"x": -0.574, "y": -0.568, "cls": 1}, {"x": 1.208, "y": 1.217, "cls": 5}, {"x": -0.542, "y": -1.119, "cls": 0}, {"x": 2.271, "y": 0.7, "cls": 6}, {"x": -0.522, "y": -1.229, "cls": 1}, {"x": 1.835, "y": 0.445, "cls": 6}, {"x": -0.559, "y": -0.486, "cls": 1}, {"x": -0.223, "y": -0.514, "cls": 4}, {"x": -0.007, "y": 0.311, "cls": 4}, {"x": -0.331, "y": 0.143, "cls": 4}, {"x": -0.152, "y": -0.281, "cls": 4}, {"x": 1.222, "y": 1.179, "cls": 5}, {"x": -0.614, "y": -0.179, "cls": 1}, {"x": 0.05, "y": -0.111, "cls": 3}, {"x": -0.737, "y": -1.503, "cls": 4}, {"x": 0.985, "y": 1.14, "cls": 5}, {"x": -1.14, "y": 0.55, "cls": 2}, {"x": 0.883, "y": 1.335, "cls": 5}, {"x": -0.099, "y": -0.964, "cls": 4}, {"x": -0.54, "y": -0.358, "cls": 1}, {"x": -0.83, "y": -0.265, "cls": 1}, {"x": 0.654, "y": -0.521, "cls": 3}, {"x": -1.785, "y": 0.805, "cls": 2}, {"x": -0.454, "y": -0.187, "cls": 1}, {"x": -2.025, "y": 1.305, "cls": 2}, {"x": -0.375, "y": -0.165, "cls": 1}, {"x": -0.173, "y": -0.396, "cls": 4}, {"x": -0.797, "y": -0.252, "cls": 1}, {"x": -0.03, "y": 0.061, "cls": 4}, {"x": 2.199, "y": 0.707, "cls": 6}, {"x": 0.642, "y": -0.738, "cls": 5}, {"x": -1.197, "y": 1.311, "cls": 2}, {"x": 1.842, "y": -0.981, "cls": 6}, {"x": -1.998, "y": 0.897, "cls": 2}, {"x": -1.697, "y": 0.665, "cls": 2}, {"x": -0.042, "y": 0.324, "cls": 4}, {"x": -0.923, "y": 0.014, "cls": 3}, {"x": -0.143, "y": -1.048, "cls": 3}, {"x": -0.625, "y": 0.084, "cls": 1}, {"x": -1.482, "y": -0.462, "cls": 2}, {"x": 0.703, "y": -0.221, "cls": 5}, {"x": 2.017, "y": 0.47, "cls": 6}, {"x": 0.033, "y": -0.434, "cls": 4}, {"x": -0.712, "y": -0.28, "cls": 1}, {"x": -1.415, "y": 0.07, "cls": 2}], "space+moc": [{"x": 1.908, "y": -0.161, "cls": 6}, {"x": 1.091, "y": -1.837, "cls": 5}, {"x": 0.001, "y": -0.629, "cls": 4}, {"x": -2.092, "y": -1.01, "cls": 2}, {"x": 1.224, "y": -1.8, "cls": 5}, {"x": -0.343, "y": 0.648, "cls": 1}, {"x": -1.173, "y": -0.844, "cls": 3}, {"x": 0.19, "y": -0.265, "cls": 3}, {"x": -1.645, "y": 0.868, "cls": 2}, {"x": -0.41, "y": 0.105, "cls": 1}, {"x": -0.362, "y": 0.957, "cls": 1}, {"x": 1.385, "y": -1.449, "cls": 5}, {"x": -0.348, "y": -0.359, "cls": 4}, {"x": -2.148, "y": -0.546, "cls": 2}, {"x": 0.005, "y": -0.587, "cls": 4}, {"x": -0.746, "y": -0.949, "cls": 1}, {"x": 0.183, "y": -0.753, "cls": 0}, {"x": -0.976, "y": 1.054, "cls": 4}, {"x": 1.395, "y": 1.177, "cls": 5}, {"x": 0.999, "y": 1.238, "cls": 5}, {"x": -0.465, "y": -0.688, "cls": 4}, {"x": -2.323, "y": 0.375, "cls": 2}, {"x": 0.129, "y": 2.131, "cls": 4}, {"x": -0.088, "y": -0.116, "cls": 4}, {"x": 0.897, "y": -1.178, "cls": 5}, {"x": -0.879, "y": 0.883, "cls": 4}, {"x": -0.575, "y": -0.377, "cls": 1}, {"x": 2.388, "y": -0.444, "cls": 6}, {"x": -0.43, "y": 0.67, "cls": 1}, {"x": -0.027, "y": -0.307, "cls": 3}, {"x": -0.88, "y": -0.868, "cls": 1}, {"x": -1.759, "y": 1.304, "cls": 2}, {"x": -2.163, "y": -0.201, "cls": 2}, {"x": -0.592, "y": -0.205, "cls": 1}, {"x": 0.087, "y": -1.214, "cls": 4}, {"x": -0.245, "y": -0.646, "cls": 1}, {"x": 1.924, "y": -0.051, "cls": 6}, {"x": 0.205, "y": -0.042, "cls": 4}, {"x": -0.291, "y": 0.055, "cls": 1}, {"x": 0.058, "y": -0.152, "cls": 3}, {"x": 1.152, "y": -0.093, "cls": 3}, {"x": -0.501, "y": -0.341, "cls": 4}, {"x": 1.877, "y": -0.029, "cls": 6}, {"x": 2.721, "y": 0.813, "cls": 6}, {"x": 1.432, "y": 0.374, "cls": 5}, {"x": -1.745, "y": 0.855, "cls": 2}, {"x": -0.632, "y": -0.857, "cls": 1}, {"x": -0.622, "y": -0.528, "cls": 1}, {"x": -1.091, "y": 0.376, "cls": 3}, {"x": -1.699, "y": 0.49, "cls": 2}, {"x": 2.046, "y": -0.231, "cls": 6}, {"x": -2.019, "y": -1.122, "cls": 2}, {"x": 1.794, "y": 1.37, "cls": 6}, {"x": 0.072, "y": -0.381, "cls": 3}, {"x": -1.071, "y": -0.649, "cls": 3}, {"x": 2.162, "y": 0.312, "cls": 6}, {"x": -0.613, "y": 0.209, "cls": 1}, {"x": 0.705, "y": -0.449, "cls": 5}, {"x": -1.205, "y": -0.827, "cls": 3}, {"x": -0.461, "y": 0.032, "cls": 4}, {"x": 0.971, "y": 1.099, "cls": 5}, {"x": -0.344, "y": 0.651, "cls": 1}, {"x": 2.363, "y": 0.577, "cls": 6}, {"x": -1.648, "y": -0.216, "cls": 2}, {"x": -2.157, "y": -0.505, "cls": 2}, {"x": 0.871, "y": 0.844, "cls": 6}, {"x": 0.191, "y": -0.822, "cls": 3}, {"x": -1.867, "y": 1.003, "cls": 2}, {"x": -0.044, "y": 1.206, "cls": 4}, {"x": 2.067, "y": 0.747, "cls": 6}, {"x": 1.052, "y": -1.82, "cls": 5}, {"x": -0.232, "y": 0.246, "cls": 4}, {"x": -0.144, "y": 0.014, "cls": 4}, {"x": -1.386, "y": -0.502, "cls": 3}, {"x": -0.833, "y": 0.859, "cls": 4}, {"x": -0.563, "y": -0.779, "cls": 1}, {"x": 0.205, "y": -0.837, "cls": 3}, {"x": -0.457, "y": -0.173, "cls": 1}, {"x": 0.253, "y": -2.017, "cls": 4}, {"x": -1.775, "y": 0.622, "cls": 2}, {"x": -0.57, "y": -0.359, "cls": 1}, {"x": -1.421, "y": -0.031, "cls": 3}, {"x": 2.552, "y": -0.002, "cls": 6}, {"x": -2.08, "y": 1.17, "cls": 2}, {"x": -1.671, "y": -0.231, "cls": 2}, {"x": -1.998, "y": -1.034, "cls": 2}, {"x": -0.728, "y": 1.768, "cls": 4}, {"x": -2.174, "y": -0.59, "cls": 2}, {"x": -0.654, "y": 0.374, "cls": 3}, {"x": -0.475, "y": 1.02, "cls": 4}, {"x": -0.478, "y": -0.684, "cls": 1}, {"x": -0.668, "y": 0.499, "cls": 4}, {"x": 1.059, "y": -0.866, "cls": 5}, {"x": -2.015, "y": -1.008, "cls": 2}, {"x": 1.547, "y": 0.15, "cls": 6}, {"x": -1.218, "y": -0.115, "cls": 2}, {"x": -1.705, "y": -1.549, "cls": 2}, {"x": 0.065, "y": -0.277, "cls": 3}, {"x": -2.321, "y": 0.045, "cls": 2}, {"x": 0.979, "y": -1.363, "cls": 5}, {"x": -0.579, "y": 0.273, "cls": 4}, {"x": -1.65, "y": 0.458, "cls": 2}, {"x": -0.777, "y": 1.736, "cls": 4}, {"x": 1.104, "y": -0.348, "cls": 5}, {"x": -1.754, "y": 1.144, "cls": 2}, {"x": 0.514, "y": -0.122, "cls": 3}, {"x": 1.224, "y": -1.8, "cls": 5}, {"x": -1.442, "y": 1.669, "cls": 2}, {"x": -1.528, "y": -0.471, "cls": 2}, {"x": -0.891, "y": 0.356, "cls": 3}]}}, "tennis": {"name": "Tennis", "classes": ["Player", "Enemy", "Ball"], "samples": [{"frame": "tennis_f0.png", "h": 210, "w": 160, "gt_boxes": [[0.0952, 0.2048, 0.4125, 0.4938], [0.7143, 0.8238, 0.4, 0.4812], [0.2048, 0.2143, 0.4313, 0.4437]], "gt_labels": [0, 1, 2]}, {"frame": "tennis_f1.png", "h": 210, "w": 160, "gt_boxes": [[0.1524, 0.2619, 0.3625, 0.4437], [0.7571, 0.8667, 0.375, 0.4563], [0.3095, 0.319, 0.4062, 0.4187]], "gt_labels": [0, 1, 2]}], "predBoxes": {"space": [[], []], "space+m": [[[0.0911, 0.2062, 0.3909, 0.4628, 0.9997], [0.7146, 0.8233, 0.3807, 0.4515, 0.9997]], [[0.1491, 0.2606, 0.3534, 0.4249, 0.9995], [0.7567, 0.8634, 0.3531, 0.4301, 0.9653]]], "space+moc": [[[0.09, 0.2072, 0.393, 0.4631, 0.9997], [0.7133, 0.8238, 0.3821, 0.4536, 0.9997]], [[0.1471, 0.2599, 0.3542, 0.4262, 0.9993], [0.7559, 0.8628, 0.3538, 0.4316, 0.9517]]]}, "pca": {"space+m": [{"x": -0.638, "y": 1.535, "cls": 1}, {"x": 2.245, "y": 0.961, "cls": 0}, {"x": -0.103, "y": -2.29, "cls": 2}, {"x": 2.519, "y": -0.285, "cls": 0}, {"x": -2.048, "y": -0.479, "cls": 1}, {"x": 0.895, "y": -2.286, "cls": 0}, {"x": -1.117, "y": 1.263, "cls": 1}, {"x": 2.015, "y": 0.781, "cls": 0}, {"x": -2.799, "y": -1.489, "cls": 1}, {"x": -2.181, "y": 1.334, "cls": 1}, {"x": 0.644, "y": -1.588, "cls": 0}, {"x": -0.166, "y": -2.226, "cls": 2}, {"x": -0.229, "y": -2.112, "cls": 2}, {"x": -0.699, "y": 2.716, "cls": 1}, {"x": 2.595, "y": 1.167, "cls": 0}, {"x": 0.781, "y": -2.251, "cls": 0}, {"x": -0.103, "y": -2.29, "cls": 2}, {"x": -1.685, "y": 2.133, "cls": 1}, {"x": -1.407, "y": 1.857, "cls": 1}, {"x": 2.474, "y": 0.837, "cls": 0}, {"x": 2.595, "y": 1.167, "cls": 0}, {"x": 2.153, "y": -0.175, "cls": 0}, {"x": -2.841, "y": -1.495, "cls": 1}, {"x": 2.6, "y": 1.275, "cls": 0}, {"x": -1.26, "y": 1.923, "cls": 1}, {"x": 1.88, "y": 0.205, "cls": 0}, {"x": -0.103, "y": -2.29, "cls": 2}, {"x": 2.465, "y": 0.708, "cls": 0}, {"x": -2.901, "y": -1.509, "cls": 1}, {"x": -2.683, "y": -1.444, "cls": 1}, {"x": -1.401, "y": 1.857, "cls": 1}, {"x": -1.407, "y": 1.857, "cls": 1}, {"x": -0.369, "y": -2.399, "cls": 0}, {"x": 1.489, "y": 0.299, "cls": 0}, {"x": -3.024, "y": -1.051, "cls": 1}, {"x": 1.649, "y": -0.638, "cls": 0}, {"x": -2.812, "y": -1.521, "cls": 1}, {"x": 1.149, "y": -1.719, "cls": 0}, {"x": 1.694, "y": -0.382, "cls": 0}, {"x": -1.253, "y": 1.926, "cls": 1}, {"x": -2.505, "y": 0.326, "cls": 2}, {"x": 2.244, "y": 0.106, "cls": 0}, {"x": -0.103, "y": -2.29, "cls": 2}, {"x": -0.433, "y": -2.65, "cls": 0}, {"x": 1.939, "y": -0.024, "cls": 0}, {"x": 2.423, "y": 0.198, "cls": 0}, {"x": 2.415, "y": 0.499, "cls": 0}, {"x": 2.245, "y": 0.961, "cls": 0}, {"x": -0.229, "y": -2.112, "cls": 2}, {"x": 2.245, "y": 0.961, "cls": 0}, {"x": -1.979, "y": 1.967, "cls": 1}, {"x": -0.103, "y": -2.29, "cls": 2}, {"x": -0.23, "y": -2.112, "cls": 2}, {"x": -1.093, "y": 1.988, "cls": 1}, {"x": -1.089, "y": 1.949, "cls": 1}, {"x": -0.958, "y": 0.943, "cls": 1}, {"x": -1.073, "y": 1.562, "cls": 1}, {"x": 2.634, "y": 0.55, "cls": 0}, {"x": -1.401, "y": 1.857, "cls": 1}, {"x": 2.271, "y": -0.295, "cls": 0}, {"x": -0.696, "y": 2.716, "cls": 1}, {"x": -0.23, "y": -2.112, "cls": 2}, {"x": 1.216, "y": -2.552, "cls": 0}, {"x": 2.075, "y": -0.261, "cls": 0}, {"x": 2.284, "y": 0.743, "cls": 0}, {"x": 1.048, "y": -2.278, "cls": 0}, {"x": -1.401, "y": 1.857, "cls": 1}, {"x": 2.893, "y": -0.092, "cls": 0}, {"x": -2.655, "y": -1.433, "cls": 1}, {"x": -2.186, "y": 1.494, "cls": 1}, {"x": -1.202, "y": 1.944, "cls": 1}, {"x": -2.834, "y": -1.501, "cls": 1}, {"x": -1.948, "y": 0.907, "cls": 1}, {"x": -0.788, "y": 1.374, "cls": 1}, {"x": -1.404, "y": 1.857, "cls": 1}, {"x": -1.004, "y": 1.967, "cls": 1}, {"x": -2.842, "y": -1.482, "cls": 1}, {"x": -0.103, "y": -2.29, "cls": 2}, {"x": 2.245, "y": 0.961, "cls": 0}, {"x": 1.863, "y": -0.061, "cls": 0}, {"x": 0.854, "y": -0.694, "cls": 0}, {"x": 0.692, "y": 0.464, "cls": 0}, {"x": -0.166, "y": -2.226, "cls": 2}, {"x": 1.789, "y": 0.3, "cls": 0}, {"x": 2.6, "y": 1.275, "cls": 0}, {"x": 0.599, "y": -2.09, "cls": 0}, {"x": -1.898, "y": 1.266, "cls": 1}, {"x": 1.442, "y": 0.77, "cls": 0}, {"x": -0.644, "y": 1.285, "cls": 1}, {"x": 0.488, "y": -1.443, "cls": 0}, {"x": 1.773, "y": -0.423, "cls": 0}, {"x": -1.008, "y": -1.468, "cls": 1}, {"x": 1.193, "y": -1.755, "cls": 0}, {"x": 0.145, "y": -2.147, "cls": 0}, {"x": 0.277, "y": -1.441, "cls": 0}, {"x": 2.475, "y": -0.948, "cls": 0}, {"x": 2.881, "y": -0.095, "cls": 0}, {"x": -1.404, "y": 1.857, "cls": 1}, {"x": -2.04, "y": -0.78, "cls": 1}, {"x": -2.894, "y": -1.497, "cls": 1}, {"x": -0.929, "y": 1.442, "cls": 1}, {"x": -0.949, "y": 1.711, "cls": 1}, {"x": 2.244, "y": 0.106, "cls": 0}, {"x": 0.694, "y": -2.387, "cls": 0}, {"x": -1.404, "y": 1.857, "cls": 1}, {"x": 1.145, "y": -2.792, "cls": 0}, {"x": 1.778, "y": -0.176, "cls": 0}, {"x": -0.23, "y": -2.112, "cls": 2}, {"x": -2.656, "y": -1.431, "cls": 1}, {"x": -1.248, "y": 1.84, "cls": 1}], "space+moc": [{"x": -1.382, "y": -1.195, "cls": 1}, {"x": 2.239, "y": -0.812, "cls": 0}, {"x": -0.756, "y": 2.448, "cls": 2}, {"x": 2.43, "y": 0.029, "cls": 0}, {"x": -2.06, "y": 0.55, "cls": 1}, {"x": 1.388, "y": 1.096, "cls": 0}, {"x": -1.561, "y": -1.103, "cls": 1}, {"x": 2.187, "y": -0.486, "cls": 0}, {"x": -2.266, "y": 1.405, "cls": 1}, {"x": 1.921, "y": -0.059, "cls": 0}, {"x": 1.371, "y": 1.098, "cls": 0}, {"x": -0.782, "y": 2.449, "cls": 2}, {"x": -0.889, "y": 2.381, "cls": 2}, {"x": 2.256, "y": -0.437, "cls": 0}, {"x": 2.415, "y": -0.987, "cls": 0}, {"x": 1.48, "y": 1.575, "cls": 0}, {"x": -0.756, "y": 2.448, "cls": 2}, {"x": -1.826, "y": -1.634, "cls": 1}, {"x": -1.675, "y": -1.424, "cls": 1}, {"x": 2.43, "y": -0.681, "cls": 0}, {"x": 2.415, "y": -0.987, "cls": 0}, {"x": 1.923, "y": -0.155, "cls": 0}, {"x": -2.292, "y": 1.397, "cls": 1}, {"x": 2.466, "y": -1.057, "cls": 0}, {"x": -1.468, "y": -1.258, "cls": 1}, {"x": 1.96, "y": -0.311, "cls": 0}, {"x": -0.756, "y": 2.448, "cls": 2}, {"x": 2.391, "y": -0.674, "cls": 0}, {"x": -2.323, "y": 1.474, "cls": 1}, {"x": -2.237, "y": 1.33, "cls": 1}, {"x": -1.665, "y": -1.423, "cls": 1}, {"x": -1.675, "y": -1.424, "cls": 1}, {"x": -2.061, "y": -1.203, "cls": 1}, {"x": -1.431, "y": -1.95, "cls": 1}, {"x": -2.394, "y": 1.071, "cls": 1}, {"x": -2.272, "y": 1.438, "cls": 1}, {"x": -2.292, "y": 1.426, "cls": 1}, {"x": -1.679, "y": -1.153, "cls": 1}, {"x": 1.977, "y": 0.009, "cls": 0}, {"x": -1.463, "y": -1.259, "cls": 1}, {"x": -2.315, "y": 0.385, "cls": 2}, {"x": 2.238, "y": -0.249, "cls": 0}, {"x": -0.756, "y": 2.448, "cls": 2}, {"x": 0.907, "y": 1.712, "cls": 0}, {"x": 2.208, "y": -0.463, "cls": 0}, {"x": 2.423, "y": -0.315, "cls": 0}, {"x": 2.304, "y": -0.636, "cls": 0}, {"x": 2.239, "y": -0.812, "cls": 0}, {"x": -0.889, "y": 2.381, "cls": 2}, {"x": 2.239, "y": -0.812, "cls": 0}, {"x": -1.462, "y": -1.239, "cls": 1}, {"x": -0.756, "y": 2.448, "cls": 2}, {"x": -0.89, "y": 2.381, "cls": 2}, {"x": -1.539, "y": -1.553, "cls": 1}, {"x": -1.432, "y": -1.267, "cls": 1}, {"x": -1.463, "y": -1.261, "cls": 1}, {"x": -1.46, "y": -1.184, "cls": 1}, {"x": -1.922, "y": -0.192, "cls": 2}, {"x": -1.665, "y": -1.423, "cls": 1}, {"x": -1.683, "y": -1.174, "cls": 1}, {"x": 2.172, "y": -0.071, "cls": 0}, {"x": -0.89, "y": 2.381, "cls": 2}, {"x": 1.602, "y": 1.673, "cls": 0}, {"x": 2.052, "y": -0.037, "cls": 0}, {"x": 2.19, "y": -0.528, "cls": 0}, {"x": 1.521, "y": 1.459, "cls": 0}, {"x": -1.665, "y": -1.423, "cls": 1}, {"x": 2.463, "y": -0.374, "cls": 0}, {"x": -2.194, "y": 1.253, "cls": 1}, {"x": 1.275, "y": 0.873, "cls": 0}, {"x": -1.466, "y": -1.263, "cls": 1}, {"x": -2.294, "y": 1.421, "cls": 1}, {"x": -2.071, "y": -1.184, "cls": 1}, {"x": 1.867, "y": -0.03, "cls": 0}, {"x": -1.673, "y": -1.424, "cls": 1}, {"x": -1.505, "y": -1.54, "cls": 1}, {"x": -2.276, "y": 1.393, "cls": 1}, {"x": -0.756, "y": 2.448, "cls": 2}, {"x": 2.239, "y": -0.812, "cls": 0}, {"x": -1.466, "y": -1.389, "cls": 2}, {"x": 1.337, "y": 0.828, "cls": 0}, {"x": 1.736, "y": -0.434, "cls": 0}, {"x": -0.782, "y": 2.449, "cls": 2}, {"x": 2.127, "y": -0.041, "cls": 0}, {"x": 2.466, "y": -1.057, "cls": 0}, {"x": 1.457, "y": 1.429, "cls": 0}, {"x": 2.219, "y": 0.121, "cls": 0}, {"x": 1.973, "y": -0.641, "cls": 0}, {"x": 2.455, "y": -0.266, "cls": 0}, {"x": 1.312, "y": 0.575, "cls": 0}, {"x": 1.752, "y": 0.305, "cls": 0}, {"x": -1.623, "y": 1.041, "cls": 1}, {"x": 1.762, "y": 1.113, "cls": 0}, {"x": -1.479, "y": -1.414, "cls": 1}, {"x": 1.119, "y": 1.061, "cls": 0}, {"x": 2.202, "y": 0.202, "cls": 0}, {"x": -1.846, "y": -0.429, "cls": 1}, {"x": -1.673, "y": -1.424, "cls": 1}, {"x": -1.88, "y": 0.764, "cls": 1}, {"x": -2.312, "y": 1.456, "cls": 1}, {"x": -1.586, "y": -1.08, "cls": 1}, {"x": -1.484, "y": -1.449, "cls": 1}, {"x": 2.238, "y": -0.249, "cls": 0}, {"x": 1.447, "y": 1.468, "cls": 0}, {"x": -1.673, "y": -1.424, "cls": 1}, {"x": 1.646, "y": 1.837, "cls": 0}, {"x": -1.224, "y": -1.861, "cls": 1}, {"x": -0.89, "y": 2.381, "cls": 2}, {"x": -2.195, "y": 1.254, "cls": 1}, {"x": -1.597, "y": -1.418, "cls": 1}]}}};
