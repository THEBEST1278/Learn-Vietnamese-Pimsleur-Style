// The tones, sounds and spelling of Vietnamese, for the Sounds tab. Vietnamese uses the Latin alphabet with
// a few extra letters (ă â ê ô ơ ư đ), and it is honest: once you know what the letters say, you can read
// any word aloud, tone and all. The sounds here are those of the south (docs/REVIEW.md).
//
// Each item is one tone or sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Vietnamese voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'tone', 'vowel', 'cons', 'end' or 'spell'
//   tone    – a tone card: '1' … '5' (app/tones.js); mark: which written mark
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up (patterns, matched without the tone marks)
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const T = (mark, tone, th, name, sound, say, example) => ({ id: 'L:tone-' + mark, th, name, kind: 'tone', tone, mark, sound, say, example });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'tones', title: 'Sounds 1 · The tones',
        items: [
          T('ngang', '1', 'a', 'ma', 'level', 'No mark: the level tone. One calm note, a little above the middle of your voice, held steady to the end. Ma, a ghost', ex('Hai, ba.', 'Two, three.')),
          T('huyen', '2', 'à', 'mà', 'falling', 'The mark leans down, and so does your voice. Start low and let it sink, relaxed, like a sigh. Mà, but', ex('Chào bà.', 'Hello, grandma.')),
          T('sac', '3', 'á', 'má', 'rising', 'The mark points up. Start in the middle and climb, as if asking what? Má is Mum, in the south', ex('Sáu tháng.', 'Six months.')),
          T('hoi', '4', 'ả', 'mả', 'dipping', 'A little hook, like the top of a question mark. Your voice dips down and comes back up, as in a doubtful really? Mả, a tomb', ex('Bảy giờ.', 'Seven o’clock.')),
          T('nga', '4', 'ã', 'mã', 'dipping', 'A wave. In the south it is said just like the hook: down, and back up. In the north it breaks in the middle and jumps high. Mã, a horse, in old words', ex('Sữa tươi.', 'Fresh milk.')),
          T('nang', '5', 'ạ', 'mạ', 'heavy', 'A dot underneath, like a weight. Your voice drops to the floor, low and short. Mạ, a rice seedling', ex('Một bạn.', 'One friend.')),
        ],
      },
      {
        key: 'hats', title: 'Sounds 2 · Vowels and their hats',
        items: [
          S('a', 'vowel', 'a', 'ba', 'ah', 'A is ah, as in father, and long', ex('Ba má.', 'Dad and Mum.')),
          S('aw', 'vowel', 'ă', 'năm', 'a', 'A with a little bowl is the same a, cut very short. It always needs a sound after it: năm, five', ex('Ăn cơm.', 'To eat, to have a meal.')),
          S('aa', 'vowel', 'â', 'cần', 'uh', 'A with a hat is a short uh, as in but: cần, need', ex('Tôi cần nước.', 'I need water.')),
          S('e', 'vowel', 'e', 'em', 'eh', 'E is eh, as in bed, with the mouth wide open', ex('Em bé.', 'A baby.')),
          S('ee', 'vowel', 'ê', 'về', 'ay', 'E with a hat is ay, as in day, but still: don’t let it slide to ee. Về, to go home', ex('Về quê.', 'To go back to one’s home village.')),
          S('i', 'vowel', 'i, y', 'đi', 'ee', 'I and y at the end of a word are the same: ee, as in see. Đi, to go; Mỹ, America', ex('Tôi đi Mỹ.', 'I’m going to America.'), ['i(?=$|[^a-zăâêôơư])', 'y']),
        ],
      },
      {
        key: 'round', title: 'Sounds 3 · o, ô, ơ, u, ư',
        items: [
          S('o', 'vowel', 'o', 'nhỏ', 'aw', 'Plain o is aw, as in saw, with the mouth quite open: nhỏ, small', ex('Con bò nhỏ.', 'A small cow.')),
          S('oo', 'vowel', 'ô', 'cô', 'oh', 'O with a hat is oh, lips round, and still: don’t slide to oo. Cô, aunt, or miss', ex('Cô tôi.', 'My aunt.')),
          S('ow', 'vowel', 'ơ', 'phở', 'uh', 'O with a beard is uh, as in the British word her, lips not round at all. So phở is fuh, never foe', ex('Phở bò.', 'Beef pho.')),
          S('u', 'vowel', 'u', 'thu', 'oo', 'U is oo, as in food, lips round', ex('Mùa thu.', 'Autumn.')),
          S('uw', 'vowel', 'ư', 'tư', 'eu', 'U with a beard has no English twin. Say oo, keep your tongue there, and spread your lips into a smile: ư. Thứ tư, Wednesday', ex('Thứ tư.', 'Wednesday.')),
        ],
      },
      {
        key: 'pairs', title: 'Sounds 4 · Vowels that glide',
        items: [
          S('ia', 'vowel', 'ia, iê', 'bia', 'ee-a', 'From ee, relax into uh: bia, beer. When a sound follows, it is written iê: tiền, money', ex('Tiền bia.', 'Beer money.'), ['iê', 'ia']),
          S('ua', 'vowel', 'ua, uô', 'mua', 'oo-a', 'From oo, relax into uh: mua, to buy. When a sound follows, it is written uô: muốn, to want', ex('Tôi muốn mua cua.', 'I want to buy a crab.'), ['uô', 'ua']),
          S('uwa', 'vowel', 'ưa, ươ', 'mưa', 'eu-a', 'From ư, relax into uh, lips always spread: mưa, rain. When a sound follows, it is ươ: nước, water; người, a person', ex('Nước mưa.', 'Rainwater.'), ['ươ', 'ưa']),
          S('ai-ay', 'vowel', 'ai, ay', 'hai', 'ai', 'Both are like the word eye. Ai is long: hai, two. Ay is quick, with the y held: hay, or', ex('Hai tay.', 'Two hands.'), ['ai', 'ay']),
          S('ay', 'vowel', 'ây', 'đây', 'uhy', 'Uh, sliding quickly to ee: đây, here; máy bay is different, that is the ay of eye', ex('Ở đây.', 'Here.')),
          S('ao', 'vowel', 'ao, au', 'chào', 'ow', 'Both are like ow in cow. Ao is long: chào. Au is quick: sáu, six', ex('Chào cháu.', 'Hello (to a child).'), ['ao', 'au']),
          S('au', 'vowel', 'âu', 'đâu', 'uhw', 'Uh, closing quickly to oo, close to oh: đâu, where', ex('Ở đâu?', 'Where?')),
          S('oi', 'vowel', 'oi, ôi, ơi', 'tôi', 'oy', 'Say the o you see, then slide to ee: nói, to speak, is noy; tôi, I, is toh-y; ơi, hey, is uh-y', ex('Trời ơi, tôi nói rồi!', 'Oh my, I’ve told you already!'), ['oi', 'ôi', 'ơi']),
        ],
      },
      {
        key: 'traps', title: 'Sounds 5 · Letters that trick you',
        items: [
          S('dd', 'cons', 'đ', 'đi', 'd', 'D with a bar is the real d, as in day: đi, to go', ex('Đi đâu đó?', 'Where are you off to?')),
          S('d', 'cons', 'd, gi', 'dạ', 'y', 'D with no bar is not a d at all. In the south it is y, as in yes: dạ, yes, is yah. Gi is the same y: giờ, hour. The north says z for both', ex('Mấy giờ rồi, dì?', 'What time is it, auntie?'), ['d', 'gi']),
          S('x', 'cons', 'x', 'xin', 's', 'X is a plain s: xin chào, hello, is seen chow', ex('Xin lỗi.', 'I’m sorry.')),
          S('s', 'cons', 's', 'sáu', 'sh', 'S in the south is close to sh: sáu, six. Many people just say s, and you may too', ex('Sáu trái.', 'Six fruits.')),
          S('ph', 'cons', 'ph', 'phải', 'f', 'Ph is f: phải, right, correct', ex('Phở phải nóng.', 'Pho has to be hot.')),
          S('th', 'cons', 'th', 'thích', 'tʰ', 'Th is never the th of thing. It is a t with a strong puff of air, as in English top: thích, to like', ex('Tôi thích thịt.', 'I like meat.')),
          S('t', 'cons', 't', 'tám', 't', 'T alone has no puff of air, like the t in stop. Hold a hand in front of your mouth: tám, eight, no air; thám, air', ex('Tôi tám tuổi.', 'I’m eight years old.'), ['t(?![hr])']),
        ],
      },
      {
        key: 'new', title: 'Sounds 6 · New sounds',
        items: [
          S('ng', 'cons', 'ng, ngh', 'ngon', 'ng', 'The ng of singing, but at the start of a word. Say singing, then drop the si: nging. Ngon, tasty', ex('Ngủ ngon.', 'Sleep well.'), ['ngh?']),
          S('nh', 'cons', 'nh', 'nhà', 'ny', 'Nh is ny, as in canyon: nhà, a house', ex('Nhà nhỏ.', 'A small house.')),
          S('kh', 'cons', 'kh', 'không', 'kh', 'Kh is the rough h at the back of the throat, as in Scottish loch: không, no', ex('Không khó.', 'Not difficult.')),
          S('c', 'cons', 'c, k, q', 'có', 'k', 'C, k and q are all one k with no puff of air, like the k in skin: có, to have. It can sound like a g to you', ex('Có quà.', 'There’s a gift.'), ['c(?!h)', 'k(?!h)', 'q']),
          S('tr', 'cons', 'tr, ch', 'trà', 'tr', 'Tr is said with the tongue curled back, a little like tr in tree: trà, tea. Ch is a light ch: chợ, market. Many people say them the same', ex('Trà chanh.', 'Lemon tea.'), ['tr', 'ch(?=[aăâeêioôơuư])']),
          S('g', 'cons', 'g, gh', 'gà', 'g', 'G is a soft, scratchy g: the tongue almost touches and lets air through. Gà, a chicken. Before e and i it is written gh', ex('Ghế gỗ.', 'A wooden chair.'), ['gh?(?!i)']),
          S('r', 'cons', 'r', 'rồi', 'r', 'R in the south is an r, sometimes tapped, sometimes buzzed: rồi, already. The north says z', ex('Mưa rồi.', 'It’s raining now.')),
          S('qu', 'cons', 'qu', 'quá', 'kw', 'Qu is kw, and often just w in the south: quá, too, so', ex('Vui quá!', 'So much fun!')),
        ],
      },
      {
        key: 'ends', title: 'Sounds 7 · Ends of words',
        items: [
          S('stop', 'end', '-p, -t, -c', 'đẹp', 'p', 'At the end of a word p, t and c are only closed, never let out: đẹp, beautiful. Shut your lips and stop there', ex('Đẹp lắm.', 'Very beautiful.'), ['p(?![hr])(?=$|[^a-zăâêôơư])']),
          S('n-ng', 'end', '-n', 'ăn', 'n', 'Listen closely: in the south a final n is usually said ng, unless it follows i or ê. So ăn, to eat, sounds like ang. If you say n, everyone understands', ex('Ăn bún.', 'To eat rice noodles.'), ['n(?![gh])(?=$|[^a-zăâêôơư])']),
          S('t-k', 'end', '-t', 'một', 't', 'The same with t: in the south it is often made at the back, like a k: mát, cool, sounds like mac. Saying t is fine too', ex('Trời mát.', 'It’s nice and cool.'), ['t(?=$|[^a-zăâêôơư])']),
          S('nh-end', 'end', '-nh, -ch', 'anh', 'n', 'At the end of a word, nh is a short n in the south, and ch a short t: anh, older brother; sách, a book', ex('Sách của anh.', 'Your book.'), ['nh(?=$|[^a-zăâêôơư])', 'ch(?=$|[^a-zăâêôơư])']),
          S('ong', 'end', 'ong, ông, ung', 'không', 'ng', 'After o, ô and u, close your lips at the very end of the ng, as if about to say m: không, no; xong, done. Your cheeks puff out a little', ex('Không xong.', 'Not finished.'), ['ong', 'ông', 'ung']),
        ],
      },
      {
        key: 'reading', title: 'Sounds 8 · Reading it all',
        items: [
          S('spaces', 'spell', 'xin chào', 'xin chào', 'a space', 'Vietnamese puts a space after every syllable, so many words are written in two pieces: xin chào, hello; cà phê, coffee; điện thoại, a telephone', ex('Cà phê sữa đá.', 'Iced coffee with milk.'), ['[^ ]+']),
          S('both-marks', 'spell', 'ấ ề ổ ữ ợ', 'chợ', 'two marks', 'A vowel can wear two marks: one is part of the letter and gives the sound, the other gives the tone. In chợ, the beard makes it ơ, and the dot below makes it heavy', ex('Bữa tối ở chợ.', 'Dinner at the market.'), ['[ăâêôơư]']),
          S('order', 'spell', 'nhà lớn', 'nhà lớn', 'house big', 'The thing first, then what it is like: nhà lớn, house big, is a big house. Read a sign from the left and it goes from the general to the exact', ex('Phở bò Sài Gòn.', 'Saigon beef pho.'), ['nha', 'phơ']),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
