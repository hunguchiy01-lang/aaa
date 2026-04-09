from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Boolean, Text
from sqlalchemy.orm import relationship
from .database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    address = Column(String)
    phone = Column(String)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    orders = relationship("Order", back_populates="owner")

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(Text)
    import_price = Column(Float)
    profit_margin = Column(Float) # Margin in currency or percentage
    price = Column(Float) # selling_price = import_price + profit_margin
    compare_price = Column(Float) # Original price for discount display
    discount_percent = Column(Integer)
    image_url = Column(String)
    category = Column(String, index=True)
    supplier_url = Column(String) # For dropshipping fulfillment
    stock_count = Column(Integer, default=100)
    is_hot = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    total_price = Column(Float)
    status = Column(String, default="pending") # pending, processing, shipped, delivered
    shipping_address = Column(String)
    phone = Column(String)
    customer_name = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    supplier_note = Column(Text) # Instructions for dropshipping supplier

    owner = relationship("User", back_populates="orders")
    items = relationship("OrderItem", back_populates="order")

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"))
    product_id = Column(Integer, ForeignKey("products.id"))
    quantity = Column(Integer)
    price = Column(Float)

    order = relationship("Order", back_populates="items")
    product = relationship("Product")
