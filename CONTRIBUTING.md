# Development guidelines

This is a personal project. Changes should be approved by the maintainer.

## Chapter conventions

- Use `dayN/index.html` and optional `dayN/msc_N.mp3` with `music.mp3` fallback.
- Load shared CSS and deferred scripts using `../essentials/` paths.
- Preserve the four-screen design for chapters 9–18, while creating original themes.
- Keep birthday-only interactions separate from ordinary chapters.
- Never autoplay audio or require a discovery to continue reading.

## Shared Memory Box

The supplied implementation exposes `window.MemoryBox` with `saveCollectible(day, icon, title)`, `saveDiary(day, note)`, `saveEgg(day, id)`, `getCollectibles()`, `getDiaryNotes()`, `getEggs()`, `isCollected(day)`, `getProgress()` and `render(target)`.

The shared renderer supports `[data-memory-box]`. `shared.js` delegates clicks on `[data-memory-action]` elements. Use either delegated actions or explicit handlers for a given interaction, not both. Save methods return false for duplicates or failed saves; check existing records before displaying success. Do not reset existing storage or create a competing memory engine. Keep internal storage keys out of public-facing UI.

## Before publishing

- Test navigation and all relative links on a local server.
- Verify mobile layout, keyboard access, reduced motion and dark mode.
- Test discoveries twice and after refreshing; check earlier chapter progress remains intact.
- Test missing audio and blocked storage.
- Check `git diff --staged` for accidental personal data or unauthorized media.
- Update the changelog only after verification.

Suggested commit: `feat(day10): add chapter experience`.
