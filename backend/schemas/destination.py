from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from datetime import datetime


class ItineraryDaySchema(BaseModel):
    """Itinerary day schema"""
    day: int
    title: str
    activities: List[str]


class DestinationCreate(BaseModel):
    """Create destination schema"""
    name: str
    description: str
    location: str
    price: float = Field(..., gt=0)
    duration: int = Field(..., gt=0)
    images: List[str] = []
    category: Literal["beach", "mountain", "city", "historical", "forest"]
    itinerary: List[ItineraryDaySchema] = []


class DestinationUpdate(BaseModel):
    """Update destination schema"""
    name: Optional[str] = None
    description: Optional[str] = None
    location: Optional[str] = None
    price: Optional[float] = Field(None, gt=0)
    duration: Optional[int] = Field(None, gt=0)
    images: Optional[List[str]] = None
    category: Optional[Literal["beach", "mountain", "city", "historical", "forest"]] = None
    itinerary: Optional[List[ItineraryDaySchema]] = None


class DestinationResponse(BaseModel):
    """Destination response schema"""
    id: str = Field(..., alias="_id")
    name: str
    description: str
    location: str
    price: float
    duration: int
    images: List[str]
    category: str
    itinerary: List[ItineraryDaySchema]
    created_at: datetime
    updated_at: datetime
    
    class Config:
        populate_by_name = True
