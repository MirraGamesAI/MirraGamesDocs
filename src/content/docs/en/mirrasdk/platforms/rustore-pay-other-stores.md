---
title: RuStore Pay in other stores
description: Take RuStore Pay payments in a Unity game that players install from Google Play or another Android store.
sidebar:
  order: 6
---

RuStore Pay takes payments in a game installed from any store, even without the RuStore app on the device. The RuStore module of MirraSDK works only in the `RuStore` build. In builds for Google Play and other stores, the game calls RuStore Pay itself, as this page shows.

This page is not legal advice. Before a release, check the store rules with your lawyer or publisher.

### Who can use it

1. Google Play allows RuStore Pay only for players in Russia. Everyone else pays through Google Play Billing.
2. The Google Play exception covers Russia only. In Belarus, Google Play Billing still works in free games, so Belarus players pay through it too.
3. Since 26 Dec 2024, Google Play Billing fails in apps whose payouts go to a Russian bank account. Such an app can still sell to players in Russia through RuStore Pay.
4. Each other store has its own payment rules. Read them before you add RuStore Pay to a build for that store.
5. RuStore pays out only to Russian companies, Russian sole proprietors (ИП) and foreign companies. Self-employed developers lost access on 1 Feb 2026.
6. RuStore keeps a 15% commission. Russian taxes may also be withheld from the payouts of foreign companies.

### What the player sees

1. A player without the RuStore app, or not signed in to it, pays by a new bank card, SBP or SberPay.
2. One-time purchases need no sign-in and no email. Payment methods are not saved between payments.
3. SBP and SberPay open a bank app. After the payment, the bank app returns the player to the game.
4. Subscriptions need sign-in with VK ID on the payment sheet. That is an extra step for players without RuStore.
5. A payment without sign-in may show a captcha. That is normal.

### Plan the builds

| Build | Players in Russia | Other players |
| --- | --- | --- |
| Google Play | RuStore Pay | Google Play Billing |
| RuStore | RuStore Pay through the RuStore module | RuStore Pay through the RuStore module |
| Another store | RuStore Pay, if the store allows it | Payments of that store |

In a Google Play build the game must decide whether the player is in Russia:

1. Google Play Billing reports the country of the player's Google Play account: `getBillingConfigAsync` in the Play Billing Library. Google says the value can change at any time. Ask for it before each purchase and do not store it.
2. Your server can also check the country by IP address when it creates the order.
3. Show one way to pay for each product. A player never sees both RuStore Pay and Google Play Billing for the same product.
4. Save the decision with each order. It shows why the player saw RuStore Pay.

### 1. Prepare RuStore Console

1. Sign up in RuStore Console as a company or a sole proprietor.
2. Submit the monetization application on the company tab. Only the company owner can do it, with a qualified electronic signature (УКЭП).
3. Upload the game with the same package name as in Google Play. It must pass moderation, but publishing it in RuStore is optional.
4. Create the products and write down their ids.
5. Copy the `Console Application Id`: the number after `apps/` in the address of the game page.

Check: RuStore Console shows the monetization as approved, and the products are active.

### 2. Register the Google Play signature

RuStore Pay checks the signature of the game installed on the device. RuStore knows the signature of the first APK you uploaded. With Play App Signing, Google signs the game with its own key before players get it. Without that signature RuStore Pay reports `Application signature not correct`.

1. Download the APK that Google Play signed. In Google Play Console, the app bundle explorer offers a signed universal APK.
2. Upload it to RuStore Console as a version of the same game.
3. When RuStore asks for the default signature, choose the one not made by Google.
4. To change a signature later, write to RuStore support.
5. Sign every test build with your release keystore. A build signed with the debug key fails the check.

Check: a Google Play build installed from internal testing loads the products.

### 3. Set up Unity

If the project already uses the RuStore module of MirraSDK, its setup covers every Android build. Then do only items 1 and 3 below.

