---
title: Установка MirraSDK
description: Добавьте MirraSDK 5.2.9 в проект Unity и выберите конфигурацию сборки.
---

Добавьте пакет в проект Unity. Это займет около двух минут.

### 1. Откройте Package Manager

1. В Unity откройте `Window > Package Manager`.
2. Нажмите `+` в левом верхнем углу и выберите `Add package from git URL`.

Проверка: окно Package Manager открыто.

### 2. Добавьте пакет

Вставьте этот адрес и нажмите `Add`:

```text
https://github.com/MirraSDK/SDK5.git#5.2.9
```

Проверка: в Package Manager есть пакет `MirraSDK5` версии `5.2.9`.

### 3. Выберите конфигурацию

| Платформа сборки | Конфигурация |
| --- | --- |
| `WebGL` | `MirraWebConfiguration` |
| `Android` | `GooglePlayConfiguration` |

Проверка: в окне Toolkit выбрана ваша конфигурация.

### Важно

1. Перед установкой исправьте все красные ошибки в Console.
2. Unity 2021 не поддерживается.
