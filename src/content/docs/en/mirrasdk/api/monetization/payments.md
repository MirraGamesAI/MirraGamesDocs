---
title: Payments
description: Sell in-game products, show their prices and deliver purchases the player did not receive.
sidebar:
  order: 2
---

Sell in-game products and deliver every paid purchase with `MirraSDK.Payments`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class PaymentsExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Deliver purchases the player paid for but did not receive
            MirraSDK.Payments.RestorePurchases((restoreData) => {
                if (restoreData == null) return;
                foreach (string productTag in restoreData.PendingProducts) {
                    restoreData.RestoreProduct(productTag, () => GiveProduct(productTag));
                }
            });
        });
    }

    // Call from a "Buy" button
    public void BuyCoins() {
        MirraSDK.Payments.Purchase(
            productTag: "coins_100",
            onSuccess: () => GiveProduct("coins_100"),
            onError: () => Debug.Log("Purchase failed or canceled")
        );
    }

    private void GiveProduct(string productTag) {
        Debug.Log($"Give the player '{productTag}'");
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `IsPaymentsAvailable` | `bool` | `false` where the platform reports no payments, such as CrazyGames. |
| `Purchase(productTag, onSuccess, onError)` | `void` | Starts a purchase; give the product in `onSuccess`. |
| `GetProductData(productTag)` | `ProductData` | Returns the price and currency of the product. |
| `IsAlreadyPurchased(productTag)` | `bool` | `true` when the loaded purchase list has the product. |
| `RestorePurchases(onRestoreData)` | `void` | Loads the purchases of the player and passes an `IRestoreData` object. |
| `restoreData.AllPurchases` | `string[]` | Tags of all purchases, delivered or not. |
| `restoreData.PendingProducts` | `string[]` | Tags of products not delivered yet, each tag once. |
| `restoreData.RestoreProduct(productTag, onProductRestore)` | `void` | Runs `onProductRestore` once per missing delivery and records the delivery. |
| `productData.Tag` | `string` | Product tag. |
| `productData.PriceInteger` | `int` | Price as a whole number. |
| `productData.PriceFloat` | `float` | Price with decimals. |
| `productData.Currency` | `string` | Currency name from the platform. |
| `productData.GetFullPriceInteger(addition)` | `string` | Returns text: the sum of `PriceInteger` and `addition`, a space and the currency. |
| `productData.GetFullPriceFloat(addition)` | `string` | Returns text: the sum of `PriceFloat` and `addition`, a space and the currency. |
| `GetSupplyId(productTag)` | `string` | Returns the `MirraSDK.Data` key of the delivery count: `consume-count-<productTag>`. |
| `GetSupplyCount(productTag)` | `int` | Returns how many times the product was delivered. |
| `SetSupplyCount(productTag, supplyCount)` | `void` | Writes the delivery count and saves it. |
| `SupplyProduct(productTag, productSupply, countProduct)` | `void` | Runs `productSupply`; with `countProduct` set to `true`, adds one delivery. |

### Platform notes

- `MirraWebConfiguration`: a successful `Purchase` records the delivery itself. Do not call `SupplyProduct` in `onSuccess`.
- `MirraWebConfiguration`: the purchase list loads at start and on `RestorePurchases`. `IsAlreadyPurchased` sees a new purchase only after the next `RestorePurchases`.
- CrazyGames: `IsPaymentsAvailable` is `false`. Hide the buy buttons and offer the items another way.
- VK and OK: payments work only with `MirraHub` in `Extra Args` of the `VK` or `OK` group in `MirraWebConfiguration`. Without it, `IsPaymentsAvailable` is `true`, but `Purchase` calls `onError`. The setting also moves saves to the MirraHub cloud.
- Configurations without payments, such as `GooglePlay`: `IsPaymentsAvailable` is `true`, but `Purchase` calls `onError`.
- In these configurations `GetProductData` returns `null` and `RestorePurchases` passes `null`.
- Web portals without payments, such as Poki: `IsPaymentsAvailable` is `true`, `Purchase` calls `onError` and the product price is `-1`.
- Editor: a test purchase window opens. `Success with Supply` calls `onSuccess`, and `Close` calls `onError`.
- Editor: `Success with Supply` does not record the delivery, so the next Play Mode restores the product once more.
- Editor: `Success without Supply` imitates a lost delivery. Restart Play Mode to restore it.

### Important

1. Restore purchases at every start. A player can pay and still lose the product after a crash or a lost connection.
2. A moderator report about missing purchase consumption means the game does not deliver pending purchases at start. Add the restore code from the example.
3. `RestoreProduct` is safe to call many times: it delivers only what is missing.
4. Give products only in `onSuccess` and `onProductRestore`.
5. Read `IsPaymentsAvailable` only after the `MirraSDK.WaitForProviders` callback runs.
6. Delivery counts live in `MirraSDK.Data`. `DeleteAll` erases them, and the next restore can deliver old purchases again.
7. `productTag` is the ID of the product you created on the platform, such as `coins_100`.
