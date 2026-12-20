# dojo.lms.lite.tests

Автотести на [Playwright](https://playwright.dev) для застосунку [dojo.lms.lite](https://github.com/qa-senpai/dojo.lms.lite).

## Вимоги

- Node.js **22.17** або новіша
- Обидва репозиторії лежать поруч в одній папці:

```
dojo/
├── dojo.lms.lite/          # застосунок
└── dojo.lms.lite.tests/    # тести
```

## Налаштування

**1. Склонуйте репозиторії**

```bash
git clone https://github.com/qa-senpai/dojo.lms.lite.git
git clone https://github.com/irin2811/dojo-tests.git dojo.lms.lite.tests
```

**2. Зберіть застосунок** (один раз і після кожного оновлення застосунку)

```bash
cd dojo.lms.lite
npm ci
npm run build
```

**3. Встановіть залежності тестів і браузер**

```bash
cd ../dojo.lms.lite.tests
npm ci
npx playwright install chromium
```

**4. Створіть файл `.env`**

```bash
cp .env.example .env
```

Заповніть email і паролі студента та адміністратора. Тестові облікові дані є у файлі `dojo.lms.lite/scripts/e2e-server.mjs` (змінні `SEED_STUDENT_*` і `SEED_ADMIN_*`).

## Запуск тестів

```bash
npm test
```

Застосунок запускати окремо не потрібно: Playwright сам стартує його на `http://127.0.0.1:3106` з чистою базою даних.

Звіт після запуску:

```bash
npx playwright show-report
```

## Перевірка коду

```bash
npm run lint       # знайти проблеми
npm run lint:fix   # виправити те, що можна виправити автоматично
```
