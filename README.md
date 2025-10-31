# Farmer Marketplace App 🌾

A comprehensive mobile application connecting farmers with customers. Farmers can sell their produce and rent out farm equipment, while customers can buy fresh products and rent tools.

## Features

### For Farmers 🚜
- Separate farmer registration and login
- Add and manage products (fruits, vegetables, grains, dairy)
- List tools for rent (tractors, ploughs, spray machines, threshers, etc.)
- View and manage inventory
- Track orders

### For Customers 🛒
- Separate customer registration and login
- Browse and buy fresh produce
- Rent farm tools
- Shopping cart functionality
- Order tracking
- Delivery address management

## Tech Stack

### Frontend (Mobile App)
- React Native with Expo
- React Navigation for routing
- Axios for API calls
- AsyncStorage for local data

### Backend (API Server)
- Node.js with Express
- MongoDB for database
- JWT for authentication
- Bcrypt for password hashing

## Project Structure

```
farm/
├── backend/                 # Backend server
│   ├── models/             # MongoDB models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Tool.js
│   │   └── Order.js
│   ├── routes/             # API routes
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   ├── tool.routes.js
│   │   └── order.routes.js
│   ├── middleware/         # Auth middleware
│   │   └── auth.js
│   ├── server.js          # Server entry point
│   ├── package.json
│   └── .env               # Environment variables
│
├── src/                   # React Native app
│   ├── screens/          # App screens
│   │   ├── WelcomeScreen.js
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── farmer/       # Farmer screens
│   │   │   ├── FarmerHomeScreen.js
│   │   │   ├── AddProductScreen.js
│   │   │   └── ...
│   │   └── customer/     # Customer screens
│   │       ├── CustomerHomeScreen.js
│   │       └── ...
│   ├── services/         # API services
│   │   └── api.js
│   └── utils/           # Utility functions
│       └── storage.js
│
├── App.js               # Main app component
└── package.json         # Frontend dependencies
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Expo CLI (`npm install -g expo-cli`)
- A phone with Expo Go app OR an emulator

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Open `backend/.env` and add your MongoDB URI:
```
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=your_secret_key_here
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Install frontend dependencies (from the root `farm/` folder):
```bash
npm install
```

2. Update API URL:
- Open `src/services/api.js`
- If testing on a physical device, change `localhost` to your computer's IP address:
```javascript
const API_URL = 'http://YOUR_COMPUTER_IP:5000/api';
```

3. Start the Expo app:
```bash
npm start
```

4. Scan the QR code with Expo Go app (on your phone) or press `a` for Android emulator / `i` for iOS simulator

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user (farmer/customer)
- `POST /api/auth/login` - Login user

### Products (Farmer)
- `GET /api/products` - Get all products
- `GET /api/products/farmer` - Get farmer's products
- `POST /api/products` - Add new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Tools (Farmer)
- `GET /api/tools` - Get all tools
- `GET /api/tools/farmer` - Get farmer's tools
- `POST /api/tools` - Add new tool
- `PUT /api/tools/:id` - Update tool
- `DELETE /api/tools/:id` - Delete tool

### Orders (Customer)
- `POST /api/orders` - Create new order
- `GET /api/orders/customer` - Get customer's orders
- `GET /api/orders/:id` - Get order details

## Database Models

### User
- name, email, password, phone, role (farmer/customer)
- Farmer: farmLocation, farmSize
- Customer: address (street, city, state, pincode)

### Product
- name, category, description, price, unit, quantity
- images, farmer (ref), farmerName, farmLocation
- isAvailable, createdAt

### Tool
- name, type, description, rentalPrice (hourly/daily/weekly)
- condition, images, farmer (ref), farmerName, location
- isAvailable, specifications, createdAt

### Order
- customer (ref), orderType (product/tool_rental)
- items, totalAmount, status, deliveryAddress
- paymentStatus, createdAt

## User Roles

### Farmer
- Can add/edit/delete products
- Can add/edit/delete tools for rent
- Can view orders for their products/tools
- Green-themed dashboard

### Customer
- Can browse products and tools
- Can add items to cart
- Can place orders
- Can track order status
- Blue-themed dashboard

## Next Steps / TODO

- [ ] Add image upload functionality
- [ ] Implement shopping cart
- [ ] Add payment gateway integration
- [ ] Build order management system
- [ ] Add search and filter functionality
- [ ] Implement ratings and reviews
- [ ] Add real-time notifications
- [ ] Build admin panel
- [ ] Add geolocation for nearby farmers
- [ ] Implement chat between farmers and customers

## Contributing

This is a hackathon project. Feel free to contribute or suggest improvements!

## License

MIT License