1. Use Unity 2022.3.62f2 or a later 2022.3 release, or Unity 6000.0.58f2 or later. Older versions have the CVE-2025-59489 security flaw.
2. In `Edit > Project Settings > Package Manager`, add this scoped registry. Then install `ru.rustore.pay` 11.2.0 from `My Registries`. It brings `ru.rustore.core` with it.

| Field | Value |
| --- | --- |
| `Name` | `RuStore Nexus` |
| `URL` | `https://nexus-external.rustore.ru/repository/npm-unity-rustore-exposed/` |
| `Scope(s)` | `ru.rustore` |

3. In `Player Settings > Android`, set these:
   - `Publishing Settings`: turn on `Custom Main Manifest`, `Custom Main Gradle Template` and `Custom Gradle Properties Template`.
   - `Publishing Settings`: choose your release keystore in `Custom Keystore`.
   - `Other Settings`: set `Minimum API Level` to 24 and `Target API Level` to 36. Google Play requires 36 since 31 Aug 2026.
   - `Other Settings`: set `Application Entry Point` to `Activity`. RuStore Pay does not work with `GameActivity`.
4. Install External Dependency Manager, for example from the `External Dependency Manager` sample of `ru.rustore.core`. Open `Assets > External Dependency Manager > Android Resolver > Settings` and turn on `Use Jetifier`, `Patch mainTemplate.gradle` and `Patch gradleTemplate.properties`. Then run `Force Resolve`. Run it again after every package update.
5. Open `Window > RuStoreSDK > Settings > PayClient`. Fill `Console Application Id` and `Deeplink Scheme`, then click `Patch Manifest`. The scheme is any name unique to the game, in lowercase letters and digits.

Check: the Console shows `[RuStore] AndroidManifest.xml patched and verified.`

RuStore Pay adds the `BLUETOOTH` and `BLUETOOTH_CONNECT` permissions for fraud checks. Payments work without them. To remove them, add these lines inside `<manifest>` of `Assets/Plugins/Android/AndroidManifest.xml`. The `<manifest>` tag needs `xmlns:tools="http://schemas.android.com/tools"`.

```xml
<uses-permission android:name="android.permission.BLUETOOTH" tools:node="remove" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" tools:node="remove" />
```

### 4. Sell a product

Put this script on an object in the first scene. Replace `coins100` and `noads` with your product ids. `SendToServer` stands for your own method that sends the payment to your server.

1. Call `CheckPayments` before the shop opens. Hide the shop when `isAvailable` is `false`.
2. `LoadProducts` gets the titles and prices from RuStore Console.
3. `Buy` starts the payment. Create the `orderId` on your server first, and pass your own player id.
4. After a cancel, the script asks RuStore for the real status. A bank app may have taken the money anyway.
5. Your server checks the payment and grants the product. Then the game calls `MarkGranted`.
6. Call `RestorePurchases` on every launch. It finds paid purchases that were never granted, for example after a crash.

