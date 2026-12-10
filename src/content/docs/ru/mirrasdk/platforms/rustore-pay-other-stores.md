---
title: RuStore Pay в других магазинах
description: Принимайте оплату через RuStore Pay в игре на Unity, которую ставят из Google Play или другого магазина Android.
sidebar:
  order: 6
---

RuStore Pay принимает оплату в игре из любого магазина, даже без приложения RuStore на устройстве. Модуль RuStore для MirraSDK работает только в сборке `RuStore`. В сборках для Google Play и других магазинов игра вызывает RuStore Pay сама, как показано на этой странице.

Эта страница не юридическая консультация. Перед релизом проверьте правила магазинов с юристом или издателем.

### Кто может это использовать

1. Google Play разрешает RuStore Pay только для игроков из России. Все остальные платят через Google Play Billing.
2. Исключение Google Play касается только России. В Беларуси Google Play Billing работает в бесплатных играх, поэтому игроки из Беларуси платят через него.
3. С 26 декабря 2024 года Google Play Billing не работает в приложениях, чьи выплаты идут на российский банковский счет. Такое приложение может продавать игрокам из России через RuStore Pay.
4. У каждого другого магазина свои правила оплаты. Прочитайте их, прежде чем добавлять RuStore Pay в сборку для этого магазина.
5. RuStore делает выплаты только российским компаниям, ИП и иностранным компаниям. Самозанятые потеряли доступ 1 февраля 2026 года.
6. RuStore берет комиссию 15%. С выплат иностранным компаниям могут также удерживаться российские налоги.

### Что видит игрок

1. Игрок без приложения RuStore или без входа в него платит новой банковской картой, через СБП или SberPay.
2. Разовые покупки не требуют входа и почты. Способы оплаты не сохраняются между платежами.
3. СБП и SberPay открывают приложение банка. После оплаты приложение банка возвращает игрока в игру.
4. Подписки требуют входа через VK ID в окне оплаты. Для игроков без RuStore это лишний шаг.
5. Платеж без входа может показать капчу. Это нормально.

### Спланируйте сборки

| Сборка | Игроки из России | Остальные игроки |
| --- | --- | --- |
| Google Play | RuStore Pay | Google Play Billing |
| RuStore | RuStore Pay через модуль RuStore | RuStore Pay через модуль RuStore |
| Другой магазин | RuStore Pay, если магазин это разрешает | Оплата этого магазина |

В сборке для Google Play игра должна решить, находится ли игрок в России:

1. Google Play Billing сообщает страну аккаунта Google Play игрока: `getBillingConfigAsync` в Play Billing Library. Google пишет, что значение может измениться в любой момент. Поэтому запрашивайте его перед каждой покупкой и не сохраняйте.
2. Ваш сервер может также проверить страну по IP-адресу, когда создает заказ.
3. Показывайте один способ оплаты для каждого товара. Игрок никогда не видит RuStore Pay и Google Play Billing для одного товара.
4. Сохраняйте решение вместе с каждым заказом. Оно показывает, почему игрок увидел RuStore Pay.

### 1. Подготовьте RuStore Console

1. Зарегистрируйтесь в RuStore Console как компания или ИП.
2. Подайте заявление на монетизацию на вкладке компании. Это может сделать только владелец компании, с квалифицированной электронной подписью (УКЭП).
3. Загрузите игру с тем же именем пакета, что и в Google Play. Она должна пройти модерацию, а публиковать ее в RuStore не обязательно.
4. Создайте товары и запишите их id.
5. Скопируйте `Console Application Id`: число после `apps/` в адресе страницы игры.

Проверка: RuStore Console показывает, что монетизация одобрена, а товары активны.

### 2. Добавьте подпись Google Play

RuStore Pay проверяет подпись игры, установленной на устройстве. RuStore знает подпись первого загруженного вами APK. С Play App Signing Google подписывает игру своим ключом, прежде чем ее получат игроки. Без этой подписи RuStore Pay сообщает `Application signature not correct`.

1. Скачайте APK, подписанный Google Play. В Google Play Console обозреватель пакетов предлагает подписанный универсальный APK.
2. Загрузите его в RuStore Console как версию той же игры.
3. Когда RuStore спросит подпись по умолчанию, выберите подпись, сделанную не Google.
4. Чтобы потом сменить подпись, напишите в поддержку RuStore.
5. Подписывайте каждую тестовую сборку релизным keystore. Сборка с отладочным ключом не проходит проверку.

Проверка: сборка Google Play, установленная из внутреннего тестирования, загружает товары.

### 3. Настройте Unity

Если в проекте уже есть модуль RuStore для MirraSDK, его настройка действует для каждой сборки Android. Тогда выполните только пункты 1 и 3 ниже.

