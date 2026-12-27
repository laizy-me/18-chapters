DAY 17 — A MEMORY WE NEVER HAD
Targeted update: ice-cream game, individual pages, and persistent keepsakes
======================================================================

Install into your EXISTING countdown website. Back up both old files first.

1. Replace only the HTML in the existing Day 17 folder with day17/index.html.
   If the folder has a different name on your website, use that existing
   folder. Keep all existing images and music in their original locations:
      1797657482665.jpeg
      36531.jpg
      36534.png
      msc_17.mp3

2. Replace essentials/memory.js with the supplied essentials/memory.js.
   This is the existing shared MemoryBox API with an additional Day 17 album.
   Keep your existing config.js, shared.js, memory.css and every other file.

3. The countdown page's existing [data-memory-box] mount (which is rendered
   using MemoryBox.render by shared.js) will show a new expandable Day 17
   Drawings & Treasures album once there are Day 17 items.
   Tap an image to see its larger preview and download.

   If your final countdown page does NOT already mount the shared Memory Box,
   add a section where you want it in that page's existing layout:
       <section data-memory-box></section>
   Load essentials/config.js, essentials/memory.js and essentials/shared.js
   in that order. Use paths relative to that page's location. Do not add a
   second mount if one already exists. Alternatively use
       MemoryBox.render('#your-existing-memory-box-element');
   on opening the final page's Memory Box.

The new game:
- Build a waffle cone by tapping flavors bottom to top; add visible toppings.
- Match the order, serve, receive the existing note and earn your ice cream.
- A PNG of the served order is kept in the Memory Box.
- Choose New order to replay; Undo and Restart are available.
- Other playground games/hidden notes are still accessible using the tabs.

Progression:
- Intro -> memory box -> scrapbook pages -> playground corners -> memory
  pocket -> sunset -> letter -> final scrapbook -> goodbye -> completion.
- Hopscotch and butterflies advance after the reward note is dismissed;
  ice-cream success advances to the Memory Pocket. Craft remains open until
  you choose Next so there is time to draw. Back and tabs allow revisiting.
- Long pages (particularly the original letter) can still scroll, rather
  than clipping the text on a small phone. Transitions never scroll down to
  another phase.

Persistence:
- Existing drawings key: bday18_saved_sketches_v1 (chapter: 17).
- Individual treasure key: bday18_day17_treasures_v1.
- Legacy Day 17 flags are read and shown even if earned before this update.
- Original chapter counters and storage key remain unchanged.
- Artwork is stored when saved, on leaving the drawing corner or closing the
  crayon pad. Photo/certificate/postcard captures are retained as keepsakes.
- The extra album is browser-local, same-origin storage, not online sync.
  View it from the same browser/device and same website domain; clearing site
  data or using a different device will not carry the saved items across.
  If browser storage is full or disabled, PNG download is the fallback.

Validation:
- Both scripts pass Node syntax checks; HTML has no duplicate IDs.
- Simulated DOM interaction tests exercised the entire navigation path,
  both drawing canvases, the ice-cream matching game (with real Canvas
  rendering and PNG export), postcard/certificate export, five-tap signature
  and the shared Memory Box render and legacy collectible count.
- Live browser layout and phone testing were not available here.
- The exact current countdown homepage was not attached, so this package
  updates its shared Memory Box integration without replacing the homepage.
