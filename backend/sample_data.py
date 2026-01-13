"""
Sample data script to populate the database with destinations
Run this script after starting the backend server
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime

# MongoDB connection
MONGODB_URL = "mongodb+srv://mardalaroopendra_db_user:XRfnmfr4KZOWGGMW@cluster0.4humrqc.mongodb.net/?appName=Cluster0"
DATABASE_NAME = "tripplanner"

# Sample destinations with real image URLs from Unsplash
SAMPLE_DESTINATIONS = [
    {
        "name": "Bali Paradise",
        "description": "Experience the tropical paradise of Bali with stunning beaches, ancient temples, and vibrant culture. Enjoy world-class surfing, yoga retreats, and delicious Indonesian cuisine.",
        "location": "Bali, Indonesia",
        "price": 1200.00,
        "duration": 7,
        "category": "beach",
        "images": [
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
            "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800",
            "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800",
            "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800"
        ],
        "itinerary": [
            {"day": 1, "title": "Arrival & Beach Sunset", "activities": ["Airport pickup", "Hotel check-in", "Seminyak beach sunset", "Welcome dinner"]},
            {"day": 2, "title": "Ubud Cultural Tour", "activities": ["Tegalalang Rice Terraces", "Monkey Forest", "Traditional dance show", "Local market shopping"]},
            {"day": 3, "title": "Water Sports & Temples", "activities": ["Tanah Lot Temple", "Surfing lessons", "Beach club relaxation", "Seafood dinner"]},
            {"day": 4, "title": "Island Hopping", "activities": ["Nusa Penida day trip", "Snorkeling", "Kelingking Beach", "Crystal Bay"]},
            {"day": 5, "title": "Wellness Day", "activities": ["Yoga session", "Spa treatment", "Healthy brunch", "Meditation class"]},
            {"day": 6, "title": "Adventure Day", "activities": ["Mount Batur sunrise trek", "Hot springs", "Coffee plantation", "Traditional massage"]},
            {"day": 7, "title": "Departure", "activities": ["Last minute shopping", "Beach relaxation", "Airport transfer", "Departure"]}
        ],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Swiss Alps Adventure",
        "description": "Discover the majestic Swiss Alps with breathtaking mountain views, charming villages, and world-class skiing. Perfect for adventure seekers and nature lovers.",
        "location": "Interlaken, Switzerland",
        "price": 2500.00,
        "duration": 10,
        "category": "mountain",
        "images": [
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
            "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800",
            "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800"
        ],
        "itinerary": [
            {"day": 1, "title": "Arrival in Zurich", "activities": ["Airport pickup", "City tour", "Lake Zurich walk", "Swiss dinner"]},
            {"day": 2, "title": "Interlaken Exploration", "activities": ["Train to Interlaken", "Paragliding", "Lake Thun cruise", "Mountain view dinner"]},
            {"day": 3, "title": "Jungfraujoch - Top of Europe", "activities": ["Train to Jungfraujoch", "Ice Palace", "Sphinx Observatory", "Snow activities"]},
            {"day": 4, "title": "Grindelwald Adventure", "activities": ["First Cliff Walk", "Mountain cart ride", "Alpine hiking", "Swiss fondue"]},
            {"day": 5, "title": "Lauterbrunnen Valley", "activities": ["Waterfall tour", "Trümmelbach Falls", "Cable car rides", "Village exploration"]},
            {"day": 6, "title": "Skiing Day", "activities": ["Ski lessons", "Mountain slopes", "Lunch at altitude", "Après-ski"]},
            {"day": 7, "title": "Lucerne Day Trip", "activities": ["Chapel Bridge", "Lion Monument", "Lake cruise", "Old town shopping"]},
            {"day": 8, "title": "Glacier Experience", "activities": ["Glacier 3000", "Peak Walk", "Snow bus ride", "Alpine restaurant"]},
            {"day": 9, "title": "Relaxation Day", "activities": ["Spa & wellness", "Scenic walks", "Photography", "Farewell dinner"]},
            {"day": 10, "title": "Departure", "activities": ["Last minute shopping", "Train to Zurich", "Airport transfer", "Departure"]}
        ],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Tokyo Modern Metropolis",
        "description": "Immerse yourself in the vibrant culture of Tokyo, where ancient traditions meet cutting-edge technology. Explore temples, enjoy world-class cuisine, and experience the energy of this amazing city.",
        "location": "Tokyo, Japan",
        "price": 1800.00,
        "duration": 8,
        "category": "city",
        "images": [
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
            "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=800",
            "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800",
            "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800"
        ],
        "itinerary": [
            {"day": 1, "title": "Arrival & Shibuya", "activities": ["Airport pickup", "Hotel check-in", "Shibuya Crossing", "Ramen dinner"]},
            {"day": 2, "title": "Traditional Tokyo", "activities": ["Senso-ji Temple", "Asakusa district", "Tokyo Skytree", "Traditional tea ceremony"]},
            {"day": 3, "title": "Modern Tokyo", "activities": ["Akihabara electronics", "TeamLab Borderless", "Odaiba", "Robot restaurant"]},
            {"day": 4, "title": "Mount Fuji Day Trip", "activities": ["Fuji Five Lakes", "Hakone", "Hot springs", "Lake cruise"]},
            {"day": 5, "title": "Food & Culture", "activities": ["Tsukiji Outer Market", "Sushi making class", "Harajuku fashion", "Meiji Shrine"]},
            {"day": 6, "title": "Day Trip to Nikko", "activities": ["Toshogu Shrine", "Lake Chuzenji", "Kegon Falls", "Traditional lunch"]},
            {"day": 7, "title": "Shopping & Entertainment", "activities": ["Ginza shopping", "Imperial Palace", "Roppongi nightlife", "Karaoke"]},
            {"day": 8, "title": "Departure", "activities": ["Last minute shopping", "Souvenir hunting", "Airport transfer", "Departure"]}
        ],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Machu Picchu Historical Journey",
        "description": "Embark on a journey through time to the ancient Incan citadel of Machu Picchu. Experience the rich history, stunning landscapes, and vibrant culture of Peru.",
        "location": "Cusco, Peru",
        "price": 1600.00,
        "duration": 9,
        "category": "historical",
        "images": [
            "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800",
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800",
            "https://images.unsplash.com/photo-1531065208531-4036c0dba3ca?w=800",
            "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=800"
        ],
        "itinerary": [
            {"day": 1, "title": "Arrival in Lima", "activities": ["Airport pickup", "City tour", "Miraflores district", "Peruvian dinner"]},
            {"day": 2, "title": "Cusco Acclimatization", "activities": ["Flight to Cusco", "Plaza de Armas", "San Blas neighborhood", "Coca tea"]},
            {"day": 3, "title": "Sacred Valley", "activities": ["Pisac ruins", "Local market", "Ollantaytambo", "Traditional lunch"]},
            {"day": 4, "title": "Machu Picchu Day 1", "activities": ["Train to Aguas Calientes", "Town exploration", "Hot springs", "Early rest"]},
            {"day": 5, "title": "Machu Picchu Exploration", "activities": ["Sunrise at Machu Picchu", "Guided tour", "Huayna Picchu hike", "Return to Cusco"]},
            {"day": 6, "title": "Cusco Historical Sites", "activities": ["Sacsayhuaman", "Qenqo", "Puka Pukara", "Tambomachay"]},
            {"day": 7, "title": "Rainbow Mountain Trek", "activities": ["Early morning departure", "Vinicunca hike", "Scenic views", "Return journey"]},
            {"day": 8, "title": "Cultural Immersion", "activities": ["Cooking class", "Textile workshop", "Local market", "Farewell dinner"]},
            {"day": 9, "title": "Departure", "activities": ["Flight to Lima", "Last minute shopping", "Airport transfer", "Departure"]}
        ],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Amazon Rainforest Expedition",
        "description": "Explore the world's largest tropical rainforest and discover incredible biodiversity. Experience wildlife, indigenous cultures, and the raw beauty of the Amazon.",
        "location": "Manaus, Brazil",
        "price": 1400.00,
        "duration": 6,
        "category": "forest",
        "images": [
            "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800",
            "https://images.unsplash.com/photo-1587463272361-c2c4f8d86d43?w=800",
            "https://images.unsplash.com/photo-1601306353729-b3e8e8c8f0e1?w=800",
            "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800"
        ],
        "itinerary": [
            {"day": 1, "title": "Arrival in Manaus", "activities": ["Airport pickup", "City tour", "Amazon Theatre", "Meeting of Waters"]},
            {"day": 2, "title": "Jungle Lodge Transfer", "activities": ["Boat journey", "Wildlife spotting", "Lodge arrival", "Night walk"]},
            {"day": 3, "title": "Rainforest Exploration", "activities": ["Canopy walk", "Piranha fishing", "Jungle trek", "Indigenous village visit"]},
            {"day": 4, "title": "River Adventure", "activities": ["Canoe expedition", "Pink dolphin watching", "Swimming", "Sunset cruise"]},
            {"day": 5, "title": "Wildlife & Culture", "activities": ["Bird watching", "Medicinal plants tour", "Survival skills", "Traditional dinner"]},
            {"day": 6, "title": "Return & Departure", "activities": ["Morning wildlife watch", "Return to Manaus", "Airport transfer", "Departure"]}
        ],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Santorini Greek Island Escape",
        "description": "Experience the stunning beauty of Santorini with its iconic white-washed buildings, blue-domed churches, and spectacular sunsets. Enjoy Greek cuisine, wine tasting, and crystal-clear waters.",
        "location": "Santorini, Greece",
        "price": 1500.00,
        "duration": 7,
        "category": "beach",
        "images": [
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
            "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
            "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=800"
        ],
        "itinerary": [
            {"day": 1, "title": "Arrival & Fira", "activities": ["Airport pickup", "Hotel check-in", "Fira exploration", "Sunset viewing"]},
            {"day": 2, "title": "Oia Village", "activities": ["Oia walking tour", "Art galleries", "Castle ruins", "Famous sunset"]},
            {"day": 3, "title": "Beach Day", "activities": ["Red Beach", "Black sand beaches", "Swimming", "Beachside taverna"]},
            {"day": 4, "title": "Wine & Culture", "activities": ["Winery tours", "Wine tasting", "Ancient Thera", "Traditional lunch"]},
            {"day": 5, "title": "Volcano & Hot Springs", "activities": ["Boat to volcano", "Crater hike", "Hot springs swim", "Sunset cruise"]},
            {"day": 6, "title": "Relaxation & Shopping", "activities": ["Spa treatment", "Shopping in Fira", "Cooking class", "Farewell dinner"]},
            {"day": 7, "title": "Departure", "activities": ["Morning swim", "Last photos", "Airport transfer", "Departure"]}
        ],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]


async def populate_database():
    """Populate database with sample destinations"""
    client = AsyncIOMotorClient(MONGODB_URL)
    db = client[DATABASE_NAME]
    
    print("🌍 Starting database population...")
    
    # Clear existing destinations
    await db.destinations.delete_many({})
    print("✅ Cleared existing destinations")
    
    # Insert sample destinations
    result = await db.destinations.insert_many(SAMPLE_DESTINATIONS)
    print(f"✅ Inserted {len(result.inserted_ids)} destinations")
    
    # Create admin user if not exists
    admin_exists = await db.users.find_one({"email": "admin@tripplanner.com"})
    
    if not admin_exists:
        import bcrypt
        
        # Hash password using bcrypt
        salt = bcrypt.gensalt()
        hashed_password = bcrypt.hashpw("admin123".encode('utf-8'), salt).decode('utf-8')
        
        admin_user = {
            "email": "admin@tripplanner.com",
            "password": hashed_password,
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
    
    # Create sample regular user
    user_exists = await db.users.find_one({"email": "user@tripplanner.com"})
    
    if not user_exists:
        import bcrypt
        
        # Hash password using bcrypt
        salt = bcrypt.gensalt()
        hashed_password = bcrypt.hashpw("user123".encode('utf-8'), salt).decode('utf-8')
        
        regular_user = {
            "email": "user@tripplanner.com",
            "password": hashed_password,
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
    print("\n🎉 Database population complete!")
    print("\n📝 Test Credentials:")
    print("   Admin: admin@tripplanner.com / admin123")
    print("   User:  user@tripplanner.com / user123")


if __name__ == "__main__":
    asyncio.run(populate_database())
