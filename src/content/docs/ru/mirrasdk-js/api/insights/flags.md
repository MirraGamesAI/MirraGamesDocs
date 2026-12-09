---
title: Флаги
description: Получайте флаги с площадки через sdk.flags.
sidebar:
  order: 2
---

Получайте флаги, которые вы задаете на площадке, например в консоли Яндекс Игр, через `sdk.flags`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
const difficulty = sdk.flags.get('difficulty', 'normal');
console.log('Difficulty:', difficulty);

if (sdk.flags.hasKey('newShop')) {
  console.log('New shop flag:', sdk.flags.get('newShop', 'off'));
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `get(key, defaultValue)` | `any` | Возвращает значение флага или `defaultValue`, если флага нет. |
| `hasKey(key)` | `boolean` | `true`, если флаг есть. |
| `readServerJson()` | `Promise<string>` | Заново читает флаги с площадки как JSON-текст. Результаты `get` не меняются. |

### Особенности платформ

1. Флаги есть только на Яндекс Играх. Их значения - строки.
2. На всех остальных платформах флагов нет, и `get` возвращает `defaultValue`.

### Важно

1. Флаги загружаются один раз во время `createInstance`.
2. Всегда передавайте значение по умолчанию, с которым игра работает без флагов.
