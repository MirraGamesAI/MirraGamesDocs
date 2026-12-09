---
title: Update to MirraSDK 5.2.10
description: Move a Unity project to MirraSDK 5.2.10 and the DreamsTemplate WebGL template.
sidebar:
  order: 4
---

Move a project to MirraSDK 5.2.10 and DreamsTemplate. Make a copy of the project folder first, then do every step in order.

### 1. Update MirraSDK

1. In Unity open `Window > Package Manager` (Unity 6.3 and newer: `Window > Package Management > Package Manager`).
2. Click `+` in the top left corner and choose `Add package from git URL` (Unity 6: `Install package from git URL`).

Paste this address and click `Add` (Unity 6: `Install`):

```text
https://github.com/MirraSDK/SDK5.git#5.2.10
```

Wait until Unity finishes the import.

Check: Package Manager lists `MirraSDK5` with version `5.2.10`.

### 2. Delete the old templates

1. In the `Project` window open the `Assets/WebGLTemplates` folder.
2. Delete each of these folders that exists:
   - `MirraGamesTemplate`
   - `MirraGamesTemplateAssets`
   - `MirraYoutubePlayablesTemplate`
   - `MirraYoutubePlayablesTemplateAssets`
   - `YouTubePlayablesTemplate`
   - `DreamsTemplate` (an older copy)
3. Leave all other folders as they are.

Check: `Assets/WebGLTemplates` has none of the folders above.

### 3. Install DreamsTemplate

1. Download the `dreams-template-webgl` zip file from the [latest DreamsTemplate release](https://github.com/MirraGamesAI/DreamsTemplateWebGL/releases/latest).
2. In your file manager, open the project folder and create the folder `Assets/WebGLTemplates/DreamsTemplate`.
3. Unpack the zip file straight into this folder, so that `index.html` lies directly in `DreamsTemplate`.
4. Return to Unity and wait until the import ends.

Check: the file `Assets/WebGLTemplates/DreamsTemplate/index.html` exists.

### 4. Select the template

1. Open `Edit > Project Settings > Player`.
2. Select the `WebGL` tab (the HTML5 icon).
3. Expand `Resolution and Presentation`.
4. In the `WebGL Template` list select `DreamsTemplate`.
5. Leave the fields below the template list as they are.

Check: the `WebGL Template` list shows `DreamsTemplate` as selected.

### 5. Build the game

1. Open `MirraSDK5 > Open Toolkit` and check that `Build Configuration` shows the same configuration as before the update. If not, choose it.
2. For YouTube Playables choose `YouTubePlayablesConfiguration`. MirraSDK then turns on YouTube mode in the template and zips the build files itself.
3. Build and run the game for WebGL as usual, for example with `File > Build And Run`.

Check: the game opens with the new loading screen: the Dreams logo and a progress bar.

### Important

1. Use Unity 2022.3 or Unity 6 (6.0, 6.3 or 6.6). Older versions are not supported.
2. Never change the `YOUTUBE_PLAYABLES` field of the template by hand. MirraSDK sets it for every build.
3. Build YouTube Playables games only with DreamsTemplate. With an old template the game can play sound during the preroll ad.
4. If red errors stay in the Console after the update, close Unity and open the project again.
