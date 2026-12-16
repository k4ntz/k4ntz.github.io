import atariScoresData from '@/content/data/atari_human_scores.json';

/* ==========================================================================
   Canonical Atari-57 Human & Random Baselines
   Source: Google DeepMind dqn_zoo/atari_data.py (Agent57 / Badia et al. 2020,
   Mnih et al. 2015, Agarwal et al. 2021 RLiable, DreamerV3, BBF).
   Stored permanently in content/data/atari_human_scores.json for reuse across
   all Atari benchmarks on this site.
   ========================================================================== */

export const ATARI57_META = {
  source: atariScoresData.source,
  sourceUrl: atariScoresData.source_url,
  protocol: atariScoresData.protocol,
  formula: atariScoresData.formula,
};

export const ATARI57_SCORES = atariScoresData.games;

// Map compact JAXAtari / OCAtari game IDs to canonical Atari-57 keys
const SLUG_ALIAS = {
  beamrider: 'beam_rider',
  bankheist: 'bank_heist',
  battlezone: 'battle_zone',
  choppercommand: 'chopper_command',
  crazyclimber: 'crazy_climber',
  demonattack: 'demon_attack',
  doubledunk: 'double_dunk',
  fishingderby: 'fishing_derby',
  icehockey: 'ice_hockey',
  kungfumaster: 'kung_fu_master',
  montezumarevenge: 'montezuma_revenge',
  mspacman: 'ms_pacman',
  namethisgame: 'name_this_game',
  privateeye: 'private_eye',
  roadrunner: 'road_runner',
  spaceinvaders: 'space_invaders',
  stargunner: 'star_gunner',
  timepilot: 'time_pilot',
  upndown: 'up_n_down',
  videopinball: 'video_pinball',
  wizardofwor: 'wizard_of_wor',
  yarsrevenge: 'yars_revenge',
};

export function getAtariBaseline(gameId) {
  if (!gameId) return null;
  const norm = String(gameId).toLowerCase().replace(/[^a-z0-9_]/g, '');
  const key = ATARI57_SCORES[norm] ? norm : SLUG_ALIAS[norm];
  return key ? ATARI57_SCORES[key] : null;
}

/**
 * Standard Human-Normalized Score in percent:
 *   HNS(%) = 100 * (rawScore - randomALE) / (humanALE - randomALE)
 */
export function toHumanNormalizedScore(gameId, rawScore) {
  if (rawScore == null) return null;
  const b = getAtariBaseline(gameId);
  if (!b) return null;
  const denom = b.human - b.random;
  if (Math.abs(denom) < 1e-9) return null;
  return (100 * (rawScore - b.random)) / denom;
}

/**
 * Propagated standard deviation in HNS percentage points:
 *   std_HNS(%) = 100 * rawStd / |humanALE - randomALE|
 */
export function toHumanNormalizedStd(gameId, rawStd) {
  if (rawStd == null) return null;
  const b = getAtariBaseline(gameId);
  if (!b) return null;
  const denom = Math.abs(b.human - b.random);
  if (denom < 1e-9) return null;
  return (100 * Math.abs(rawStd)) / denom;
}

export function computeMedian(values) {
  const valid = values.filter((v) => v != null && Number.isFinite(v)).sort((a, b) => a - b);
  if (!valid.length) return 0;
  const mid = Math.floor(valid.length / 2);
  return valid.length % 2 === 1 ? valid[mid] : (valid[mid - 1] + valid[mid]) / 2;
}
