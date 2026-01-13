from typing import List
from bson import ObjectId
from database.connection import get_database
from schemas.review import ReviewCreate
from datetime import datetime


async def create_review(user_id: str, review_data: ReviewCreate) -> dict:
    """Create a new review"""
    db = get_database()
    
    review_dict = {
        "user_id": ObjectId(user_id),
        "destination_id": ObjectId(review_data.destination_id),
        "rating": review_data.rating,
        "comment": review_data.comment,
        "created_at": datetime.utcnow()
    }
    
    result = await db.reviews.insert_one(review_dict)
    review_dict["_id"] = str(result.inserted_id)
    review_dict["user_id"] = str(review_dict["user_id"])
    review_dict["destination_id"] = str(review_dict["destination_id"])
    
    return review_dict


async def get_destination_reviews(destination_id: str) -> List[dict]:
    """Get all reviews for a destination"""
    db = get_database()
    
    cursor = db.reviews.find({"destination_id": ObjectId(destination_id)})
    reviews = await cursor.to_list(length=100)
    
    for review in reviews:
        review["_id"] = str(review["_id"])
        review["user_id"] = str(review["user_id"])
        review["destination_id"] = str(review["destination_id"])
    
    return reviews


async def get_user_reviews(user_id: str) -> List[dict]:
    """Get all reviews by a user"""
    db = get_database()
    
    cursor = db.reviews.find({"user_id": ObjectId(user_id)})
    reviews = await cursor.to_list(length=100)
    
    for review in reviews:
        review["_id"] = str(review["_id"])
        review["user_id"] = str(review["user_id"])
        review["destination_id"] = str(review["destination_id"])
    
    return reviews
