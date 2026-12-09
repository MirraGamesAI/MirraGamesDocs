---
title: Troubleshooting
description: Common MirraSDK problems in Unity and how to fix them.
sidebar:
  order: 5
---

Find the problem you see and apply its fix.

### The package does not install

Unity cannot compile a new package while the project has compile errors. Fix every red error in the Console, then add MirraSDK again.

### The MirraSDK5 menu is missing

The `MirraSDK5 > Open Toolkit` menu appears only after the project compiles. Fix every red error in the Console and wait until Unity finishes compiling.

### A WebGL build starts a portal SDK twice

Errors in a WebGL build say that a portal SDK starts twice or already exists. Another plugin brings its own `.jslib` or `.jspre` files that talk to the same portal.

MirraSDK already loads the portal SDK. Delete the other plugin. Or select each of its `.jslib` and `.jspre` files, clear `WebGL` in the Inspector and click `Apply`.

### Scripts cannot find MirraSDK

The Console shows `The name 'MirraSDK' does not exist in the current context` or `The type or namespace name 'MirraGames' could not be found`.

1. Add `using MirraGames.SDK;` at the top of the script. Types such as `PlatformType` also need `using MirraGames.SDK.Common;`.
2. If the script belongs to an Assembly Definition, select its `.asmdef` file. In the Inspector add `MirraGames.SDK` and `MirraGames.SDK.Common` to `Assembly Definition References`, then click `Apply`.

If you edit the `.asmdef` file in a text editor instead, add both names to `references`:

```json
{
    "name": "Game",
    "references": [
        "MirraGames.SDK",
        "MirraGames.SDK.Common"
    ]
}
```

### A saved value is lost after a restart

`SetInt`, `SetFloat`, `SetBool`, `SetString` and `SetObject` of `MirraSDK.Data` take `important`, which is `true` by default. With `important: false` the value changes in memory, but MirraSDK does not save it yet.

Such a value is stored only with the next `MirraSDK.Data.Save()` or the next change with `important: true`. Call `Save()` after a group of such changes:

```csharp
MirraSDK.Data.SetInt("coins", coins, important: false);
MirraSDK.Data.SetInt("level", level, important: false);
MirraSDK.Data.Save();
```

### The game never leaves the first scene

`WaitForProviders` waits until every module is ready. After 15 seconds the Console shows a warning that starts with `MirraSDK: Still waiting for`.

The warning names the modules that are not ready. Check the platform setup of those modules.

### Red errors stay after an update

Close Unity and open the project again.
