"""
Quick test script to verify MongoDB Atlas connection
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

MONGODB_URL = "mongodb+srv://mardalaroopendra_db_user:XRfnmfr4KZOWGGMW@cluster0.4humrqc.mongodb.net/?appName=Cluster0"

async def test_connection():
    print("🔍 Testing MongoDB Atlas connection...")
    try:
        client = AsyncIOMotorClient(MONGODB_URL, serverSelectionTimeoutMS=5000)
        # The ismaster command is cheap and does not require auth.
        await client.admin.command('ping')
        print("✅ Successfully connected to MongoDB Atlas!")
        print(f"📊 Database names: {await client.list_database_names()}")
        client.close()
        return True
    except Exception as e:
        print(f"❌ Connection failed: {e}")
        return False

if __name__ == "__main__":
    asyncio.run(test_connection())
