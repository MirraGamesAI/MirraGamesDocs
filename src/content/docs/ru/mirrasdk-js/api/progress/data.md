---
title: Сохранения
description: Сохраняйте и загружайте прогресс игры через sdk.data и его автосохранение.
sidebar:
  order: 2
---

Сохраняйте и загружайте прогресс игры через `sdk.data`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
const level = sdk.data.get('level', 1);
const coins = sdk.data.get('coins', 0);
console.log('Level:', level, 'Coins:', coins);

sdk.data.set('coins', coins + 10, false);
sdk.data.set('level', level + 1);

if (sdk.data.hasKey('tutorialDone')) {
  console.log('Skip the tutorial');
}

sdk.data.deleteKey('oldKey');
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `get(key, defaultValue)` | `any` | Возвращает сохраненное значение или `defaultValue`, если ключа нет. |
| `set(key, value, important)` | `void` | Запоминает значение. Если `important` равен `true` (по умолчанию), еще и запрашивает сохранение. |
| `hasKey(key)` | `boolean` | `true`, если у ключа есть значение. |
| `deleteKey(key, important)` | `void` | Удаляет ключ. Если `important` равен `true` (по умолчанию), еще и запрашивает сохранение. |
| `deleteAll()` | `void` | Удаляет все ключи и запрашивает сохранение. |
| `save()` | `void` | Просит автосохранение записать все данные. |
| `flush()` | `Promise<void>` | Сразу записывает ожидающее сохранение. |
| `readServerJson()` | `Promise<string>` | Читает сырой сохраненный JSON из хранилища платформы. |
| `writeServerJson(json)` | `Promise<void>` | Записывает сырой JSON в хранилище платформы в обход автосохранения. |

### Особенности платформ

1. Сохранения идут в хранилище площадки на CrazyGames, GamePix, Яндекс Играх, VK и YouTube Playables.
2. Если в `vk.extraArgs` или `ok.extraArgs` есть `MirraHub`, VK и OK сохраняют данные в облако MirraHub.
3. Во всех остальных случаях сохранения идут в `localStorage` под ключом `json-data`.

### Важно

1. Сохраненные данные загружаются во время `createInstance`. `get` и `hasKey` читают данные из памяти и сразу возвращают результат.
2. Значение с `important`, равным `false`, остается в памяти. Оно запишется со следующим сохранением.
3. Автосохранение проверяет запрос каждые 100 мс и ждет 3 секунды после каждой записи. SDK также записывает ожидающее сохранение, когда страница скрывается или закрывается.
4. Храните только значения, которые без потерь проходят через `JSON.stringify`: числа, строки, логические значения, массивы и простые объекты.
5. Ключ `dataFormat` занят: SDK записывает его в каждое сохранение.
6. `writeServerJson` не меняет данные в памяти. Следующее сохранение может перезаписать то, что он записал.
