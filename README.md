# Hans Flanna · Telegram Mini App

Статическая версия текущей визитки Hans Flanna (версия 22): портфолио, FOCUS, контакты, карусель COMMISSION и четырёхэтапная анкета. Не требует Node.js, Telegram Serverless или входа в ChatGPT. Анкета формирует черновик в личном чате с Хансом; приложение не хранит заявки и не отправляет их автоматически.

## Публикация
1. Создайте на GitHub репозиторий с коротким именем, например `hansi`. Для публикации из публичного репозитория не загружайте токены, клиентские файлы или исходники 3D-моделей.
2. Распакуйте архив. Загрузите **содержимое** архива, а не ZIP и не объемлющую папку. `index.html`, `commission.html`, `images/`, `vendor/` и остальные файлы должны оказаться в корне ветки `main`. Файл `.nojekyll` уже в архиве. Если файловый менеджер его не показал, создайте пустой `.nojekyll` в корне репозитория.
3. Откройте **Settings → Pages → Build and deployment → Deploy from a branch**, выберите **main / (root)** и сохраните. После публикации скопируйте адрес, который покажет GitHub. Для репозитория `hansi` он обычно выглядит как `https://<логин>.github.io/hansi/`.
4. Сначала проверьте этот адрес без входа в ChatGPT. Затем в чате с @BotFather отправьте `/setmenubutton`, выберите нужного бота, отправьте HTTPS-адрес GitHub Pages и название кнопки `Визитка`. Откройте кнопку в чате бота и проверьте FOCUS и анкету до черновика, не отправляя тестовую заявку.

[Документация GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Документация Telegram](https://core.telegram.org/bots/webapps#launching-mini-apps-from-the-menu-button)

GitHub Pages публикует эти файлы в интернете; это фронт витрины, не приватная клиентская библиотека. Хостинг страницы не запускает команды /start и /order в чате бота: для них нужен отдельный бэкенд.
