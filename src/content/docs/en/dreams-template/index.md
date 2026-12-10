---
title: DreamsTemplate
description: What the DreamsTemplate WebGL template does and how to install it in Unity.
sidebar:
  order: 0
---

DreamsTemplate is the Unity WebGL template for web portals and YouTube Playables. It works with Unity 2022.3 and Unity 6 (6.0, 6.3 and 6.6). Playgama builds use the Playgama `Bridge` template instead.

1. A calm loading screen: the Dreams logo and a progress bar that never looks frozen.
2. Page rules: no scroll, zoom, text selection or popups, inside the game frame or around it.
3. A layout that follows every resize and rotation in the same frame.
4. YouTube Playables and CrazyGames modes, one field each.
5. An optional moving scene from two images behind the loader.

### Install

1. Download the `dreams-template-webgl` zip file from the [latest release](https://github.com/MirraGamesAI/DreamsTemplateWebGL/releases/latest).
2. In your file manager, open the Unity project folder and create the folder `Assets/WebGLTemplates/DreamsTemplate`.
3. Unpack the zip file straight into this folder, so that `index.html` lies directly in `DreamsTemplate`. Return to Unity and wait for the import.
4. Open `Edit > Project Settings > Player`, select the `WebGL` tab and expand `Resolution and Presentation`.
5. In the `WebGL Template` list select `DreamsTemplate`.
6. Build and run the game for WebGL as usual.

Check: the game starts with the Dreams logo and a progress bar.

The fields under the template list are optional. Empty fields keep their defaults.

With MirraSDK, leave `YOUTUBE_PLAYABLES` as it is. MirraSDK turns it on for `YouTubePlayablesConfiguration` builds and off for all other WebGL builds.

If the project uses another WebGL template, follow the "Update to MirraSDK 5.2.10" guide in MirraSDK for Unity instead. It lists the old template folders to delete.

### Guides

- [Usage guide](usage/): the loading screen, YouTube Playables, CrazyGames and the page rules.
- [Template variables](variables/): every field, its default and what it changes.
- [Parallax backdrop](parallax/): a moving background and foreground behind the loader.
