from pydantic import BaseModel, Field
from typing import Literal
from datetime import datetime


class BookingCreate(BaseModel):
    """Create booking schema"""
    destination_id: str
    travel_date: datetime
    travelers: int = Field(..., gt=0)


class BookingResponse(BaseModel):
    """Booking response schema"""
    id: str = Field(..., alias="_id")
    user_id: str
    destination_id: str
    booking_date: datetime
    travel_date: datetime
    travelers: int
    total_price: float
    status: str
    payment_status: str
    created_at: datetime
    
    class Config:
        populate_by_name = True


class BookingStatusUpdate(BaseModel):
    """Update booking status schema"""
    status: Literal["pending", "confirmed", "cancelled"]
