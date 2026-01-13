from typing import List, Optional
from bson import ObjectId
from database.connection import get_database
from schemas.booking import BookingCreate
from datetime import datetime


async def create_booking(user_id: str, booking_data: BookingCreate, total_price: float) -> dict:
    """Create a new booking"""
    db = get_database()
    
    booking_dict = {
        "user_id": ObjectId(user_id),
        "destination_id": ObjectId(booking_data.destination_id),
        "booking_date": datetime.utcnow(),
        "travel_date": booking_data.travel_date,
        "travelers": booking_data.travelers,
        "total_price": total_price,
        "status": "pending",
        "payment_status": "pending",
        "created_at": datetime.utcnow()
    }
    
    result = await db.bookings.insert_one(booking_dict)
    booking_dict["_id"] = str(result.inserted_id)
    booking_dict["user_id"] = str(booking_dict["user_id"])
    booking_dict["destination_id"] = str(booking_dict["destination_id"])
    
    return booking_dict


async def get_booking_by_id(booking_id: str) -> Optional[dict]:
    """Get booking by ID"""
    db = get_database()
    
    booking = await db.bookings.find_one({"_id": ObjectId(booking_id)})
    
    if booking:
        booking["_id"] = str(booking["_id"])
        booking["user_id"] = str(booking["user_id"])
        booking["destination_id"] = str(booking["destination_id"])
    
    return booking


async def get_user_bookings(user_id: str) -> List[dict]:
    """Get all bookings for a user"""
    db = get_database()
    
    cursor = db.bookings.find({"user_id": ObjectId(user_id)})
    bookings = await cursor.to_list(length=100)
    
    for booking in bookings:
        booking["_id"] = str(booking["_id"])
        booking["user_id"] = str(booking["user_id"])
        booking["destination_id"] = str(booking["destination_id"])
    
    return bookings


async def get_all_bookings() -> List[dict]:
    """Get all bookings (admin)"""
    db = get_database()
    
    cursor = db.bookings.find({})
    bookings = await cursor.to_list(length=1000)
    
    for booking in bookings:
        booking["_id"] = str(booking["_id"])
        booking["user_id"] = str(booking["user_id"])
        booking["destination_id"] = str(booking["destination_id"])
    
    return bookings


async def update_booking_status(booking_id: str, status: str) -> Optional[dict]:
    """Update booking status"""
    db = get_database()
    
    result = await db.bookings.find_one_and_update(
        {"_id": ObjectId(booking_id)},
        {"$set": {"status": status}},
        return_document=True
    )
    
    if result:
        result["_id"] = str(result["_id"])
        result["user_id"] = str(result["user_id"])
        result["destination_id"] = str(result["destination_id"])
    
    return result


async def update_payment_status(booking_id: str, payment_status: str) -> Optional[dict]:
    """Update payment status"""
    db = get_database()
    
    result = await db.bookings.find_one_and_update(
        {"_id": ObjectId(booking_id)},
        {"$set": {"payment_status": payment_status}},
        return_document=True
    )
    
    if result:
        result["_id"] = str(result["_id"])
        result["user_id"] = str(result["user_id"])
        result["destination_id"] = str(result["destination_id"])
    
    return result
