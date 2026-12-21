# Checking the Vietnamese: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in the south actually say it this way?** The course teaches polite everyday speech from
   Saigon: *tôi* with *anh* or *chị*, *dạ*, and southern words (*mắc*, *trái*, *vô*, *thiệt*). If people would say
   it differently, change it.
2. **The pronunciation guide** under each phrase (*cảm ơn* → *kảhm uhn*). It is made by rules in
   [app/lang.js](../app/lang.js), with southern values, for English readers. If a sound is described wrongly,
   change the rule there and every phrase follows.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **The tones, the tone sets and the sound pairs** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the accent | Both computer voices sound southern to the author. Do they to you, in every phrase? |
| `your-name` | *Anh tên gì?*: fine with someone you have just met? |
| `nice-to-meet` | *Rất vui được gặp anh*: natural, or only in textbooks? |
| `from-canada` | *Tôi tới từ Canada*: or only *Tôi là người Canada*? |
| `eaten` | *Tôi ăn rồi* to an older person: is *dạ* needed? |
| `mother` | *Ba mẹ*, *mẹ tôi*: should it be *ba má*, *má tôi*? |
| `stolen` | *Tôi bị giật bóp* for a stolen wallet |
| `angry` | *Anh giận tôi hả?* |
| `proud` | *Tôi tự hào về anh*: too stiff? |
| `better-today` | *Hôm nay đỡ hơn hôm qua* |
| `went-market` | *Hôm qua tôi đi chợ*, with no *đã* |
| `was-fun` | *Vui lắm luôn* |
| `call-em` | *Cứ gọi em là em* |
| the tones | *hỏi* and *ngã* taught as one tone: described well? |
| `kim-thang` (song) | The words of *Bắc kim thang* as children sing them? *cà lang* or *cà lan*? |
| `au-o` (song) | The words of the lullaby |
| `chant` (song) | *Ma, má, mà, mả, mạ*: a chant written for this course |
