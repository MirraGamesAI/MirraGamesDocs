---
title: RuStore
description: Publish an Android game on RuStore with the RuStore module for MirraSDK.
sidebar:
  order: 5
---

The `RuStore API for MirraSDK5` module runs a game on RuStore through the usual MirraSDK API. It adds payments, reviews, player sign-in, and optional in-app updates and remote config.

Version 2.0.1 uses RuStore Pay 11.2.0, Review 10.5.2 and Core 10.5.1 from the RuStore package registry.

### Requirements

1. Unity 2022.3.38 or a later 2022.3 release, or Unity 6 (6.0, 6.3 or 6.6).
2. MirraSDK 5.2.9 or newer.
3. External Dependency Manager for Unity (`com.google.external-dependency-manager`). It adds the RuStore Android libraries to the build. Install it, for example, from OpenUPM.
4. `Minimum API Level` 24 or higher in `Player Settings > Android > Other Settings`.
5. A game in RuStore Console with the same package name as the build.

### 1. Install the module

1. Open `MirraSDK5 > Open Toolkit` and select `Package Manager`.
2. Select the `RuStore API for MirraSDK5` card and click `Install RuStore API for MirraSDK5`.
3. Optional: when the install ends, select the card again. Then click `Install RuStore In-app Updates` or `Install RuStore Remote Config` if the game uses them.

The Toolkit adds the `RuStore Nexus` registry, installs `ru.rustore.core`, `ru.rustore.pay` and `ru.rustore.review`, then the module.

To install by hand, open `Edit > Project Settings > Package Manager` and add this scoped registry:

| Field | Value |
| --- | --- |
| `Name` | `RuStore Nexus` |
| `URL` | `https://nexus-external.rustore.ru/repository/npm-unity-rustore-exposed/` |
| `Scope(s)` | `ru.rustore` |

In Package Manager open `My Registries` and install `ru.rustore.pay` 11.2.0 and `ru.rustore.review` 10.5.2. Then add the module by git URL:

```text
https://github.com/MirraSDK/SDK5-RuStore-API.git#2.0.1
```

Check: Package Manager lists `RuStore API for MirraSDK5` with version `2.0.1`.

### 2. Run the setup fix

1. Switch the build target to `Android`.
2. In the Toolkit choose `RuStore` in `Build Configuration`.
3. Run `MirraSDK5 > RuStore > Fix setup`.
4. Run `Assets > External Dependency Manager > Android Resolver > Force Resolve`.

`Fix setup` creates the custom Android manifest if the project has none and adds the RuStore entries to it. It also creates the RuStore Pay settings and sets `Application Entry Point` to `Activity`.

Check: the Console lists the changes that `Fix setup` made.

### 3. Fill the RuStore Pay settings

Open `Window > RuStoreSDK > Settings > PayClient` and fill two fields:

| Field | Value |
| --- | --- |
| `Console Application Id` | The number in the address of the app page in RuStore Console, between `apps/` and `/versions`. |
| `Deeplink Scheme` | Any name unique to the game, in lowercase letters and digits. |

Check: both fields are filled.

### 4. List the products

1. Create the products in RuStore Console as consumable or non-consumable.
2. In the Toolkit open the `RuStore` configuration.
3. In the `Payments` group turn on `Use custom settings`.
4. List the product ids in `ProductsJson`:

```json
{ "Values": ["coins100", "noads"] }
```

Check: `ProductsJson` lists every product id from RuStore Console.

### 5. Build

Run `MirraSDK5 > RuStore > Validate setup`, then build for Android. While the setup is incomplete, the build stops with a numbered report of what to fix.

Check: the Console shows `RuStoreMenu: RuStore setup is complete.`

### Purchases

Grant a product inside `onSuccess` and nowhere else. MirraSDK records the grant in the save. `GiveProduct` stands for your own method that gives the product.

```csharp
MirraSDK.Payments.Purchase(
    productTag: "coins100",
    onSuccess: () => GiveProduct("coins100"),
    onError: () => Debug.Log("Not purchased")
);
```

Call `RestorePurchases` on every launch and grant each pending product:

```csharp
MirraSDK.Payments.RestorePurchases((restoreData) => {
    foreach (string productTag in restoreData.PendingProducts) {
        restoreData.RestoreProduct(productTag, () => GiveProduct(productTag));
    }
});
```

A product is pending when RuStore lists more paid purchases of it than the save has granted:

