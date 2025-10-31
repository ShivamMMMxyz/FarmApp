# Quick Start Guide for Farmer Marketplace App

## 🚀 Quick Setup (5 minutes)

### Step 1: Backend Setup
```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Edit .env file and add your MongoDB URI
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/farmdb
# or for local MongoDB:
# MONGO_URI=mongodb://localhost:27017/farmdb

# Start the server
npm run dev
```

The backend will start on `http://localhost:5000`

### Step 2: Frontend Setup (In a new terminal)
```bash
# Go back to farm folder
cd ..

# Install remaining dependencies
npm install @react-native-picker/picker

# Update API URL for physical device testing
# Open src/services/api.js
# Change: const API_URL = 'http://YOUR_COMPUTER_IP:5000/api';
# To use your computer's IP address (find it with ipconfig on Windows)

# Start Expo
npm start
```

### Step 3: Test the App
1. Scan QR code with Expo Go app on your phone
2. Or press 'a' for Android emulator / 'i' for iOS simulator

## 📱 Testing User Flows

### Test Farmer Flow:
1. On Welcome screen, tap "Register as Farmer"
2. Fill in: Name, Email, Password, Phone, Farm Location, Farm Size
3. After registration, you'll see Farmer Dashboard
4. Tap "Add New Product" to list produce
5. Fill in product details and submit

### Test Customer Flow:
1. On Welcome screen, tap "Register as Customer"
2. Fill in: Name, Email, Password, Phone (optional address)
3. After registration, you'll see Customer Dashboard
4. Tap "Browse Products" to see available products
5. Tap "Rent Tools" to see available equipment

## 🔑 Important Notes

### MongoDB Setup:
**Option 1: MongoDB Atlas (Cloud - Recommended for hackathon)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster (free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Paste in `backend/.env` file

**Option 2: Local MongoDB**
1. Install MongoDB locally
2. Use: `MONGO_URI=mongodb://localhost:27017/farmdb`

### Finding Your Computer's IP (for physical device testing):
**Windows:**
```bash
ipconfig
# Look for "IPv4 Address" under your active network
# Example: 192.168.1.100
```

**Mac/Linux:**
```bash
ifconfig
# Look for "inet" under your active network
```

Then update in `src/services/api.js`:
```javascript
const API_URL = 'http://192.168.1.100:5000/api'; // Use your IP
```

## ✅ Verification Checklist

- [ ] Backend server running on port 5000
- [ ] MongoDB connected (check console for "✅ MongoDB Connected Successfully")
- [ ] Expo app running
- [ ] Can see Welcome screen on device/emulator
- [ ] Can register as Farmer
- [ ] Can register as Customer
- [ ] Can login with created accounts

## 🎯 Demo Script for Judges

### Farmer Demo:
1. "As a farmer, I can register and create my account"
2. "I can add my produce like tomatoes, rice, wheat"
3. "I can list my farm equipment like tractors for rent"
4. "I can set rental prices - hourly, daily, or weekly"

### Customer Demo:
1. "As a customer, I have a separate registration"
2. "I can browse all available fresh produce from farmers"
3. "I can see farm tools available for rent"
4. "I can add items to cart and place orders"

## 🐛 Common Issues

**Issue: "Network Error" when testing**
- Make sure backend is running
- Check if API_URL has correct IP address
- Ensure phone and computer are on same WiFi network

**Issue: "MongoDB connection failed"**
- Verify MONGO_URI in .env file
- Check MongoDB Atlas IP whitelist (allow all: 0.0.0.0/0)
- Verify password in connection string

**Issue: Expo app won't start**
- Try: `npm install` again
- Clear cache: `expo start -c`
- Restart: Close terminal and start again

## 📞 API Testing

You can test APIs with Postman or curl:

```bash
# Register Farmer
POST http://localhost:5000/api/auth/register
{
  "name": "John Farmer",
  "email": "john@farm.com",
  "password": "password123",
  "phone": "1234567890",
  "role": "farmer",
  "farmLocation": "Punjab, India",
  "farmSize": "10 acres"
}

# Login
POST http://localhost:5000/api/auth/login
{
  "email": "john@farm.com",
  "password": "password123"
}
```

## 🎨 Customization Ideas

- Change color scheme in screen files
- Add your logo in Welcome screen
- Modify categories for products
- Add more tool types
- Customize form fields

## 📚 Next Features to Add

Priority for hackathon finals:
1. ✅ Basic auth (Done)
2. ✅ Separate interfaces (Done)
3. ✅ Product listing (Done)
4. ✅ Tool rental listing (Done)
5. 🔄 Shopping cart (Next)
6. 🔄 Image upload (Next)
7. 🔄 Order placement (Next)

Good luck with your hackathon! 🚀
