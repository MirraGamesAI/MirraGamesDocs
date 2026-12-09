---
title: Игрок
description: Получайте имя и id игрока и предлагайте ему войти в аккаунт через sdk.player.
sidebar:
  order: 1
---

Получайте имя и id игрока и предлагайте ему войти в аккаунт через `sdk.player`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
console.log('Name:', sdk.player.displayName);
console.log('Id:', sdk.player.uniqueId);
console.log('Logged in:', sdk.player.isLoggedIn);

function onLoginClick() {
  sdk.player.invokeLogin(
    () => console.log('Logged in as', sdk.player.displayName),
    (error) => console.log('Login failed:', error)
  );
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `displayName` | `string` | Имя для показа в игре. |
| `firstName` | `string` | Имя, если площадка его передает. |
| `lastName` | `string` | Фамилия, если площадка ее передает. |
| `username` | `string` | Имя аккаунта на площадке. |
| `uniqueId` | `string` | Id игрока на площадке. |
| `isLoggedIn` | `boolean` | `true`, если игрок вошел в аккаунт на площадке. |
| `invokeLogin(onSuccess, onError)` | `void` | Запускает вход в аккаунт на площадке. Затем вызывает `onSuccess` или передает ошибку в `onError`. |
| `onLoginSuccess` | `Callback` | Срабатывает при успешном входе. |
| `onLoginError` | `Callback` | Срабатывает при ошибке входа и передает ошибку. |

### Особенности платформ

1. Яндекс Игры и CrazyGames открывают собственное окно входа.
2. Если игрок уже вошел, `invokeLogin` сразу вызывает `onSuccess`.
3. На fallback-платформе, например на локальном хосте, все поля игрока - пустые строки. `invokeLogin` передает в `onError` ошибку `login not available`, а `isLoggedIn` остается `false`.
4. У Lagged, OK и VK нет окна входа. Там `invokeLogin` вызывает `onError`, если игрок еще не вошел.
5. На CrazyGames `uniqueId` содержит токен пользователя только с настройкой `crazyGames.getUserToken`.

### Важно

1. Данные игрока загружаются во время `createInstance`. После входа SDK загружает их заново.
2. На площадках, которые не передают эти поля, они остаются пустыми строками. Если `displayName` пустой, показывайте имя по умолчанию, например `Player`.
3. `invokeLogin` не удаляет колбэк, который не сработал. После неудачного или отмененного входа старый `onSuccess` сработает при следующем успешном входе вместе с новым. Пишите оба колбэка так, чтобы повторный вызов ничего не ломал.
