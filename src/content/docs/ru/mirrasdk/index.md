---
title: MirraSDK для Unity
description: Один C# API для рекламы, покупок, сохранений и не только, с конфигурацией для каждой платформы.
---

MirraSDK - это пакет Unity с одним C# API для рекламы, покупок, сохранений, игрока, аналитики и не только.

Вы пишете код игры один раз. Для каждой платформы есть своя конфигурация: она выбирает, через какой SDK платформы работает игра.

Читайте страницы ниже по порядку.

### Начало работы

1. [Установка MirraSDK](start/install/): добавьте пакет и выберите конфигурацию сборки.
2. [Инициализация](start/initialization/): дождитесь готовности MirraSDK в пустой первой сцене, затем загрузите игру.
3. [Toolkit](start/toolkit/): окно Toolkit, конфигурации и их настройки.
4. [Обновление до MirraSDK 5.2.9](start/update/): переведите существующий проект на MirraSDK 5.2.9 и DreamsTemplate.
5. [Решение проблем](start/troubleshooting/): частые проблемы и как их исправить.

### Монетизация

- [Реклама](api/monetization/ads/): баннеры, межстраничная реклама и реклама за вознаграждение.
- [Покупки](api/monetization/payments/): товары, цены и выдача оплаченных покупок.

### Игрок и прогресс

- [Игрок](api/progress/player/): имя игрока, статус входа и вход через площадку.
- [Сохранения](api/progress/data/): сохранение и загрузка прогресса по ключу.
- [Достижения](api/progress/achievements/): достижения, рекорды и лидерборды.

### Жизненный цикл игры

- [Bootstrap](api/lifecycle/bootstrap/): как SDK площадки запускается вместе с MirraSDK.
- [Ресурсы](api/lifecycle/assets/): Addressables, AssetBundles и файлы из StreamingAssets.
- [Пауза](api/lifecycle/pause/): состояние паузы и пауза из вашего кода.
- [Звук](api/lifecycle/audio/): громкость игры и пауза звука.
- [Время](api/lifecycle/time/): масштаб времени, текущая дата и праздник.

### Окружение

- [Площадка](api/environment/platform/): где запущена игра, репост и оценка игры.
- [Устройство](api/environment/device/): тип устройства, система, курсор и ссылки.
- [Язык](api/environment/language/): язык игрока.

### Аналитика и эксперименты

- [Аналитика](api/insights/analytics/): события загрузки и игрового процесса, а также ваши события.
- [Флаги](api/insights/flags/): удаленные настройки и значения экспериментов.

### Платформы

- [Веб-площадки](platforms/web/): `MirraWebConfiguration`, ее площадки и настройки.
- [CrazyGames](platforms/crazygames/): что работает иначе на CrazyGames.
- [GameDistribution](platforms/gamedistribution/): преролл и другая реклама.
- [YouTube Playables](platforms/youtube-playables/): сборка WebGL-игры для YouTube Playables.
- [RuStore](platforms/rustore/): модуль RuStore для Android-игр.
- [Playgama](platforms/playgama/): модуль Playgama и Playgama Bridge.