```csharp
using RuStore;
using RuStore.PayClient;
using UnityEngine;

public class RuStoreShop : MonoBehaviour
{
    // 1. Call before the shop opens.
    // Hide the shop when payments are not available.
    public void CheckPayments()
    {
        RuStorePayClient.Instance.GetPurchaseAvailability(
            onFailure: LogError,
            onSuccess: (result) => Debug.Log($"RuStore Pay: {result.isAvailable}"));
    }

    // 2. Loads the titles and prices from RuStore Console.
    public void LoadProducts()
    {
        ProductId[] ids = { new ProductId("coins100"), new ProductId("noads") };
        RuStorePayClient.Instance.GetProducts(
            productsId: ids,
            onFailure: LogError,
            onSuccess: (products) =>
            {
                foreach (Product product in products)
                {
                    Debug.Log($"{product.title.value}: {product.amountLabel.value}");
                }
            });
    }

    // 3. Starts the payment.
    // Your server creates orderId; playerId is your own player id.
    public void Buy(string productId, string orderId, string playerId)
    {
        var parameters = new ProductPurchaseParams(
            productId: new ProductId(productId),
            appUserId: new AppUserId(playerId),
            orderId: new OrderId(orderId));
        RuStorePayClient.Instance.Purchase(
            parameters: parameters,
            preferredPurchaseType: PreferredPurchaseType.ONE_STEP,
            onFailure: (error) =>
            {
                // The player closed the payment sheet.
                // A bank app may still have taken the money.
                if (error is RuStorePaymentException.ProductPurchaseCancelled cancelled
                    && cancelled.purchaseId != null)
                {
                    CheckPurchase(cancelled.purchaseId);
                    return;
                }
                LogError(error);
            },
            onSuccess: (result) =>
                SendToServer(result.purchaseId.value, result.invoiceId.value));
    }

    // 4. Asks RuStore for the real status of a purchase.
    private void CheckPurchase(PurchaseId purchaseId)
    {
        RuStorePayClient.Instance.GetPurchase(
            purchaseId: purchaseId,
            onFailure: LogError,
            onSuccess: (purchase) =>
            {
                if (purchase is ProductPurchase product
                    && product.status == ProductPurchaseStatus.CONFIRMED)
                {
                    SendToServer(product.purchaseId.value, product.invoiceId.value);
                }
            });
    }

    // 5. Call after your server granted the product,
    // so the purchase is not restored again.
    public void MarkGranted(string purchaseId)
    {
        RuStorePayClient.Instance.UpdateAcknowledgementState(
            purchaseId: new PurchaseId(purchaseId),
            acknowledgementState: AcknowledgementState.ACKNOWLEDGED,
            developerPayload: null,
            onFailure: LogError,
            onSuccess: (state) => Debug.Log($"Purchase {purchaseId}: {state}"));
    }

    // 6. Call on every launch.
    // Finds paid purchases that were never granted.
    public void RestorePurchases()
    {
        RuStorePayClient.Instance.GetPurchases(
            productType: null,
            purchaseStatus: ProductPurchaseStatus.CONFIRMED,
            acknowledgementState: AcknowledgementState.PENDING,
            onFailure: LogError,
            onSuccess: (purchases) =>
            {
                foreach (IPurchase purchase in purchases)
                {
                    SendToServer(purchase.purchaseId.value, purchase.invoiceId.value);
                }
            });
    }

    // Your own method. The server checks the payment through the RuStore API
    // and grants the product. Then the game calls MarkGranted.
    private void SendToServer(string purchaseId, string invoiceId)
    {
    }

    private static void LogError(RuStoreError error)
    {
        Debug.LogWarning($"RuStore Pay: {error.name} {error.description}");
    }
}
```

Check: `LoadProducts` logs every product with its price.

### 5. Check payments on your server

1. Before you grant a product, check the payment through the RuStore API by its `invoiceId`. Never grant a product on the word of the game alone.
2. Turn on payment notifications in RuStore Console. Your server must answer with HTTP 200 within 3 seconds, or RuStore sends the notification again. Handle each payment once, even when it arrives twice.
3. Keep the purchases on your server under your own player id, the `appUserId` from the game. Outside RuStore, `GetPurchases` sees only purchases made on this device, so a new phone starts empty.
4. The RuStore API can list all purchases of one `appUserId`. Use it to restore purchases on a new device.
5. Refunds go through RuStore Console. The player gets the full amount. Since 1 Jan 2026, RuStore also returns its commission for refunds within 6 months.
6. A refunded purchase gets the `REFUNDED` status. Take the product back when the server sees it.
7. A test purchase has `sandbox` set to `true`. The live game must never grant it.

### 6. Test

A test purchase works only with the RuStore app installed and signed in. Most Google Play players have no RuStore app, so also test with real money.

