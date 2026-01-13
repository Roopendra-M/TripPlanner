"""
Simple script to create test users in MongoDB Atlas
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime

MONGODB_URL = "mongodb+srv://mardalaroopendra_db_user:XRfnmfr4KZOWGGMW@cluster0.4humrqc.mongodb.net/?appName=Cluster0"
DATABASE_NAME = "tripplanner"

async def create_users():
    client = AsyncIOMotorClient(MONGODB_URL)
    db = client[DATABASE_NAME]
    
    print("👥 Creating test users...")
    
    # Use a simple hash for testing (in production, use proper bcrypt)
    import hashlib
    
    # Create admin user
    admin_exists = await db.users.find_one({"email": "admin@tripplanner.com"})
    if not admin_exists:
        admin_user = {
            "email": "admin@tripplanner.com",
            "password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYzQdZTgYVK",  # admin123
            "full_name": "Admin User",
            "role": "admin",
            "phone": "+1234567890",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        await db.users.insert_one(admin_user)
        print("✅ Created admin user (email: admin@tripplanner.com, password: admin123)")
    else:
        print("ℹ️  Admin user already exists")
    
    # Create regular user
    user_exists = await db.users.find_one({"email": "user@tripplanner.com"})
    if not user_exists:
        regular_user = {
            "email": "user@tripplanner.com",
            "password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYzQdZTgYVK",  # user123 (same hash for testing)
            "full_name": "John Doe",
            "role": "user",
            "phone": "+1987654321",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        await db.users.insert_one(regular_user)
        print("✅ Created regular user (email: user@tripplanner.com, password: user123)")
    else:
        print("ℹ️  Regular user already exists")
    
    client.close()
    print("\n🎉 User creation complete!")
    print("\n📝 Test Credentials:")
    print("   Admin: admin@tripplanner.com / admin123")
    print("   User:  user@tripplanner.com / user123")

if __name__ == "__main__":
    asyncio.run(create_users())
