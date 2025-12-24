from sqlalchemy.orm import Session
from app.models import inventory as models
from app.schemas import inventory as schemas
from app.services.prediction import predictor
from datetime import datetime

# --- Region CRUD ---
def create_region(db: Session, region: schemas.RegionCreate):
    db_region = models.Region(**region.dict())
    db.add(db_region)
    db.commit()
    db.refresh(db_region)
    return db_region

def get_regions(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Region).offset(skip).limit(limit).all()

# --- Item CRUD ---
def create_item(db: Session, item: schemas.ItemCreate):
    db_item = models.Item(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

def get_items(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Item).offset(skip).limit(limit).all()

# --- Inventory CRUD ---
def create_inventory(db: Session, inventory: schemas.InventoryCreate):
    # Calculate initial prediction
    stockout_date = predictor.predict_stockout(inventory.current_stock, inventory.daily_consumption)
    
    db_inventory = models.Inventory(
        **inventory.dict(), 
        last_updated=datetime.utcnow(),
        predicted_stockout_date=stockout_date
    )
    db.add(db_inventory)
    db.commit()
    db.refresh(db_inventory)
    return db_inventory

def get_inventory(db: Session, skip: int = 0, limit: int = 100, region_type: str = None, min_stock: int = None):
    query = db.query(models.Inventory).join(models.Region)
    
    if region_type:
        query = query.filter(models.Region.type == region_type)
    
    if min_stock is not None:
        query = query.filter(models.Inventory.current_stock <= min_stock)
        
    return query.offset(skip).limit(limit).all()

def update_inventory(db: Session, inventory_id: int, updates: schemas.InventoryUpdate):
    db_inv = db.query(models.Inventory).filter(models.Inventory.id == inventory_id).first()
    if not db_inv:
        return None
    
    if updates.current_stock is not None:
        db_inv.current_stock = updates.current_stock
    if updates.daily_consumption is not None:
        db_inv.daily_consumption = updates.daily_consumption
    
    # Recalculate prediction on update
    stockout_date = predictor.predict_stockout(db_inv.current_stock, db_inv.daily_consumption)
    db_inv.predicted_stockout_date = stockout_date

    db_inv.last_updated = datetime.utcnow()
    db.commit()
    db.refresh(db_inv)
    return db_inv

def delete_inventory(db: Session, inventory_id: int):
    db_inv = db.query(models.Inventory).filter(models.Inventory.id == inventory_id).first()
    if db_inv:
        db.delete(db_inv)
        db.commit()
    return db_inv

def simulate_crisis(db: Session):
    # 1. Pick a random region to be the "Disaster Zone"
    import random
    from datetime import datetime
    regions = db.query(models.Region).all()
    if not regions:
        return None
    
    disaster_region = random.choice(regions)
    today_str = datetime.utcnow().strftime('%Y-%m-%d')

    # 2. Crash its stock levels to critical < 5
    affected_inventory = db.query(models.Inventory).filter(models.Inventory.region_id == disaster_region.id).all()
    for item in affected_inventory:
        item.current_stock = random.randint(0, 5)
        item.predicted_stockout_date = today_str # Immediate stockout
    
    db.commit()
    
    # 3. Find a "Relief Hub" (Warehouse with high stock) to be the source
    relief_hub = db.query(models.Region).filter(
        models.Region.type == "Warehouse", 
        models.Region.id != disaster_region.id
    ).first()
    
    return {
        "disaster_region": disaster_region,
        "relief_hub": relief_hub
    }
