from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from .. import crud, models, schemas
from ..database import get_db

router = APIRouter(prefix="/users", tags=["Пользователи"])
NOT_FOUND = "Пользователь не найден"


@router.get("", response_model=list[schemas.UserOut])
def list_users(skip: int = 0, limit: int = Query(100, le=500), db: Session = Depends(get_db)):
    return crud.list_all(db, models.User, skip, limit)


@router.get("/{user_id}", response_model=schemas.UserOut)
def get_user(user_id: int, db: Session = Depends(get_db)):
    return crud.get_or_404(db, models.User, user_id, NOT_FOUND)


@router.post("", response_model=schemas.UserOut, status_code=201)
def create_user(data: schemas.UserCreate, db: Session = Depends(get_db)):
    return crud.save(db, models.User(**data.model_dump()), "Пользователь с таким email уже существует")


@router.patch("/{user_id}", response_model=schemas.UserOut)
def update_user(user_id: int, data: schemas.UserUpdate, db: Session = Depends(get_db)):
    user = crud.get_or_404(db, models.User, user_id, NOT_FOUND)
    return crud.patch(db, user, data)


@router.delete("/{user_id}", status_code=204)
def delete_user(user_id: int, db: Session = Depends(get_db)):
    crud.remove(db, crud.get_or_404(db, models.User, user_id, NOT_FOUND))
