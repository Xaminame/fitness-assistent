import datetime as dt

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ORM(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# ---- Пользователи ----
class UserCreate(BaseModel):
    email: EmailStr
    name: str = Field(min_length=2, max_length=100)
    goal: str | None = Field(default=None, max_length=200)
    height_cm: int | None = Field(default=None, gt=50, lt=260)
    weight_kg: float | None = Field(default=None, gt=20, lt=400)


class UserUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=100)
    goal: str | None = Field(default=None, max_length=200)
    height_cm: int | None = Field(default=None, gt=50, lt=260)
    weight_kg: float | None = Field(default=None, gt=20, lt=400)


class UserOut(ORM):
    id: int
    email: str
    name: str
    goal: str | None
    height_cm: int | None
    weight_kg: float | None


# ---- Упражнения ----
class ExerciseCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    muscle_group: str = Field(min_length=2, max_length=50)


class ExerciseUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=100)
    muscle_group: str | None = Field(default=None, min_length=2, max_length=50)


class ExerciseOut(ORM):
    id: int
    name: str
    muscle_group: str


# ---- Тренировки ----
class EntryCreate(BaseModel):
    exercise_id: int
    sets: int = Field(ge=1, le=50)
    reps: int = Field(ge=1, le=500)
    weight_kg: float = Field(ge=0, le=1000)


class EntryOut(ORM):
    id: int
    exercise_id: int
    sets: int
    reps: int
    weight_kg: float


class WorkoutCreate(BaseModel):
    user_id: int
    date: dt.date
    title: str = Field(min_length=2, max_length=150)
    duration_min: int = Field(gt=0, le=600)
    note: str | None = None
    entries: list[EntryCreate] = []


class WorkoutUpdate(BaseModel):
    date: dt.date | None = None
    title: str | None = Field(default=None, min_length=2, max_length=150)
    duration_min: int | None = Field(default=None, gt=0, le=600)
    note: str | None = None
    entries: list[EntryCreate] | None = None


class WorkoutOut(ORM):
    id: int
    user_id: int
    date: dt.date
    title: str
    duration_min: int
    note: str | None
    entries: list[EntryOut]
