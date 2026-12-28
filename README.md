# Woryx

## Локальный форум

Нужны Node.js, npm и запущенный Docker с Compose v2 или новее. Из корня проекта выполните

```sh
npm install
npm run community:up
npm run dev -- --port 3100
```

Откройте [лендинг](http://localhost:3100/ru) и нажмите «Сообщество» или перейдите [прямо на форум](http://localhost:4200). При первом запуске Docker загружает образ Discourse, а приложение готовит базу и ресурсы интерфейса. Это может занять несколько минут.

В другом терминале можно посмотреть логи командой `npm run community:logs`. Команда `npm run community:down` останавливает форум, сохраняя данные в томах Docker. Для повторного запуска используйте `npm run community:up`.

## Оформление форума

Команда `npm run community:up` устанавливает тему Woryx по умолчанию. Измените стили в `discourse/common.scss` или палитру в `discourse/install.rb`, выполните `npm run community:theme` и обновите страницу. Иконка берётся из `public/icons/woryx-iris.svg`. Изменения темы Woryx в панели администратора могут быть перезаписаны при следующем запуске.

## Единый аккаунт Woryx

Читать публичные темы можно без входа. Для регистрации и входа нужен запущенный Web API из проекта `wkill-backend` с актуальной схемой БД (включая `users.verified_at`). Для подтверждения адреса нужен также его mailer. В локальной среде запустите PostgreSQL и Redis в каталоге настроенного бэкенда командой `docker compose up -d`, затем запустите `npm run start:web-api` и `npm run start:mailer` в разных терминалах после сборки бэкенда.

Если тестируете без внешней почты, запустите Mailpit на локальных портах 1025 (SMTP) и 8025 (интерфейс). В отдельном терминале из каталога бэкенда запустите один экземпляр mailer с тестовыми параметрами

```sh
MAIL_VERIFICATION_SMTP_URL=smtp://127.0.0.1:1025 MAIL_VERIFICATION_FROM=accounts@woryx.test npm run start:mailer
```

Войдите на [платформе](http://localhost:3100/auth) или через кнопку Log In на форуме. Код из [локальной почты](http://127.0.0.1:8025) нужен до первого подтверждения адреса. Используйте `localhost` в обоих URL, чтобы браузер находил сессию платформы.

Через DiscourseConnect форум получает проверенный email и ID пользователя из API Woryx. Существующий профиль с такой почтой связывается при первом входе. У платформы и форума отдельные сессии, поэтому на общем компьютере выйдите из обеих. Локальный пароль форума и passkey отключены.

Для прав администратора сначала войдите в форум через Woryx, затем выполните в этом репозитории `npm run community:admin -- you@example.com` со своей почтой. Служебная запись `admin@woryx.test` нужна только для первичной настройки.

## Подключение внешнего форума

Маршрут `/community` перенаправляет на адрес из `comminuty_link`. По умолчанию это `http://localhost:4200`. Для внешнего форума укажите его полный HTTPS-адрес в окружении Next.js и перезапустите сервер. Пример для локального файла `.env`

```dotenv
comminuty_link=https://community.example.com
WORYX_ORIGIN=https://example.com
WORYX_API_URL=https://api.example.com
```

При первом запуске `npm run community:up` генерирует локальный `DISCOURSE_CONNECT_SECRET` в закрытом для Git файле `.env`. На сервере задайте отдельный случайный секрет не менее 32 байт для Next.js и параметра `discourse_connect_secret` форума. Включите DiscourseConnect, задайте `discourse_connect_url` равным `https://example.com/auth/discourse`, отключите локальные способы входа и passkey, как в `compose.yaml`. Не публикуйте секрет в клиентском коде.

Compose предназначен только для локального просмотра. Он использует тестовые настройки и [экспериментальный образ Discourse](https://hub.docker.com/r/discourse/discourse). Для публичного сервера используйте [инструкцию Discourse](https://github.com/discourse/discourse/blob/main/docs/INSTALL-cloud.md).
