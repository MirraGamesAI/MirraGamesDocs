---
title: Устройство
description: Узнайте тип устройства и операционную систему, управляйте курсором и открывайте ссылки в браузере.
sidebar:
  order: 2
---

Через `MirraSDK.Device` узнайте тип устройства и операционную систему, управляйте курсором и открывайте ссылки.

### Быстрый пример

```csharp
using MirraGames.SDK;
using UnityEngine;

public class DeviceExample : MonoBehaviour {

    // Drag your on-screen controls object here in the Inspector
    [SerializeField] private GameObject touchControls;

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Show on-screen controls on phones and tablets
            touchControls.SetActive(MirraSDK.Device.IsMobile);
            Debug.Log($"System: {MirraSDK.Device.SystemType}");
        });
    }

    // Use instead of Cursor.lockState and Cursor.visible
    public void LockCursor() {
        MirraSDK.Device.CursorLock = CursorLockMode.Locked;
        MirraSDK.Device.CursorVisible = false;
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `IsMobile` | `bool` | `true` на телефонах и планшетах. |
| `SystemType` | `SystemType` | Операционная система: `Android`, `iOS`, `Windows`, `Linux`, `Mac` или `Unknown`. |
| `CursorVisible` | `bool` | Читает или задает видимость курсора вместо `Cursor.visible`. |
| `CursorLock` | `CursorLockMode` | Читает или задает блокировку курсора вместо `Cursor.lockState`. |
| `OpenUrl(url)` | `void` | Открывает веб-страницу в браузере. |

### Особенности платформ

- `MirraWebConfiguration`: `IsMobile` равно `true`, если браузер считает основным вводом сенсорный экран.
- `MirraWebConfiguration`: `SystemType` определяется по браузеру. iPad, который называет себя Mac, возвращает `iOS`.
- CrazyGames: `IsMobile` берется из типа устройства, который сообщает CrazyGames. Телефоны и планшеты считаются мобильными, а компьютеры нет.
- Android и iOS: `IsMobile` равно `true`.
- Редактор: `IsMobile` и `SystemType` берутся из `EditorConfiguration` в Toolkit.

### Важно

1. На паузе MirraSDK показывает и разблокирует курсор. Ваши значения вернутся, когда пауза закончится.
2. Меняйте курсор только через `MirraSDK.Device`, иначе пауза не сможет его восстановить.
3. `CursorVisible` и `CursorLock` возвращают заданные вами значения, в том числе во время паузы.
