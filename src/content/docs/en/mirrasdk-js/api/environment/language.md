---
title: Language
description: Read the player language as a LanguageType number with sdk.language.
sidebar:
  order: 3
---

Read the player language through `sdk.language`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `current` | `LanguageType` | Player language as a number from the table below. |

`LanguageType` values:

| Value | Language | Value | Language |
| --- | --- | --- | --- |
| `0` | English | `13` | Polish |
| `1` | Russian | `14` | French |
| `2` | Japanese | `15` | Danish |
| `3` | Chinese | `16` | Czech |
| `4` | Turkish | `17` | Afrikaans |
| `5` | Hindi | `18` | Icelandic |
| `6` | Korean | `19` | Norwegian |
| `7` | Portuguese | `20` | Swedish |
| `8` | Indonesian | `21` | Dutch |
| `9` | German | `22` | Slovak |
| `10` | Spanish | `23` | Thai |
| `11` | Italian | `24` | Vietnamese |
| `12` | Ukrainian | | |

### Platform notes

1. Yandex Games, CrazyGames, GamePix and YouTube Playables report the portal language.
2. VK and OK always report Russian.
3. Everywhere else, the SDK uses the browser language.
4. On CrazyGames and where the SDK uses the browser language, Belarusian, Kazakh and Uzbek count as Russian.
5. Any other language that is not in the table counts as English.

### Important

1. `current` is a number, not a name. `window.MirraSDK` does not export `LanguageType`: keep your own list of names.
2. The language is set during `createInstance` and does not change later.
