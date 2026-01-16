import express from "express";
import cors from "cors";
import db from "./Model/db.js";
import dotenv from "dotenv";
import productRoutes from "./Routes/ProductRoutes.js";
import categoryRoutes from "./Routes/CategoryRoutes.js";
import inquiryRoutes from "./Routes/InquiryRoutes.js";
import adminRoutes from "./Routes/AdminRoutes.js";
import userRoutes from "./Routes/UserRoutes.js";
import orderRoutes from "./Routes/OrderRoutes.js";
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));

dotenv.config();


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use('/api/products', productRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api', orderRoutes);

app.listen(port, () => {
    try{
        db.connect();
         console.log("Connected to the database successfully ✅");
        console.log(`Server is running on port ${port} 🚀`);
    }catch (error) {
        console.error("Error connecting to the database ❌:", error);
    }
})

