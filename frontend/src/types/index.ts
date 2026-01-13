export interface User {
    _id: string;
    email: string;
    full_name: string;
    role: 'user' | 'admin';
    phone?: string;
    avatar?: string;
    created_at: string;
}

export interface Destination {
    _id: string;
    name: string;
    description: string;
    location: string;
    price: number;
    duration: number;
    images: string[];
    category: 'beach' | 'mountain' | 'city' | 'historical' | 'forest';
    itinerary: ItineraryDay[];
    rating?: number;
    created_at: string;
    updated_at: string;
}


export interface ItineraryDay {
    day: number;
    title: string;
    activities: string[];
}

export interface Booking {
    _id: string;
    user_id: string;
    destination_id: string;
    booking_date: string;
    travel_date: string;
    travelers: number;
    total_price: number;
    status: 'pending' | 'confirmed' | 'cancelled';
    payment_status: 'pending' | 'completed';
    created_at: string;
}

export interface Review {
    _id: string;
    user_id: string;
    destination_id: string;
    rating: number;
    comment: string;
    created_at: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    full_name: string;
    role: 'user' | 'admin';
    phone?: string;
}

export interface AuthResponse {
    access_token: string;
    token_type: string;
    user: User;
}
