from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from .. import crud, models, schemas
from ..database import get_db

router = APIRouter(prefix="/workouts", tags=["Тренировки"])
NOT_FOUND = "Тренировка не найдена"


@router.get("", response_model=list[schemas.WorkoutOut])
def list_workouts(
    user_id: int | None = None,
    skip: int = 0,
    limit: int = Query(100, le=500),
    db: Session = Depends(get_db),
):
    filters = [models.Workout.user_id == user_id] if user_id else []
    return crud.list_all(db, models.Workout, skip, limit, *filters)


@router.get("/{workout_id}", response_model=schemas.WorkoutOut)
def get_workout(workout_id: int, db: Session = Depends(get_db)):
    return crud.get_or_404(db, models.Workout, workout_id, NOT_FOUND)


@router.post("", response_model=schemas.WorkoutOut, status_code=201)
def create_workout(data: schemas.WorkoutCreate, db: Session = Depends(get_db)):
    return crud.create_workout(db, data)


@router.patch("/{workout_id}", response_model=schemas.WorkoutOut)
def update_workout(workout_id: int, data: schemas.WorkoutUpdate, db: Session = Depends(get_db)):
    workout = crud.get_or_404(db, models.Workout, workout_id, NOT_FOUND)
    return crud.update_workout(db, workout, data)


@router.delete("/{workout_id}", status_code=204)
def delete_workout(workout_id: int, db: Session = Depends(get_db)):
    crud.remove(db, crud.get_or_404(db, models.Workout, workout_id, NOT_FOUND))
