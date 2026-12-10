---
title: RuStore
description: Опубликуйте Android-игру в RuStore с модулем RuStore для MirraSDK.
sidebar:
  order: 5
---

Модуль `RuStore API for MirraSDK5` запускает игру в RuStore через обычный API MirraSDK. Он добавляет покупки, отзывы, вход игрока и, по желанию, обновления внутри приложения и удаленную конфигурацию.

Версия 2.0.1 использует RuStore Pay 11.2.0, Review 10.5.2 и Core 10.5.1 из реестра пакетов RuStore.

### Требования

1. Unity 2022.3.38 или более поздняя версия 2022.3 либо Unity 6 (6.0, 6.3 или 6.6).
2. MirraSDK 5.2.9 или новее.
3. External Dependency Manager for Unity (`com.google.external-dependency-manager`). Он добавляет Android-библиотеки RuStore в сборку. Установите его, например, из OpenUPM.
4. `Minimum API Level` 24 или выше в `Player Settings > Android > Other Settings`.
5. Игра в RuStore Console с тем же именем пакета, что и у сборки.

### 1. Установите модуль

1. Откройте `MirraSDK5 > Open Toolkit` и выберите `Package Manager`.
2. Выберите карточку `RuStore API for MirraSDK5` и нажмите `Install RuStore API for MirraSDK5`.
3. По желанию: когда установка закончится, снова выберите карточку. Затем нажмите `Install RuStore In-app Updates` или `Install RuStore Remote Config`, если они нужны игре.

Toolkit добавляет реестр `RuStore Nexus`, устанавливает `ru.rustore.core`, `ru.rustore.pay` и `ru.rustore.review`, затем сам модуль.

Чтобы установить вручную, откройте `Edit > Project Settings > Package Manager` и добавьте этот scoped registry:

| Поле | Значение |
| --- | --- |
| `Name` | `RuStore Nexus` |
| `URL` | `https://nexus-external.rustore.ru/repository/npm-unity-rustore-exposed/` |
| `Scope(s)` | `ru.rustore` |

В Package Manager откройте `My Registries` и установите `ru.rustore.pay` 11.2.0 и `ru.rustore.review` 10.5.2. Затем добавьте модуль по git URL:

```text
https://github.com/MirraSDK/SDK5-RuStore-API.git#2.0.1
```

Проверка: в Package Manager есть `RuStore API for MirraSDK5` версии `2.0.1`.

### 2. Запустите исправление настройки

1. Переключите платформу сборки на `Android`.
2. В Toolkit выберите `RuStore` в `Build Configuration`.
3. Запустите `MirraSDK5 > RuStore > Fix setup`.
4. Запустите `Assets > External Dependency Manager > Android Resolver > Force Resolve`.

`Fix setup` создает пользовательский Android-манифест, если его нет в проекте, и добавляет в него записи RuStore. Также он создает настройки RuStore Pay и ставит `Application Entry Point` в `Activity`.

Проверка: в Console перечислены изменения, которые сделал `Fix setup`.

### 3. Заполните настройки RuStore Pay

Откройте `Window > RuStoreSDK > Settings > PayClient` и заполните два поля:

| Поле | Значение |
| --- | --- |
| `Console Application Id` | Число в адресе страницы приложения в RuStore Console, между `apps/` и `/versions`. |
| `Deeplink Scheme` | Любое уникальное для игры имя из строчных латинских букв и цифр. |

Проверка: оба поля заполнены.

### 4. Перечислите товары

1. Создайте товары в RuStore Console как потребляемые или непотребляемые.
2. В Toolkit откройте конфигурацию `RuStore`.
3. В группе `Payments` включите `Use custom settings`.
4. Перечислите идентификаторы товаров в `ProductsJson`:

```json
{ "Values": ["coins100", "noads"] }
```

Проверка: в `ProductsJson` есть каждый идентификатор товара из RuStore Console.

### 5. Соберите игру

Запустите `MirraSDK5 > RuStore > Validate setup`, затем соберите игру для Android. Пока настройка не закончена, сборка останавливается с нумерованным списком того, что исправить.

Проверка: в Console появится `RuStoreMenu: RuStore setup is complete.`

### Покупки

Выдавайте товар внутри `onSuccess` и больше нигде. MirraSDK записывает выдачу в сохранение. `GiveProduct` - это ваш метод, который выдает товар.

```csharp
MirraSDK.Payments.Purchase(
    productTag: "coins100",
    onSuccess: () => GiveProduct("coins100"),
    onError: () => Debug.Log("Not purchased")
);
```

Вызывайте `RestorePurchases` при каждом запуске и выдавайте каждый ожидающий товар:

```csharp
MirraSDK.Payments.RestorePurchases((restoreData) => {
    foreach (string productTag in restoreData.PendingProducts) {
        restoreData.RestoreProduct(productTag, () => GiveProduct(productTag));
    }
});
```

Товар ожидает выдачи, когда оплаченных покупок этого товара в RuStore больше, чем выдач, записанных в сохранении:

