const { setServers } = require("node:dns/promises");
setServers(["1.1.1.1", "8.8.8.8"]);
const express = require('express');
const dotenv = require('dotenv');
const cookieParser=require('cookie-parser');
const connectDB = require('./config/db'); // 1. Import ฟังก์ชันเชื่อมต่อ Database

// Load env vars
dotenv.config({path:'./config/config.env'});

// Connect to database
connectDB(); // 2. สั่งรันฟังก์ชันเพื่อเชื่อมต่อ Database

// Route files
const hospitals = require('./routes/hospitals');

const app = express();

// Body parser (เอามาใส่ตรงนี้ครับ!)
app.use(express.json());

// Route files
app.use('/api/v1/hospitals', hospitals);

// Body parser
app.use(express.json());
app.use (cookieParser());

app.use('/api/v1/hospitals', hospitals);

const PORT = process.env.PORT || 5000;

// 3. เอาตัวแปร server มารับค่าเอาไว้
const server = app.listen(PORT, console.log('Server running in ', process.env.NODE_ENV, ' mode on port ', PORT));

// 4. Handle unhandled promise rejections (ดักจับ Error)
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    // Close server & exit process
    server.close(() => process.exit(1));
});
//Route files
const auth = require('./routes/auth');
app.use('/api/v1/hospitals',hospitals);
app.use('/api/v1/auth',auth);
