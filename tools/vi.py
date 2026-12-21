"""Vietnamese text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
_L = 'A-Za-zÀ-ɏḀ-ỿ'
LETTERS = _L + ' '  # letters, and the space inside a word of two syllables (app/lang.js: notLetters)
SYL_RE = re.compile(f'[{_L}]+')
UNIT_RE = re.compile('[^\\s—–]+')
_src = (ROOT / 'app' / 'lang.js').read_text(encoding='utf-8')


def _list(name):
    m = re.search(r'const ' + name + r' = \[(.*?)\];', _src, re.S)
    return set(re.findall(r"'([^']+)'", m.group(1))) if m else set()


COMPOUNDS = _list('COMPOUNDS')
NAMES = _list('NAMES')
LONGEST = max([1] + [len(c.split(' ')) for c in COMPOUNDS])


def lower(s):
    return s.lower()


def tts(text):
    """The text as the voice is given it (Vietnamese is read as written)."""
    return text


def word_spans(text):
    """Where the words are: the longest word of the list first (app/lang.js: wordSpans)."""
    s = [(m.start(), m.end()) for m in SYL_RE.finditer(text)]
    out, i = [], 0
    while i < len(s):
        n = 1
        for k in range(min(LONGEST, len(s) - i), 1, -1):
            if lower(text[s[i][0]:s[i + k - 1][1]]) in COMPOUNDS:
                n = k
                break
        out.append((s[i][0], s[i + n - 1][1]))
        i += n
    return out


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {b for a, b in word_spans(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has: its syllables (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if SYL_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = re.sub(' +', ' ', re.sub(f'[^{LETTERS}]', '', text[start:end])).strip()
    first = re.search(f'[{_L}]', text[start:end])
    before = re.sub(r'[\s"“”\'()—–-]+$', '', text[:start + (first.start() if first else 0)])
    starts = not before or before[-1] in '.!?…:'
    if starts and lower(w) not in NAMES and not re.fullmatch('[A-Z]{2,}', w):
        return lower(w[:1]) + w[1:]
    return w
