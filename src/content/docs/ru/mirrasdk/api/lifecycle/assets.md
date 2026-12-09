---
title: Ассеты
description: Загружайте Addressables, AssetBundles и файлы из StreamingAssets с колбэками.
sidebar:
  order: 2
---

Загружайте Addressables, AssetBundles и файлы из StreamingAssets с колбэками через `MirraSDK.Assets`.

### Быстрый пример

```csharp
using MirraGames.SDK;
using UnityEngine;

public class AssetsExample : MonoBehaviour {

    private void Start() {
        // Create the file Assets/StreamingAssets/levels.txt first
        // Pass a full path: MirraSDK does not add the StreamingAssets folder itself
        string path = Application.streamingAssetsPath + "/levels.txt";
        MirraSDK.Assets.LoadStreamingText(path,
            onSuccess: (text) => Debug.Log($"Loaded: {text}"),
            onError: () => Debug.LogError("Failed to load levels.txt")
        );
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `LoadAddressable<T>(addressableKey, onSuccess, onError)` | `void` | Загружает Addressable-ассет по ключу и передает его в `onSuccess`. |
| `ReleaseAddressable(addressableKey)` | `void` | Освобождает Addressable-ассет, загруженный по этому ключу. |
| `LoadBundle(bundleTag, bundleURL, onSuccess, onError)` | `void` | Скачивает AssetBundle по адресу `bundleURL` и запоминает его как `bundleTag`. |
| `ReleaseBundle(bundleTag, unloadAllObjects)` | `void` | Выгружает бандл; если `unloadAllObjects` равен `true`, выгружает и загруженные из него объекты. |
| `LoadStreamingAudioClip(relativePath, audioType, onSuccess, onError)` | `void` | Загружает `AudioClip` указанного `AudioType`. |
| `LoadStreamingText(relativePath, onSuccess, onError)` | `void` | Загружает текстовый файл как `string`. |
| `LoadStreamingTexture2D(relativePath, onSuccess, onError)` | `void` | Загружает картинку как `Texture2D`. |
| `LoadStreamingJSON<TSerializable>(relativePath, onSuccess, onError)` | `void` | Загружает JSON-файл и преобразует его через `JsonUtility`. |

### Важно

1. `relativePath` передается в `UnityWebRequest` как есть. Собирайте путь из `Application.streamingAssetsPath`, как в примере.
2. `onError` вызывается, если загрузка не удалась. Передавайте его, иначе ошибки останутся незамеченными.
3. Для `LoadStreamingJSON` нужен класс или структура с атрибутом `[System.Serializable]` и публичными полями.
4. Освобождайте ресурс по тому же ключу или тегу, с которым загружали.
5. Вызывайте `ReleaseAddressable` перед повторной загрузкой по тому же ключу. Иначе вторая загрузка заменит первую, и `ReleaseAddressable` уже не сможет освободить первую.
6. MirraSDK устанавливает пакет Addressables как зависимость.