1. Используйте Unity 2022.3.62f2 или более поздний выпуск 2022.3, либо Unity 6000.0.58f2 или новее. В старых версиях есть уязвимость CVE-2025-59489.
2. В `Edit > Project Settings > Package Manager` добавьте этот scoped registry. Затем установите `ru.rustore.pay` 11.2.0 из `My Registries`. Вместе с ним установится `ru.rustore.core`.

| Поле | Значение |
| --- | --- |
| `Name` | `RuStore Nexus` |
| `URL` | `https://nexus-external.rustore.ru/repository/npm-unity-rustore-exposed/` |
| `Scope(s)` | `ru.rustore` |

3. В `Player Settings > Android` задайте:
   - `Publishing Settings`: включите `Custom Main Manifest`, `Custom Main Gradle Template` и `Custom Gradle Properties Template`.
   - `Publishing Settings`: выберите релизный keystore в `Custom Keystore`.
   - `Other Settings`: поставьте `Minimum API Level` 24 и `Target API Level` 36. Google Play требует 36 с 31 августа 2026 года.
   - `Other Settings`: поставьте `Application Entry Point` в `Activity`. RuStore Pay не работает с `GameActivity`.
4. Установите External Dependency Manager, например из примера `External Dependency Manager` в `ru.rustore.core`. Откройте `Assets > External Dependency Manager > Android Resolver > Settings` и включите `Use Jetifier`, `Patch mainTemplate.gradle` и `Patch gradleTemplate.properties`. Затем запустите `Force Resolve`. Повторяйте его после каждого обновления пакетов.
5. Откройте `Window > RuStoreSDK > Settings > PayClient`. Заполните `Console Application Id` и `Deeplink Scheme`, затем нажмите `Patch Manifest`. Схема - любое имя, уникальное для игры, из строчных латинских букв и цифр.

Проверка: в Console появляется `[RuStore] AndroidManifest.xml patched and verified.`

RuStore Pay добавляет разрешения `BLUETOOTH` и `BLUETOOTH_CONNECT` для защиты от мошенничества. Оплата работает и без них. Чтобы убрать их, добавьте эти строки внутрь `<manifest>` в `Assets/Plugins/Android/AndroidManifest.xml`. Тегу `<manifest>` нужен `xmlns:tools="http://schemas.android.com/tools"`.

```xml
<uses-permission android:name="android.permission.BLUETOOTH" tools:node="remove" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" tools:node="remove" />
```

### 4. Продайте товар

Добавьте этот скрипт на объект в первой сцене. Замените `coins100` и `noads` на id своих товаров. `SendToServer` - ваш собственный метод, который отправляет платеж на ваш сервер.

1. Вызывайте `CheckPayments` перед открытием магазина. Скрывайте магазин, если `isAvailable` равен `false`.
2. `LoadProducts` получает названия и цены из RuStore Console.
3. `Buy` начинает оплату. Сначала создайте `orderId` на своем сервере и передайте свой id игрока.
4. После отмены скрипт запрашивает у RuStore настоящий статус. Приложение банка могло все равно списать деньги.
5. Сервер проверяет платеж и выдает товар. Затем игра вызывает `MarkGranted`.
6. Вызывайте `RestorePurchases` при каждом запуске. Он находит оплаченные покупки, которые так и не выданы, например после сбоя.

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

Проверка: `LoadProducts` выводит каждый товар с ценой.

### 5. Проверяйте оплату на сервере

1. Прежде чем выдать товар, проверьте платеж через RuStore API по его `invoiceId`. Никогда не выдавайте товар только по сообщению игры.
2. Включите уведомления о платежах в RuStore Console. Сервер должен ответить HTTP 200 за 3 секунды, иначе RuStore пришлет уведомление снова. Обрабатывайте каждый платеж один раз, даже если он пришел дважды.
3. Храните покупки на сервере под своим id игрока, `appUserId` из игры. Вне RuStore `GetPurchases` видит только покупки с этого устройства, поэтому новый телефон начинает с пустого списка.
4. RuStore API умеет выдавать все покупки одного `appUserId`. Восстанавливайте через него покупки на новом устройстве.
5. Возвраты делаются через RuStore Console. Игрок получает всю сумму. С 1 января 2026 года RuStore также возвращает свою комиссию за возвраты в течение 6 месяцев.
6. Возвращенная покупка получает статус `REFUNDED`. Забирайте товар, когда сервер его видит.
7. У тестовой покупки `sandbox` равен `true`. Боевая игра никогда не выдает ее товар.

### 6. Протестируйте

Тестовая покупка работает только с установленным приложением RuStore и входом в него. У большинства игроков Google Play нет RuStore, поэтому проверьте оплату и реальными деньгами.

