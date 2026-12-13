from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from . import models, schemas

CONFLICT = "Операция нарушает ограничения базы данных (дубликат или связанные записи)"


def get_or_404(db: Session, model, obj_id: int, msg: str):
    obj = db.get(model, obj_id)
    if obj is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, msg)
    return obj


def list_all(db: Session, model, skip: int, limit: int, *filters):
    q = select(model)
    for f in filters:
        q = q.where(f)
    return db.scalars(q.order_by(model.id).offset(skip).limit(limit)).all()


def save(db: Session, obj, conflict_msg: str = CONFLICT):
    try:
        db.add(obj)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, conflict_msg)
    db.refresh(obj)
    return obj


def patch(db: Session, obj, data, conflict_msg: str = CONFLICT):
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(obj, key, value)
    return save(db, obj, conflict_msg)


def remove(db: Session, obj, conflict_msg: str = CONFLICT):
    try:
        db.delete(obj)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, conflict_msg)


# ---- Тренировки: бизнес-логика ----
def check_exercises(db: Session, ids: list[int]):
    found = set(db.scalars(select(models.Exercise.id).where(models.Exercise.id.in_(ids))))
    missing = sorted(set(ids) - found)
    if missing:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, f"Упражнения не найдены: {missing}")


def create_workout(db: Session, data: schemas.WorkoutCreate):
    get_or_404(db, models.User, data.user_id, "Пользователь не найден")
    check_exercises(db, [e.exercise_id for e in data.entries])
    workout = models.Workout(
        **data.model_dump(exclude={"entries"}),
        entries=[models.WorkoutEntry(**e.model_dump()) for e in data.entries],
    )
    return save(db, workout)


def update_workout(db: Session, workout: models.Workout, data: schemas.WorkoutUpdate):
    values = data.model_dump(exclude_unset=True)
    entries = values.pop("entries", None)
    for key, value in values.items():
        setattr(workout, key, value)
    if entries is not None:
        check_exercises(db, [e["exercise_id"] for e in entries])
        workout.entries = [models.WorkoutEntry(**e) for e in entries]
    return save(db, workout)
