const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Car = require('./models/Car');

dotenv.config();

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@carrent.com',
    password: 'admin123',
    phone: '+1234567890',
    role: 'admin',
    address: {
      street: '123 Admin St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    }
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '+1234567891',
    role: 'user',
    address: {
      street: '456 User Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'USA'
    },
    drivingLicense: {
      number: 'DL123456789',
      expiryDate: new Date('2025-12-31')
    }
  }
];

const sampleCars = [
  {
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    category: 'Mid-size',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 45,
    features: ['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'Backup Camera'],
    description: 'Reliable and comfortable mid-size sedan perfect for business trips and family outings.',
    location: 'New York, NY',
    licensePlate: 'NY1234',
    mileage: 15000,
    condition: 'Excellent'
  },
  {
    make: 'Honda',
    model: 'Civic',
    year: 2022,
    category: 'Compact',
    transmission: 'Manual',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 35,
    features: ['Air Conditioning', 'Bluetooth', 'USB Ports'],
    description: 'Fuel-efficient compact car ideal for city driving and short trips.',
    location: 'Los Angeles, CA',
    licensePlate: 'CA5678',
    mileage: 25000,
    condition: 'Good'
  },
  {
    make: 'BMW',
    model: 'X5',
    year: 2023,
    category: 'SUV',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 7,
    pricePerDay: 85,
    features: ['Air Conditioning', 'GPS Navigation', 'Leather Seats', 'Sunroof', 'Premium Audio'],
    description: 'Luxury SUV with premium features and spacious interior for family adventures.',
    location: 'Miami, FL',
    licensePlate: 'FL9012',
    mileage: 8000,
    condition: 'Excellent'
  },
  {
    make: 'Nissan',
    model: 'Sentra',
    year: 2021,
    category: 'Economy',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 30,
    features: ['Air Conditioning', 'Bluetooth'],
    description: 'Budget-friendly economy car perfect for daily commuting and short trips.',
    location: 'Chicago, IL',
    licensePlate: 'IL3456',
    mileage: 35000,
    condition: 'Good'
  },
  {
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    category: 'Luxury',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 95,
    features: ['Air Conditioning', 'GPS Navigation', 'Leather Seats', 'Premium Audio', 'Heated Seats'],
    description: 'Premium luxury sedan with advanced features and exceptional comfort.',
    location: 'San Francisco, CA',
    licensePlate: 'CA7890',
    mileage: 5000,
    condition: 'Excellent'
  },
  {
    make: 'Ford',
    model: 'Escape',
    year: 2022,
    category: 'SUV',
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    seats: 5,
    pricePerDay: 55,
    features: ['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'All-Wheel Drive'],
    description: 'Eco-friendly hybrid SUV with excellent fuel economy and modern features.',
    location: 'Seattle, WA',
    licensePlate: 'WA2468',
    mileage: 20000,
    condition: 'Good'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car-rental', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Car.deleteMany({});
    console.log('Cleared existing data');

    // Seed users
    await User.create(sampleUsers);
    console.log('Sample users created');

    // Seed cars
    await Car.create(sampleCars);
    console.log('Sample cars created');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
