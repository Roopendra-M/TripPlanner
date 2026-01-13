from pydantic import BaseModel, Field
from typing import Optional, Literal, List, Dict
from datetime import datetime
from bson import ObjectId


class PyObjectId(ObjectId):
    """Custom ObjectId type for Pydantic"""
    
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")


class FamilyMember(BaseModel):
    """Family member model for bookings"""
    name: str
    age: int
    relation: str


class BookingModel(BaseModel):
    """Booking database model"""
    
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    user_id: PyObjectId
    destination_id: PyObjectId
    booking_date: datetime = Field(default_factory=datetime.utcnow)
    travel_date: datetime
    travelers: int
    total_price: float
    status: Literal["pending", "confirmed", "cancelled"] = "pending"
    payment_status: Literal["pending", "completed"] = "pending"
    family_members: Optional[List[FamilyMember]] = []
    add_ons: Optional[Dict[str, bool]] = {}
    special_requests: Optional[str] = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
