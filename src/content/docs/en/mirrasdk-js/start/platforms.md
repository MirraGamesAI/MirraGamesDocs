---
title: Platforms
description: How mirraSDK.js picks the platform at startup, and every PlatformType value.
sidebar:
  order: 4
---

mirraSDK.js picks one platform at startup and loads its providers. `sdk.platform.current` holds the result as a `PlatformType` string.

### Detection order

The SDK runs these steps in order:

1. Setting: if `framework.forcePlatformType` matches a `PlatformType` value other than `Unknown`, in any letter case, that platform is used. Detection is skipped.
2. YouTube Playables flag: if `window.ytgame.IN_PLAYABLES_ENV` is `true`, the platform is `YouTubePlayables`.
3. Local override: on a local host, a `mirraPlatform` query parameter with a `PlatformType` value other than `Unknown` selects that platform.
4. Referrer: the host of `document.referrer` is checked against the host table below.
5. Location: the host of `window.location.href` is checked against the same table.
6. VK bridge globals: if the location matched nothing, the page is checked for `window.vkBridge`, `window.vkConnect` or `window.bridge`. If any of them exists, the location platform is `VK`.
7. Result: the referrer platform wins, unless it is `Unknown`, `Localhost` or `MirraHub`. Then the location platform is used.

Steps 2 and 3 end detection at once when they match.

### Force a platform

Use `framework.forcePlatformType` when your portal host is not in the table:

```js
async function startGame() {
  const sdk = await MirraSDK.createInstance({
    framework: { forcePlatformType: 'YandexGames' }
  });
  console.log('Platform:', sdk.platform.current);
}

startGame();
```

### Test a portal locally

Add the `mirraPlatform` parameter with a `PlatformType` value to the page address. The SDK then loads that portal's providers on your computer. This works only when the page host is `localhost`, `127.0.0.1`, `[::1]` or ends with `.localhost`. It never works on a portal.

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

The console then shows `mirraSDK.js platform override CrazyGames`.

### PlatformType values

The host checks run in this table order, and the first match wins. A check matches when the host contains the text.

| Value | Host contains | Modules from the portal |
| --- | --- | --- |
| `Localhost` | `localhost`, `127.0.0.1` or `[::1]` | None |
| `CrazyGames` | `crazygames.com` | achievements, ads, analytics, data, device, game, language, payments, player |
| `GameDistribution` | `gamedistribution.` | ads |
| `Poki` | `poki.` or `poki-gdn.`, or the address has a `pokiDebug` parameter | ads, analytics |
| `Y8` | `y8.` | ads |
| `YandexGames` | the Yandex Games game host, or `app-id` is in the address query or hash | achievements, ads, analytics, data, flags, language, payments, platform, player |
| `OK` | `ok.` | ads, language, player; data and payments with `MirraHub` in `ok.extraArgs` |
| `VK` | `vk.` | achievements, ads, data, language, platform, player; payments with `MirraHub` in `vk.extraArgs` |
| `PlayDeck` | `playdeck.` | ads, analytics, data, player |
| `Telegram` | `telegram.` | None |
| `CoolMath` | `coolmathgames.` | ads, analytics |
| `Lagged` | `lagged.` | achievements, ads, player |
| `Zygomatic` | `zygomaticgames.` | None |
| `MSN` | `msn.` or `start.gg` | None |
| `GamePix` | `gamepix.` | achievements, ads, analytics, data, language |
| `MirraHub` | `mirrahub.` | None |
| `LumixGames` | `lumixgames.` | ads |
| `WelwiseGames` | `welwise-games.` | None in this version: the provider fails at startup |
| `WgPlayground` | `wgplayground.` or `wgplayer.` | ads |
| `YouTubePlayables` | `youtube` | achievements (`setScore` only), ads, analytics, data, language; flags, payments, platform and player are stubs |
| `Unknown` | nothing matched | None |

Modules that a platform does not provide come from the fallback providers.

### Important

1. Compare `sdk.platform.current` with the exact value: `sdk.platform.current === 'YandexGames'`.
2. `Localhost`, `Telegram`, `Zygomatic`, `MSN`, `MirraHub` and `Unknown` have no providers. On `WelwiseGames` the provider fails at startup in this version. Every module there is a fallback.
3. A forced platform applies everywhere, also on a local host. Remove it from builds for other portals.
4. Outside coolmathgames.com, the `CoolMath` platform redirects the page to the CoolMath site. Do not force it or select it with `mirraPlatform`.
