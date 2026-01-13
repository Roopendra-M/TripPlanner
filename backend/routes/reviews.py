from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from datetime import datetime
from bson import ObjectId

from models.review import ReviewModel
from database import reviews_collection
from auth import get_current_user

router = APIRouter(prefix="/api/reviews", tags=["reviews"])


@router.post("", response_model=dict)
async def create_review(
    destination_id: str,
    rating: int,
    comment: str,
    current_user: dict = Depends(get_current_user)
):
    """Create a new review for a destination"""
    
    if rating < 1 or rating > 5:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Rating must be between 1 and 5"
        )
    
    # Check if user already reviewed this destination
    existing_review = reviews_collection.find_one({
        "user_id": ObjectId(current_user["_id"]),
        "destination_id": ObjectId(destination_id)
    })
    
    if existing_review:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You have already reviewed this destination"
        )
    
    review = ReviewModel(
        user_id=ObjectId(current_user["_id"]),
        destination_id=ObjectId(destination_id),
        rating=rating,
        comment=comment
    )
    
    result = reviews_collection.insert_one(review.dict(by_alias=True, exclude={"id"}))
    
    return {"message": "Review created successfully", "review_id": str(result.inserted_id)}


@router.get("/destination/{destination_id}", response_model=List[dict])
async def get_destination_reviews(destination_id: str):
    """Get all reviews for a specific destination"""
    
    reviews = list(reviews_collection.aggregate([
        {"$match": {"destination_id": ObjectId(destination_id)}},
        {
            "$lookup": {
                "from": "users",
                "localField": "user_id",
                "foreignField": "_id",
                "as": "user"
            }
        },
        {"$unwind": "$user"},
        {
            "$project": {
                "_id": {"$toString": "$_id"},
                "rating": 1,
                "comment": 1,
                "created_at": 1,
                "user": {
                    "full_name": 1,
                    "email": 1
                }
            }
        },
        {"$sort": {"created_at": -1}}
    ]))
    
    return reviews


@router.get("/my-reviews", response_model=List[dict])
async def get_my_reviews(current_user: dict = Depends(get_current_user)):
    """Get all reviews by the current user"""
    
    reviews = list(reviews_collection.aggregate([
        {"$match": {"user_id": ObjectId(current_user["_id"])}},
        {
            "$lookup": {
                "from": "destinations",
                "localField": "destination_id",
                "foreignField": "_id",
                "as": "destination"
            }
        },
        {"$unwind": "$destination"},
        {
            "$project": {
                "_id": {"$toString": "$_id"},
                "rating": 1,
                "comment": 1,
                "created_at": 1,
                "destination": {
                    "name": 1,
                    "location": 1,
                    "images": 1
                }
            }
        },
        {"$sort": {"created_at": -1}}
    ]))
    
    return reviews


@router.delete("/{review_id}")
async def delete_review(
    review_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a review"""
    
    review = reviews_collection.find_one({"_id": ObjectId(review_id)})
    
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    
    # Check if user owns this review or is admin
    if str(review["user_id"]) != current_user["_id"] and current_user["role"] != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this review"
        )
    
    reviews_collection.delete_one({"_id": ObjectId(review_id)})
    
    return {"message": "Review deleted successfully"}
