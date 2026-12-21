// Tones and tricky sounds of Vietnamese, for the Tones page (Sounds › Tones), Listen › Hear the tone and
// Listen › Tricky sounds.
//
// Every syllable has a tone, and Vietnamese writes it: no mark, or one of five marks on the vowel. The
// north says six different tones. The south, which this course speaks, says five: hỏi and ngã (ả and ã)
// are written differently and said alike. So in the ear drills they are one answer.
//
//   check(word)      the tones of a word: { syls, tones, tone, pattern, said, why }
//   CHART            the tone chart: the same syllables in every tone
//   CONTRASTS        sets of words that differ only in tone, for the Tones page and the ear drill
//                    (never two words that sound the same in the south, such as mả and mã)
//   CHANGES          more about the tones, one card each, with examples
//   SOUNDS, KINDS    pairs of words one sound apart, for Listen › Tricky sounds
//
// Words: [Vietnamese, guide (from app/lang.js), meaning]. Have a native speaker check them all (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const LIST = ['1', '2', '3', '4', '5'];
  const LABEL = { 1: 'ngang · level', 2: 'huyền · falling', 3: 'sắc · rising', 4: 'hỏi, ngã · dipping', 5: 'nặng · heavy' };
  const SHORT = { 1: 'level', 2: 'falling', 3: 'rising', 4: 'dipping', 5: 'heavy' };
  // Pitch from high (y=2) to low (y=14).
  const CONTOUR = { 1: 'M2 5 H22', 2: 'M2 8 L22 13', 3: 'M2 8 Q12 8.5 22 2', 4: 'M2 7 Q9 16 13 13.5 Q18 11 22 3', 5: 'M2 8 Q8 13 13 14 H15' };
  const TONE_NAMES = { 1: 'level', 2: 'falling', 3: 'rising', 4: 'dipping', 5: 'heavy' };
  const TONE_HOW = {
    1: 'no mark. A calm, level note, a little above the middle of your voice, held to the end',
    2: 'the mark leans down, and so does the voice: start low and let it sink, relaxed, like a sigh',
    3: 'the mark points up: start in the middle and climb to the top, like asking “what?”',
    4: 'the voice dips down and swings back up, like a doubtful “re-ally?”. Two marks, the little hook ả and the wave ã, share this tone in the south',
    5: 'the dot sits under the vowel, and the voice drops to the floor: low, short and heavy',
  };
  // The name of each written mark, for the syllable chips.
  const MARKS = { ngang: 'ngang, no mark', huyen: 'huyền, falling', sac: 'sắc, rising', hoi: 'hỏi, dipping', nga: 'ngã, dipping', nang: 'nặng, heavy' };
  const WHY = {
    ngang: 'no mark at all, so the voice stays level', huyen: 'the mark ` leans down: the falling tone, huyền', sac: 'the mark ´ points up: the rising tone, sắc',
    hoi: 'the little hook is hỏi: the voice dips and comes back up', nga: 'the wave ~ is ngã: in the south, the same dip as hỏi', nang: 'the dot underneath is nặng: low, short and heavy',
  };

  function check(word) {
    const syls = LANG.syllables(word || '');
    if (!syls.length || syls.length > 4) return null;
    const tones = syls.map(s => s.tone);
    return {
      syls, tones, tone: syls.length === 1 ? tones[0] : null, pattern: tones.join('-'), said: tones,
      why: syls.length === 1 ? WHY[syls[0].mark] : 'Each syllable keeps its own tone.',
    };
  }

  const W = (th, en) => [th, LANG.romanize(th), en];

  // The chart: across, syllables; down, the tones.
  const CHART = {
    heads: ['ma', 'la', 'ban', 'co'],
    cols: [
      { key: '1', label: 'a', sub: 'ngang · level' },
      { key: '2', label: 'à', sub: 'huyền · falling' },
      { key: '3', label: 'á', sub: 'sắc · rising' },
      { key: '4', label: 'ả ã', sub: 'hỏi, ngã · dipping' },
      { key: '5', label: 'ạ', sub: 'nặng · heavy' },
    ],
    rows: {
      ma: { 1: [W('ma', 'a ghost')], 2: [W('mà', 'but; which')], 3: [W('má', 'Mum; a cheek')], 4: [W('mả', 'a tomb'), W('mã', 'a horse (in old words)')], 5: [W('mạ', 'a rice seedling')] },
      la: { 1: [W('la', 'to shout')], 2: [W('là', 'to be')], 3: [W('lá', 'a leaf')], 4: [W('lả', 'worn out'), W('lã', 'plain (water)')], 5: [W('lạ', 'strange')] },
      ban: { 1: [W('ban', 'a committee')], 2: [W('bàn', 'a table')], 3: [W('bán', 'to sell')], 4: [W('bản', 'a copy')], 5: [W('bạn', 'a friend; you')] },
      co: { 1: [W('co', 'to shrink')], 2: [W('cò', 'a stork')], 3: [W('có', 'to have; there is')], 4: [W('cỏ', 'grass')], 5: [W('cọ', 'a paintbrush')] },
    },
  };

  // Words that differ only in tone. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'ma', title: 'ma má mà mả mạ', note: 'The famous ones: ghost, Mum, but, tomb, rice seedling. A sixth, mã, sounds like mả in the south.', words: [W('ma', 'a ghost'), W('má', 'Mum'), W('mà', 'but'), W('mả', 'a tomb'), W('mạ', 'a rice seedling')] },
    { key: 'ban', title: 'bàn bán bạn', note: 'A table, to sell, a friend. Sell the table, not the friend.', words: [W('bàn', 'a table'), W('bán', 'to sell'), W('bạn', 'a friend')] },
    { key: 'la', title: 'là lá lạ', note: 'Is, leaf, strange. Là is one of the commonest words there is.', words: [W('là', 'to be'), W('lá', 'a leaf'), W('lạ', 'strange')] },
    { key: 'cho', title: 'chờ chở chợ', note: 'Wait, carry on a bike, market: all useful with a motorbike taxi.', words: [W('chờ', 'to wait'), W('chở', 'to carry (someone)'), W('chợ', 'a market')] },
    { key: 'chao', title: 'chào cháo chảo', note: 'Hello, rice porridge, frying pan.', words: [W('chào', 'hello'), W('cháo', 'rice porridge'), W('chảo', 'a frying pan')] },
    { key: 'ba', title: 'ba or bà', note: 'Ba is level: three, and Dad. Bà falls: grandmother.', words: [W('ba', 'three; Dad'), W('bà', 'grandmother')] },
    { key: 'bay', title: 'bay or bảy', note: 'To fly is level; seven dips.', words: [W('bay', 'to fly'), W('bảy', 'seven')] },
    { key: 'dua', title: 'dưa or dừa', note: 'Melon is level, coconut falls. Order the right juice.', words: [W('dưa', 'a melon'), W('dừa', 'a coconut')] },
    { key: 'muoi', title: 'mươi or mười', note: 'Ten falls, but inside twenty, thirty and forty it is level.', words: [W('mươi', '-ty (tens)'), W('mười', 'ten')] },
    { key: 'moi', title: 'mới or mời', note: 'New rises; to invite falls.', words: [W('mới', 'new'), W('mời', 'to invite')] },
    { key: 'bao', title: 'bao báo bão', note: 'A bag, a newspaper, a storm.', words: [W('bao', 'a bag'), W('báo', 'a newspaper'), W('bão', 'a storm')] },
    { key: 'cam', title: 'cam or cảm', note: 'An orange is level; to feel, as in cảm ơn, dips.', words: [W('cam', 'an orange'), W('cảm', 'to feel')] },
    { key: 'ngu', title: 'ngủ or ngu', note: 'Careful: to sleep dips, stupid is level.', words: [W('ngủ', 'to sleep'), W('ngu', 'stupid')] },
    { key: 'nam', title: 'năm or nằm', note: 'Five, or a year, is level; to lie down falls.', words: [W('năm', 'five; a year'), W('nằm', 'to lie down')] },
    { key: 'tra', title: 'trà or trả', note: 'Tea falls; to pay dips.', words: [W('trà', 'tea'), W('trả', 'to pay')] },
    { key: 'dau', title: 'đầu đâu đậu', note: 'Head, where, bean (and to park).', words: [W('đầu', 'a head'), W('đâu', 'where'), W('đậu', 'a bean; to park')] },
  ];

  // More about the tones, one card each.
  const CHANGES = [
    { key: 'hoi-nga', title: 'Two marks, one tone', note: 'In the south ả and ã sound the same, so you say sửa, to repair, and sữa, milk, alike, and only see the difference on paper. In the north ã is different: it breaks in the middle and jumps up high.',
      words: [W('sửa', 'to repair'), W('sữa', 'milk'), W('nghỉ', 'to rest'), W('nghĩ', 'to think')] },
    { key: 'stops', title: 'Words ending in p, t, c or ch', note: 'They are cut short, so there is only room for two tones: the rising sắc or the heavy nặng. That makes them easy: up, or down.',
      words: [W('hết', 'finished, used up'), W('một', 'one'), W('sách', 'a book'), W('sạch', 'clean')] },
    { key: 'numbers', title: 'Numbers that shift', note: 'After twenty, mười, ten, loses its falling tone: hai mươi. One goes from heavy to rising: hai mươi mốt. Five changes its first letter: mười lăm.',
      words: [W('mười', 'ten'), W('hai mươi', 'twenty'), W('hai mươi mốt', 'twenty-one'), W('mười lăm', 'fifteen')] },
    { key: 'twice', title: 'Said twice, softer', note: 'Say a describing word twice and it means “a bit”. The first one usually gives up its tone and goes level or falling: đỏ, red; đo đỏ, reddish.',
      words: [W('đỏ', 'red'), W('đo đỏ', 'reddish'), W('nhỏ', 'small'), W('nho nhỏ', 'smallish')] },
    { key: 'questions', title: 'Questions keep their tones', note: 'English lifts its voice to ask. In Vietnamese that would change the word, so the voice stays put and a little word at the end does the asking: không, chưa, hả.',
      words: [W('khỏe không', 'are you well?'), W('có không', 'is there any?'), W('ăn chưa', 'eaten yet?'), W('thiệt hả', 'really?')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'u-1', kind: 'uu', title: 'u or ư', words: [W('thu', 'autumn'), W('thư', 'a letter')] },
    { key: 'u-2', kind: 'uu', title: 'u or ư', words: [W('tu', 'to live as a monk'), W('tư', 'fourth')] },
    { key: 'u-3', kind: 'uu', title: 'ua or ưa', words: [W('mua', 'to buy'), W('mưa', 'rain')] },
    { key: 'u-4', kind: 'uu', title: 'ua or ưa', words: [W('cua', 'a crab'), W('cưa', 'a saw')] },
    { key: 'o-1', kind: 'oo', title: 'ô or ơ', words: [W('tối', 'evening; dark'), W('tới', 'to arrive')] },
    { key: 'o-2', kind: 'oo', title: 'ô or ơ', words: [W('mô', 'a mound'), W('mơ', 'to dream')] },
    { key: 'o-3', kind: 'oo', title: 'o or ô', words: [W('lo', 'to worry'), W('lô', 'a lot, a batch')] },
    { key: 'o-4', kind: 'oo', title: 'o, ô or ơ', words: [W('bó', 'a bunch'), W('bố', 'Dad (in the north)'), W('bớ', 'hey!')] },
    { key: 'e-1', kind: 'e', title: 'e or ê', words: [W('me', 'tamarind'), W('mê', 'to be crazy about')] },
    { key: 'e-2', kind: 'e', title: 'e or ê', words: [W('bé', 'little; a small child'), W('bế', 'to carry (a child)')] },
    { key: 'a-1', kind: 'short', title: 'long or short', words: [W('hai', 'two'), W('hay', 'or; interesting')] },
    { key: 'a-2', kind: 'short', title: 'long or short', words: [W('tai', 'an ear'), W('tay', 'a hand')] },
    { key: 'a-3', kind: 'short', title: 'long or short', words: [W('nam', 'south; male'), W('năm', 'five; a year')] },
    { key: 'a-4', kind: 'short', title: 'long or short', words: [W('cao', 'tall'), W('cau', 'an areca palm')] },
    { key: 'th-1', kind: 'puff', title: 't or th', words: [W('tôi', 'I'), W('thôi', 'that’s all; stop')] },
    { key: 'th-2', kind: 'puff', title: 't or th', words: [W('tư', 'fourth'), W('thư', 'a letter')] },
    { key: 'kh-1', kind: 'puff', title: 'c or kh', words: [W('có', 'to have'), W('khó', 'difficult')] },
    { key: 'kh-2', kind: 'puff', title: 'g or kh', words: [W('gỏi', 'a salad'), W('khỏi', 'no need to')] },
    { key: 'd-1', kind: 'd', title: 'd or đ', words: [W('dưa', 'a melon'), W('đưa', 'to hand over')] },
    { key: 'd-2', kind: 'd', title: 't or đ', words: [W('ta', 'we (in poems)'), W('đa', 'a banyan tree')] },
    { key: 'ng-1', kind: 'ng', title: 'ng or n', words: [W('ngon', 'tasty'), W('non', 'young, unripe')] },
    { key: 'ng-2', kind: 'ng', title: 'nh or n', words: [W('nho', 'a grape'), W('no', 'full')] },
    { key: 'ng-3', kind: 'ng', title: 'ng or g', words: [W('ngà', 'ivory'), W('gà', 'a chicken')] },
  ];
  const KINDS = { uu: 'u or ư', oo: 'o, ô or ơ', e: 'e or ê', short: 'Long or short a', puff: 't or th, c or kh', d: 'd, đ or t', ng: 'ng, nh or n' };

  const api = { check, LIST, LABEL, SHORT, CONTOUR, MARKS, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
