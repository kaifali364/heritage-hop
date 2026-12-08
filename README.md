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

Open any place card or map pin to see its audio guide. Narration uses the browser's built-in speech synthesis, prefers an English (India) voice when available, and includes play, pause, resume, and stop controls. No audio files or voice service are required. Voice availability depends on the visitor's browser and device.

## GPS tour and photos

Choose **Use my location & start** to request a GPS fix and rank the five closest listed places by straight-line distance. The browser only asks for location after this action. The tour gives one stop at a time; Google Maps provides the road directions after the visitor opens a directions link. The location remains in the page until the visitor chooses Google Maps directions.

Place photos are searched on Wikimedia Commons as a site is opened. When available, the image links to its file page and displays the recorded artist and license. Photo coverage and metadata vary by place.

## Map and place data

- The basemap uses OpenStreetMap tiles and retains the required contributor attribution.
- India state and union-territory outlines and Madhya Pradesh district polygons come from [`vardhan-maps`](https://github.com/Vardhan-Systems/vardhan-maps), which derives boundaries from OpenStreetMap and applies published border corrections. The package describes these as a best-effort approximation of the official depiction, not survey-grade data.
- The all-India destination list is a curated starter collection, with at least one map pin per state and union territory. Place coordinates are visitor-orientation pins, not an official or complete inventory. Verify details and access before travel.
- The 55-district selector includes recently created MP districts. Place pins are a curated starter catalogue with approximate map coordinates, not an official or complete inventory. Expand the catalogue with verified coordinates and sources before treating it as authoritative.
- For survey, legal, or official administrative use, use current Survey of India or Madhya Pradesh government boundary data.