1. The game closed after payment and before the grant. The purchase returns once on the next launch.
2. The save was deleted, for example after a reinstall. Every purchase RuStore still lists returns, consumables included.
3. Refunded and unfinished payments do not count.

More rules:

- `GetProductData` returns the store price: `PriceInteger` in whole units, `PriceFloat` with the fraction, and `Currency`.
- A product missing from `ProductsJson` or from RuStore Console has a price of `0`.
- `IsAlreadyPurchased` is `true` after at least one paid purchase of the product.
- `MirraSDK.Payments.IsPaymentsAvailable` is `false` when RuStore refuses payments, for example without monetization in RuStore Console.
- A player not signed in to RuStore still sees prices. The purchase list stays empty until RuStore knows the player.
- Game startup never waits for RuStore longer than 10 seconds.

### Reviews

```csharp
MirraSDK.Platform.RateGame();
```

Opens the RuStore review sheet inside the game. RuStore decides whether and how often to show it. Call it at a natural pause, for example after a level.

`ShareGame` does nothing on RuStore.

### Player

`MirraSDK.Player.IsLoggedIn` tells whether the player is signed in to RuStore. `InvokeLogin` opens the RuStore app for sign-in and reports the result when the player returns.

Without the RuStore app on the device, `InvokeLogin` reports an error at once. RuStore gives no profile, so `DisplayName`, `FirstName`, `LastName`, `Username` and `UniqueId` return `null`.

### In-app updates

Install `RuStore In-app Updates` from the Toolkit card. No game code is needed. In the `RuStore` configuration, turn on `Use custom settings` in the `Platform` group and choose the mode in `UpdateMode`:

| Mode | Behavior |
| --- | --- |
| `Disabled` | Updates are never checked. |
| `Flexible` | RuStore asks the player and downloads in the background. The update installs on the next launch. Default. |
| `Immediate` | RuStore shows a full screen update that the player must finish. Falls back to `Flexible` when RuStore does not allow it. |
| `Silent` | The update downloads without a RuStore dialog and installs on the next launch. |

The check runs once after the game starts. A `Flexible` or `Silent` download that ends during play installs on the next launch.

### Remote config

Install `RuStore Remote Config` from the Toolkit card. In the `RuStore` configuration, turn on `Use custom settings` in the `Flags` group. Enter the Remote Config app id from RuStore Console in `AppId`.

Read the values through `MirraSDK.Flags`:

```csharp
int reward = MirraSDK.Flags.GetInt("daily_reward", 100);
```

1. Startup waits for the config up to `InitTimeoutSeconds` (5 by default), then goes on with the default values.
2. A config that arrives later is used by the next reads.
3. An empty `AppId` turns remote config off.
4. Write booleans as `true`, `false`, `1` or `0`, and fractions with a dot.

### Build check reports

| Report | Fix |
| --- | --- |
| A RuStore package is missing or too old | Click the install or update button on the Toolkit card. |
| External Dependency Manager is not installed | Install `com.google.external-dependency-manager`, then run `Assets > External Dependency Manager > Android Resolver > Force Resolve`. |
| `Minimum API Level` is below 24 | Raise it in Player Settings. |
| `Application Entry Point` is not `Activity` | Run `Fix setup`. |
| The manifest is missing, lacks the RuStore entries or has no launcher activity | Run `Fix setup`. |
| The RuStore Pay settings are missing | Run `Fix setup`, then fill the two fields. |
| `Console Application Id` or `Deeplink Scheme` is empty | Fill it in `Window > RuStoreSDK > Settings > PayClient`. |
| Files from RuStore API 1.x remain | Run `Fix setup`. |

### Important

1. RuStore payments do not work with the `GameActivity` entry point. `Fix setup` sets `Activity`.
2. Gradle reports `Could not resolve ru.rustore.sdk`: run `Assets > External Dependency Manager > Android Resolver > Force Resolve`.
3. On Unity 2022.3 Gradle reports `resource string/rustore_PayClientSettings_... not found`: run `Fix setup`, then build again.
4. Payments are unavailable on the device: check the package name, `Console Application Id` and monetization in RuStore Console.
5. A project with RuStore API 1.x: click the update button on the Toolkit card, then run `Fix setup`.
6. Subscriptions, promotions, coupons and push notifications are not supported.
7. The module works only in the `RuStore` build. To take RuStore Pay payments in a Google Play build, read the next page, RuStore Pay in other stores.
