# LOKZSO — портфолио Даниила

Портфолио разработчика из Степногорска. Проекты, интерактивная демонстрация бота, калькулятор и форма заявки работают на статическом хостинге. [Сайт на GitHub Pages](https://lokzso.github.io/developer-portfolio/)

## Запуск и сборка

Используйте Node.js 24. Выполните `npm ci` и `npm run dev` для разработки. Команда `npm run build` проверяет TypeScript и собирает предварительно отрисованную страницу в `dist/`. Для локальной проверки сборки выполните `npm run preview`. GitHub Actions публикует изменения из ветки `main`.

## Контент и оформление

Проекты, услуги, цены и контакты находятся в `src/config/`, общие переводы — в `src/i18n.ts`, резюме и иллюстрации — в `public/`. Обновляйте PDF и изображение его предпросмотра вместе.

Оформление главной страницы и общие стили редизайна находятся в `src/Home.tsx` и `src/liquid.css`. Для кнопки «Обсудить заказ» используется оригинальный GlassButton со встроенным WebGL2-рендерером. Он загружается отдельно на широких экранах с точным указателем при разрешённой анимации. Ссылка работает и с CSS-оформлением. Навигация использует CSS-размытие. Версия исходников и лицензия MIT сохранены в `src/vendor/liquid-glass/`. [Документация Liquid Glass UI](https://liquidglass.onemorethink.dev/llms.txt)

## Проверки

Браузерные тесты используют Python Playwright. Установите `python -m pip install playwright` и `python -m playwright install --with-deps chromium webkit`. После запуска `npm run preview` выполните:

```sh
python tests/smoke.py
python tests/request.py
python tests/resume.py
python tests/glass.py
```

Адрес сборки можно переопределить переменной `SITE`, путь к Chromium — переменной `CHROMIUM`.
