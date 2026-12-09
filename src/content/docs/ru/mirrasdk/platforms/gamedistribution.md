---
title: GameDistribution
description: Как MirraSDK показывает прероллы GameDistribution и другую рекламу в WebGL-игре.
sidebar:
  order: 3
---

MirraSDK запускает игру на GameDistribution через `MirraWebConfiguration` и SDK GameDistribution. Код игры никогда не вызывает этот SDK.

### Настройки

Откройте `MirraSDK5 > Open Toolkit`, выберите `MirraWebConfiguration` и включите `Use custom settings` в группе `GameDistribution`.

| Поле | Что делает |
| --- | --- |
| `Game Id` | Идентификатор вашей игры на GameDistribution. |
| `Interstitial Interval (s)` | Наименьшее время между двумя показами межстраничной рекламы, в секундах. `0` - без ограничения. |

### Преролл

GameDistribution ждет первую рекламу, преролл, когда игрок нажимает Play. Показывайте ее как межстраничную рекламу из события `On Click ()` вашей кнопки Play. `StartGame` - это ваш метод, который запускает игру:

```csharp
public void OnPlayButton() {
    MirraSDK.Ads.InvokeInterstitial(onClose: (isSuccess) => {
        // Start the game whether the ad was shown or not.
        StartGame();
    });
}
```

1. MirraSDK загружает SDK GameDistribution при запуске.
2. Когда SDK сообщает `SDK_READY`, MirraSDK заранее загружает межстраничную рекламу. Тогда преролл стартует без ожидания загрузки.
3. Вызов рекламы, сделанный до `SDK_READY`, ждет это событие до 5 секунд.
4. Если SDK сообщил об ошибке или не отвечает, вызов закрывается с `false`. Более поздний `SDK_READY` снова включает рекламу.

### Пауза во время рекламы

Игра встает на паузу, когда GameDistribution присылает `SDK_GAME_PAUSE`, и продолжается на `SDK_GAME_START`. Каждое закрытие рекламы тоже снимает паузу.

### Реклама

1. Одновременно идет только одна реклама. Второй вызов во время ожидания сразу закрывается с `false`, а первый сохраняет свои колбэки.
2. Реклама за вознаграждение успешна только после того, как GameDistribution сообщит `SDK_REWARDED_WATCH_COMPLETE`.
3. Баннеры недоступны.
4. Если с прошлой межстраничной рекламы прошло меньше `Interstitial Interval (s)`, новая сразу закрывается с `false`. На преролл, первую рекламу, это ограничение не действует.

### Важно

1. Не подключайте SDK GameDistribution на странице сами: его загружает MirraSDK. Если страница тоже загрузит SDK, в консоли браузера появится `sdk was loaded by the page, its events may not reach mirraSDK`.
2. Запускайте игру в `onClose` в любом случае, чтобы неудачная реклама не блокировала кнопку Play.
