---
title: Покупки
description: Получайте список товаров с ценами и продавайте внутриигровые покупки через sdk.payments.
sidebar:
  order: 2
---

Получайте список товаров с ценами и продавайте внутриигровые покупки через `sdk.payments`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `isAvailable` | `boolean` | `false` только на CrazyGames, на остальных платформах `true` даже без товаров, поэтому проверяйте и `products.length`. |
| `products` | `Product[]` | Товары игры, у каждого есть `tag`, `price` и `currency`. |
| `updateProducts()` | `Promise<void>` | Заново загружает `products` с площадки. |
| `purchases` | `string[]` | Теги товаров, которые есть у игрока. |
| `updatePurchases()` | `Promise<void>` | Заново загружает `purchases` с площадки. |
| `isProductPurchased(productTag)` | `boolean` | `true`, если тег есть в `purchases`. |
| `getProductPrice(productTag)` | `number` | Цена товара, `-1` для неизвестного тега. |
| `getProductCurrency(productTag)` | `string` | Валюта товара в том виде, как ее называет площадка, `''` для неизвестного тега. |
| `purchase(productTag, onSuccess, onError)` | `Promise<void>` | Открывает окно покупки площадки. Затем вызывает `onSuccess` или передает ошибку в `onError`. |
| `onPurchaseSuccess` | `Callback` | Срабатывает при успешной покупке. |
| `onPurchaseError` | `Callback` | Срабатывает при ошибке покупки и передает ошибку. |

### Особенности платформ

1. Настоящие покупки работают на Яндекс Играх. На VK и OK для них нужен `MirraHub` в `vk.extraArgs` или `ok.extraArgs`.
2. На CrazyGames `isAvailable` равен `false`, а `purchase` вызывает `onError`.
3. На YouTube Playables и на fallback-платформе, например на локальном хосте, товаров нет. Там `purchase` вызывает `onError`.
4. `getProductCurrency` возвращает код валюты на Яндекс Играх, `OK` на OK и слово вроде `Голоса` на VK.

### Важно

1. Товары и покупки загружаются во время `createInstance`.
2. Покупка не обновляет `purchases`. Вызовите `await sdk.payments.updatePurchases()` перед `isProductPurchased`.
3. `purchase` удаляет всех слушателей `onPurchaseSuccess` и `onPurchaseError`, включая ваших. Используйте аргументы `onSuccess` и `onError`.