1. Игра закрылась после оплаты и до выдачи. Покупка вернется один раз при следующем запуске.
2. Сохранение удалено, например после переустановки. Вернется каждая покупка, которая еще есть в RuStore, включая потребляемые.
3. Возвращенные и незавершенные платежи не считаются.

Другие правила:

- `GetProductData` возвращает цену из магазина: `PriceInteger` в целых единицах, `PriceFloat` с дробной частью и `Currency`.
- У товара, которого нет в `ProductsJson` или в RuStore Console, цена `0`.
- `IsAlreadyPurchased` равно `true` после хотя бы одной оплаченной покупки товара.
- `MirraSDK.Payments.IsPaymentsAvailable` равно `false`, когда RuStore отказывает в покупках, например без монетизации в RuStore Console.
- Игрок без входа в RuStore все равно видит цены. Список покупок пуст, пока RuStore не узнает игрока.
- Запуск игры никогда не ждет RuStore дольше 10 секунд.

### Отзывы

```csharp
MirraSDK.Platform.RateGame();
```

Открывает окно отзыва RuStore внутри игры. RuStore сам решает, показывать ли его и как часто, поэтому вызывайте его в подходящий момент, например после уровня.

`ShareGame` в RuStore ничего не делает.

### Игрок

`MirraSDK.Player.IsLoggedIn` показывает, вошел ли игрок в RuStore. `InvokeLogin` открывает приложение RuStore для входа и сообщает результат, когда игрок вернется.

Без приложения RuStore на устройстве `InvokeLogin` сразу сообщает об ошибке. RuStore не передает данные профиля, поэтому `DisplayName`, `FirstName`, `LastName`, `Username` и `UniqueId` возвращают `null`.

### Обновления внутри приложения

Установите `RuStore In-app Updates` с карточки в Toolkit. Код в игре не нужен. В конфигурации `RuStore` включите `Use custom settings` в группе `Platform` и выберите режим в поле `UpdateMode`:

| Режим | Поведение |
| --- | --- |
| `Disabled` | Обновления не проверяются. |
| `Flexible` | RuStore спрашивает игрока и скачивает в фоне. Обновление ставится при следующем запуске. По умолчанию. |
| `Immediate` | RuStore показывает обновление на весь экран, и игрок должен его завершить. Если RuStore это не разрешает, работает как `Flexible`. |
| `Silent` | Обновление скачивается без окна RuStore и ставится при следующем запуске. |

Проверка идет один раз после запуска игры. Загрузка в режиме `Flexible` или `Silent`, которая закончилась во время игры, ставится при следующем запуске.

### Удаленная конфигурация

Установите `RuStore Remote Config` с карточки в Toolkit. В конфигурации `RuStore` включите `Use custom settings` в группе `Flags`. Введите в `AppId` идентификатор приложения Remote Config из RuStore Console.

Читайте значения через `MirraSDK.Flags`:

```csharp
int reward = MirraSDK.Flags.GetInt("daily_reward", 100);
```

1. Запуск ждет конфигурацию до `InitTimeoutSeconds` (по умолчанию 5), затем продолжает со значениями по умолчанию.
2. Конфигурация, которая пришла позже, используется при следующих чтениях.
3. Пустой `AppId` выключает удаленную конфигурацию.
4. Логические значения пишите как `true`, `false`, `1` или `0`, а дробные - через точку.

### Отчеты проверки сборки

| Отчет | Исправление |
| --- | --- |
| Пакета RuStore нет или он слишком старый | Нажмите кнопку установки или обновления на карточке в Toolkit. |
| Не установлен External Dependency Manager | Установите `com.google.external-dependency-manager`, затем запустите `Assets > External Dependency Manager > Android Resolver > Force Resolve`. |
| `Minimum API Level` ниже 24 | Поднимите его в Player Settings. |
| `Application Entry Point` не `Activity` | Запустите `Fix setup`. |
| Манифеста нет, в нем не хватает записей RuStore или нет launcher activity | Запустите `Fix setup`. |
| Нет настроек RuStore Pay | Запустите `Fix setup`, затем заполните два поля. |
| Пустой `Console Application Id` или `Deeplink Scheme` | Заполните его в `Window > RuStoreSDK > Settings > PayClient`. |
| Остались файлы от RuStore API 1.x | Запустите `Fix setup`. |

### Важно

1. Покупки RuStore не работают с точкой входа `GameActivity`. `Fix setup` ставит `Activity`.
2. Gradle пишет `Could not resolve ru.rustore.sdk`: запустите `Assets > External Dependency Manager > Android Resolver > Force Resolve`.
3. В Unity 2022.3 Gradle пишет `resource string/rustore_PayClientSettings_... not found`: запустите `Fix setup` и соберите снова.
4. Покупки недоступны на устройстве: проверьте имя пакета, `Console Application Id` и монетизацию в RuStore Console.
5. Проект с RuStore API 1.x: нажмите кнопку обновления на карточке в Toolkit, затем запустите `Fix setup`.
6. Подписки, акции, купоны и push-уведомления не поддерживаются.
7. Модуль работает только в сборке `RuStore`. Чтобы принимать оплату через RuStore Pay в сборке для Google Play, прочитайте следующую страницу: RuStore Pay в других магазинах.
