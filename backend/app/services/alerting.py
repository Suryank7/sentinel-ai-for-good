from sqlalchemy.orm import Session
from app.models import inventory as models
from datetime import datetime, timedelta

def generate_alerts(db: Session):
    """
    Scans inventory and generates alerts based on:
    1. Predicted stockouts
    2. Critical low stock levels
    """
    alerts_generated = 0
    inventory_items = db.query(models.Inventory).all()
    
    for inv in inventory_items:
        risk_level = "Safe"
        message = ""
        
        # Check 1: Critical Stock Level
        if inv.current_stock < 10:
            risk_level = "Critical"
            message = f"Critical Scarcity: {inv.item.name} in {inv.region.name} is below 10 units."
        elif inv.current_stock < 50:
            risk_level = "High"
            message = f"Low Stock Warning: {inv.item.name} in {inv.region.name} is running low."
            
        # Check 2: Predicted Stockout (if meaningful data exists)
        if inv.predicted_stockout_date:
            days_until_empty = (inv.predicted_stockout_date - datetime.utcnow()).days
            if days_until_empty <= 2 and risk_level != "Critical":
                risk_level = "High"
                message = f"Stock-Out Imminent: {inv.item.name} in {inv.region.name} will run out in {days_until_empty} days."

        if risk_level != "Safe":
            # Check if active alert already exists to avoid duplicates
            existing_alert = db.query(models.Alert).filter(
                models.Alert.region_id == inv.region_id,
                models.Alert.message == message,
                models.Alert.is_resolved == False
            ).first()
            
            if not existing_alert:
                alert = models.Alert(
                    region_id=inv.region_id,
                    message=message,
                    severity=risk_level,
                    timestamp=datetime.utcnow(),
                    is_resolved=False
                )
                db.add(alert)
                alerts_generated += 1
    
    db.commit()
    return alerts_generated
