---
title: Install mirraSDK.js
description: Download mirraSDK.js, put it into your game build and load it from index.html.
sidebar:
  order: 1
---

Add `mirraSDK.js` to your HTML5 game build and load it from `index.html`.

### 1. Download the file

Download version 5.2.10: [mirraSDK.js](https://github.com/MirraSDK/SDK5/releases/download/v5.2.10/mirraSDK.js). The direct address is:

```text
https://github.com/MirraSDK/SDK5/releases/download/v5.2.10/mirraSDK.js
```

Check: the file `mirraSDK.js` is on your computer.

### 2. Put it next to index.html

Copy `mirraSDK.js` into your build folder, in the same folder as `index.html`:

```text
my-game/
  index.html
  mirraSDK.js
  game.js
```

Check: `mirraSDK.js` and `index.html` are in the same folder.

### 3. Add the script tags in order

Load scripts in this order: the portal SDK if you add it yourself, then `mirraSDK.js`, then your game code.

| Platform | Add before `mirraSDK.js` |
| --- | --- |
| YouTube Playables | The YouTube Playables SDK script. Required: mirraSDK.js does not load it. |
| CrazyGames | Optional: the CrazyGames SDK v3 script. mirraSDK.js loads it when the page has none. |
| Every other platform | Nothing. mirraSDK.js loads the portal SDK itself. |

The YouTube Playables build looks like this:

```html
<script src="https://www.youtube.com/game_api/v1"></script>
<script src="mirraSDK.js"></script>
<script src="game.js"></script>
```

Check: `<script src="mirraSDK.js">` comes before every script that uses `MirraSDK`.

### 4. Create the SDK

This is a minimal complete `index.html`. Load your game inside `startGame`, after `createInstance` and before `gameIsReady`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Game</title>
</head>
<body>
  <canvas id="game" width="800" height="600"></canvas>
  <script src="mirraSDK.js"></script>
  <script>
    let sdk;

    async function startGame() {
      sdk = await MirraSDK.createInstance();
      console.log('Platform:', sdk.platform.current);
      // Load your game here, then tell the portal that the player can start
      sdk.analytics.gameIsReady();
    }

    startGame();
  </script>
</body>
</html>
```

Start any local web server in the build folder, for example `python -m http.server 8080`. Then open `http://localhost:8080/` in the browser. Do not open `index.html` as a file: the SDK then detects `Unknown`.

Check: open the browser console (F12 in most browsers). It shows `mirraSDK.js platform Localhost`.

### Important

1. Load `mirraSDK.js` by a relative path from your build. Never load it from a CDN or another site: portals require every game file inside the build.
2. Do not add `mirraSDK.js` to a Unity WebGL build. The MirraSDK Unity package already contains the same code.
3. On YouTube Playables the console shows a `window.playablesLifecycle is missing` error. That object comes only from the Unity DreamsTemplate. In an HTML5 game the error is expected, and the SDK follows the YouTube pause itself.
