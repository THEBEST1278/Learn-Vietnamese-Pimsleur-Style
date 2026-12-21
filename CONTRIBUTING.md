# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday southern Vietnamese:** what people in Saigon say politely to someone they don't know well:
  *tôi*, *anh* and *chị*, *dạ*. Southern words (*mắc*, *trái*, *quẹo*, *vô*); give the northern word in the note
  when a learner will meet it.
- **Spelling:** standard spelling with every mark (*khỏe*, *hòa*). Write numbers as words.
- **Who is speaking to whom:** the learner's name changes with the voice, `{Minh|Lan}`; how you address the
  other person changes with theirs, `{>anh|chị}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A loanword said
  otherwise than the rules give goes in `SAID`.
- **Words of two syllables:** add a new one to `COMPOUNDS` in `app/lang.js` (a name goes in `NAMES`), or the app
  takes it for two words.
- **Notes:** a note can have Vietnamese in it, in [square brackets]; the Vietnamese voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
