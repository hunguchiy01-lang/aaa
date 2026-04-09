from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os

from . import models, schemas, auth, database
from .database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="MUA ĐI ĐÃ API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to MUA ĐI ĐÃ API"}

# PRODUCTS
@app.get("/products", response_model=List[schemas.Product])
def get_products(category: str = None, db: Session = Depends(get_db)):
    query = db.query(models.Product)
    if category:
        query = query.filter(models.Product.category == category)
    return query.all()

@app.post("/products", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    # Calculate price and discount
    price = product.import_price + product.profit_margin
    discount = 0
    if product.compare_price and product.compare_price > price:
        discount = int(((product.compare_price - price) / product.compare_price) * 100)
    
    db_product = models.Product(
        **product.dict(),
        price=price,
        discount_percent=discount
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

# ORDERS
@app.post("/orders", response_model=schemas.Order)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)):
    total_price = 0
    db_items = []
    
    for item in order.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product {item.product_id} not found")
        
        item_price = product.price
        total_price += item_price * item.quantity
        
        db_item = models.OrderItem(
            product_id=item.product_id,
            quantity=item.quantity,
            price=item_price
        )
        db_items.append(db_item)
    
    db_order = models.Order(
        customer_name=order.customer_name,
        phone=order.phone,
        shipping_address=order.shipping_address,
        total_price=total_price,
        items=db_items
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

# SEED DATA
@app.post("/seed")
def seed_data(db: Session = Depends(get_db)):
    sample_products = [
        {
            "name": "Ốp lưng iPhone 15 Pro Max Silicon",
            "description": "Chống sốc cực tốt, nhiều màu trendy",
            "import_price": 50000,
            "profit_margin": 49000,
            "compare_price": 150000,
            "category": "Phone Accessories",
            "image_url": "https://picsum.photos/400/400?random=1",
            "is_hot": True
        },
        {
            "name": "Giá đỡ Laptop nhôm cao cấp",
            "description": "Tản nhiệt tốt, điều chỉnh 7 cấp độ",
            "import_price": 120000,
            "profit_margin": 130000,
            "compare_price": 450000,
            "category": "Laptop Accessories",
            "image_url": "https://picsum.photos/400/400?random=2",
            "is_hot": True
        },
        {
            "name": "Sạc nhanh GaN 65W 3 cổng",
            "description": "Sạc nhanh cho cả Laptop và iPhone",
            "import_price": 250000,
            "profit_margin": 200000,
            "compare_price": 750000,
            "category": "Smart Gadgets",
            "image_url": "https://picsum.photos/400/400?random=3",
            "is_hot": True
        },
        {
            "name": "Sạc xe điện EV Portable 7kW",
            "description": "An toàn, tương thích Vinfast",
            "import_price": 3500000,
            "profit_margin": 1500000,
            "compare_price": 7000000,
            "category": "EV Chargers",
            "image_url": "https://picsum.photos/400/400?random=4",
            "is_hot": False
        }
    ]
    
    for p in sample_products:
        price = p["import_price"] + p["profit_margin"]
        discount = int(((p["compare_price"] - price) / p["compare_price"]) * 100)
        db_p = models.Product(**p, price=price, discount_percent=discount)
        db.add(db_p)
    
    db.commit()
    return {"message": "Database seeded successfully"}
