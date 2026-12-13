from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from .routers import exercises, users, workouts

Base.metadata.create_all(bind=engine)  # создаёт таблицы, если их ещё нет

app = FastAPI(title="Fitness Assistant API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

for router in (users.router, exercises.router, workouts.router):
    app.include_router(router)


@app.get("/health", tags=["Служебное"])
def health():
    return {"status": "ok"}
