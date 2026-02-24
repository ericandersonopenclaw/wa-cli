#!/usr/bin/env node

// wa - Wordle helper
// Usage: wa <word>

const args = process.argv.slice(2);

if (args.includes('--help') || args.length === 0) {
  console.log(`wa 🟩🟨 - Wordle helper

Usage: wa [pattern]

Pattern: use _ for unknown, letters for known
  wa c_ats  → matches "cats", "coats", etc.

Examples:
  wa
  wa _ r _ n
  wa crunch
`);
  process.exit(0);
}

const pattern = args[0].toLowerCase().replace(/[^a-z_]/g, '');

// Common 5-letter words
const words = [
  'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adult', 'after', 'again',
  'agent', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alike', 'alive', 'allow', 'alone',
  'along', 'alter', 'among', 'angel', 'anger', 'angle', 'angry', 'apart', 'apple', 'apply',
  'arena', 'argue', 'arise', 'armor', 'array', 'arrow', 'asset', 'avoid', 'award', 'aware',
  'badly', 'baker', 'bases', 'basic', 'basis', 'beach', 'began', 'begin', 'begun', 'being',
  'below', 'bench', 'billy', 'birth', 'black', 'blade', 'blame', 'blank', 'blast', 'blend',
  'bless', 'blind', 'block', 'blood', 'bloom', 'blown', 'board', 'boost', 'booth', 'bound',
  'brain', 'brand', 'brass', 'brave', 'bread', 'break', 'breed', 'brick', 'bride', 'brief',
  'bring', 'broad', 'broke', 'brown', 'brush', 'build', 'built', 'bunch', 'burst', 'buyer',
  'cable', 'calif', 'carry', 'catch', 'cause', 'chain', 'chair', 'chart', 'chase', 'cheap',
  'check', 'chest', 'chief', 'child', 'china', 'chose', 'civil', 'claim', 'class', 'clean',
  'clear', 'click', 'climb', 'clock', 'close', 'coach', 'coast', 'could', 'count', 'court',
  'cover', 'craft', 'crash', 'crazy', 'cream', 'crime', 'cross', 'crowd', 'crown', 'curve',
  'cycle', 'daily', 'dance', 'dated', 'dealt', 'death', 'debut', 'delay', 'depth', 'doing',
  'doubt', 'dozen', 'draft', 'drain', 'drama', 'drank', 'drawn', 'dream', 'dress', 'drink',
  'drive', 'drove', 'dying', 'eager', 'early', 'earth', 'eight', 'elite', 'empty', 'enemy',
  'enjoy', 'enter', 'entry', 'equal', 'error', 'event', 'every', 'exact', 'exist', 'extra',
  'faith', 'false', 'fault', 'fiber', 'field', 'fifth', 'fifty', 'fight', 'final', 'first',
  'fixed', 'flame', 'flash', 'fleet', 'flesh', 'float', 'flock', 'flood', 'floor', 'flour',
  'fluid', 'flush', 'focus', 'force', 'forge', 'forth', 'forty', 'forum', 'found', 'frame',
  'frank', 'fraud', 'fresh', 'front', 'fruit', 'fully', 'funny', 'giant', 'given', 'glass',
  'globe', 'glory', 'going', 'grace', 'grade', 'grain', 'grand', 'grant', 'grape', 'grasp',
  'grass', 'grave', 'great', 'green', 'greet', 'grief', 'grill', 'gross', 'group', 'grown',
  'guard', 'guess', 'guest', 'guide', 'guilt', 'habit', 'happy', 'harry', 'heart', 'heavy',
  'hence', 'henry', 'horse', 'hotel', 'house', 'human', 'ideal', 'image', 'imply', 'index',
  'inner', 'input', 'issue', 'japan', 'jimmy', 'joint', 'jones', 'judge', 'juice', 'known',
  'label', 'large', 'laser', 'later', 'laugh', 'layer', 'learn', 'lease', 'least', 'leave',
  'legal', 'lemon', 'level', 'lewis', 'light', 'limit', 'links', 'lives', 'local', 'logic',
  'loose', 'lower', 'lucky', 'lunch', 'lying', 'magic', 'major', 'maker', 'march', 'maria',
  'match', 'maybe', 'mayor', 'meant', 'media', 'metal', 'might', 'minor', 'minus', 'mixed',
  'model', 'money', 'month', 'moral', 'motor', 'mount', 'mouse', 'mouth', 'movie', 'music',
  'naive', 'needs', 'never', 'newly', 'night', 'noise', 'north', 'noted', 'novel', 'nurse',
  'occur', 'ocean', 'offer', 'often', 'order', 'other', 'ought', 'outer', 'owned', 'owner',
  'oxide', 'paint', 'panel', 'panic', 'paper', 'party', 'patch', 'pause', 'peace', 'peter',
  'phase', 'phone', 'photo', 'piano', 'piece', 'pilot', 'pitch', 'place', 'plain', 'plane',
  'plant', 'plate', 'plaza', 'point', 'poker', 'polar', 'pound', 'power', 'press', 'price',
  'pride', 'prime', 'print', 'prior', 'prize', 'proof', 'proud', 'prove', 'proxy', 'queen',
  'quest', 'quick', 'quiet', 'quite', 'quote', 'radio', 'raise', 'rally', 'ranch', 'range',
  'rapid', 'ratio', 'reach', 'react', 'ready', 'realm', 'rebel', 'refer', 'reign', 'relax',
  'reply', 'right', 'rival', 'river', 'robin', 'robot', 'rocky', 'roger', 'roman', 'rough',
  'round', 'route', 'royal', 'rural', 'scale', 'scene', 'scope', 'score', 'sense', 'serve',
  'seven', 'shade', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'sheet', 'shelf',
  'shell', 'shift', 'shine', 'shirt', 'shock', 'shoot', 'shore', 'short', 'shout', 'shown',
  'sight', 'sigma', 'since', 'sixth', 'sixty', 'sized', 'skill', 'sleep', 'slide', 'small',
  'smart', 'smell', 'smile', 'smith', 'smoke', 'snake', 'solid', 'solve', 'sorry', 'sound',
  'south', 'space', 'spare', 'speak', 'speed', 'spend', 'spent', 'spite', 'split', 'sport',
  'spray', 'squad', 'stack', 'staff', 'stage', 'stake', 'stamp', 'stand', 'stark', 'start',
  'state', 'steam', 'steel', 'steep', 'stick', 'still', 'stock', 'stone', 'stood', 'store',
  'storm', 'story', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'suite', 'super',
  'sweet', 'swing', 'table', 'taken', 'taste', 'taxes', 'teach', 'teeth', 'terry', 'texas',
  'thank', 'theft', 'their', 'theme', 'there', 'these', 'thick', 'thing', 'think', 'third',
  'those', 'three', 'threw', 'throw', 'tight', 'tired', 'title', 'today', 'token', 'tooth',
  'topic', 'total', 'touch', 'tough', 'tower', 'track', 'trade', 'trail', 'train', 'trait',
  'trash', 'treat', 'trend', 'trial', 'tribe', 'trick', 'tried', 'troop', 'truck', 'truly',
  'trump', 'trunk', 'trust', 'truth', 'twice', 'under', 'undue', 'union', 'unity', 'until',
  'upper', 'upset', 'urban', 'usage', 'usual', 'valid', 'value', 'video', 'virus', 'visit',
  'vital', 'voice', 'waste', 'watch', 'water', 'waves', 'wheel', 'where', 'which', 'while',
  'white', 'whole', 'whose', 'wider', 'width', 'wired', 'woman', 'women', 'world', 'worry',
  'worse', 'worst', 'worth', 'would', 'wound', 'write', 'wrong', 'wrote', 'yield', 'young',
  'youth', 'zebra'
];

const filtered = words.filter(w => {
  if (w.length !== pattern.length) return false;
  for (let i = 0; i < w.length; i++) {
    if (pattern[i] !== '_' && pattern[i] !== w[i]) return false;
  }
  return true;
});

console.log(`\n🟩 ${filtered.length} matches for "${pattern}":\n`);
if (filtered.length > 20) {
  console.log(filtered.slice(0, 20).join(', ') + ' ...');
} else if (filtered.length > 0) {
  console.log(filtered.join(', '));
} else {
  console.log('No matches found');
}
console.log('');