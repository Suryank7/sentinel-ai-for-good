from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# --- Region Schemas ---
class RegionBase(BaseModel):
    name: str
    type: str # Warehouse, Retail, Hospital
    latitude: float
    longitude: float
    population_density: int = 0
    is_active: bool = True

class RegionCreate(RegionBase):
    pass

class Region(RegionBase):
    id: int
    class Config:
        from_attributes = True

# --- Item Schemas ---
class ItemBase(BaseModel):
    name: str
    category: str
    unit: str
    essential_priority: int

class ItemCreate(ItemBase):
    pass

class Item(ItemBase):
    id: int
    class Config:
        from_attributes = True

# --- Inventory Schemas ---
class InventoryBase(BaseModel):
    current_stock: int
    daily_consumption: float = 0.0

class InventoryCreate(InventoryBase):
    region_id: int
    item_id: int

class InventoryUpdate(BaseModel):
    current_stock: Optional[int] = None
    daily_consumption: Optional[float] = None

class Inventory(InventoryBase):
    id: int
    region: Region
    item: Item
    last_updated: datetime
    predicted_stockout_date: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# --- Alert Schemas ---
class Alert(BaseModel):
    id: int
    region_id: int
    message: str
    severity: str
    timestamp: datetime
    is_resolved: bool

    class Config:
        from_attributes = True
