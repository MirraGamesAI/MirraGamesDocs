---
title: Установка mirraSDK.js
description: Скачайте mirraSDK.js, положите его в сборку игры и загрузите из index.html.
sidebar:
  order: 1
---

Добавьте `mirraSDK.js` в сборку HTML5-игры и загрузите его из `index.html`.

### 1. Скачайте файл

Скачайте версию 5.2.10: [mirraSDK.js](https://github.com/MirraSDK/SDK5/releases/download/v5.2.10/mirraSDK.js). Прямой адрес:

```text
https://github.com/MirraSDK/SDK5/releases/download/v5.2.10/mirraSDK.js
```

Проверка: файл `mirraSDK.js` есть на вашем компьютере.

### 2. Положите его рядом с index.html

Скопируйте `mirraSDK.js` в папку сборки, туда же, где лежит `index.html`:

```text
my-game/
  index.html
  mirraSDK.js
  game.js
```

Проверка: `mirraSDK.js` и `index.html` лежат в одной папке.

### 3. Добавьте теги script по порядку

Загружайте скрипты в таком порядке: SDK площадки, если вы добавляете его сами, затем `mirraSDK.js`, затем код игры.

| Платформа | Что добавить перед `mirraSDK.js` |
| --- | --- |
| YouTube Playables | Скрипт YouTube Playables SDK. Обязательно: mirraSDK.js его не загружает. |
| CrazyGames | Необязательно: скрипт CrazyGames SDK v3. Если его нет на странице, mirraSDK.js загрузит его сам. |
| Все остальные платформы | Ничего. mirraSDK.js сам загружает SDK площадки. |

Сборка для YouTube Playables выглядит так:

```html
<script src="https://www.youtube.com/game_api/v1"></script>
<script src="mirraSDK.js"></script>
<script src="game.js"></script>
```

Проверка: `<script src="mirraSDK.js">` стоит перед всеми скриптами, которые используют `MirraSDK`.

### 4. Создайте SDK

Это минимальный полный `index.html`. Загружайте игру внутри `startGame`: после `createInstance` и до `gameIsReady`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Game</title>
</head>
<body>
  <canvas id="game" width="800" height="600"></canvas>
  <script src="mirraSDK.js"></script>
  <script>
    let sdk;

    async function startGame() {
      sdk = await MirraSDK.createInstance();
      console.log('Platform:', sdk.platform.current);
      // Load your game here, then tell the portal that the player can start
      sdk.analytics.gameIsReady();
    }

    startGame();
  </script>
</body>
</html>
```

Запустите любой локальный веб-сервер в папке сборки, например `python -m http.server 8080`. Затем откройте в браузере `http://localhost:8080/`. Не открывайте `index.html` как файл: тогда SDK определит платформу `Unknown`.

Проверка: откройте консоль браузера (в большинстве браузеров F12). В ней появится `mirraSDK.js platform Localhost`.

### Важно

1. Загружайте `mirraSDK.js` по относительному пути из вашей сборки. Никогда не загружайте его с CDN или другого сайта: площадки требуют, чтобы все файлы игры были внутри сборки.
2. Не добавляйте `mirraSDK.js` в WebGL-сборку Unity. Пакет MirraSDK для Unity уже содержит этот же код.
3. На YouTube Playables в консоли будет ошибка `window.playablesLifecycle is missing`. Этот объект создает только DreamsTemplate для Unity. В HTML5-игре это нормально: SDK сам следит за паузой YouTube.
