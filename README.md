# FitAssist — персональный фитнес-ассистент

## Назначение
Веб-приложение для ведения дневника тренировок. Пользователь записывает
тренировки и упражнения, отслеживает прогресс и нагрузку, получает
рекомендации от ИИ-модуля.

## Пользовательские сценарии
1. Регистрация и вход
2. Просмотр сводки: тренировки за неделю, объём, совет ИИ
3. Добавление тренировки с упражнениями, подходами, повторами и весом
4. Просмотр, изменение и удаление тренировок
5. Просмотр прогресса и рекордов
6. Получение рекомендаций от ИИ-ассистента
7. Редактирование профиля

## Экраны
| Экран | Маршрут |
|---|---|
| Вход | /login |
| Регистрация | /register |
| Главная | / |
| Дневник тренировок | /workouts |
| Тренировка (создание/изменение) | /workouts/new, /workouts/:id |
| Прогресс и нагрузки | /progress |
| ИИ-рекомендации | /recommendations |
| Профиль | /profile |
| Страница 404 | любой неизвестный адрес |

## Стек
React, TypeScript, Vite, MUI (библиотека UI-компонентов), React Router,
Recharts. Backend (FastAPI, PostgreSQL, SQLAlchemy) появится в следующих работах.

## Структура frontend
- `src/app` — приложение, маршруты, тема, общий макет
- `src/pages` — страницы
- `src/entities` — типы и демонстрационные данные
- `src/shared/ui` — общие компоненты

## Запуск frontend
Требуется Node.js (LTS).

    cd frontend
    npm install
    npm run dev

Приложение откроется на http://localhost:5173
## Модель данных

| Таблица | Поля | Связи |
|---|---|---|
| users | id (PK), email (unique), name, goal, height_cm, weight_kg | 1 → N workouts |
| exercises | id (PK), name (unique), muscle_group | 1 → N workout_entries |
| workouts | id (PK), user_id (FK), date, title, duration_min, note | N → 1 users; 1 → N workout_entries |
| workout_entries | id (PK), workout_id (FK), exercise_id (FK), sets, reps, weight_kg | N → 1 workouts; N → 1 exercises |

Удаление пользователя удаляет его тренировки, удаление тренировки удаляет
её записи. Упражнение, используемое в тренировках, удалить нельзя.

## Запуск backend

Требуется Python 3.10+ и база PostgreSQL. В проекте используется облачный
PostgreSQL на Neon (neon.tech); подойдёт и локальный PostgreSQL.

1. Создайте базу и получите строку подключения (в Neon: Connect → Connection string).
2. Установите зависимости:

```
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

3. Скопируйте `.env.example` в `.env` и вставьте свою строку подключения
   (в начале `postgresql+psycopg2://`).
4. Запустите сервер (таблицы создаются автоматически):

```
uvicorn app.main:app --reload
```

Документация API (Swagger): http://127.0.0.1:8000/docs