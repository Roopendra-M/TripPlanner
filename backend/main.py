from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.connection import connect_to_mongo, close_mongo_connection
from routers import auth, destinations, bookings, reviews, admin
# from routes import wishlist  # TODO: Fix wishlist routes

# Create FastAPI app
app = FastAPI(
    title="Smart Trip Planner API",
    description="Production-ready travel booking platform with role-based access",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Startup event
@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()


# Shutdown event
@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()


# Include routers
app.include_router(auth.router)
app.include_router(destinations.router)
app.include_router(bookings.router)
app.include_router(reviews.router)
app.include_router(admin.router)
# app.include_router(wishlist.router)  # TODO: Fix wishlist routes




# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Welcome to Smart Trip Planner API",
        "version": "1.0.0",
        "docs": "/docs"
    }


# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy"}
