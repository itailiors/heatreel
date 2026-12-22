import { defineConfig } from 'wxt';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    // Both show in the Chrome Web Store: name max 75 chars, description max 132.
    // Google's rule for its marks in a title: "for X™", never leading with the mark (see docs/store-listing.md).
    name: 'HeatReel: Most Replayed Highlights for YouTube™',
    description:
      'Skip to the best parts. Plays the "Most Replayed" moments of a YouTube™ video back to back, as a one-click highlight reel.',
    // Shown as the extension's website on chrome://extensions.
    homepage_url: 'https://github.com/itailiors/heatreel',
    // Lets the popup and keyboard shortcuts read the active tab's URL.
    permissions: ['activeTab'],
    // Chrome rejects the manifest if more than 4 commands have a suggested_key,
    // so "open popup" ships without a default (assign it at chrome://extensions/shortcuts).
    commands: {
      _execute_action: {
        description: 'Open HeatReel',
      },
      'start-smart-reel': {
        suggested_key: { default: 'Alt+S', mac: 'Command+S' },
        description: 'Instantly start the Smart Auto Reel',
      },
      'stop-reel': {
        suggested_key: { default: 'Alt+X', mac: 'Command+X' },
        description: 'Instantly stop the reel',
      },
      'next-highlight': {
        suggested_key: { default: 'Alt+Shift+Right', mac: 'Command+Shift+Right' },
        description: 'Skip to next highlight',
      },
      'prev-highlight': {
        suggested_key: { default: 'Alt+Shift+Left', mac: 'Command+Shift+Left' },
        description: 'Go to previous highlight',
      },
    },
  },
  // Don't auto-launch a browser on `npm run dev`; load .output/chrome-mv3-dev manually.
  webExt: {
    disabled: true,
  },
});
