# C110.css 0.6
index.html — лендинг, demo.html — каталог. Правая софт-клавиша ведёт в меню. В разделе «Графика ROM» нажмите значок, чтобы получить HTML. Сеть и заряд декоративные. Данные форм остаются в памяти вкладки. Демо ничего не отправляет и не подключается к WAP.

## Подключение
Нужен только c110.css. В файле есть шрифт, PNG и стили. Для своей страницы подключите CSS и поставьте класс c110 на body либо на общий контейнер. Для встраивания в чужой сайт лучше использовать контейнер. Скрипт demo.js нужен только для логики каталога.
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
- c-glyph с data-glyph берёт значок по имени из icons.json. Общий масштаб меняется через --c-unit, размер шрифта через --c-size, минимальная высота через --c-hit. Для кнопок с одним значком задавайте aria-label.
- c-icon и c-banner принимают data-icon со значением messages, contacts, sound, settings, clock, web, fun или sim.
## Источники
src/base.css, src/rom.css , src/forms.css и src/fonts.css объединены в указанном порядке. rom/ хранит PNG из XEDG4 по номерам атласа, icons/ содержит версии с прозрачным цветом #000008. Исходные изображения и шрифт принадлежат их правообладателям.
Радиокнопки 071/072, флажки 359/360, стрелки 145/146, зелёная полоса 147, клавиатуры 323–346. Имена значков присвоены по внешнему виду. Принадлежность к Openwave не установлена. Разметка экранов, состояния фокуса, ползунок, смешанное состояние и адаптивные размеры разработаны для веба. Шрифт покрывает кириллицу и базовую латиницу, для прочих знаков возможен системный шрифт.

## Оформление
На .c110 задайте data-font="regular" (банк 06), "thin" (09) или "bold" (00). Для недостающих букв используется 06. Сопоставление кодов восстановлено вручную, возможны отличия. prefs.js запоминает только оформление в localStorage. Для работы библиотеки JS не нужен.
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
