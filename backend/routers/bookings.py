from fastapi import APIRouter, HTTPException, status, Depends
from typing import List
from schemas.booking import BookingCreate, BookingResponse, BookingStatusUpdate
from services.booking import (
    create_booking,
    get_booking_by_id,
    get_user_bookings,
    update_booking_status,
    update_payment_status
)
from services.destination import get_destination_by_id
from middleware.auth import get_current_user, get_current_admin

router = APIRouter(prefix="/api/bookings", tags=["Bookings"])


@router.post("", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
async def create_new_booking(
    booking_data: BookingCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new booking"""
    # Get destination to calculate total price
    destination = await get_destination_by_id(booking_data.destination_id)
    
    if not destination:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination not found"
        )
    
    # Calculate total price
    total_price = destination["price"] * booking_data.travelers
    
    # Create booking
    booking = await create_booking(current_user["_id"], booking_data, total_price)
    
    return booking


@router.get("/my-bookings", response_model=List[BookingResponse])
async def get_my_bookings(current_user: dict = Depends(get_current_user)):
    """Get current user's bookings"""
    bookings = await get_user_bookings(current_user["_id"])
    return bookings


@router.get("/{booking_id}", response_model=BookingResponse)
async def get_booking(
    booking_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get booking by ID"""
    booking = await get_booking_by_id(booking_id)
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    # Check if user owns this booking or is admin
    if booking["user_id"] != current_user["_id"] and current_user["role"] != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this booking"
        )
    
    return booking


@router.put("/{booking_id}/status", response_model=BookingResponse)
async def update_booking_status_endpoint(
    booking_id: str,
    status_data: BookingStatusUpdate,
    current_user: dict = Depends(get_current_admin)
):
    """Update booking status (Admin only)"""
    booking = await update_booking_status(booking_id, status_data.status)
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    return booking


@router.put("/{booking_id}/payment", response_model=BookingResponse)
async def complete_payment(
    booking_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Complete payment for booking (mock)"""
    booking = await get_booking_by_id(booking_id)
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    # Check if user owns this booking
    if booking["user_id"] != current_user["_id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this booking"
        )
    
    # Update payment status to completed
    updated_booking = await update_payment_status(booking_id, "completed")
    
    # Also update booking status to confirmed
    updated_booking = await update_booking_status(booking_id, "confirmed")
    
    return updated_booking
