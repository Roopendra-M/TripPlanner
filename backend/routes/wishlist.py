from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from bson import ObjectId

from models.wishlist import WishlistModel
from database import wishlist_collection, destinations_collection
from auth import get_current_user

router = APIRouter(prefix="/api/wishlist", tags=["wishlist"])


@router.get("", response_model=List[dict])
async def get_wishlist(current_user: dict = Depends(get_current_user)):
    """Get user's wishlist with destination details"""
    
    wishlist = wishlist_collection.find_one({"user_id": ObjectId(current_user["_id"])})
    
    if not wishlist or not wishlist.get("destination_ids"):
        return []
    
    # Get destination details
    destinations = list(destinations_collection.find({
        "_id": {"$in": wishlist["destination_ids"]}
    }))
    
    # Convert ObjectId to string
    for dest in destinations:
        dest["_id"] = str(dest["_id"])
    
    return destinations


@router.post("/{destination_id}")
async def add_to_wishlist(
    destination_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Add a destination to wishlist"""
    
    # Check if destination exists
    destination = destinations_collection.find_one({"_id": ObjectId(destination_id)})
    if not destination:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination not found"
        )
    
    # Get or create wishlist
    wishlist = wishlist_collection.find_one({"user_id": ObjectId(current_user["_id"])})
    
    if wishlist:
        # Check if already in wishlist
        if ObjectId(destination_id) in wishlist.get("destination_ids", []):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Destination already in wishlist"
            )
        
        # Add to existing wishlist
        wishlist_collection.update_one(
            {"user_id": ObjectId(current_user["_id"])},
            {
                "$push": {"destination_ids": ObjectId(destination_id)},
                "$set": {"updated_at": datetime.utcnow()}
            }
        )
    else:
        # Create new wishlist
        new_wishlist = WishlistModel(
            user_id=ObjectId(current_user["_id"]),
            destination_ids=[ObjectId(destination_id)]
        )
        wishlist_collection.insert_one(new_wishlist.dict(by_alias=True, exclude={"id"}))
    
    return {"message": "Destination added to wishlist"}


@router.delete("/{destination_id}")
async def remove_from_wishlist(
    destination_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Remove a destination from wishlist"""
    
    result = wishlist_collection.update_one(
        {"user_id": ObjectId(current_user["_id"])},
        {
            "$pull": {"destination_ids": ObjectId(destination_id)},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination not in wishlist"
        )
    
    return {"message": "Destination removed from wishlist"}


@router.delete("")
async def clear_wishlist(current_user: dict = Depends(get_current_user)):
    """Clear entire wishlist"""
    
    wishlist_collection.update_one(
        {"user_id": ObjectId(current_user["_id"])},
        {
            "$set": {
                "destination_ids": [],
                "updated_at": datetime.utcnow()
            }
        }
    )
    
    return {"message": "Wishlist cleared"}
