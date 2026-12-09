---
title: Установка MirraSDK
description: Добавьте MirraSDK 5.2.9 в проект Unity и выберите конфигурацию сборки.
---

Добавьте пакет в проект Unity. Это займет около двух минут.

### 1. Откройте Package Manager

1. В Unity откройте `Window > Package Manager` (Unity 6.3 и новее: `Window > Package Management > Package Manager`).
2. Нажмите `+` в левом верхнем углу и выберите `Add package from git URL` (Unity 6: `Install package from git URL`).

Проверка: окно Package Manager открыто.

### 2. Добавьте пакет

Вставьте этот адрес и нажмите `Add` (Unity 6: `Install`):

```text
https://github.com/MirraSDK/SDK5.git#5.2.9
```

Проверка: в Package Manager есть пакет `MirraSDK5` версии `5.2.9`.

### 3. Выберите конфигурацию

1. Откройте `MirraSDK5 > Open Toolkit`.
2. В списке `Build Configuration` выберите конфигурацию для вашей платформы сборки.

| Платформа сборки | Конфигурация |
| --- | --- |
| `WebGL` | `MirraWebConfiguration` |
| `Android` | `GooglePlay` |

Проверка: в списке `Build Configuration` выбрана ваша конфигурация.

### Важно

1. Перед установкой исправьте все красные ошибки в Console.
2. Используйте Unity 2022.3 или Unity 6 (6.0, 6.3 или 6.6). Более старые версии не поддерживаются.
