// The language this app teaches: Vietnamese, as spoken in the south (Saigon). Everything the engine (app.js)
// needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Vietnamese is written in Latin letters, one
// syllable at a time, and every letter and mark says something about the sound. The guide respells each
// syllable for an English reader and keeps the tone mark: xin chào seen chòw, cảm ơn kảhm uhn.
//   d and gi are y, đ is d, r is r, v is v, x is s, s is sh, tr is tr, nh is ny, ph is f, th is tʰ (a t with a puff);
//   ư is eu (oo with the lips spread), ơ and â are uh, ô is oh, o is aw, ê is ay, e is eh.
// The one thing it leaves as written: a final n is often said ng in the south, and a final t like k.
// The tone marks: a (no mark) level, à falling, á rising, ả and ã dipping (one sound in the south), ạ heavy.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // The tone marks, as Unicode takes them apart, and the tone of each. Hỏi and ngã are one tone here.
  const MARK_OF = { '\u0300': 'huyen', '\u0301': 'sac', '\u0309': 'hoi', '\u0303': 'nga', '\u0323': 'nang' };
  const TONE_OF = { ngang: '1', huyen: '2', sac: '3', hoi: '4', nga: '4', nang: '5' };
  const TONES_RE = /[\u0300\u0301\u0309\u0303\u0323]/g;
  const markOf = s => { const m = String(s).normalize('NFD').match(TONES_RE); return m ? MARK_OF[m[0]] : 'ngang'; };
  const toneless = s => String(s).normalize('NFD').replace(TONES_RE, '').normalize('NFC');

  // Words that are not Vietnamese syllables, with their guide.
  const SAID = { canada: 'kah-nah-dah', wifi: 'wai-fai', facebook: 'fays-buk', karaoke: 'kah-rah-oh-kay', email: 'ee-mayl', zalo: 'zah-loh', visa: 'vee-zah', vali: 'vah-lee', sim: 'seem', pin: 'pin', ga: 'gah', taxi: 'tak-see' };

  const FIRST = ['ngh', 'ng', 'nh', 'kh', 'ch', 'th', 'tr', 'ph', 'gh', 'gi', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
  const FIRST_SAID = { ngh: 'ng', nh: 'ny', th: 'tʰ', ph: 'f', gh: 'g', gi: 'y', qu: 'kw', c: 'k', d: 'y', đ: 'd', s: 'sh', x: 's' };
  const LAST = ['ng', 'nh', 'ch', 'n', 'm', 'p', 't', 'c'];
  const LAST_SAID = { c: 'k', nh: 'n', ch: 't' };
  // The vowels before a final consonant, and at the end of a syllable.
  const MID = { a: 'ah', ă: 'a', â: 'uh', e: 'eh', ê: 'ay', i: 'ee', y: 'ee', o: 'aw', ô: 'oh', ơ: 'uh', u: 'oo', ư: 'eu', iê: 'ye', yê: 'ye', uô: 'woh', ươ: 'euh',
    oa: 'wah', oă: 'wa', oe: 'weh', uê: 'way', uy: 'wee', uâ: 'wuh', uyê: 'wye', oo: 'aw' };
  const END = { ...MID, ia: 'eea', ya: 'eea', ua: 'ooa', ưa: 'eua', uya: 'weea', uơ: 'wuh', ai: 'ai', ay: 'ai', ây: 'uhy', ao: 'ow', au: 'ow', âu: 'uhw', eo: 'ehw', êu: 'ayw', iu: 'eew',
    iêu: 'yew', yêu: 'yew', oi: 'oy', ôi: 'ohy', ơi: 'uhy', ui: 'ooy', ưi: 'euy', ưu: 'euw', uôi: 'wohy', ươi: 'euhy', ươu: 'euhw', oai: 'wai', oay: 'wai', uây: 'wuhy' };
  // Before nh and ch the vowel is short: anh ain, ach ait, inh ihn, ich iht.
  const PALATAL = { a: 'ai', oa: 'wai', ê: 'ay', i: 'ih', y: 'ih', uy: 'wih', uê: 'way' };

  // One written syllable taken apart: { ch, first, rest, last, mark, tone, plain, initial, final, text }.
  function syllable(w) {
    const bare = lower(w), plain = toneless(bare), mark = markOf(bare), tone = TONE_OF[mark];
    const as = text => ({ ch: w, plain, mark, tone, initial: '', final: text, text });
    if (SAID[plain]) return as(SAID[plain]);
    let first = FIRST.find(f => plain.startsWith(f)) || '';
    let rest = plain.slice(first.length);
    if (first === 'gi' && !/^[aăâeêioôơuư]/.test(rest)) rest = 'i' + rest; // gì, gìn
    if (first === 'gi' && rest[0] === 'ê') rest = 'i' + rest; // giết
    if (first === 'qu' && !rest) { first = 'c'; rest = 'u'; }
    const last = LAST.find(l => rest.endsWith(l) && rest.length > l.length) || '';
    const mid = last ? rest.slice(0, -last.length) : rest;
    const v = last === 'nh' || last === 'ch' ? PALATAL[mid] : last ? MID[mid] : END[mid];
    if (!v) return as(plain);
    const initial = FIRST_SAID[first] ?? first;
    // The tone mark goes on the first vowel letter of the respelling.
    const fin = v + (LAST_SAID[last] ?? last);
    const accent = { huyen: '\u0300', sac: '\u0301', hoi: '\u0309', nga: '\u0303', nang: '\u0323' }[mark] || '';
    const text = (initial + fin).replace('yy', 'y').replace(/[aeiou]/, c => c + accent).normalize('NFC');
    return { ch: w, plain, mark, tone, initial, final: fin, text };
  }

  // Words of two syllables or more (Vietnamese writes a space inside them). In the course each is one word:
  // it lights up, plays and is explained as a whole. Made from app/lexicon.js; tools/vi.py reads this list too.
  const COMPOUNDS = [
    'cầu nguyện', 'kinh thánh', 'giê-su', 'yêu thương', 'tạ ơn', 'ban phước', 'bình an', 'giáng sinh', 'đầu năm', 'ông bà',
    'a lô', 'anh chị em', 'anh trai', 'anh ấy', 'ba mươi', 'ba mẹ', 'bao giờ', 'bao lâu', 'bao nhiêu', 'bao xa',
    'buồn ngủ', 'buổi trưa', 'buổi tối', 'bà cháu', 'bà cụ', 'bà ngoại', 'bà nội', 'bài hát', 'bài tập', 'bác sĩ',
    'bánh mì', 'bây giờ', 'bãi biển', 'bìm bịp', 'bình tĩnh', 'bí rợ', 'bưu điện', 'bản đồ', 'bảo hiểm', 'bất ngờ',
    'bắt đầu', 'bằng cách nào', 'bến xe', 'bệnh viện', 'bốn mươi', 'chuyến bay', 'chào mừng', 'chìa khóa',
    'chúc mừng', 'chưa bao giờ', 'chị gái', 'chị ấy', 'chợ bến thành', 'chụp hình', 'chụp ảnh', 'chủ nhật',
    'chữ hiếu', 'coi chừng', 'cuối cùng', 'cuối tuần', 'cuộc họp', 'cà lang', 'cà phê', 'càng ngày càng', 'cách đây',
    'cái gì', 'cái nào', 'cái này', 'cái đó', 'câu hỏi', 'có lẽ', 'có phải', 'cô ấy', 'công an', 'công ty',
    'công tác', 'công viên', 'cúp điện', 'căn hộ', 'cơm tấm', 'cơm tối', 'cảm ơn', 'cửa sổ', 'du lịch', 'dù sao',
    'dĩ nhiên', 'dễ chịu', 'dễ thương', 'dị ứng', 'em bé', 'em gái', 'em trai', 'gia đình', 'giáo viên', 'giúp đỡ',
    'giống nhau', 'gập ghềnh', 'gặp lại', 'gỏi cuốn', 'gửi lời thăm', 'hai mươi', 'hy vọng', 'hà nội', 'hành lý',
    'hôm nay', 'hôm qua', 'học sinh', 'hồi trước', 'hồi tối', 'hộ chiếu', 'hội an', 'khi nào', 'khác nhau',
    'khách sạn', 'khát nước', 'không có gì', 'không sao', 'khăn tắm', 'khứ hồi', 'kim thang', 'kẹt xe', 'kế bên',
    'le le', 'làm phiền', 'làm việc', 'làm ơn', 'lát nữa', 'lạc đường', 'lắt lẻo', 'lối ra', 'lớn lên', 'mang theo',
    'may mắn', 'miền bắc', 'miền nam', 'miền quê', 'miễn phí', 'màu xanh', 'màu đỏ', 'máy bay', 'máy lạnh',
    'máy rút tiền', 'máy tính', 'mùa khô', 'mùa mưa', 'mười hai', 'mười lăm', 'mười một', 'mười tám', 'mấy giờ',
    'mật khẩu', 'mắc cười', 'mắc cỡ', 'mặc thử', 'mọi người', 'một chút', 'một hôm', 'mở cửa', 'nghe nhạc',
    'nghe nói', 'nghề gì', 'nghỉ hưu', 'nghỉ ngơi', 'ngon miệng', 'ngày mai', 'ngày xưa', 'ngân hàng', 'người anh',
    'người mỹ', 'người việt', 'nha trang', 'nhà bếp', 'nhà thuốc tây', 'nhà thờ', 'nhà vệ sinh', 'nhưng mà',
    'nhắn tin', 'nào đó', 'nói chuyện', 'nón bảo hiểm', 'năm mươi', 'năm mới', 'năm nay', 'nước cam', 'nước mía',
    'nước mắm', 'nấu ăn', 'nổi tiếng', 'phòng khách', 'phòng ngủ', 'phú quốc', 'phải không', 'quan trọng',
    'quay lại', 'quá trời', 'quận một', 'sau khi', 'sinh nhật', 'sinh ra', 'sinh viên', 'siêu thị', 'sài gòn',
    'sáu mươi', 'sân bay', 'sạch sẽ', 'sầu riêng', 'sẵn sàng', 'tan làm', 'thiệt ra', 'thành phố', 'thái sơn',
    'tháng chín', 'tháng hai', 'tháng một', 'thông minh', 'thị trấn', 'thối lại', 'thời gian', 'thời tiết', 'thứ ba',
    'thứ bảy', 'thứ hai', 'thứ mấy', 'thứ năm', 'thứ sáu', 'thứ tư', 'thực đơn', 'ti vi', 'tiêu chảy', 'tiếng anh',
    'tiếng việt', 'tiền lẻ', 'tiền mặt', 'trong khi', 'trung tâm', 'trà đá', 'trái cây', 'trước khi', 'trường học',
    'trả phòng', 'trời ơi', 'trở thành', 'trở đi', 'tuyệt vời', 'tám mươi', 'tính tiền', 'tò te', 'tò tí te',
    'túi xách', 'tại sao', 'tại vì', 'tạm biệt', 'tối nay', 'tốt bụng', 'tội nghiệp', 'từ từ', 'tự hào', 'tự nhiên',
    'viện bảo tàng', 'việt nam', 'vì vậy', 'ví dầu', 'ví dụ', 'văn phòng', 'vấn đề', 'vẫn còn', 'vệ sinh', 'vị trí',
    'xanh da trời', 'xanh lá cây', 'xe cấp cứu', 'xe lửa', 'xe máy', 'xe ôm', 'xe đạp', 'xin chào', 'xin lỗi',
    'xin mời', 'xin phép', 'yên tĩnh', 'áo dài', 'ông ấy', 'ý kiến', 'ăn chay', 'ăn cơm', 'ăn sáng', 'ăn trưa',
    'ăn tối', 'đi chơi', 'đi dạo', 'điện thoại', 'đà lạt', 'đà nẵng', 'đá banh', 'đá bóng', 'đèn đỏ', 'đói bụng',
    'đóng cửa', 'đúng rồi', 'đúng vậy', 'đại học', 'đại sứ quán', 'đất nước', 'đầu tiên', 'đậu phộng', 'đẹp gái',
    'đẹp trai', 'địa chỉ', 'đối diện', 'đồn công an', 'đồng nghiệp', 'đồng ý', 'độc thân', 'đứa bé', 'ầu ơ',
  ];
  const SET = new Set(COMPOUNDS);
  const LONGEST = Math.max(1, ...COMPOUNDS.map(c => c.split(' ').length));
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/vi.py reads this list too.
  const NAMES = [
    'việt nam', 'sài gòn', 'hội an', 'đà lạt', 'hà nội', 'đà nẵng', 'nha trang', 'phú quốc', 'thái sơn', 'minh',
    'lan', 'tuấn', 'hương', 'huế', 'mỹ', 'nam', 'bắc', 'tết', 'chúa', 'giê-su', 'giêsu', 'kinh thánh', 'giáng sinh', 'phật', 'zalo', 'facebook', 'canada',
  ];
  const LET = 'A-Za-zÀ-ɏḀ-ỿ';
  const SYL = new RegExp(`[${LET}]+`, 'g');
  // Where the words of a text are: [[from, to], ...], the longest word of the list first.
  function wordSpans(text) {
    const s = [...String(text).matchAll(SYL)].map(m => [m.index, m.index + m[0].length]);
    const out = [];
    for (let i = 0; i < s.length;) {
      let n = 1;
      for (let k = Math.min(LONGEST, s.length - i); k > 1; k--) {
        const piece = text.slice(s[i][0], s[i + k - 1][1]);
        if (SET.has(lower(piece))) { n = k; break; }
      }
      out.push([s[i][0], s[i + n - 1][1]]);
      i += n;
    }
    return out;
  }

  const api = {
    code: 'vi',
    bcp47: 'vi-VN',
    name: 'Vietnamese',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices NamMinh and HoaiMy, until native
    // recordings replace them).
    speakers: { male: 'Minh', female: 'Lan' },
    testPhrase: 'Xin chào!',
    notLetters: new RegExp(`[^${LET} ]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per syllable.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).normalize('NFC').replace(/[\s.,!?…'’"“”:;()—–-]/g, ''),
    syncUrl: 'https://learn-vietnamese-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it; a tone card: the letters that carry its mark).
    part(it, text) {
      const chars = [...text];
      if (it.kind === 'tone') return chars.map(c => (it.mark === 'ngang' ? api.wordRe.test(c) : markOf(c) === it.mark));
      const on = chars.map(() => false);
      const low = chars.map(c => toneless(lower(c))).join('');
      for (const s of it.spell || [toneless(lower(it.th))]) {
        const re = s instanceof RegExp ? new RegExp(s, 'g') : new RegExp(s, 'g');
        for (const m of low.matchAll(re)) for (let k = m.index; k < m.index + m[0].length; k++) on[k] = true;
      }
      return on;
    },

    // The Sounds tab: the tones, and what the letters say.
    letters: {
      tab: 'Sounds',
      kinds: { tone: 'tone', vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => (k === 'tone' ? 'This tone goes like this:' : 'This is said like this:'),
      ask: k => (k === 'tone' ? 'How does this tone go?' : 'How do you say this?'),
      which: k => (k === 'tone' ? 'Which mark shows this tone? Picture it.' : 'Which letters spell this sound? Picture them.'),
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Vietnamese tones and sounds.',
    },

    // The pronunciation guide: one unit per syllable, with its tone mark.
    romanize(text) {
      return String(text || '').replace(SYL, w => syllable(w).text).replace(/[“”]/g, '"');
    },
    syllable,
    markOf,
    toneOf: s => TONE_OF[markOf(s)],
    // The syllables of a word: [{ ch, text, tone, mark, initial, final, plain }].
    syllables: w => (String(w).match(SYL) || []).map(syllable),
    // The words of a text, and the text cut at spaces between words (never inside one).
    wordSpans,
    chunks(text) {
      const inside = wordSpans(text), out = [];
      let from = 0;
      for (const m of text.matchAll(/ +/g)) {
        if (inside.some(([a, b]) => a < m.index && m.index < b)) continue;
        out.push(text.slice(from, m.index));
        from = m.index + m[0].length;
      }
      out.push(text.slice(from));
      return out.filter(Boolean);
    },
    // Is it one word of one or two syllables, with nothing around it (for the tone questions)?
    isWord: s => new RegExp(`^[${LET}]+( [${LET}]+)?$`).test(s) && !/[A-Z]{2}/.test(s) && wordSpans(s).length === 1 && !(String(s).match(SYL) || []).some(x => SAID[toneless(lower(x))]),
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/ +/g, ' ').trim();
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      return starts && !NAMES.includes(lower(w)) && !/^[A-Z]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },

    // Verbs and nouns never change, but you does: anh to a man, chị to a woman (about your age or a little
    // older). So does the learner's own name.
    //   {m|f}      the speaker's form: male | female     {Minh|Lan}
    //   {>m|f}     the listener's form: to a man | to a woman     {>anh|chị}
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
