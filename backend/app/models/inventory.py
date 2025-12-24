from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Region(Base):
    __tablename__ = "regions"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    type = Column(String)  # Warehouse, Retail, Hospital, Shelter
    latitude = Column(Float)
    longitude = Column(Float)
    population_density = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)

    inventories = relationship("Inventory", back_populates="region")
    alerts = relationship("Alert", back_populates="region")

class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    category = Column(String, index=True)
    unit = Column(String) 
    essential_priority = Column(Integer, default=1) # 1: Critical, 2: High, 3: Normal

    inventories = relationship("Inventory", back_populates="item")

class Inventory(Base):
    __tablename__ = "inventory"

    id = Column(Integer, primary_key=True, index=True)
    region_id = Column(Integer, ForeignKey("regions.id"))
    item_id = Column(Integer, ForeignKey("items.id"))
    current_stock = Column(Integer, default=0)
    daily_consumption = Column(Float, default=0.0)
    last_updated = Column(DateTime, default=datetime.utcnow)
    predicted_stockout_date = Column(DateTime, nullable=True)

    region = relationship("Region", back_populates="inventories")
    item = relationship("Item", back_populates="inventories")

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    region_id = Column(Integer, ForeignKey("regions.id"))
    message = Column(String)
    severity = Column(String) # Low, Medium, High, Critical
    timestamp = Column(DateTime, default=datetime.utcnow)
    is_resolved = Column(Boolean, default=False)

    region = relationship("Region", back_populates="alerts")
