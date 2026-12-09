---
title: Покупки
description: Продавайте товары в игре, показывайте их цены и выдавайте покупки, которые игрок не получил.
sidebar:
  order: 2
---

Продавайте товары в игре и выдавайте каждую оплаченную покупку через `MirraSDK.Payments`.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `IsPaymentsAvailable` | `bool` | `false`, если площадка сообщает, что покупок нет, например CrazyGames. |
| `Purchase(productTag, onSuccess, onError)` | `void` | Начинает покупку; выдайте товар в `onSuccess`. |
| `GetProductData(productTag)` | `ProductData` | Возвращает цену и валюту товара. |
| `IsAlreadyPurchased(productTag)` | `bool` | `true`, если в загруженном списке покупок есть этот товар. |
| `RestorePurchases(onRestoreData)` | `void` | Загружает покупки игрока и передает объект `IRestoreData`. |
| `restoreData.AllPurchases` | `string[]` | Теги всех покупок, выданных и невыданных. |
| `restoreData.PendingProducts` | `string[]` | Теги еще не выданных товаров, каждый тег один раз. |
| `restoreData.RestoreProduct(productTag, onProductRestore)` | `void` | Вызывает `onProductRestore` по разу на каждую невыданную покупку и записывает выдачу. |
| `productData.Tag` | `string` | Тег товара. |
| `productData.PriceInteger` | `int` | Цена целым числом. |
| `productData.PriceFloat` | `float` | Цена с дробной частью. |
| `productData.Currency` | `string` | Название валюты от площадки. |
| `productData.GetFullPriceInteger(addition)` | `string` | Возвращает строку: сумма `PriceInteger` и `addition`, пробел и валюта. |
| `productData.GetFullPriceFloat(addition)` | `string` | Возвращает строку: сумма `PriceFloat` и `addition`, пробел и валюта. |
| `GetSupplyId(productTag)` | `string` | Возвращает ключ `MirraSDK.Data` со счетчиком выдач: `consume-count-<productTag>`. |
| `GetSupplyCount(productTag)` | `int` | Возвращает, сколько раз товар был выдан. |
| `SetSupplyCount(productTag, supplyCount)` | `void` | Записывает счетчик выдач и сохраняет его. |
| `SupplyProduct(productTag, productSupply, countProduct)` | `void` | Вызывает `productSupply`; если `countProduct` равен `true`, добавляет одну выдачу. |

### Особенности платформ

- `MirraWebConfiguration`: успешный `Purchase` сам записывает выдачу. Не вызывайте `SupplyProduct` в `onSuccess`.
- `MirraWebConfiguration`: список покупок загружается при запуске и при `RestorePurchases`. `IsAlreadyPurchased` увидит новую покупку только после следующего `RestorePurchases`.
- CrazyGames: `IsPaymentsAvailable` равно `false`. Скройте кнопки покупок и выдавайте товары другим способом.
- VK и OK: покупки работают, только если в поле `Extra Args` группы `VK` или `OK` в `MirraWebConfiguration` указано `MirraHub`. Без этого `IsPaymentsAvailable` равно `true`, но `Purchase` вызывает `onError`. Эта настройка также переносит сохранения в облако MirraHub.
- Конфигурации без покупок, например `GooglePlay`: `IsPaymentsAvailable` равно `true`, но `Purchase` вызывает `onError`.
- В этих конфигурациях `GetProductData` возвращает `null`, а `RestorePurchases` передает `null`.
- Веб-площадки без покупок, например Poki: `IsPaymentsAvailable` равно `true`, `Purchase` вызывает `onError`, а цена товара равна `-1`.
- Редактор: открывается тестовое окно покупки. `Success with Supply` вызывает `onSuccess`, а `Close` вызывает `onError`.
- Редактор: `Success with Supply` не записывает выдачу, поэтому при следующем запуске Play Mode товар восстановится еще раз.
- Редактор: `Success without Supply` имитирует потерянную выдачу. Перезапустите Play Mode, чтобы восстановить покупку.

### Важно

1. Восстанавливайте покупки при каждом запуске. Игрок может заплатить и не получить товар из-за вылета игры или потери связи.
2. Если модератор пишет, что покупки не консумируются, значит, игра не выдает при запуске покупки, которые игрок не получил. Добавьте код восстановления из примера.
3. `RestoreProduct` можно вызывать сколько угодно раз: он выдает только недостающее.
4. Выдавайте товары только в `onSuccess` и `onProductRestore`.
5. Читайте `IsPaymentsAvailable` только после вызова колбэка `MirraSDK.WaitForProviders`.
6. Счетчики выдач хранятся в `MirraSDK.Data`. `DeleteAll` стирает их, и следующее восстановление может снова выдать старые покупки.
7. В `productTag` передавайте идентификатор товара, созданного на площадке, например `coins_100`.
