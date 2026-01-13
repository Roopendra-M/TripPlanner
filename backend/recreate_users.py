"""
Script to recreate admin user with new bcrypt hashing
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import bcrypt

# MongoDB connection
MONGODB_URL = "mongodb+srv://mardalaroopendra_db_user:XRfnmfr4KZOWGGMW@cluster0.4humrqc.mongodb.net/?appName=Cluster0"
DATABASE_NAME = "tripplanner"


async def recreate_users():
    """Delete old users and create new ones with bcrypt"""
    client = AsyncIOMotorClient(MONGODB_URL)
    db = client[DATABASE_NAME]
    
    print("🔄 Recreating users with new password hashing...")
    
    # Delete existing users
    await db.users.delete_many({})
    print("✅ Deleted old users")
    
    # Create admin user with bcrypt
    salt = bcrypt.gensalt()
    admin_password = bcrypt.hashpw("admin123".encode('utf-8'), salt).decode('utf-8')
    
    admin_user = {
        "email": "admin@tripplanner.com",
        "password": admin_password,
        "full_name": "Admin User",
        "role": "admin",
        "phone": "+1234567890",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    await db.users.insert_one(admin_user)
    print("✅ Created admin user with bcrypt hash")
    
    # Create regular user with bcrypt
    salt = bcrypt.gensalt()
    user_password = bcrypt.hashpw("user123".encode('utf-8'), salt).decode('utf-8')
    
    regular_user = {
        "email": "user@tripplanner.com",
        "password": user_password,
        "full_name": "John Doe",
        "role": "user",
        "phone": "+1987654321",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    await db.users.insert_one(regular_user)
    print("✅ Created regular user with bcrypt hash")
    
    client.close()
    print("\n🎉 Users recreated successfully!")
    print("\n📝 Credentials:")
    print("   Admin: admin@tripplanner.com / admin123")
    print("   User:  user@tripplanner.com / user123")


if __name__ == "__main__":
    asyncio.run(recreate_users())
