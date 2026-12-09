---
title: CrazyGames
description: Как MirraSDK запускает WebGL-игру на CrazyGames и что там работает иначе.
sidebar:
  order: 2
---

MirraSDK запускает игру на CrazyGames через `MirraWebConfiguration` и обычный API MirraSDK. Код игры никогда не вызывает SDK CrazyGames.

### Загрузка SDK CrazyGames

CrazyGames требует, чтобы его SDK загружался раньше любого другого скрипта страницы.

1. Выберите DreamsTemplate как WebGL-шаблон.
2. В `Player Settings > Resolution and Presentation` задайте полю шаблона `CRAZYGAMES_SDK` значение `true`.

Тогда страница загружает `crazygames-sdk-v3.js` первым скриптом, и MirraSDK использует его. Без этого поля MirraSDK сам добавит скрипт при запуске.

Шаблон не учитывает `CRAZYGAMES_SDK`, пока включен `YOUTUBE_PLAYABLES`.

### Если SDK не загрузился

MirraSDK ждет загрузки и запуска SDK CrazyGames до 10 секунд. Если за это время SDK не загрузился или загрузка закончилась ошибкой, игра запускается на резервных модулях:

1. Сохранения идут в `localStorage` браузера вместо хранилища CrazyGames.
2. Межстраничная реклама и реклама за вознаграждение недоступны.
3. События игры в CrazyGames не отправляются.
4. Язык - английский. `IsMobile` равно `true`, если основное устройство ввода - сенсорный экран.
5. `MirraSDK.Platform.Current` все равно возвращает `CrazyGames`.

После таймаута MirraSDK работает на резервных модулях до конца сессии, даже если SDK загрузится позже.

### Язык и устройство

`MirraSDK.Language.Current` берется из локали, которую сообщает CrazyGames, а не из браузера. Без локали язык английский.

Для локалей `be`, `kk` и `uz` язык - `Russian`.

`MirraSDK.Device.IsMobile` берется из типа устройства, который сообщает CrazyGames. `mobile` и `tablet` считаются мобильными, `desktop` - нет.

### Реклама

1. Баннеры недоступны. `MirraSDK.Ads.IsBannerAvailable` равно `false`, а вызовы баннеров ничего не делают.
2. Если CrazyGames сообщает о блокировщике рекламы, межстраничная реклама и реклама за вознаграждение недоступны до конца сессии.
3. Проверяйте `MirraSDK.Ads.IsRewardedAvailable`, прежде чем показать кнопку рекламы за вознаграждение.
4. Во время Basic Launch, первого этапа выпуска игры на CrazyGames, реклама выключена. Тогда `onClose` межстраничной рекламы и рекламы за вознаграждение получает `true`, и игра все равно выдает награду.
5. `Interstitial Interval (s)` в группе `CrazyGames` задает наименьшее время между двумя показами межстраничной рекламы.

### Покупки

CrazyGames не поддерживает покупки через MirraSDK. `MirraSDK.Payments.IsPaymentsAvailable` там возвращает `false`.

Скрывайте кнопки покупок, пока это свойство равно `false`, и выдавайте предметы другим способом.

### Игрок

1. `MirraSDK.Player.IsLoggedIn` равно `true`, когда игрок вошел в CrazyGames. Имя тогда берется из CrazyGames.
2. Без входа `MirraSDK.Player.DisplayName` равно `Player`.
3. `MirraSDK.Player.InvokeLogin` открывает окно входа CrazyGames.
4. Если в группе `CrazyGames` включен `Get User Token`, `MirraSDK.Player.UniqueId` хранит токен пользователя CrazyGames, когда игрок вошел. Без входа это пустая строка.

### Достижения и аналитика

1. Достижения и лидерборды недоступны. Их вызовы ничего не делают, а `GetScore` возвращает `0`.
2. `MirraSDK.Achievements.HappyTime` отправляет событие CrazyGames `happytime`.
3. `MirraSDK.Analytics.GameIsReady` отправляет `loadingStop`.
4. `GameplayStart` отправляет `gameplayStart`, а `GameplayStop` - `gameplayStop`.

### Звук и пауза

1. MirraSDK следует настройке выключения звука в CrazyGames. Пока звук выключен, громкость остается `0`.
2. Значения из `MirraSDK.Audio.Volume` запоминаются и применяются, когда звук снова включен. Используйте его вместо `AudioListener.volume`.
3. Клик вне окна игры не ставит игру на паузу. Скрытие вкладки, реклама и события площадки по-прежнему ставят ее на паузу.

### Сохранения

Прогресс хранится в хранилище CrazyGames. Если чтение не удалось, MirraSDK пробует снова через 1 секунду.

Если не удалось и второе чтение, сохранения выключаются до конца сессии, чтобы пустое сохранение не затерло прогресс. В логе тогда появится `data read failed again, saving is disabled for this session`.

### Проверка локально

Запустите сборку через `Build And Run` и добавьте `?mirraPlatform=CrazyGames` в конец адреса в браузере:

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

Тогда MirraSDK работает так, будто игра запущена на CrazyGames. Порт у вас может отличаться от `8080`. Параметр действует только на локальных адресах, например `localhost`.
