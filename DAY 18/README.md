# Chapter XVIII — The Door to Tomorrow

**18 Chapters Until 18 · 20 December 2026**  
Made by Devanshu for Jagriti

A paper plane leads Jagriti through a lantern garden, seventeen stars and a parade of familiar paws. The last chapter ends with a handwritten letter, a wish for eighteen and one last note at sunrise.

## Open the chapter

**For a quick preview**, open `Day-18-Final.html` in a browser. The portrait, fonts and music are embedded. No installation or internet connection is needed for the story.

**To share it from the countdown site**, extract `Day-18-Final-Editable.zip`. Upload the entire `day18/` folder beside the countdown’s main `index.html`. Keep the filenames and their capitalisation exactly as supplied.

| File | What it does |
| --- | --- |
| `day18/index.html` | Contains all 12 scenes, the letter, styling and game logic |
| `day18/jagriti-moon.png` | Supplies the illustrated portrait for *Chaand Ki Zidd* |
| `day18/garden.mp3` | Plays the looping 36-second instrumental |
| `day18/chapter-1.woff2` through `chapter-4.woff2` | Supply the four local font files |

Link the countdown’s Day 18 entry to `./day18/index.html`. The final **Return to Countdown** link points to `../index.html`. It appears when the chapter is served from a `day18/` or `day-18/` folder over HTTP or HTTPS. The countdown homepage is a separate file.

To preview the folder locally, run this from the directory containing `day18/` if Python 3 is installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/day18/). Press Ctrl+C in the terminal to stop the server.

## Phone controls

- **Sun and moon** — Tap the sun for warm sunset colours or the moon for deep blue. The icon shows what the next tap will do.
- **Music note** — The music starts automatically when the browser allows it. Otherwise, the first tap in the story starts it. Tap the note to mute or resume the music and chimes.
- **Storybook** — Revisit any unlocked scene. **Back** returns to the previous scene.
- **Golden keys** — Drag the key until the lock glows, then release. A tap also works. On the earlier display screen, dragging the key simply turns it.
- **Polaroid** — Use the camera on the HTTPS site or choose a photo from the device. Pick a frame, edit the caption and tap **Download PNG**.

## Music and personalisation

The included track is the original garden instrumental. *Tere Naina* by Shafqat Amanat Ali was a listening suggestion and is not included.

To use a different track you have permission to share, replace `day18/garden.mp3` with your MP3 using the same filename. The standalone HTML has its own embedded recording, so changing the folder will only affect the editable version.

To edit the message, open `day18/index.html` in a text editor and search for `id="p3LetterText"`. Keep the signature and heart buttons intact. The letter scrolls as one sheet, and **Save letter** downloads it as one PNG. The separate closing apology is in `id="p3ApologySheet"`.

## Before sharing

- Open the hosted chapter on a phone. Check the portrait, music, both colour palettes and the link back to the countdown.
- Use a private window for a fresh test without erasing existing progress. Close it after testing.
- Progress, preferences, wishes and the latest Polaroid live in that browser. Use the same browser and site address to see saved Day 17 drawings and treasures in the Memory Box.
- Download favourite keepsakes before clearing browser data or changing devices. Anyone with access to the published files can read the letter and view the portrait.

<details>
<summary>Creator’s guide — scene order, puzzle hints and hidden surprises</summary>

### The twelve scenes

1. **The Garden** — Let the paper plane land, then tap it.
2. **The Lantern Path** — Light the three lanterns, starting with the nearest.
3. **Seventeen Little Stars** — Tap or sweep across the stars to reveal the moonlit portrait. Try tapping the moon and the red bindi, then double-tapping the portrait.
4. **The Wishing Tree** — Add three wishes. **Keep Private** leaves a wish unspoken. Look for the mailbox and sleeping pink teddy.
5. **The Paw Parade** — Choose a pet to race. Jump when the lane glows gold. Clear at least two of three logs to win a ribbon. The separate Paws, Pots and Stars puzzles unlock the golden key.
6. **The Key to Eighteen** — Turn the key and save its transparent PNG.
7. **One Last Polaroid** — Make a keepsake or follow the paper plane to continue.
8. **Before You Open the Door** — Tap the folded letter or drag the little key to the lock.
9. **The Final Letter** — Scroll to Devanshu’s signature. Tap the heart for three rhythmic beats, with vibration on supported phones. Tap the signature five times, keeping each gap under two seconds, to reveal the surprise and certificate.
10. **The Eighteenth Star** — Release the wishes and watch the stars form a heart. Save the wallpaper.
11. **Opening the Final Door** — Fit the key into the glowing lock and step into morning.
12. **The Last Little Note** — Open the closing note to reveal the Memory Box. Tap an earned keepsake to save it. The box is also available from Storybook after this point.

### If the star puzzle gets tricky

Use **Show Sequence** or **Hint**. On the three-by-three grid, trace Jagriti’s **J** in this order.

**Top middle → top right → middle right → bottom right → bottom middle → middle left**

</details>
