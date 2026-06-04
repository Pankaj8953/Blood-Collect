const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

<<<<<<< HEAD
// Uploaded Images
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

=======
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d
// Frontend
app.use(
 express.static(
  path.join(__dirname,"../frontend")
 )
);

// API Routes
app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/users",require("./routes/userRoutes"));
app.use("/api/donors",require("./routes/donorRoutes"));
app.use("/api/emergency",require("./routes/emergencyRoutes"));
app.use("/api/contact",require("./routes/contactRoutes"));
app.use("/api/admin",require("./routes/adminRoutes"));

<<<<<<< HEAD
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

=======
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d
// Home Page
console.log(
 path.join(__dirname,'../frontend/index.html')
);

app.get("/",(req,res)=>{
 res.sendFile(
  path.join(
   __dirname,
   "../frontend/index.html"
  )
 );
});

// API Check
app.get("/api",(req,res)=>{
 res.json({
  success:true,
  message:"Blood Connect API Running"
 });
});

const PORT=process.env.PORT||5000;

app.listen(PORT,()=>{
 console.log(`Server Running ${PORT}`);
});