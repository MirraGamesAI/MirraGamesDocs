---
title: YouTube Playables
description: Соберите WebGL-игру Unity для YouTube Playables с MirraSDK и DreamsTemplate.
sidebar:
  order: 4
---

Соберите WebGL-игру для YouTube Playables. MirraSDK сам подготовит шаблон и файлы сборки.

### 1. Установите DreamsTemplate

Установите DreamsTemplate и выберите его в `Player Settings > Resolution and Presentation > WebGL Template`. Сборки для YouTube работают только с этим шаблоном.

Проверка: в списке `WebGL Template` выбран `DreamsTemplate`.

### 2. Выберите конфигурацию

1. Переключите платформу сборки на `WebGL`.
2. Откройте `MirraSDK5 > Open Toolkit`.
3. В `Build Configuration` выберите `YouTubePlayablesConfiguration`.

Проверка: в нижней строке Toolkit видны `WebGL` и `YouTubePlayablesConfiguration`.

### 3. Соберите игру

Соберите игру для WebGL как обычно. Во время сборки MirraSDK делает три вещи:

1. Задает полю шаблона `YOUTUBE_PLAYABLES` значение `true` только для этой сборки.
2. Ставит `Compression Format` в `Disabled`.
3. После сборки упаковывает каждый файл `.data` и `.wasm` в файл `.zip` и удаляет оригинал.

Проверка: в папке сборки, в подпапке `Build`, лежат файлы `.data.zip` и `.wasm.zip`. В Console есть `[YouTubePlayables] SUCCESS`.

### Важно

1. Никогда не меняйте `YOUTUBE_PLAYABLES` вручную. MirraSDK ставит `true` для этой конфигурации и `false` для любой другой WebGL-сборки.
2. С другим шаблоном MirraSDK не может включить режим YouTube, и игра может воспроизводить звук во время преролла.
3. С другим шаблоном в консоли браузера также появится сообщение `[YouTubePlayables]` с просьбой использовать DreamsTemplate.
4. После сборки `Compression Format` остается `Disabled`. Верните прежнее значение, если другим сборкам нужно сжатие.
5. При прогрессивной загрузке ассетов в Unity 6.6 нет одного файла `.data`. MirraSDK так же упаковывает в zip каждый файл данных сборки.
