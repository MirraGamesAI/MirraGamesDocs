---
title: Audio
description: Control the game volume and audio pause so that the MirraSDK pause keeps working.
sidebar:
  order: 4
---

Control the game volume and audio pause through `MirraSDK.Audio`, so that the MirraSDK pause keeps working.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class AudioExample : MonoBehaviour {

    // Connect to a volume slider from 0 to 1. Use instead of AudioListener.volume
    public void SetVolume(float volume) {
        MirraSDK.Audio.Volume = Mathf.Clamp01(volume);
    }

    // Use instead of AudioListener.pause
    public void SetAudioPaused(bool isPaused) {
        MirraSDK.Audio.Pause = isPaused;
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `Volume` | `float` | Gets or sets the game volume from 0 to 1, instead of `AudioListener.volume`. |
| `Pause` | `bool` | Gets or sets the audio pause, instead of `AudioListener.pause`. |

### Platform notes

- CrazyGames: MirraSDK follows the mute setting of the platform. While the platform is muted, the volume stays 0.
- CrazyGames: values you set through `Volume` are kept and applied when the platform is unmuted.

### Important

1. Replace every `AudioListener.volume` with `MirraSDK.Audio.Volume`.
2. Replace every `AudioListener.pause` with `MirraSDK.Audio.Pause`.
3. MirraSDK changes these values during a pause. Writing to `AudioListener` directly breaks the pause, or your value is lost when it ends.
4. While paused or muted, `Volume` returns 0. Your value comes back afterwards.
