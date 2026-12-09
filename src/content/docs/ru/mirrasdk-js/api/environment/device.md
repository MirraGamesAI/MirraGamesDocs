---
title: Устройство
description: Определяйте мобильное устройство, узнавайте операционную систему и открывайте ссылки через sdk.device.
sidebar:
  order: 2
---

Определяйте мобильное устройство, узнавайте операционную систему и открывайте ссылки через `sdk.device`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
console.log('Mobile:', sdk.device.isMobile);
console.log('System:', sdk.device.systemType);

if (sdk.device.isMobile) {
  console.log('Show touch controls');
}

function onMoreGamesClick() {
  sdk.device.openUrl('https://example.com');
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `isMobile` | `boolean` | `true` на телефоне или планшете. |
| `systemType` | `SystemType` | Операционная система: `'Android'`, `'iOS'`, `'Windows'`, `'Mac'`, `'Linux'` или `'Unknown'`. |
| `openUrl(url)` | `void` | Открывает адрес в новой вкладке браузера. |

### Особенности платформ

1. На CrazyGames `isMobile` берется из типа устройства CrazyGames. Планшет считается мобильным.
2. На остальных платформах `isMobile` равен `true`, если основной указатель - сенсорный экран.
3. `systemType` берется из user agent браузера. Сенсорное устройство, которое называет себя Mac, например iPad, считается `'iOS'`.

### Важно

1. `isMobile` и `systemType` задаются во время `createInstance` и потом не меняются.
2. Вызывайте `openUrl` из обработчика клика или касания. Без него браузер может заблокировать новую вкладку.
