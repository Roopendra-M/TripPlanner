from fastapi import APIRouter, HTTPException, status, Depends
from typing import List
from schemas.review import ReviewCreate, ReviewResponse
from services.review import create_review, get_destination_reviews
from middleware.auth import get_current_user

router = APIRouter(prefix="/api/reviews", tags=["Reviews"])


@router.post("", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_new_review(
    review_data: ReviewCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new review"""
    review = await create_review(current_user["_id"], review_data)
    return review


@router.get("/destination/{destination_id}", response_model=List[ReviewResponse])
async def get_reviews_for_destination(destination_id: str):
    """Get all reviews for a destination"""
    reviews = await get_destination_reviews(destination_id)
    return reviews