1. Включите тестовый режим для игры в RuStore Console и добавьте тестировщиков по их VK ID.
2. На тестовом телефоне установите RuStore и войдите с VK ID тестировщика.
3. Купите каждый товар тестовой картой. Окно оплаты помечает платеж как тестовый.
4. Тестовые платежи видны в RuStore Console, в разделе монетизации, в истории тестовых платежей.
5. На телефоне без RuStore установите сборку Google Play из внутреннего тестирования.
6. Купите самый дешевый товар за реальные деньги. Проверьте выдачу, проверку на сервере и уведомление. Затем сделайте возврат в RuStore Console.
7. Оплатите через СБП или SberPay. Приложение банка должно вернуть игрока в игру. Проверьте это, когда игра в фоне и когда она закрыта.
8. Войдите с аккаунтом Google Play не из России. Игра должна показать только Google Play Billing.

Чтобы проверить только ссылку возврата, откройте на телефоне веб-страницу с этой ссылкой и нажмите ее. Подставьте свою схему. Игра должна открыться.

```html
<a href="mygamescheme://test">Open the game</a>
```

### Перед релизом

1. RuStore Console: монетизация одобрена, игра прошла модерацию, товары активны, тестовый режим выключен.
2. Имя пакета одинаковое в Google Play и в RuStore Console.
3. RuStore знает подпись APK, который игроки ставят из Google Play.
4. `ru.rustore.pay` версии 11.2.0 или новее, и `Force Resolve` запущен после последнего обновления.
5. `Application Entry Point` стоит в `Activity`, а `Patch Manifest` сообщает о проверенном манифесте.
6. Возврат из СБП и SberPay в игру работает.
7. Сервер проверяет каждый платеж, обрабатывает уведомления и забирает возвращенные товары.
8. Игра выдает оплаченные товары, которые еще не выданы.
9. Каждая покупка передает ваш `appUserId`.
10. В сборке Google Play RuStore Pay видят только игроки из России.
11. Форма Data safety в Google Play Console описывает данные, которые собирает RuStore Pay.

### Проблемы и решения

| Проблема | Решение |
| --- | --- |
| Товары загружаются в сборке RuStore, но не в сборке Google Play | RuStore не знает подпись Google Play. См. шаг 2. |
| `Application is not verified yet` или `Application signature not correct` | Проверьте, что игра прошла модерацию и что RuStore знает подпись установленного APK. |
| Окно оплаты перестало открываться без изменений в игре | Обновите `ru.rustore.pay`. Версии до 10.2.0 могут сломаться после смены сертификата RuStore. |
| Игрок заплатил в приложении банка, а игра сообщает об отмене | Проверьте покупку через `GetPurchase` или на сервере, прежде чем сообщать об ошибке. |
| Покупки пропали после переустановки | Вне RuStore это ожидаемо. Восстановите покупки с сервера. |
| Код ошибки `4000020` или `4000021` | Товар уже оплачен или платеж не завершен. Выдайте оплаченную покупку вместо новой продажи. |
| Код ошибки `4000025` | У игрока нет подходящего способа оплаты. |
| Код ошибки `4010002` | Сессия истекла. Начните покупку заново. |
| Gradle пишет `Could not resolve ru.rustore.sdk` | Запустите `Force Resolve`. 1 октября 2026 года RuStore перенес библиотеки на `nexus-external.rustore.ru`, поэтому уберите старые адреса `vkpartner.ru` из файлов Gradle. |
| Unity 2022.3 не может установить `ru.rustore.pay` | Установите 11.2.0. Версии 11.0.0 и 11.1.0 ставятся только в Unity 6. |

### Важно

1. Версии RuStore Pay до 10.2.0 могут перестать открывать окно оплаты. Используйте 11.2.0 или новее.
2. На этой странице используются одностадийные покупки. Двухстадийная покупка удерживает деньги, пока вы ее не подтвердите, и RuStore снимает удержание через 6 часов.
3. Не вызывайте `GetPurchases` на каждом экране. Без RuStore он может попросить игрока войти через VK ID.
4. Правила Google Play для России могут измениться. Перед каждым релизом читайте статью Google Play об оплате в России.

### Официальные источники

- [RuStore Pay SDK для Unity](https://gitflic.ru/project/rustore/unity-rustore-pay-sdk)
- [Платежи в RuStore](https://www.rustore.ru/help/guides/payments)
- [Платежи без приложения RuStore](https://www.rustore.ru/help/developers/monetization/without-rustore-app)
- [Проверка подписи](https://www.rustore.ru/help/guides/check-sign)
- [Тестовые платежи](https://www.rustore.ru/help/developers/monetization/sandbox/testing-sdk-pay)
- [Оплата в Google Play в России и Беларуси](https://support.google.com/googleplay/android-developer/answer/11950272?hl=ru)
- [Требования Google Play к целевому API](https://developer.android.com/google/play/requirements/target-sdk?hl=ru)
