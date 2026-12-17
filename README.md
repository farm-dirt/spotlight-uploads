# Spotlight Desk Shorts

**Style since Dec 17, 2026: 3D "night blue and gold" legend films.** Read `legend3d/GUIDE.md`, run `python3 tools/l3d.py` for the commands. `tools/pipeline.py` is still used for ideas, shipping, logging and the 8 am time. The text below describes the old 2D style.

---

# spotlight-uploads
Temporary hand-off for daily Shorts uploads.

## Saving tokens (Dec 2026)
The daily run hit the usage limit, so the mechanical work moved into free scripts:
- `cues SLUG` writes cues.json for you (whoosh per cut, pop per headline). Only special sounds go in `cues_extra.json`.
- `lint SLUG` checks word count, pace, transition phrases, hype words, shot lengths, gaps, angle repeats, headline length, sound volumes, title/description rules and black frames, with no AI cost.
- `sheet SLUG` makes ONE small contact sheet (1 frame per second) instead of 4 big ones.
- `pack SLUG` makes `review/brief.md`, one short file with the script, an automatic shot table, the headlines, sound, lint results, fact note and package.
- `tools/reviewer.md` = ONE reviewer (replaces the 5) that reads only brief.md + sheet_1.jpg.
- `ideas.json` = idea bank. Research 15 ideas at once when it runs low, then just pick the next one each day.
- Start SCENES desc with an angle tag (`ECU:`, `CU:`, `MED:`, `WIDE:`, `POV:`, `INS:`, `IRIS:`) and skip shotlist.md: the brief builds the shot table from SCENES.
