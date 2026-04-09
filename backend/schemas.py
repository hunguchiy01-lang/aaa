from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    import_price: float
    profit_margin: float
    compare_price: Optional[float] = None
    image_url: Optional[str] = None
    category: str
    supplier_url: Optional[str] = None
    is_hot: bool = False

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    price: float
    discount_percent: int
    stock_count: int
    created_at: datetime

    class Config:
        from_attributes = True

class OrderItemBase(BaseModel):
    product_id: int
    quantity: int

class OrderItem(OrderItemBase):
    id: int
    price: float

    class Config:
        from_attributes = True

class OrderCreate(BaseModel):
    customer_name: str
    phone: str
    shipping_address: str
    items: List[OrderItemBase]

class Order(BaseModel):
    id: int
    total_price: float
    status: str
    customer_name: str
    phone: str
    shipping_address: str
    created_at: datetime
    items: List[OrderItem]

    class Config:
        from_attributes = True
