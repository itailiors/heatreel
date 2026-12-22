# Chrome Web Store listing: text to paste

Written 2026-12-22 from the code on `main` (v1.0.0). Every feature below was checked against `entrypoints/content.ts` and `entrypoints/popup/App.tsx`.

## Where each field comes from

| Field | Source | How to change it |
|---|---|---|
| Name (max 75) | `wxt.config.ts` `manifest.name` | upload a new package (needs a higher `version` in `package.json`) |
| Summary (max 132) | `wxt.config.ts` `manifest.description` | upload a new package |
| Detailed description | dashboard, Store listing tab | paste the text below |
| Screenshots, promo images | dashboard, Store listing tab | upload |
| Support and privacy URLs | dashboard | suggestions at the end |

**Name:** `HeatReel: Most Replayed Highlights for YouTube™`

**Summary:** `Skip to the best parts. Plays the "Most Replayed" moments of a YouTube™ video back to back, as a one-click highlight reel.`

## Detailed description (copy everything inside the lines)

---

Long video, one good part? HeatReel finds the moments people rewatch most and plays them back to back, so you get the highlights without scrubbing through the timeline.

It reads the "Most Replayed" graph that already sits above the YouTube™ progress bar, works out which peaks really stand out in this video, and turns them into a short reel. Open a video, press the flame button in the player (or Alt+S) and watch.

WHAT YOU GET

• Smart Reel: picks the moments that stand out for this particular video, joins neighbouring peaks into one clip and plays them in order.
• Mini player: previous, next and stop buttons, "Highlight 3 of 8" and a clip timer, inside the video. It works in full screen too.
• Keyboard shortcuts: start, stop, next and previous highlight. Change them at chrome://extensions/shortcuts.
• Your own rules: choose how many highlights and how many seconds each, or play everything above a heat level you set.
• Timestamps to share: copy the list of highlights, with links if you want them, or post it as a comment. Posting always asks you to click twice.

GOOD FOR

Podcasts, live streams, lectures, interviews, matches, concerts and any long video where you want the best parts first.

GOOD TO KNOW

• Some videos have no "Most Replayed" graph, usually because they are new or have few views. HeatReel tells you when it can't find one.
• If a video was already open when you installed HeatReel, refresh the page once.

PRIVACY

HeatReel runs in your browser. No account, no server of ours, no analytics, and no data collected. It only talks to the video site you are already on.

Free and open source: https://github.com/itailiors/heatreel

YouTube is a trademark of Google LLC. Use of this trademark is subject to Google Permissions. HeatReel is an independent project and is not affiliated with or endorsed by YouTube or Google.

---

## Screenshots: order and captions

Up to five, 1280x800, square corners, no padding. The store has no caption field, so put the caption in the image itself, short and large. Lead with the video, not the popup.

| # | Shows | Caption | Status |
|---|---|---|---|
| 1 | Video playing with the mini player, "Highlight 1 of 4" | **Skip to the parts everyone rewatches** | retake `screenshot-3`: another extension's speed control ("<< 1.00 >>") covers the mini player |
| 2 | Popup before starting, Start Smart Reel button | **One click. The best moments, back to back.** | have it: `screenshot-1`, needs the caption |
| 3 | Popup while playing, list of highlights with heat bars | **See every highlight and jump between them** | have it: `screenshot-2`, but crop out the two scrollbars |
| 4 | Full-screen video with the mini player | **Works in full screen, with keyboard shortcuts** | to shoot |
| 5 | Copy Timestamps with "Include links" ticked | **Copy timestamps and share the good parts** | to shoot |

For 1 and 4, use a video you own or have permission to show. The current `screenshot-3` shows a broadcaster's concert recording.

## Google brand rules used here (read 2026-12-22)

- Chrome Web Store [branding guidelines](https://developer.chrome.com/docs/webstore/branding): refer to a Google product with "for", "for use with" or "compatible with", add ™, and credit the mark in the description. Their own example title is "Highlight local shops for Google Maps™".
- YouTube's [API branding guidelines](https://developers.google.com/youtube/terms/branding-guidelines) are stricter: never use the YouTube name "in conjunction with the overall name of your application". They are written for apps that use the YouTube API. HeatReel does not use it, so the store rule was followed. If a review ever objects, use this name instead: `HeatReel: Play the Most Replayed Highlights of Long Videos`.
- [Listing requirements](https://developer.chrome.com/docs/webstore/program-policies/listing-requirements): no unnatural repetition of a keyword more than 5 times, no unattributed testimonials.

## Other dashboard fields

- **Support URL:** https://github.com/itailiors/heatreel/issues
- **Privacy policy URL:** https://github.com/itailiors/heatreel#privacy
- **Homepage URL:** https://itailiors.github.io/portfolio-hub/products/heatreel/

## Before you publish

1. Bump `version` in `package.json` (the store rejects an upload with the same version), then `npm run zip`.
2. Paste the description, upload the screenshots, fill in the URLs.
3. After it goes live, check the listing on a logged-out browser and update `docs/SEO.md`.
