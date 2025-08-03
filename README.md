# CarRent Pro - MERN Stack Car Rental System

A comprehensive car rental management system built with the MERN stack (MongoDB, Express.js, React, Node.js). This application provides a complete solution for car rental businesses with user authentication, car inventory management, booking system, and admin panel.

## Features

### User Features
- **User Registration & Authentication** - Secure JWT-based authentication
- **Car Browsing & Search** - Browse available cars with advanced filtering
- **Booking Management** - Create, view, and manage car bookings
- **Profile Management** - Update personal information and preferences
- **Review System** - Rate and review completed rentals

### Admin Features
- **Dashboard** - Overview of business metrics and statistics
- **Car Management** - Add, edit, and delete cars from inventory
- **Booking Management** - View and manage all bookings
- **User Management** - Manage user accounts and permissions
- **Analytics** - Business insights and reporting

### Technical Features
- **Responsive Design** - Mobile-friendly interface
- **Real-time Availability** - Check car availability for specific dates
- **Input Validation** - Comprehensive form validation
- **Error Handling** - Robust error handling and user feedback
- **Security** - Password hashing, JWT tokens, and protected routes

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React** - Frontend library
- **TypeScript** - Type safety
- **React Router** - Navigation
- **React Bootstrap** - UI components
- **Axios** - HTTP client
- **React Hook Form** - Form handling

## Project Structure

```
car-rental-system/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Car.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── cars.js
│   │   ├── bookings.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/
│   ├── server.js
│   ├── seeder.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   ├── services/
    │   ├── types/
    │   └── App.tsx
    └── .env
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the backend directory with:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/car-rental
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d
NODE_ENV=development
```

4. Seed the database with sample data:
```bash
node seeder.js
```

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the frontend directory with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Demo Accounts

After seeding the database, you can use these demo accounts:

### Admin Account
- **Email:** admin@carrent.com
- **Password:** admin123

### User Account
- **Email:** john@example.com
- **Password:** password123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Cars
- `GET /api/cars` - Get all cars (with filters)
- `GET /api/cars/:id` - Get single car
- `POST /api/cars/:id/availability` - Check availability
- `POST /api/cars` - Create car (Admin only)
- `PUT /api/cars/:id` - Update car (Admin only)
- `DELETE /api/cars/:id` - Delete car (Admin only)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings` - Get all bookings (Admin only)
- `GET /api/bookings/:id` - Get single booking
- `PUT /api/bookings/:id/status` - Update booking status (Admin only)
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `PUT /api/bookings/:id/review` - Add review

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `PUT /api/users/:id/toggle-status` - Toggle user status
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/dashboard/stats` - Get dashboard statistics

## Database Models

### User Model
```javascript
{
  name: String,
  email: String,
  password: String,
  phone: String,
  role: String, // 'user' or 'admin'
  isActive: Boolean,
  address: Object,
  dateOfBirth: Date,
  drivingLicense: Object
}
```

### Car Model
```javascript
{
  make: String,
  model: String,
  year: Number,
  category: String,
  transmission: String,
  fuelType: String,
  seats: Number,
  pricePerDay: Number,
  availability: Boolean,
  images: Array,
  features: Array,
  description: String,
  location: String,
  licensePlate: String,
  mileage: Number,
  condition: String
}
```

### Booking Model
```javascript
{
  user: ObjectId,
  car: ObjectId,
  startDate: Date,
  endDate: Date,
  totalDays: Number,
  totalAmount: Number,
  status: String,
  paymentStatus: String,
  paymentMethod: String,
  pickupLocation: String,
  dropoffLocation: String,
  driverInfo: Object,
  rating: Number,
  review: String
}
```

## Development Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `node seeder.js` - Seed database with sample data

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, email support@carrentpro.com or create an issue in the repository.

## Future Enhancements

- Payment gateway integration
- Email notifications
- SMS notifications
- Advanced reporting
- Mobile app development
- GPS tracking integration
- Multi-language support
- Advanced search filters
- Car comparison feature
- Loyalty program
