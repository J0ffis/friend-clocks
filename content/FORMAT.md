# Research file format

One file per country: `content/<CODE>.json` (UTF-8, valid JSON, no comments).

```json
{
  "items": [
    {"type": "saying", "original": "Übung macht den Meister.", "meaning": "Practice makes perfect.", "lang": "de", "roman": "", "source": "https://..."}
  ],
  "facts": [
    {"text": "One or two sentences, in your own words.", "source": "https://..."}
  ]
}
```

- `type` is `saying`, `greeting` or `phrase` (everyday expressions). Mix all three.
- `original` is in the local language and script. `meaning` is plain English.
- `lang` is a BCP 47 tag. `roman` is a pronunciation in Latin letters, only for non-Latin scripts.
- `source` is the exact page you opened that shows this item. No page, no item.
- Never write entries from memory, and never pad to reach a target. A shorter honest file is better.
- No slurs, insults, crude, sexist or politically charged material.
- Sayings are traditional ones (no song lyrics, film quotes or other copyrighted text). Facts are rewritten, not copied.
