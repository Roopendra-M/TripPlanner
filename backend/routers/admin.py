from fastapi import APIRouter, Depends
from typing import List
from database.connection import get_database
from middleware.auth import get_current_admin
from schemas.booking import BookingResponse
from schemas.user import UserResponse
from services.booking import get_all_bookings

router = APIRouter(prefix="/api/admin", tags=["Admin"])


@router.get("/analytics")
async def get_analytics(current_user: dict = Depends(get_current_admin)):
    """Get analytics data (Admin only)"""
    db = get_database()
    
    # Get total bookings
    total_bookings = await db.bookings.count_documents({})
    
    # Get confirmed bookings
    confirmed_bookings = await db.bookings.count_documents({"status": "confirmed"})
    
    # Calculate total revenue
    pipeline = [
        {"$match": {"payment_status": "completed"}},
        {"$group": {"_id": None, "total_revenue": {"$sum": "$total_price"}}}
    ]
    revenue_result = await db.bookings.aggregate(pipeline).to_list(length=1)
    total_revenue = revenue_result[0]["total_revenue"] if revenue_result else 0
    
    # Get popular destinations (most booked)
    popular_pipeline = [
        {"$group": {"_id": "$destination_id", "booking_count": {"$sum": 1}}},
        {"$sort": {"booking_count": -1}},
        {"$limit": 5}
    ]
    popular_destinations_cursor = db.bookings.aggregate(popular_pipeline)
    popular_destinations = await popular_destinations_cursor.to_list(length=5)
    
    # Get destination details for popular destinations
    popular_with_details = []
    for item in popular_destinations:
        destination = await db.destinations.find_one({"_id": item["_id"]})
        if destination:
            popular_with_details.append({
                "destination_id": str(destination["_id"]),
                "name": destination["name"],
                "location": destination["location"],
                "booking_count": item["booking_count"]
            })
    
    # Get total users
    total_users = await db.users.count_documents({"role": "user"})
    
    # Get total destinations
    total_destinations = await db.destinations.count_documents({})
    
    return {
        "total_bookings": total_bookings,
        "confirmed_bookings": confirmed_bookings,
        "total_revenue": total_revenue,
        "popular_destinations": popular_with_details,
        "total_users": total_users,
        "total_destinations": total_destinations
    }


@router.get("/bookings", response_model=List[BookingResponse])
async def get_all_bookings_admin(current_user: dict = Depends(get_current_admin)):
    """Get all bookings (Admin only)"""
    bookings = await get_all_bookings()
    return bookings


@router.get("/users")
async def get_all_users(current_user: dict = Depends(get_current_admin)):
    """Get all users (Admin only)"""
    db = get_database()
    
    cursor = db.users.find({})
    users = await cursor.to_list(length=1000)
    
    # Remove password from response
    for user in users:
        user["_id"] = str(user["_id"])
        user.pop("password", None)
    
    return users