1. Turn on test mode for the game in RuStore Console and add testers by their VK ID.
2. On the test phone, install RuStore and sign in with a tester VK ID.
3. Buy each product with a test card. The payment sheet marks the payment as a test.
4. Find the test payments in RuStore Console under `Monetization > Test payments > Payment history`.
5. On a phone without RuStore, install the Google Play build from internal testing.
6. Buy the cheapest product with real money. Check the grant, the server check and the notification. Then refund it in RuStore Console.
7. Pay through SBP or SberPay. The bank app must return the player to the game. Try it with the game in the background and closed.
8. Sign in with a Google Play account from outside Russia. The game must show only Google Play Billing.

To test the return link alone, open a web page with this link on the phone and tap it. Use your own scheme. The game must open.

```html
<a href="mygamescheme://test">Open the game</a>
```

### Before release

1. RuStore Console: monetization approved, the game passed moderation, the products are active and test mode is off.
2. The package name is the same in Google Play and in RuStore Console.
3. RuStore knows the signature of the APK that players install from Google Play.
4. `ru.rustore.pay` is 11.2.0 or newer, and `Force Resolve` ran after the last update.
5. `Application Entry Point` is `Activity`, and `Patch Manifest` reports a verified manifest.
6. The return from SBP and SberPay to the game works.
7. The server checks every payment, handles notifications and takes back refunded products.
8. The game restores paid products that were not granted yet.
9. Every purchase passes your `appUserId`.
10. Only players in Russia see RuStore Pay in the Google Play build.
11. The Data safety form in Google Play Console describes the data RuStore Pay collects.

### Problems and fixes

| Problem | Fix |
| --- | --- |
| Products load in the RuStore build, but not in the Google Play build | RuStore does not know the Google Play signature. See step 2. |
| `Application is not verified yet` or `Application signature not correct` | Check that the game passed moderation and that RuStore knows the signature of the installed APK. |
| The payment sheet stopped opening, with no change in the game | Update `ru.rustore.pay`. Versions before 10.2.0 can break after a RuStore certificate change. |
| The player paid in the bank app, but the game reports a cancel | Check the purchase with `GetPurchase` or on the server before you report a failure. |
| Purchases are gone after a reinstall | Outside RuStore this is expected. Restore the purchases from your server. |
| Error code `4000020` or `4000021` | The product is already paid, or a payment is unfinished. Grant the paid purchase instead of selling it again. |
| Error code `4000025` | The player has no suitable payment method. |
| Error code `4010002` | The session expired. Start the purchase again. |
| Gradle reports `Could not resolve ru.rustore.sdk` | Run `Force Resolve`. RuStore moved its libraries to `nexus-external.rustore.ru` on 1 Oct 2026, so remove old `vkpartner.ru` addresses from Gradle files. |
| Unity 2022.3 cannot install `ru.rustore.pay` | Install 11.2.0. Versions 11.0.0 and 11.1.0 install only in Unity 6. |

### Important

1. RuStore Pay versions before 10.2.0 can stop opening the payment sheet. Use 11.2.0 or newer.
2. This page uses one-step purchases. A two-step purchase holds the money until you confirm it, and RuStore releases a hold after 6 hours.
3. Do not call `GetPurchases` on every screen. Without RuStore it may ask the player to sign in with VK ID.
4. The Google Play rules for Russia can change. Read the Google Play article about billing in Russia before each release.

### Official sources

- [RuStore Pay SDK for Unity](https://gitflic.ru/project/rustore/unity-rustore-pay-sdk)
- [Payments in RuStore](https://www.rustore.ru/help/en/guides/payments)
- [Payments without the RuStore app](https://www.rustore.ru/help/en/developers/monetization/without-rustore-app)
- [Signature check](https://www.rustore.ru/help/guides/check-sign)
- [Test payments](https://www.rustore.ru/help/en/developers/monetization/sandbox/testing-sdk-pay)
- [Google Play billing in Russia and Belarus](https://support.google.com/googleplay/android-developer/answer/11950272)
- [Google Play target API requirements](https://developer.android.com/google/play/requirements/target-sdk)
