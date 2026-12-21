// Songs for the Song tab. Only words that are free to use: a tone chant written for this app, and three
// traditional pieces with no known author: the southern children's song Bắc kim thang, the lullaby Ầu ơ,
// ví dầu, and the folk poem Công cha.
// (A modern song needs its writer's permission; one without it can still be "words only", with
// sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Vietnamese), en (meaning), gloss: [English, Vietnamese] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'chant',
    title: 'Ma má mà mả mạ',
    titleEn: 'The tone chant',
    artist: 'A tone chant · written for this app',
    source: '',
    video: '',
    about: 'One syllable, five tones, five words. Say each line slowly, drawing the tones in the air with your hand, then faster. The last line is a tongue twister every Vietnamese child knows.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'Ma, má, mà, mả, mạ', en: 'ghost, Mum, but, tomb, rice seedling', gloss: [['ghost', 'Ma'], ['Mum', 'má'], ['but', 'mà'], ['tomb', 'mả'], ['rice seedling', 'mạ']] },
        { th: 'La, lá, là, lả, lạ', en: 'shout, leaf, is, worn out, strange', gloss: [['shout', 'La'], ['leaf', 'lá'], ['is', 'là'], ['worn out', 'lả'], ['strange', 'lạ']] },
        { th: 'Ban, bán, bàn, bản, bạn', en: 'committee, sell, table, copy, friend', gloss: [['committee', 'Ban'], ['sell', 'bán'], ['table', 'bàn'], ['copy', 'bản'], ['friend', 'bạn']] },
        { th: 'Co, có, cò, cỏ, cọ', en: 'shrink, have, stork, grass, paintbrush', gloss: [['shrink', 'Co'], ['have', 'có'], ['stork', 'cò'], ['grass', 'cỏ'], ['paintbrush', 'cọ']] },
        { th: 'Buổi trưa ăn bưởi chua', en: 'at noon we eat sour pomelo', gloss: [['at noon', 'Buổi trưa'], ['eat', 'ăn'], ['sour', 'chua'], ['pomelo', 'bưởi']] },
      ] },
    ],
    words: [
      { id: 'song-leaf', en: 'a leaf', th: 'Lá' },
      { id: 'song-pomelo', en: 'a pomelo', th: 'Bưởi' },
      { id: 'song-strange', en: 'strange, unfamiliar', th: 'Lạ' },
    ],
    more: [
      { id: 'song-grass', en: 'grass', th: 'Cỏ' },
      { id: 'song-ghost', en: 'a ghost', th: 'Ma' },
    ],
  },
  {
    id: 'kim-thang',
    title: 'Bắc kim thang',
    titleEn: 'The Stepladder Song',
    artist: 'A children’s song from the south · traditional',
    source: '',
    video: '',
    about: 'Children in the Mekong Delta sing it while hopping round in a ring, one leg hooked over the next child’s. The words are half nonsense, as in any good nursery rhyme: vegetables, house posts, an oil seller who falls off a bridge, and two water birds playing a drum and a horn.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'Bắc kim thang, cà lang bí rợ', en: 'put up the stepladder, sweet potato, pumpkin', gloss: [['put up', 'Bắc'], ['the stepladder', 'kim thang'], ['sweet potato', 'cà lang'], ['pumpkin', 'bí rợ']] },
        { th: 'Cột qua kèo, là kèo qua cột', en: 'post over rafter, rafter over post', gloss: [['post', 'Cột'], ['over', 'qua'], ['rafter', 'kèo'], ['rafter', 'kèo'], ['over', 'qua'], ['post', 'cột']] },
        { th: 'Chú bán dầu qua cầu mà té', en: 'the oil seller crosses the bridge and falls', gloss: [['the oil seller', 'Chú bán dầu'], ['crosses the bridge', 'qua cầu'], ['and', 'mà'], ['falls', 'té']] },
        { th: 'Chú bán ếch ở lại làm chi', en: 'why does the frog seller stay behind?', gloss: [['why', 'làm chi'], ['the frog seller', 'Chú bán ếch'], ['stay behind', 'ở lại']] },
        { th: 'Con le le đánh trống thổi kèn', en: 'the little duck beats the drum and blows the horn', gloss: [['the little duck', 'Con le le'], ['beats the drum', 'đánh trống'], ['blows the horn', 'thổi kèn']] },
        { th: 'Con bìm bịp thổi tò tí te tò te', en: 'the coucal blows toot-tee-toot, toot-toot', gloss: [['the coucal', 'Con bìm bịp'], ['blows', 'thổi'], ['toot-tee-toot, toot-toot', 'tò tí te tò te']] },
      ] },
    ],
    words: [
      { id: 'song-fall', en: 'to fall over (in the south)', th: 'Té' },
      { id: 'song-drum', en: 'to beat a drum', th: 'Đánh trống' },
      { id: 'song-frog', en: 'a frog', th: 'Ếch' },
    ],
    more: [
      { id: 'song-pumpkin', en: 'a pumpkin (in the south)', th: 'Bí rợ' },
      { id: 'song-horn', en: 'to blow a horn', th: 'Thổi kèn' },
    ],
  },
  {
    id: 'au-o',
    title: 'Ầu ơ',
    titleEn: 'The Bamboo Bridge Lullaby',
    artist: 'A lullaby from the south · traditional',
    source: '',
    video: '',
    about: 'The lullaby of the Mekong Delta, sung slowly beside a hammock. A bridge made of a single bamboo pole is hard to cross, and so is life; the mother takes the child by the hand. Ầu ơ is what you sing to a baby, like hush-a-bye.',
    sections: [
      { name: 'Lullaby', lines: [
        { th: 'Ầu ơ, ví dầu cầu ván đóng đinh', en: 'hush-a-bye, though the plank bridge is nailed down', gloss: [['hush-a-bye', 'Ầu ơ'], ['though', 'ví dầu'], ['the plank bridge', 'cầu ván'], ['is nailed down', 'đóng đinh']] },
        { th: 'Cầu tre lắt lẻo gập ghềnh khó đi', en: 'the bamboo bridge is shaky, bumpy and hard to cross', gloss: [['the bamboo bridge', 'Cầu tre'], ['shaky', 'lắt lẻo'], ['bumpy', 'gập ghềnh'], ['hard to cross', 'khó đi']] },
        { th: 'Khó đi mẹ dắt con đi', en: 'it is hard, so Mum takes you by the hand', gloss: [['it is hard', 'Khó đi'], ['Mum', 'mẹ'], ['takes you by the hand', 'dắt con đi']] },
        { th: 'Con đi trường học, mẹ đi trường đời', en: 'you go to school, and Mum to the school of life', gloss: [['you', 'Con'], ['go to', 'đi'], ['school', 'trường học'], ['Mum', 'mẹ'], ['the school of life', 'trường đời']] },
      ] },
    ],
    words: [
      { id: 'song-bamboo', en: 'bamboo', th: 'Tre' },
      { id: 'song-lead', en: 'to lead by the hand', th: 'Dắt' },
      { id: 'song-school', en: 'a school', th: 'Trường học' },
    ],
    more: [
      { id: 'song-shaky', en: 'shaky, wobbly', th: 'Lắt lẻo' },
      { id: 'song-life', en: 'life', th: 'Đời' },
    ],
  },
  {
    id: 'cong-cha',
    title: 'Công cha',
    titleEn: 'A Father’s Work',
    artist: 'A folk poem about parents · traditional',
    source: '',
    video: '',
    about: 'Every Vietnamese child learns these four lines by heart, and they are sung as a lullaby too. They are in the old six-eight verse: a line of six syllables, then a line of eight, with the sixth syllable of the second rhyming with the end of the first.',
    sections: [
      { name: 'Poem', lines: [
        { th: 'Công cha như núi Thái Sơn', en: 'a father’s work is like Mount Thai Son', gloss: [['a father’s', 'cha'], ['work', 'Công'], ['is like', 'như'], ['Mount', 'núi'], ['Thai Son', 'Thái Sơn']] },
        { th: 'Nghĩa mẹ như nước trong nguồn chảy ra', en: 'a mother’s love is like water flowing from the spring', gloss: [['a mother’s', 'mẹ'], ['love', 'Nghĩa'], ['is like', 'như'], ['water', 'nước'], ['flowing', 'chảy ra'], ['from the spring', 'trong nguồn']] },
        { th: 'Một lòng thờ mẹ kính cha', en: 'with all your heart, honour your mother and respect your father', gloss: [['with all your heart', 'Một lòng'], ['honour', 'thờ'], ['mother', 'mẹ'], ['respect', 'kính'], ['father', 'cha']] },
        { th: 'Cho tròn chữ hiếu mới là đạo con', en: 'to be a good child in full is the way of a child', gloss: [['good child', 'chữ hiếu'], ['in full', 'tròn'], ['is', 'mới là'], ['the way', 'đạo'], ['child', 'con']] },
      ] },
    ],
    words: [
      { id: 'song-mountain', en: 'a mountain', th: 'Núi' },
      { id: 'song-spring', en: 'a spring, a source', th: 'Nguồn' },
      { id: 'song-respect', en: 'to respect', th: 'Kính' },
    ],
    more: [
      { id: 'song-flow', en: 'to flow', th: 'Chảy' },
      { id: 'song-duty', en: 'being a good son or daughter', th: 'Chữ hiếu' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
