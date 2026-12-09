---
title: Установка MirraSDK
description: Добавьте MirraSDK 5.2.10 в проект Unity и выберите конфигурацию сборки.
sidebar:
  order: 1
---

Добавьте пакет в проект Unity. Это займет около двух минут. Сначала исправьте все красные ошибки в Console.

### 1. Откройте Package Manager

1. В Unity откройте `Window > Package Manager` (Unity 6.3 и новее: `Window > Package Management > Package Manager`).
2. Нажмите `+` в левом верхнем углу и выберите `Add package from git URL` (Unity 6: `Install package from git URL`).

Проверка: появилось поле для ввода git URL.

### 2. Добавьте пакет

Вставьте этот адрес и нажмите `Add` (Unity 6: `Install`):

```text
https://github.com/MirraSDK/SDK5.git#5.2.10
```

Проверка: в Package Manager есть пакет `MirraSDK5` версии `5.2.10`.

### 3. Выберите конфигурацию

1. Откройте `File > Build Settings` (Unity 6: `File > Build Profiles`). Выберите `WebGL` (Unity 6: `Web`), `Android` или `iOS` и нажмите `Switch Platform`.
2. Откройте `MirraSDK5 > Open Toolkit`.
3. В списке `Build Configuration` выберите конфигурацию для вашей платформы сборки.

| Платформа сборки | Конфигурация |
| --- | --- |
| `WebGL` | `MirraWebConfiguration` |
| `WebGL` для YouTube Playables | `YouTubePlayablesConfiguration` |
| `Android` | `GooglePlay` |
| `Android` для RuStore, после установки модуля RuStore | `RuStore` |
| `iOS` | `AppleAppStore` |

Все конфигурации перечислены на странице Toolkit.

Проверка: в списке `Build Configuration` выбрана ваша конфигурация.

### Важно

1. Используйте Unity 2022.3 или Unity 6 (6.0, 6.3 или 6.6). Более старые версии не поддерживаются.
