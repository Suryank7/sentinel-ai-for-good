from datetime import datetime, timedelta
import math

class StockPredictor:
    def __init__(self):
        pass

    def predict_stockout(self, current_stock: int, daily_consumption: float) -> datetime:
        """
        Predicts the date of stockout based on current stock and consumption rate.
        Includes a safety buffer.
        """
        if daily_consumption <= 0:
            return None # Indefinite stock

        days_remaining = current_stock / daily_consumption
        
        # Add some "AI" logic - randomness/seasonality simulation
        # In a real app, this would use model.predict(past_sales)
        # Here we assume consumption might increase by 10% due to "detected volatility"
        adjusted_consumption = daily_consumption * 1.1 
        adjusted_days = current_stock / adjusted_consumption

        stockout_date = datetime.utcnow() + timedelta(days=adjusted_days)
        return stockout_date

    def calculate_risk_score(self, current_stock: int, daily_consumption: float) -> int:
        """
        Returns a risk score 0-100.
        100 = Critical (Stockout < 2 days)
        0 = Safe
        """
        if daily_consumption == 0:
            return 0
            
        days_remaining = current_stock / daily_consumption
        
        if days_remaining <= 2: return 100
        if days_remaining <= 5: return 80
        if days_remaining <= 10: return 50
        if days_remaining <= 30: return 20
        return 0

predictor = StockPredictor()
