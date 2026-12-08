# Heritage Hop

A map-first heritage explorer for Madhya Pradesh and the whole of India. The India view displays state and union-territory boundaries with a curated set of heritage destinations across all 36 regions; the Madhya Pradesh view adds district boundaries and a deeper local collection.

## Live site

https://heritage-hope-site.vercel.app

## Source code

https://github.com/kaifali364/heritage-hop

## Run it

```sh
npm install
npm run dev
```

## Audio guides

Open any place card or map pin to hear a narrated guide for that place. Every curated destination gets its own narration using its place description, era, and a listening cue tailored to the site type. Narration uses browser speech synthesis, prefers a smoother English voice available on the device, and includes voice, pace, play, pause, resume, and stop controls. No audio files or voice service are required. Voice availability and quality depend on the visitor's browser and device.

The **Ask the Guide** control adds an English-only spoken Q&A experience. Gemini Flash-Lite listens to the visitor's recording and prepares a concise, site-aware answer; Gemini Flash TTS speaks the reply. The key is read only on the server from `GEMINI_API_KEY`; never put it in frontend code. Create a local `.env.local` from `.env.example` and add your key, then restart Vite. On Vercel, set `GEMINI_API_KEY` in project environment settings. Requests are made only after the visitor taps the microphone and records a question. Google currently lists free tiers for these models, subject to account and rate limits; free-tier content may be used to improve Google's products. See [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing). The feature remains unavailable until a server key is configured.

## GPS tour and photos

Choose **Use my location & start** to request GPS and rank the five closest curated places by straight-line distance. While the tour is active, the map watches GPS and starts the current place's audio guide when you arrive within 150 metres. The tour shows one stop at a time; open Google Maps directions for turn-by-turn travel. Location is used only while the tour is active and is not sent to the project server.

Place photos are searched on Wikimedia Commons as a site is opened. When available, the image links to its file page and displays the recorded artist and license. Photo coverage and metadata vary by place.

## Map and place data

- The basemap uses OpenStreetMap tiles and retains the required contributor attribution.
- India state and union-territory outlines and Madhya Pradesh district polygons come from [`vardhan-maps`](https://github.com/Vardhan-Systems/vardhan-maps), which derives boundaries from OpenStreetMap and applies published border corrections. The package describes these as a best-effort approximation of the official depiction, not survey-grade data.
- The all-India destination list is a curated starter collection, with at least one map pin per state and union territory. Place coordinates are visitor-orientation pins, not an official or complete inventory. Verify details and access before travel.
- Temple, mosque, and church filters query OpenStreetMap for records in the visible map area once zoomed to level 9 or closer. Pan the map to discover another area. These are community-mapped records, not an exhaustive national inventory; unmapped, unnamed, or incorrectly classified places may be missing. OpenStreetMap records are © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) and available under the [ODbL](https://www.openstreetmap.org/copyright).
- The 55-district selector includes recently created MP districts. Place pins are a curated starter catalogue with approximate map coordinates, not an official or complete inventory. Expand the catalogue with verified coordinates and sources before treating it as authoritative.
- For survey, legal, or official administrative use, use current Survey of India or Madhya Pradesh government boundary data.
