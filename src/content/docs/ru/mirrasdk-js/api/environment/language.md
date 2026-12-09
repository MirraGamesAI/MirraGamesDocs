---
title: Язык
description: Читайте язык игрока как число LanguageType через sdk.language.
sidebar:
  order: 3
---

Читайте язык игрока через `sdk.language`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
const languageNames = [
  'English', 'Russian', 'Japanese', 'Chinese', 'Turkish',
  'Hindi', 'Korean', 'Portuguese', 'Indonesian', 'German',
  'Spanish', 'Italian', 'Ukrainian', 'Polish', 'French',
  'Danish', 'Czech', 'Afrikaans', 'Icelandic', 'Norwegian',
  'Swedish', 'Dutch', 'Slovak', 'Thai', 'Vietnamese'
];

const language = sdk.language.current;
console.log('Language:', language, languageNames[language]);

if (languageNames[language] === 'Russian') {
  console.log('Use the Russian texts');
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `current` | `LanguageType` | Язык игрока как число из таблицы ниже. |

Значения `LanguageType`:

| Значение | Язык | Значение | Язык |
| --- | --- | --- | --- |
| `0` | Английский | `13` | Польский |
| `1` | Русский | `14` | Французский |
| `2` | Японский | `15` | Датский |
| `3` | Китайский | `16` | Чешский |
| `4` | Турецкий | `17` | Африкаанс |
| `5` | Хинди | `18` | Исландский |
| `6` | Корейский | `19` | Норвежский |
| `7` | Португальский | `20` | Шведский |
| `8` | Индонезийский | `21` | Нидерландский |
| `9` | Немецкий | `22` | Словацкий |
| `10` | Испанский | `23` | Тайский |
| `11` | Итальянский | `24` | Вьетнамский |
| `12` | Украинский | | |

### Особенности платформ

1. Яндекс Игры, CrazyGames, GamePix и YouTube Playables сообщают язык площадки.
2. VK и OK всегда сообщают русский.
3. На остальных платформах SDK берет язык браузера.
4. На CrazyGames и там, где SDK берет язык браузера, белорусский, казахский и узбекский считаются русским.
5. Любой другой язык, которого нет в таблице, считается английским.

### Важно

1. `current` - это число, а не имя. `window.MirraSDK` не экспортирует `LanguageType`: держите свой список имен.
2. Язык задается во время `createInstance` и потом не меняется.
