from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from .. import crud, models, schemas
from ..database import get_db

router = APIRouter(prefix="/exercises", tags=["Упражнения"])
NOT_FOUND = "Упражнение не найдено"


@router.get("", response_model=list[schemas.ExerciseOut])
def list_exercises(
    muscle_group: str | None = None,
    skip: int = 0,
    limit: int = Query(100, le=500),
    db: Session = Depends(get_db),
):
    filters = [models.Exercise.muscle_group == muscle_group] if muscle_group else []
    return crud.list_all(db, models.Exercise, skip, limit, *filters)


@router.get("/{exercise_id}", response_model=schemas.ExerciseOut)
def get_exercise(exercise_id: int, db: Session = Depends(get_db)):
    return crud.get_or_404(db, models.Exercise, exercise_id, NOT_FOUND)


@router.post("", response_model=schemas.ExerciseOut, status_code=201)
def create_exercise(data: schemas.ExerciseCreate, db: Session = Depends(get_db)):
    return crud.save(db, models.Exercise(**data.model_dump()), "Упражнение с таким названием уже существует")


@router.patch("/{exercise_id}", response_model=schemas.ExerciseOut)
def update_exercise(exercise_id: int, data: schemas.ExerciseUpdate, db: Session = Depends(get_db)):
    exercise = crud.get_or_404(db, models.Exercise, exercise_id, NOT_FOUND)
    return crud.patch(db, exercise, data, "Упражнение с таким названием уже существует")


@router.delete("/{exercise_id}", status_code=204)
def delete_exercise(exercise_id: int, db: Session = Depends(get_db)):
    exercise = crud.get_or_404(db, models.Exercise, exercise_id, NOT_FOUND)
    crud.remove(db, exercise, "Нельзя удалить упражнение: оно используется в тренировках")
