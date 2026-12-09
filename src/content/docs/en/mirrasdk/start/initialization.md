---
title: Initialization
description: Wait until MirraSDK is ready in an empty first scene, then load the game.
sidebar:
  order: 2
---

Make an empty first scene that waits for MirraSDK and then loads the game. The MirraSDK API is safe to use only after MirraSDK is ready.

### 1. Create the first scene

1. Create a new empty scene and save it as `Startup`.
2. Open the scene list: `File > Build Settings` in Unity 2022.3, `File > Build Profiles > Scene List` in Unity 6.
3. Drag `Startup` and your game scene from the `Project` window into the list.
4. Drag `Startup` to the top of the list, and your game scene right below it.

Check: `Startup` has index `0`, and your game scene has index `1`.

### 2. Wait for MirraSDK

Create the script `StartupLoader.cs`. Open the `Startup` scene, choose `GameObject > Create Empty` and add the script to the new object:

```csharp
using MirraGames.SDK;
using UnityEngine;
using UnityEngine.SceneManagement;

public class StartupLoader : MonoBehaviour {

    private void Start() {
        // Runs once, as soon as every MirraSDK module is ready.
        MirraSDK.WaitForProviders(() => {
            SceneManager.LoadScene(1);
        });
    }

}
```

Check: open `Startup` and press Play. The Console shows `MirraSDK: All modules are ready!` and the game scene loads.

### 3. Guard scenes you start directly

In the Editor you can press Play in a game scene and skip `Startup`. Create the script `GameStarter.cs` and add it to any object in such a scene. It waits until `MirraSDK.IsInitialized` is `true`, which means every module is ready.

```csharp
using System.Collections;
using MirraGames.SDK;
using UnityEngine;

public class GameStarter : MonoBehaviour {

    private IEnumerator Start() {
        // False until every MirraSDK module is ready.
        yield return new WaitUntil(() => MirraSDK.IsInitialized);
        // Use the MirraSDK API from here.
    }

}
```

Check: open the game scene and press Play. The Console shows `MirraSDK: All modules are ready!`, then the code after `WaitUntil` runs.

### Important

1. Use the MirraSDK API only after the callback runs or `MirraSDK.IsInitialized` is `true`.
2. `WaitForProviders` runs each callback once. If MirraSDK is already ready, the callback runs right away.
3. If a module is still not ready after 15 seconds, the Console shows a warning that starts with `MirraSDK: Still waiting for`. It names the modules, and MirraSDK keeps waiting.
4. An exception in one callback is logged, and the other callbacks still run.
