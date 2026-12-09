---
title: Решение проблем
description: Частые проблемы MirraSDK в Unity и способы их исправить.
sidebar:
  order: 5
---

Найдите проблему, которую вы видите, и примените исправление.

### Пакет не устанавливается

Unity не может скомпилировать новый пакет, пока в проекте есть ошибки компиляции. Исправьте все красные ошибки в Console и добавьте MirraSDK снова.

### Нет меню MirraSDK5

Меню `MirraSDK5 > Open Toolkit` появляется только после успешной компиляции проекта. Исправьте все красные ошибки в Console и дождитесь конца компиляции.

### WebGL-сборка запускает SDK площадки дважды

Ошибки в WebGL-сборке говорят, что SDK площадки запускается дважды или уже существует. Другой плагин добавляет свои файлы `.jslib` или `.jspre` для той же площадки.

MirraSDK уже загружает SDK площадки. Удалите другой плагин. Или выберите каждый его файл `.jslib` и `.jspre`, снимите галочку `WebGL` в Inspector и нажмите `Apply`.

### Скрипты не видят MirraSDK

В Console появляется `The name 'MirraSDK' does not exist in the current context` или `The type or namespace name 'MirraGames' could not be found`.

1. Добавьте `using MirraGames.SDK;` в начало скрипта. Типам вроде `PlatformType` также нужен `using MirraGames.SDK.Common;`.
2. Если скрипт входит в Assembly Definition, выберите этот файл `.asmdef`. В Inspector добавьте `MirraGames.SDK` и `MirraGames.SDK.Common` в `Assembly Definition References` и нажмите `Apply`.

Если вы редактируете файл `.asmdef` в текстовом редакторе, добавьте оба имени в `references`:

```json
{
    "name": "Game",
    "references": [
        "MirraGames.SDK",
        "MirraGames.SDK.Common"
    ]
}
```

### Сохраненное значение пропадает после перезапуска

`SetInt`, `SetFloat`, `SetBool`, `SetString` и `SetObject` в `MirraSDK.Data` принимают `important`, по умолчанию `true`. С `important: false` значение меняется в памяти, но MirraSDK пока его не сохраняет.

Такое значение сохранится только при следующем `MirraSDK.Data.Save()` или следующем изменении с `important: true`. Вызывайте `Save()` после группы таких изменений:

```csharp
MirraSDK.Data.SetInt("coins", coins, important: false);
MirraSDK.Data.SetInt("level", level, important: false);
MirraSDK.Data.Save();
```

### Игра не переходит дальше первой сцены

`WaitForProviders` ждет, пока будут готовы все модули. Через 15 секунд в Console появится предупреждение, которое начинается с `MirraSDK: Still waiting for`.

В предупреждении указаны модули, которые еще не готовы. Проверьте настройку платформы для этих модулей.

### Красные ошибки остаются после обновления

Закройте Unity и откройте проект снова.
