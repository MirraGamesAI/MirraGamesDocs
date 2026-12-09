---
title: Инициализация
description: Дождитесь готовности MirraSDK в пустой первой сцене, затем загрузите игру.
sidebar:
  order: 2
---

Сделайте пустую первую сцену, которая ждет MirraSDK и затем загружает игру. API MirraSDK безопасно использовать только после готовности MirraSDK.

### 1. Создайте первую сцену

1. Создайте новую пустую сцену и сохраните ее как `Startup`.
2. Откройте список сцен: `File > Build Settings` в Unity 2022.3, `File > Build Profiles > Scene List` в Unity 6.
3. Перетащите `Startup` и сцену игры из окна `Project` в список.
4. Перетащите `Startup` в начало списка, а сцену игры - сразу под нее.

Проверка: у `Startup` индекс `0`, у сцены игры - индекс `1`.

### 2. Дождитесь MirraSDK

Создайте скрипт `StartupLoader.cs`. Откройте сцену `Startup`, выберите `GameObject > Create Empty` и добавьте скрипт на новый объект:

```csharp
using MirraGames.SDK;
using UnityEngine;
using UnityEngine.SceneManagement;

public class StartupLoader : MonoBehaviour {

    private void Start() {
        // Runs once, as soon as every MirraSDK module is ready.
        MirraSDK.WaitForProviders(() => {
            SceneManager.LoadScene(1);
        });
    }

}
```

Проверка: откройте `Startup` и нажмите Play. В Console появится `MirraSDK: All modules are ready!`, и загрузится сцена игры.

### 3. Защитите сцены, которые запускаете напрямую

В редакторе можно нажать Play прямо в сцене игры и пропустить `Startup`. Создайте скрипт `GameStarter.cs` и добавьте его на любой объект этой сцены. Скрипт ждет, пока `MirraSDK.IsInitialized` не станет `true`, то есть пока не будут готовы все модули.

```csharp
using System.Collections;
using MirraGames.SDK;
using UnityEngine;

public class GameStarter : MonoBehaviour {

    private IEnumerator Start() {
        // False until every MirraSDK module is ready.
        yield return new WaitUntil(() => MirraSDK.IsInitialized);
        // Use the MirraSDK API from here.
    }

}
```

Проверка: откройте сцену игры и нажмите Play. В Console появится `MirraSDK: All modules are ready!`, и только затем выполнится код после `WaitUntil`.

### Важно

1. Обращайтесь к API MirraSDK только после вызова колбэка или когда `MirraSDK.IsInitialized` равно `true`.
2. `WaitForProviders` вызывает каждый колбэк один раз. Если MirraSDK уже готов, колбэк вызывается сразу.
3. Если через 15 секунд какой-то модуль еще не готов, в Console появится предупреждение, которое начинается с `MirraSDK: Still waiting for`. В нем указаны модули, а MirraSDK продолжает ждать.
4. Исключение в одном колбэке пишется в лог, а остальные колбэки все равно выполняются.
