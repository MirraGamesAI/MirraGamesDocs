---
title: Playgama
description: Опубликуйте WebGL-игру в Playgama с Playgama Bridge и модулем Playgama для MirraSDK.
sidebar:
  order: 7
---

Модуль `Playgama API for MirraSDK5` запускает игру в Playgama и на площадках ее партнеров через Playgama Bridge for Unity. Код игры остается обычным кодом MirraSDK.

### Требования

1. Unity 2022.3 или Unity 6 (6.0, 6.3 или 6.6) с платформой сборки `WebGL`.
2. MirraSDK 5.2.9 или новее.
3. Playgama Bridge for Unity 2.4.0 или новее.

### 1. Установите Playgama Bridge

В Package Manager добавьте Playgama Bridge for Unity по git URL с тегом релиза:

```text
https://github.com/playgama/bridge-unity.git#v2.4.0
```

Проверка: в строке меню Unity появилось меню `Playgama`.

### 2. Установите модуль

Так же добавьте модуль по git URL:

```text
https://github.com/MirraSDK/SDK5-Playgama-API.git#2.0.0
```

Проверка: в Package Manager есть `Playgama API for MirraSDK5` версии `2.0.0`.

### 3. Выберите шаблон Bridge

1. Запустите `Playgama > Install Template Files`.
2. В `Player Settings > Resolution and Presentation` выберите WebGL-шаблон `Bridge`.
3. Включите `Decompression Fallback` в `Player Settings > Publishing Settings`.

Проверка: в списке `WebGL Template` выбран `Bridge`.

### 4. Перечислите товары

1. В `Assets/WebGLTemplates/Bridge/playgama-bridge-config.json` перечислите каждый идентификатор товара в `payments`. Идентификатор должен совпадать с тегом товара в `MirraSDK.Payments.Purchase`.
2. Задайте цены в панели разработчика Playgama.

Проверка: каждый товар, который продает игра, есть в файле.

### 5. Выберите конфигурацию

1. Переключите платформу сборки на `WebGL`. `PlaygamaConfiguration` видна только для этой платформы.
2. Откройте `MirraSDK5 > Open Toolkit` и выберите `PlaygamaConfiguration` в `Build Configuration`.
3. Откройте `PlaygamaConfiguration` и включите `Use custom settings` в ее группе `Payments`.
4. В `ConsumableProductTags` перечислите через запятую теги товаров, которые можно купить снова. Все остальные товары постоянные.

Проверка: в нижней строке Toolkit видна `PlaygamaConfiguration`.

### Как это работает

Вызывайте `RestorePurchases` при каждом запуске и выдавайте каждый ожидающий товар. `GiveProduct` - это ваш метод, который выдает товар:

```csharp
MirraSDK.Payments.RestorePurchases((restoreData) => {
    foreach (string productTag in restoreData.PendingProducts) {
        restoreData.RestoreProduct(productTag, () => GiveProduct(productTag));
    }
});
```

- `RestorePurchases` возвращает оплаченные, но не выданные потребляемые товары и постоянные товары, еще не выданные в этом сохранении.
- Покупки идут по одной. Потребляемый товар списывается, когда сохранение с выданным товаром записано.
- Сохранения используют один ключ хранилища, `json-data`. Запись ждет, пока сохранение не будет прочитано, и в каждую запись попадают самые свежие данные.
- Если сохранение не удалось прочитать даже после повторных попыток, сохранения выключаются до конца сессии, чтобы его не затереть.
- Реклама считается видимой от запроса до закрытия, поэтому второй запрос в это время отклоняется.
- Реклама за вознаграждение считается успешной только после состояния `Rewarded`.
- Игра встает на паузу при паузе площадки, при потере фокуса и во время рекламы. Фокус, потерянный из-за рекламы, возвращается при ее закрытии.
- Звук стартует выключенным, если на площадке звук выключен.
- `MirraSDK.Platform.ShareGame` делится записью `social.shares`, имя которой указано в `ShareConfigId` группы `Platform`. По умолчанию это `default`.
- `GetLeaderboard` и `GetScore` работают только там, где у площадки есть внутриигровые лидерборды. На самой `playgama` для этого нужны лидерборды Bridge SaaS.

### Важно

1. Модуль компилируется только при установленном Playgama Bridge. Сначала установите Bridge.
