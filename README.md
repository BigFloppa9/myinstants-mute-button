<div align="center">

# 🔇 Myinstants MUTE Button

**Кнопка мгновенной остановки звука для Myinstants.com**

[![Version](https://img.shields.io/badge/version-1.2.0-blue?style=flat-square)](https://github.com/BigFloppa9/myinstants-mute-button/releases/latest)
[![Platform](https://img.shields.io/badge/platform-Tampermonkey%20%2F%20Violentmonkey-brightgreen?style=flat-square)](https://www.tampermonkey.net/)
[![License](https://img.shields.io/badge/license-MIT-orange?style=flat-square)](LICENSE)
[![Greasy Fork](https://img.shields.io/badge/Greasy%20Fork-install-red?style=flat-square)](https://greasyfork.org/ru/scripts/580582-myinstants-mute-button)

**🌍 Язык / Language:** **Русский** · [English](README_en.md)

</div>

## Что это

Пользовательский скрипт для [Myinstants.com](https://www.myinstants.com), сайта со звуковыми кнопками. Добавляет плавающую кнопку **MUTE**, которая мгновенно останавливает любой играющий звук. Перетаскивается в любое место экрана, сворачивается и настраивается под себя. Интерфейс скрипта сам подстраивается под язык браузера (русский или английский).

<table>
<tr>
<td align="center" width="50%">
<img src="images/screenshot-widget.png" width="260" alt="Кнопка MUTE на странице"><br>
<sub>Кнопка на странице</sub>
</td>
<td align="center" width="50%">
<img src="images/screenshot-settings.png" width="260" alt="Панель настроек"><br>
<sub>Панель настроек</sub>
</td>
</tr>
</table>

## Возможности

- 🔇 Мгновенная остановка звука одним кликом или горячей клавишей
- ⌨️ Горячая клавиша по физической кнопке, работает на любой раскладке (Q/Й и любая другая)
- 🎨 Настраиваемый цвет и текст кнопки
- 🔊 Регулятор громкости прямо над кнопкой, с настраиваемым шагом (1, 5 или 10%)
- 🧹 Автоматическое удаление дублирующихся звуковых кнопок (известный баг сайта)
- 📌 Перетаскивание, положение сохраняется между сессиями
- 🗜️ Сворачивание в узкую полоску
- 📐 Автомасштаб под зум браузера
- 🌍 Интерфейс на русском или английском в зависимости от языка браузера
- 💾 Все настройки сохраняются между сессиями

## Установка

### Через Greasy Fork (рекомендуется)

1. Установи [Tampermonkey](https://www.tampermonkey.net/) или [Violentmonkey](https://violentmonkey.github.io/)
2. Перейди на страницу скрипта на [Greasy Fork](https://greasyfork.org/ru/scripts/580582-myinstants-mute-button)
3. Нажми "Установить этот скрипт"

### Вручную

1. Установи [Tampermonkey](https://www.tampermonkey.net/)
2. Скачай [`MyinstantsMute.user.js`](https://raw.githubusercontent.com/BigFloppa9/myinstants-mute-button/main/MyinstantsMute.user.js)
3. Перетащи файл в окно браузера, Tampermonkey предложит установку

## Использование

| Действие | Результат |
|---|---|
| Клик по кнопке MUTE | Остановить звук |
| Горячая клавиша `Q` / `Й` | Остановить звук |
| Потянуть за шапку | Переместить кнопку |
| Кнопка `−` | Свернуть или развернуть |
| Ползунок над кнопкой | Изменить громкость |
| Шестерёнка ⚙️ | Открыть настройки |

## Настройки

- **Цвет кнопки** - любой цвет через color picker, тем же цветом подсвечивается и ползунок громкости
- **Шаг громкости** - на сколько процентов сдвигается ползунок за одно действие: 1, 5 или 10%
- **Текст кнопки** - изменить надпись, по умолчанию MUTE
- **Горячая клавиша** - нажми на поле и нажми нужную клавишу, работает на любой раскладке

## Совместимость

| Браузер | Расширение |
|---|---|
| Chrome / Edge / Brave | Tampermonkey, Violentmonkey |
| Firefox | Tampermonkey, Greasemonkey, Violentmonkey |
| Safari | Tampermonkey |

## Благодарности

Регулятор громкости основан на скрипте [Adjust Instant-Buttons Sound Volume](https://greasyfork.org/en/scripts/465425-adjust-instant-buttons-sound-volume-myinstants) автора Kamikaze (MIT), переоформленном под стиль этого проекта и встроенном в общую панель настроек.

## Лицензия

MIT. Делай что хочешь, оставь упоминание автора.

<div align="center">
<sub>By <a href="https://github.com/BigFloppa9">BigFloppa9</a></sub>
</div>
