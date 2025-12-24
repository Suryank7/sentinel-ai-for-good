from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.models import inventory as models
from app.core import database
from app.schemas import inventory as schemas
from app.services import crud, alerting

router = APIRouter()

@router.post("/regions/", response_model=schemas.Region)
def create_region(region: schemas.RegionCreate, db: Session = Depends(database.get_db)):
    return crud.create_region(db=db, region=region)

@router.get("/regions/", response_model=List[schemas.Region])
def read_regions(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return crud.get_regions(db, skip=skip, limit=limit)

@router.post("/items/", response_model=schemas.Item)
def create_item(item: schemas.ItemCreate, db: Session = Depends(database.get_db)):
    return crud.create_item(db=db, item=item)

@router.get("/items/", response_model=List[schemas.Item])
def read_items(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return crud.get_items(db, skip=skip, limit=limit)

@router.post("/inventory/", response_model=schemas.Inventory)
def create_inventory_entry(inventory: schemas.InventoryCreate, db: Session = Depends(database.get_db)):
    return crud.create_inventory(db=db, inventory=inventory)

@router.get("/inventory/", response_model=List[schemas.Inventory])
def read_inventory(
    skip: int = 0, 
    limit: int = 100, 
    region_type: str = None, 
    min_stock: int = None,
    db: Session = Depends(database.get_db)
):
    return crud.get_inventory(db, skip=skip, limit=limit, region_type=region_type, min_stock=min_stock)

@router.post("/alerts/generate")
def trigger_alerts(db: Session = Depends(database.get_db)):
    count = alerting.generate_alerts(db)
    return {"status": "success", "alerts_generated": count}

@router.get("/alerts/", response_model=List[schemas.Alert])
def read_alerts(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return db.query(models.Alert).offset(skip).limit(limit).all()

@router.post("/simulation/crisis")
def trigger_crisis(db: Session = Depends(database.get_db)):
    result = crud.simulate_crisis(db)
    if not result:
        return {"message": "Could not simulate crisis"}
    return {
        "message": "Crisis Simulated", 
        "disaster_zone": result['disaster_region'].name,
        "disaster_coords": [result['disaster_region'].latitude, result['disaster_region'].longitude],
        "relief_hub": result['relief_hub'].name if result['relief_hub'] else "Central Command",
        "relief_coords": [result['relief_hub'].latitude, result['relief_hub'].longitude] if result['relief_hub'] else None
    }

@router.post("/sos/")
def create_sos(
    region_id: int, 
    message: str, 
    db: Session = Depends(database.get_db)
):
    # Create a high-priority alert directly
    alert = models.Alert(
        region_id=region_id,
        item_id=1, # Default to first item (e.g. Rice) for simplicity or generic
        alert_type="SOS_SIGNAL",
        severity="CRITICAL",
        message=f"SOS: {message}",
        is_active=True
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert
