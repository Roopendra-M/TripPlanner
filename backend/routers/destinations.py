from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from schemas.destination import DestinationCreate, DestinationUpdate, DestinationResponse
from services.destination import (
    create_destination,
    get_destination_by_id,
    get_all_destinations,
    update_destination,
    delete_destination
)
from middleware.auth import get_current_user, get_current_admin

router = APIRouter(prefix="/api/destinations", tags=["Destinations"])


@router.get("", response_model=List[DestinationResponse])
async def list_destinations(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    category: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    location: Optional[str] = None
):
    """Get all destinations with optional filters"""
    destinations = await get_all_destinations(
        skip=skip,
        limit=limit,
        category=category,
        min_price=min_price,
        max_price=max_price,
        location=location
    )
    
    return destinations


@router.get("/{destination_id}", response_model=DestinationResponse)
async def get_destination(destination_id: str):
    """Get destination by ID"""
    destination = await get_destination_by_id(destination_id)
    
    if not destination:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination not found"
        )
    
    return destination


@router.post("", response_model=DestinationResponse, status_code=status.HTTP_201_CREATED)
async def create_new_destination(
    destination_data: DestinationCreate,
    current_user: dict = Depends(get_current_admin)
):
    """Create a new destination (Admin only)"""
    destination = await create_destination(destination_data)
    return destination


@router.put("/{destination_id}", response_model=DestinationResponse)
async def update_existing_destination(
    destination_id: str,
    destination_data: DestinationUpdate,
    current_user: dict = Depends(get_current_admin)
):
    """Update a destination (Admin only)"""
    destination = await update_destination(destination_id, destination_data)
    
    if not destination:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination not found"
        )
    
    return destination


@router.delete("/{destination_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_existing_destination(
    destination_id: str,
    current_user: dict = Depends(get_current_admin)
):
    """Delete a destination (Admin only)"""
    deleted = await delete_destination(destination_id)
    
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Destination not found"
        )
    
    return None
