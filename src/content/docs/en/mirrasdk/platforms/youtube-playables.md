---
title: YouTube Playables
description: Build a Unity WebGL game for YouTube Playables with MirraSDK and DreamsTemplate.
sidebar:
  order: 4
---

Build a WebGL game for YouTube Playables. MirraSDK prepares the template and the build files for you.

### 1. Install DreamsTemplate

Install DreamsTemplate and select it in `Player Settings > Resolution and Presentation > WebGL Template`. YouTube builds work only with this template.

Check: the `WebGL Template` list shows `DreamsTemplate`.

### 2. Choose the configuration

1. Switch the build target to `WebGL`.
2. Open `MirraSDK5 > Open Toolkit`.
3. In `Build Configuration` choose `YouTubePlayablesConfiguration`.

Check: the bottom line of the Toolkit shows `WebGL` and `YouTubePlayablesConfiguration`.

### 3. Build the game

Build for WebGL as usual. During the build MirraSDK does three things:

1. Sets the template field `YOUTUBE_PLAYABLES` to `true` for this build only.
2. Sets `Compression Format` to `Disabled`.
3. After the build, packs every `.data` and `.wasm` file into a `.zip` file and deletes the original.

Check: in the build output folder, the `Build` folder has `.data.zip` and `.wasm.zip` files. The Console shows `[YouTubePlayables] SUCCESS`.

### Important

1. Never change `YOUTUBE_PLAYABLES` by hand. MirraSDK sets it to `true` for this configuration and to `false` for every other WebGL build.
2. With another template MirraSDK cannot turn on YouTube mode, and the game can play sound during the preroll ad.
3. With another template, the browser console also shows a `[YouTubePlayables]` message that asks for DreamsTemplate.
4. `Compression Format` stays `Disabled` after the build. Change it back if your other builds need compression.
5. With Unity 6.6 progressive asset loading there is no single `.data` file. MirraSDK zips every data file of the build the same way.
