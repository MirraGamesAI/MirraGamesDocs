---
title: Payments
description: Read products and prices, and sell in-game purchases with sdk.payments.
sidebar:
  order: 2
---

Read products and prices, and sell in-game purchases through `sdk.payments`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
const productTag = 'no_ads';

if (sdk.payments.isAvailable && sdk.payments.products.length > 0) {
  const price = sdk.payments.getProductPrice(productTag);
  const currency = sdk.payments.getProductCurrency(productTag);
  console.log('Price:', price, currency);
  console.log('Already bought:', sdk.payments.isProductPurchased(productTag));
}

function onBuyClick() {
  sdk.payments.purchase(
    productTag,
    async () => {
      await sdk.payments.updatePurchases();
      console.log('Bought:', sdk.payments.isProductPurchased(productTag));
    },
    (error) => console.log('Purchase failed:', error)
  );
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `isAvailable` | `boolean` | `false` only on CrazyGames, `true` elsewhere even with no products, so also check `products.length`. |
| `products` | `Product[]` | Products of the game, each with `tag`, `price` and `currency`. |
| `updateProducts()` | `Promise<void>` | Loads `products` from the portal again. |
| `purchases` | `string[]` | Tags of the products the player owns. |
| `updatePurchases()` | `Promise<void>` | Loads `purchases` from the portal again. |
| `isProductPurchased(productTag)` | `boolean` | `true` when `purchases` contains the tag. |
| `getProductPrice(productTag)` | `number` | Price of the product, `-1` for an unknown tag. |
| `getProductCurrency(productTag)` | `string` | Currency of the product as the portal names it, `''` for an unknown tag. |
| `purchase(productTag, onSuccess, onError)` | `Promise<void>` | Opens the portal purchase window. Then calls `onSuccess`, or `onError` with the error. |
| `onPurchaseSuccess` | `Callback` | Runs when a purchase succeeds. |
| `onPurchaseError` | `Callback` | Runs when a purchase fails, with the error. |

### Platform notes

1. Real purchases work on Yandex Games. On VK and OK they need `MirraHub` in `vk.extraArgs` or `ok.extraArgs`.
2. On CrazyGames `isAvailable` is `false`, and `purchase` calls `onError`.
3. YouTube Playables and the fallback platform, such as a local host, have no products. There, `purchase` calls `onError`.
4. `getProductCurrency` gives a currency code on Yandex Games, `OK` on OK and a vote word such as `Голоса` on VK.

### Important

1. Products and purchases load during `createInstance`.
2. A purchase does not update `purchases`. Call `await sdk.payments.updatePurchases()` before `isProductPurchased`.
3. `purchase` removes every listener of `onPurchaseSuccess` and `onPurchaseError`, yours too. Use the `onSuccess` and `onError` arguments.
