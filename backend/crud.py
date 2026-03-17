from sqlalchemy.orm import Session
from sqlalchemy import or_
from models import Todo
from schemas import TodoCreate, TodoUpdate
from typing import Optional


def get_todos(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    completed: Optional[bool] = None,
    priority: Optional[str] = None,
    category: Optional[str] = None,
    search: Optional[str] = None,
    sort_by: str = "created_at",
    sort_order: str = "desc",
):
    query = db.query(Todo)

    if completed is not None:
        query = query.filter(Todo.completed == completed)
    if priority:
        query = query.filter(Todo.priority == priority)
    if category:
        query = query.filter(Todo.category == category)
    if search:
        pattern = f"%{search}%"
        query = query.filter(
            or_(Todo.title.ilike(pattern), Todo.description.ilike(pattern))
        )

    sort_col = getattr(Todo, sort_by, Todo.created_at)
    if sort_order == "asc":
        query = query.order_by(sort_col.asc())
    else:
        query = query.order_by(sort_col.desc())

    return query.offset(skip).limit(limit).all()


def get_todo(db: Session, todo_id: int):
    return db.query(Todo).filter(Todo.id == todo_id).first()


def create_todo(db: Session, todo: TodoCreate):
    db_todo = Todo(**todo.model_dump())
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo


def update_todo(db: Session, todo_id: int, todo: TodoUpdate):
    db_todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not db_todo:
        return None
    update_data = todo.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_todo, field, value)
    db.commit()
    db.refresh(db_todo)
    return db_todo


def delete_todo(db: Session, todo_id: int):
    db_todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not db_todo:
        return False
    db.delete(db_todo)
    db.commit()
    return True


def toggle_todo(db: Session, todo_id: int):
    db_todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not db_todo:
        return None
    db_todo.completed = not db_todo.completed
    db.commit()
    db.refresh(db_todo)
    return db_todo


def get_stats(db: Session):
    todos = db.query(Todo).all()
    categories: dict[str, int] = {}
    for t in todos:
        cat = t.category or "General"
        categories[cat] = categories.get(cat, 0) + 1

    return {
        "total": len(todos),
        "completed": sum(1 for t in todos if t.completed),
        "pending": sum(1 for t in todos if not t.completed),
        "urgent": sum(1 for t in todos if t.priority == "urgent"),
        "high": sum(1 for t in todos if t.priority == "high"),
        "medium": sum(1 for t in todos if t.priority == "medium"),
        "low": sum(1 for t in todos if t.priority == "low"),
        "categories": categories,
    }


def get_categories(db: Session) -> list[str]:
    rows = db.query(Todo.category).distinct().all()
    return [r[0] for r in rows if r[0]]


def bulk_delete_completed(db: Session) -> int:
    result = db.query(Todo).filter(Todo.completed == True).delete()
    db.commit()
    return result
