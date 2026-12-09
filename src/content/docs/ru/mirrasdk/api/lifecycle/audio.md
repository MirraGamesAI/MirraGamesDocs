---
title: Звук
description: Управляйте громкостью и паузой звука так, чтобы пауза MirraSDK продолжала работать.
sidebar:
  order: 4
---

Управляйте громкостью и паузой звука через `MirraSDK.Audio`, чтобы пауза MirraSDK продолжала работать.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `Volume` | `float` | Читает или задает громкость игры от 0 до 1 вместо `AudioListener.volume`. |
| `Pause` | `bool` | Читает или задает паузу звука вместо `AudioListener.pause`. |

### Особенности платформ

- CrazyGames: MirraSDK учитывает выключение звука на площадке. Пока звук выключен, громкость остается 0.
- CrazyGames: значения, заданные через `Volume`, сохраняются и применяются, когда звук снова включат.

### Важно

1. Замените каждый `AudioListener.volume` на `MirraSDK.Audio.Volume`.
2. Замените каждый `AudioListener.pause` на `MirraSDK.Audio.Pause`.
3. MirraSDK меняет эти значения во время паузы. Если менять `AudioListener` напрямую, пауза сломается или ваше значение потеряется после нее.
4. На паузе или при выключенном звуке `Volume` возвращает 0. Ваше значение вернется, когда пауза закончится или звук включат.
