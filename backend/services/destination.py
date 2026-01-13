from typing import List, Optional
from bson import ObjectId
from database.connection import get_database
from models.destination import DestinationModel
from schemas.destination import DestinationCreate, DestinationUpdate
from datetime import datetime


async def create_destination(destination_data: DestinationCreate) -> dict:
    """Create a new destination"""
    db = get_database()
    
    destination_dict = destination_data.model_dump()
    destination_dict["created_at"] = datetime.utcnow()
    destination_dict["updated_at"] = datetime.utcnow()
    
    result = await db.destinations.insert_one(destination_dict)
    destination_dict["_id"] = str(result.inserted_id)
    
    return destination_dict


async def get_destination_by_id(destination_id: str) -> Optional[dict]:
    """Get destination by ID"""
    db = get_database()
    
    destination = await db.destinations.find_one({"_id": ObjectId(destination_id)})
    
    if destination:
        destination["_id"] = str(destination["_id"])
    
    return destination


async def get_all_destinations(
    skip: int = 0,
    limit: int = 20,
    category: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    location: Optional[str] = None
) -> List[dict]:
    """Get all destinations with optional filters"""
    db = get_database()
    
    # Build filter query
    query = {}
    
    if category:
        query["category"] = category
    
    if min_price is not None or max_price is not None:
        query["price"] = {}
        if min_price is not None:
            query["price"]["$gte"] = min_price
        if max_price is not None:
            query["price"]["$lte"] = max_price
    
    if location:
        query["location"] = {"$regex": location, "$options": "i"}
    
    cursor = db.destinations.find(query).skip(skip).limit(limit)
    destinations = await cursor.to_list(length=limit)
    
    for destination in destinations:
        destination["_id"] = str(destination["_id"])
    
    return destinations


async def update_destination(destination_id: str, destination_data: DestinationUpdate) -> Optional[dict]:
    """Update a destination"""
    db = get_database()
    
    update_data = {k: v for k, v in destination_data.model_dump().items() if v is not None}
    
    if not update_data:
        return None
    
    update_data["updated_at"] = datetime.utcnow()
    
    result = await db.destinations.find_one_and_update(
        {"_id": ObjectId(destination_id)},
        {"$set": update_data},
        return_document=True
    )
    
    if result:
        result["_id"] = str(result["_id"])
    
    return result


async def delete_destination(destination_id: str) -> bool:
    """Delete a destination"""
    db = get_database()
    
    result = await db.destinations.delete_one({"_id": ObjectId(destination_id)})
    
    return result.deleted_count > 0
