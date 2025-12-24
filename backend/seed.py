from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine
from app.models import inventory as models
from datetime import datetime, timedelta
import random

def init_db():
    db = SessionLocal()
    
    # Check if data exists
    if db.query(models.Region).first():
        print("Database already seeded.")
        return

    print("Seeding database...")

    # 1. Create Regions
    regions_data = [
        {"name": "Central Warehouse A", "type": "Warehouse", "lat": 28.6139, "lon": 77.2090}, # Delhi
        {"name": "North District Center", "type": "Retail", "lat": 30.7333, "lon": 76.7794}, # Chandigarh
        {"name": "East Relief Camp", "type": "Shelter", "lat": 25.5941, "lon": 85.1376}, # Patna
        {"name": "South Hospital Hub", "type": "Hospital", "lat": 12.9716, "lon": 77.5946}, # Bangalore
        {"name": "West rural Zone", "type": "Retail", "lat": 26.9124, "lon": 75.7873}, # Jaipur
    ]

    regions = []
    for r in regions_data:
        region = models.Region(
            name=r["name"], 
            type=r["type"], 
            latitude=r["lat"], 
            longitude=r["lon"],
            population_density=random.randint(100, 10000)
        )
        db.add(region)
        regions.append(region)
    db.commit()

    # 2. Create Items
    items_data = [
        {"name": "Rice (25kg)", "category": "Food", "unit": "Bags", "priority": 1},
        {"name": "Wheat Flour", "category": "Food", "unit": "Kg", "priority": 1},
        {"name": "Paracetamol", "category": "Medicine", "unit": "Strips", "priority": 1},
        {"name": "N95 Masks", "category": "Safety", "unit": "Boxes", "priority": 2},
        {"name": "Water Bottles", "category": "Water", "unit": "Cartons", "priority": 1},
    ]

    items = []
    for i in items_data:
        item = models.Item(
            name=i["name"], 
            category=i["category"], 
            unit=i["unit"], 
            essential_priority=i["priority"]
        )
        db.add(item)
        items.append(item)
    db.commit()

    # 3. Create Inventory (Randomized)
    # Refresh objects to get IDs
    for r in regions: db.refresh(r)
    for i in items: db.refresh(i)

    for r in regions:
        for i in items:
            stock = random.randint(50, 5000)
            consumption = random.uniform(10, 200)
            
            # Simulate low stock for some to trigger alerts later
            if random.random() < 0.2:
                stock = random.randint(0, 50)
            
            inv = models.Inventory(
                region_id=r.id,
                item_id=i.id,
                current_stock=stock,
                daily_consumption=round(consumption, 2),
                last_updated=datetime.utcnow()
            )
            db.add(inv)
    
    db.commit()
    print("Seeding complete.")
    db.close()

if __name__ == "__main__":
    # Create tables if they don't exist (re-using main's logic via import or direct calls)
    models.Base.metadata.create_all(bind=engine)
    init_db()
