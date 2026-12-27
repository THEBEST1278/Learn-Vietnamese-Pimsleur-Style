# Learn Vietnamese by Ear

*Học tiếng Việt bằng tai*

A free, audio-first course in **Vietnamese** (*tiếng Việt*, as it is spoken in Saigon and the south) for
English speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no
reading required at the start**. Every phrase comes with a **pronunciation guide in English letters** that
keeps the tone marks: *cảm ơn* is *kảhm uhn*, *tôi khỏe* is *tohy khwẻh*, and each tone has its own colour.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Mandarin by Ear and Learn Indonesian by Ear: the same method and engine, adapted
for Vietnamese.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the first week: Sounds › Tones.** The five tones, a few minutes a day, then the letters.
4. **A few minutes, when you can: Listen › Hear the tone and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Which Vietnamese?

**The southern kind**, as in Saigon (Ho Chi Minh City) and the Mekong Delta, and as in most Vietnamese
families in the US, Canada and Australia. The computer voices available speak it, so the guide, the words
and the audio all agree: *mắc* for expensive, *trái cây* for fruit, *quẹo* for turn, *dạ* for a polite yes.
Where the north (Hanoi) uses another word (*đắt*, *hoa quả*, *rẽ*, *vâng*), a note says so. The spelling is the
same everywhere, and southern Vietnamese is understood everywhere.

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`, so there is nothing to keep in
  step by hand. Vietnamese spelling says exactly how a word sounds, once you know the southern values: *d*
  and *gi* are y, *đ* is d, *x* is s, *ph* is f, *nh* is ny. A short table (`SAID`) holds loanwords said
  otherwise.
- **Five tones, six ways to write them.** In the south *hỏi* (ả) and *ngã* (ã) sound alike, so the ear drills
  treat them as one tone.
- **Words made of two syllables** (*cảm ơn*, *điện thoại*) are written with a space. The lists `COMPOUNDS`
  and `NAMES` in `app/lang.js` tell the app what belongs together, for the word card and for building a
  phrase up piece by piece.
- **Sounds › Tones** ([app/tones.js](app/tones.js)): the tone chart, 16 sets of words that differ only in tone
  (*bàn* / *bán* / *bạn*), and 5 cards with more about the tones.
- **Sounds** ([app/letters.js](app/letters.js)): cards in 8 groups: the tones, vowels and their hats, *o ô ơ u ư*,
  vowels that glide, letters that trick you, new sounds, the ends of words, and reading it all. **Read** shows
  phrases you know by ear in Vietnamese spelling.
- **Listen › Hear the tone** plays a word and asks which one it was. **Listen › Tricky sounds** has 23 pairs a
  sound apart: *u* or *ư* (*mua* / *mưa*), long or short (*tai* / *tay*), *t* or *th* (*tôi* / *thôi*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Vietnamese → English) and *How do you say…?* (English → Vietnamese).
- **I and you.** Vietnamese says *you* with family words. The course uses *tôi* for I, and *anh* (to a man) or
  *chị* (to a woman) for you: right with anyone around your age. *Chú*, *cô*, *em*, *con* and *bà* come in where
  they are what people say. The learner's own name changes with the voice: Minh's or Lan's.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *máy*, a machine, in *máy bay*, a plane, and *máy lạnh*, the air
  conditioning; *nhà*, a house, in *nhà bếp* and *nhà thờ*; and the words that came from Chinese and French.
- **Songs:** a tone chant, the children's song *Bắc kim thang*, the lullaby *Ầu ơ*, and the folk poem *Công cha*.

### The voices

Microsoft's Vietnamese neural voices, NamMinh (called Minh here) and HoaiMy (Lan), both southern, made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 31** and **A2, Units 32 to 37**: 657 phrases, 37 conversations, 148 new sentences for
  listening, 4 songs, a tone chart, 16 tone sets, 23 sound pairs, 105 word stories and 24 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Vietnamese the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the sounds, for the Sounds tab
app/tones.js            the tone chart, the tone sets and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/vi.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('fish-sauce', 'fish sauce', 'Nước mắm.'),
I('my-name', 'my name is {Minh|Lan}', 'Tôi tên là {Minh|Lan}.'),   // the male voice's form | the female voice's form
I('how-are-you', 'how are you?', '{>Anh|Chị} khỏe không?'),        // said to a man | said to a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
