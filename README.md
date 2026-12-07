<div align="center">

<img src="src/icons/icon128.png" width="96" alt="">

# Blackboard Screen Share Dark Mode

Dark mode for the instructor's screen share, slides and whiteboard in Blackboard Collaborate Ultra, live and in lecture recordings.

<a href="https://chromewebstore.google.com/detail/bgbneaholdiklmfpolmnpihgongindgi">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="store/chrome-web-store-dark.png">
    <img src="store/chrome-web-store-light.png" width="280" alt="Available in the Chrome Web Store">
  </picture>
</a>

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ksa402)

</div>

> **بالعربية:** وضع داكن لمشاركة شاشة المحاضر والعروض والسبورة في Blackboard Collaborate Ultra، في المحاضرة المباشرة وفي تسجيلات المحاضرات. زر التبديل يظهر فقط داخل المحاضرة أو التسجيل.
>
> لتنزيل تسجيلات المحاضرات نفسها كفيديو، استخدم إضافة [Course Files Downloader](https://github.com/ksa402/blackboard-bulk-downloader).

![Screenshot](store/screenshot1_1280x800.png)

## Features

- 18 languages: Arabic, English, Spanish, Portuguese, French, German, Italian, Turkish, Indonesian, Filipino, Russian, Chinese, Japanese, Korean, Hindi, Bengali, Urdu and Persian; light or dark with your system
- Darkens only the shared content, leaving the rest of the interface unchanged
- **Lecture recordings too:** the recorded lecture video is darkened the same way
- Three filter modes: smart invert, pure invert and monochrome
- Brightness and contrast sliders
- Draggable on-page toggle button, shown only in a session or on a recording
- Keyboard shortcut: `Alt` + `Shift` + `D`

![Screenshot](store/screenshot2_1280x800.png)

## Install

Get it from the [Chrome Web Store](https://chromewebstore.google.com/detail/bgbneaholdiklmfpolmnpihgongindgi).

Or download the zip from the [latest release](https://github.com/ksa402/blackboard-share-dark-mode/releases/latest), extract it, and add the folder with **Load unpacked** in `chrome://extensions` (Developer mode).

To run it from source:

1. Clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the `src` folder.

> The code here may be newer than the version in the store.

## Usage

1. Join a Collaborate Ultra session, or open a lecture recording.
2. Turn dark mode on from the toolbar popup, the on-page button or the shortcut.

The on-page button appears only where there is something to darken: inside a session, while something is shared, or on a recording. It no longer shows on other Blackboard pages.

To save a recording as a video file, use the companion extension [Course Files Downloader for Blackboard](https://github.com/ksa402/blackboard-bulk-downloader): it adds a **Download recording** button to Collaborate recordings.

## Permissions and privacy

| Access | Why |
| --- | --- |
| `storage` | Saves your settings |
| `activeTab` | Talks to the current tab from the popup |
| `*.bbcollab.com, *.blackboard.com` | Applies the filter on Blackboard pages |

Settings stay in your browser. The extension makes no network requests of its own.

## Project structure

```text
src/                 # the extension itself
├── manifest.json
├── _locales/        # store name and description translations
├── background/      # background service worker
├── content/         # scripts and styles that run on the page
├── icons/           # extension icons
├── popup/           # toolbar popup
└── shared/          # the design and code every popup shares
store/               # Chrome Web Store images
tools/package.py     # builds the store upload
```

## Development

```sh
npm install
npm run lint
npm run format
npm run package    # creates dist/<name>-<version>.zip
```

## Support

If this saves you time, you can [buy me a coffee](https://buymeacoffee.com/ksa402).

This is an independent project, not affiliated with or endorsed by Blackboard.
