---
title: Assets
description: Load Addressables, AssetBundles and StreamingAssets files with callbacks.
sidebar:
  order: 2
---

Load Addressables, AssetBundles and StreamingAssets files with callbacks through `MirraSDK.Assets`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `LoadAddressable<T>(addressableKey, onSuccess, onError)` | `void` | Loads an Addressable asset by key and passes it to `onSuccess`. |
| `ReleaseAddressable(addressableKey)` | `void` | Releases the Addressable asset loaded with this key. |
| `LoadBundle(bundleTag, bundleURL, onSuccess, onError)` | `void` | Downloads an AssetBundle from `bundleURL` and remembers it as `bundleTag`. |
| `ReleaseBundle(bundleTag, unloadAllObjects)` | `void` | Unloads the bundle; with `unloadAllObjects` set to `true`, also unloads objects loaded from it. |
| `LoadStreamingAudioClip(relativePath, audioType, onSuccess, onError)` | `void` | Loads an `AudioClip` of the given `AudioType`. |
| `LoadStreamingText(relativePath, onSuccess, onError)` | `void` | Loads a text file as a `string`. |
| `LoadStreamingTexture2D(relativePath, onSuccess, onError)` | `void` | Loads an image as a `Texture2D`. |
| `LoadStreamingJSON<TSerializable>(relativePath, onSuccess, onError)` | `void` | Loads a JSON file and converts it with `JsonUtility`. |

### Important

1. `relativePath` goes to `UnityWebRequest` as it is. Build it from `Application.streamingAssetsPath`, as in the example.
2. `onError` runs when loading fails. Pass it, or failures stay silent.
3. `LoadStreamingJSON` needs a class or struct marked `[System.Serializable]`, with public fields.
4. Release with the same key or tag you loaded with.
5. Call `ReleaseAddressable` before you load the same key again. Otherwise the second load replaces the first, and `ReleaseAddressable` can no longer release the first.
6. MirraSDK installs the Addressables package as a dependency.
