from ai_service import analyze_inventory
from fastapi import FastAPI, Depends, Form, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session

from database import SessionLocal, FoodItem

app = FastAPI(title="WasteWise AI")

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def home(request: Request, db: Session = Depends(get_db)):
    items = db.query(FoodItem).all()

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"items": items}
    )


@app.post("/items")
def add_item(
    name: str = Form(...),
    quantity: float = Form(...),
    expiry_date: str = Form(...),
    category: str = Form(...),
    db: Session = Depends(get_db)
):
    item = FoodItem(
        name=name,
        quantity=quantity,
        expiry_date=expiry_date,
        category=category
    )

    db.add(item)
    db.commit()
    db.refresh(item)

    return {
        "message": "Food item added successfully",
        "id": item.id
    }


@app.get("/api/items")
def get_items(db: Session = Depends(get_db)):
    items = db.query(FoodItem).all()

    return [
        {
            "id": item.id,
            "name": item.name,
            "quantity": item.quantity,
            "expiry_date": item.expiry_date,
            "category": item.category,
            "status": item.status
        }
        for item in items
    ]


@app.delete("/items/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(FoodItem).filter(
        FoodItem.id == item_id
    ).first()

    if not item:
        return {"error": "Item not found"}

    db.delete(item)
    db.commit()

    return {"message": "Item deleted successfully"}
@app.get("/api/analyze")
def analyze(db: Session = Depends(get_db)):
    items = db.query(FoodItem).all()

    result = analyze_inventory(items)

    return {"analysis": result}
