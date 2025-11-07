# StoreFront

StoreFront - это современная, адаптивная витрина контента с
каруселями, товарами, отзывами и SEO-блоком.

------------------------------------------------------------------------

## Технологии

-   **Vite** - сборка
-   **SCSS** - модульные стили
-   **HTML** - разметка
-   **Swiper.js** - слайдеры
-   **Tippy.js** - всплывающие подсказки
-   **PostCSS + Autoprefixer**

------------------------------------------------------------------------

## Минимальные требования

Для разработки:

-   **Node.js 18+**
-   **npm 8+** (Yarn / pnpm)
-   Поддерживаемые браузеры:
    -   Chrome (последний стабильный)
    -   Firefox (последний стабильный)
    -   Safari (последний стабильный)

------------------------------------------------------------------------

## Установка проекта

``` bash
git clone https://github.com/StanislavKozachenko/qWQeql6XG2.git
cd storefront
npm install
```

------------------------------------------------------------------------

## Запуск проекта (dev)

``` bash
npm run dev
```

------------------------------------------------------------------------

## Сборка проекта

``` bash
npm run build
```

------------------------------------------------------------------------

## Превью продакшн-сборки

``` bash
npm run preview
```

------------------------------------------------------------------------

## Сборка

```bash
npm run build
```

Собранный проект появится в папке `dist/`.

------------------------------------------------------------------------

## Autoprefixer

`postcss.config.js`:

``` js
export default {
  plugins: {
    autoprefixer: {}
  }
}
```
------------------------------------------------------------------------

## Тема (светлая/тёмная)

* Хранится в `localStorage` (`sf_theme`)
* Переключение кнопкой в меню
------------------------------------------------------------------------

## Слайдеры (SwiperJS)

* Каждый слайдер независимый
* Можно добавить новый слайдер без изменения JS, через HTML и `data-slides-per-view`

Пример нового слайдера:

```html
<section class="slider-section new-carousel">
    <h2 class="section__title">Новая карусель</h2>
    <div class="slider-section__nav">
        <button class="btn slider-btn slider-btn--prev" aria-label="Назад">Назад</button>
        <button class="btn slider-btn slider-btn--next" aria-label="Вперёд">Вперёд</button>
    </div>
    <div class="slider-wrapper">
        <div class="swiper" data-slides-per-view="1">
            <div class="swiper-wrapper">
                <div class="swiper-slide">Слайд 1</div>
                <div class="swiper-slide">Слайд 2</div>
                <div class="swiper-slide">Слайд 3</div>
            </div>
        </div>
    </div>
</section>
```

* Атрибут `data-slides-per-view` задаёт количество видимых слайдов

