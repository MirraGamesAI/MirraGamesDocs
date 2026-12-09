---
title: Обновление до MirraSDK 5.2.10
description: Переведите проект Unity на MirraSDK 5.2.10 и WebGL-шаблон DreamsTemplate.
sidebar:
  order: 4
---

Переведите проект на MirraSDK 5.2.10 и DreamsTemplate. Сначала сделайте копию папки проекта, затем выполняйте шаги строго по порядку.

### 1. Обновите MirraSDK

1. В Unity откройте `Window > Package Manager` (Unity 6.3 и новее: `Window > Package Management > Package Manager`).
2. Нажмите `+` в левом верхнем углу и выберите `Add package from git URL` (Unity 6: `Install package from git URL`).

Вставьте этот адрес и нажмите `Add` (Unity 6: `Install`):

```text
https://github.com/MirraSDK/SDK5.git#5.2.10
```

Дождитесь, пока Unity закончит импорт.

Проверка: в Package Manager есть пакет `MirraSDK5` версии `5.2.10`.

### 2. Удалите старые шаблоны

1. В окне `Project` откройте папку `Assets/WebGLTemplates`.
2. Удалите эти папки, если они есть:
   - `MirraGamesTemplate`
   - `MirraGamesTemplateAssets`
   - `MirraYoutubePlayablesTemplate`
   - `MirraYoutubePlayablesTemplateAssets`
   - `YouTubePlayablesTemplate`
   - `DreamsTemplate` (старая копия)
3. Остальные папки не трогайте.

Проверка: в `Assets/WebGLTemplates` нет ни одной папки из списка.

### 3. Установите DreamsTemplate

1. Скачайте zip-архив `dreams-template-webgl` из [последнего релиза DreamsTemplate](https://github.com/MirraGamesAI/DreamsTemplateWebGL/releases/latest).
2. В файловом менеджере откройте папку проекта и создайте папку `Assets/WebGLTemplates/DreamsTemplate`.
3. Распакуйте архив прямо в эту папку, чтобы `index.html` лежал сразу в `DreamsTemplate`.
4. Вернитесь в Unity и дождитесь окончания импорта.

Проверка: файл лежит по пути `Assets/WebGLTemplates/DreamsTemplate/index.html`.

### 4. Выберите шаблон

1. Откройте `Edit > Project Settings > Player`.
2. Выберите вкладку `WebGL` (значок HTML5).
3. Раскройте раздел `Resolution and Presentation`.
4. В списке `WebGL Template` выберите `DreamsTemplate`.
5. Поля под списком шаблонов не меняйте.

Проверка: в списке `WebGL Template` выбран `DreamsTemplate`.

### 5. Соберите игру

1. Откройте `MirraSDK5 > Open Toolkit` и проверьте, что в `Build Configuration` выбрана та же конфигурация, что и до обновления. Если нет, выберите ее.
2. Для YouTube Playables выберите `YouTubePlayablesConfiguration`. Тогда MirraSDK сам включит режим YouTube в шаблоне и упакует файлы сборки в zip.
3. Соберите и запустите игру под WebGL как обычно, например через `File > Build And Run`.

Проверка: при запуске игры виден новый экран загрузки с логотипом Dreams и полосой загрузки.

### Важно

1. Используйте Unity 2022.3 или Unity 6 (6.0, 6.3 или 6.6). Более старые версии не поддерживаются.
2. Не меняйте вручную поле шаблона `YOUTUBE_PLAYABLES`. MirraSDK выставляет его при каждой сборке.
3. Для YouTube Playables собирайте игру только с DreamsTemplate. Со старым шаблоном игра может воспроизводить звук во время преролла.
4. Если после обновления в Console остались красные ошибки, закройте Unity и откройте проект снова.
