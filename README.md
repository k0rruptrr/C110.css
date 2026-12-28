# C110.css 0.6

Интерфейс кнопочного Samsung SGH-C110 для веба. В одном CSS-файле собраны пиксельные шрифты с кириллицей, значки из прошивки XEDG4, меню, формы и индикаторы. Компоненты работают без JavaScript.

[![Открыть демо](assets/demo-button.svg)](https://k0rruptrr.github.io/C110.css/demo.html)

[Сайт проекта](https://k0rruptrr.github.io/C110.css/) · [Скачать CSS](https://raw.githubusercontent.com/k0rruptrr/C110.css/main/c110.css) · [Скачать ZIP с демо](https://k0rruptrr.github.io/C110.css/C110-CSS-v06.zip?v=06b)

В [демо](https://k0rruptrr.github.io/C110.css/demo.html) попробуйте набрать номер, написать сообщение или сменить тему. На широком экране выбирайте раздел стрелками и Enter или клавишами 1–8. Внутри раздела меню остаётся слева. На телефоне вернуться к списку можно кнопкой «Меню».

В разделе «Графика ROM» нажмите на значок, чтобы получить его HTML. Демо не отправляет данные форм. Индикаторы сети и заряда декоративные.

## Подключение

Сохраните [c110.css](c110.css) рядом с HTML-файлом и добавьте класс `c110` на контейнер или `body`. Для отдельного виджета используйте контейнер, чтобы стили действовали только внутри него.

~~~html
<link rel="stylesheet" href="c110.css">
<section class="c110" data-theme="blue">
  <form class="c-panel">
    <h2 class="c-title">Настройки</h2>
    <div class="c-body c-form">
      <label class="c-field">Профиль<input value="Дом"></label>
      <fieldset>
        <legend>Канал</legend>
        <label class="c-choice"><input type="radio" name="net" value="gprs" checked>GPRS</label>
        <label class="c-choice"><input type="radio" name="net" value="gsm">GSM</label>
      </fieldset>
      <label class="c-choice"><input type="checkbox" checked>Картинки</label>
      <label class="c-field">Режим<select><option>Авто</option><option>Вручную</option></select></label>
      <progress value="3" max="5" aria-label="Громкость"></progress>
      <button type="button"><i class="c-glyph" data-glyph="home" aria-hidden="true"></i> Домой</button>
    </div>
    <footer class="c-keys"><button type="submit">ОК</button><button type="reset">Сброс</button></footer>
  </form>
</section>
~~~

## Компоненты
- c-display — экран с четырьмя прямыми потомками c-status, c-title, c-scroll, c-keys. На смартфоне занимает доступную высоту.
- c-panel, c-body, c-row, c-banner, c-menu, c-tabs, c-note, c-badge, c-btn, c-primary — оформление панелей, навигации и команд. У кнопок меню используйте aria-current="page". Темы data-theme="blue", "berry", "leaf".
- c-field — поле с подписью. c-choice — строка с radio или checkbox. Для третьего состояния задайте свойство input.indeterminate через JS. c-hint, c-error и aria-invalid подходят для подсказок и ошибок.
- c-stepper и c-keypad — сетки для счётчика и клавиатуры. Действия назначает приложение. Range, progress, meter, dialog и details используют стандартный HTML. Системные окна выбора даты, цвета, файлов и пунктов select зависят от браузера.
- c-glyph с data-glyph берёт значок по имени из [icons.json](icons.json). Общий масштаб меняется через --c-unit, размер шрифта через --c-size, минимальная высота через --c-hit. Для кнопок с одним значком задавайте aria-label.
- c-icon и c-banner принимают data-icon со значением messages, contacts, sound, settings, clock, web, fun или sim.

## Источники

В ZIP также входят исходные стили (`src/`), изображения из прошивки (`rom/`) и значки с прозрачным фоном (`icons/`).

Исходные изображения и шрифт принадлежат их правообладателям.
Радиокнопки 071/072, флажки 359/360, стрелки 145/146, зелёная полоса 147, клавиатуры 323–346. Имена значков присвоены по внешнему виду. Принадлежность к Openwave не установлена. Разметка экранов, состояния фокуса, ползунок, смешанное состояние и адаптивные размеры разработаны для веба. Шрифт покрывает кириллицу и базовую латиницу, для прочих знаков возможен системный шрифт.

## Оформление
На экранах от 760 CSS-пикселей сайт и демо округляют размер шрифта до кратного 16 физическим пикселям. Поэтому соседние положения ползунка могут выглядеть одинаково.

На .c110 задайте data-font="regular" (банк 06), "thin" (09) или "bold" (00). Для недостающих букв используется 06. Сопоставление кодов восстановлено вручную, возможны отличия. `assets/prefs.js` запоминает только оформление в localStorage. Для работы библиотеки JS не нужен.
Текстура progress реконструирована по ресурсу 147, 13 цветов средней строки образуют вертикальный градиент без швов. GIF 204–207 взяты из архива XEDG4. Неофициальный проект. Лицензия на распространение ресурсов Samsung не установлена.

## Индикаторы ожидания

Внутри .c110 оба варианта работают без JavaScript. Размер задают --spinner-size и --orbit-size. Орбита использует кадры 398–403 серии 70, по 300 мс на кадр. Атрибут data-paused ставит анимацию на паузу. При prefers-reduced-motion: reduce индикаторы статичны.

~~~html
<div class="c110" role="status">
  <i class="c-spinner" aria-hidden="true"></i> Загрузка…
</div>
<div class="c110" role="status">
  <i class="c-orbit" aria-hidden="true"></i> Подождите…
</div>
~~~
