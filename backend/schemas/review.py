from pydantic import BaseModel, Field
from datetime import datetime


class ReviewCreate(BaseModel):
    """Create review schema"""
    destination_id: str
    rating: int = Field(..., ge=1, le=5)
    comment: str


class ReviewResponse(BaseModel):
    """Review response schema"""
    id: str = Field(..., alias="_id")
    user_id: str
    destination_id: str
    rating: int
    comment: str
    created_at: datetime
    
    class Config:
        populate_by_name = True
