import db from "../Model/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 
import dotenv from "dotenv";


export const getAdminStats = async (req, res) =>{
    try {
        const productCountResult = await db.query(`select count(*) from products`);
        const inquiryCountResult = await db.query(`select count(*) from inquiries`);
        const categoryCountResult = await db.query(`select count(*) from categories`);   
        const users = await db.query(`select count(*) from users`);
        const orders = await db.query(`select count(*) from orders`);
        // const productCount = parseInt(productCountResult.rows[0].count, 10);
        // const inquiryCount = parseInt(inquiryCountResult.rows[0].count, 10);
        // const categoryCount = parseInt(categoryCountResult.rows[0].count, 10);      
        res.status(200).json({
            message: "Admin stats fetched successfully",
            productCount: productCountResult.rows[0].count,
            inquiryCount: inquiryCountResult.rows[0].count,
            categoryCount: categoryCountResult.rows[0].count,
            userCount: users.rows[0].count,
            orderCount: orders.rows[0].count,
            // productCount,
            // inquiryCount,
            // categoryCount
        });
    }catch (error) {
        res.status(500).json({
            message: "Error fetching admin stats",
            error: error.message
        });     
    }
}   

export const registerAdmin = async (req, res) => {
    try {
        const {username, email, password, full_name, role} = req.body;

        if(!username || ! email || !password) {
            return res.status(400).json({
                message: "Username, email, and password are required"
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);
        const result = await db.query(
            `insert into admin (username, email, password, full_name, role)values
            ($1, $2, $3, $4, $5) returning *`,
            [username, email, hashpassword, full_name || '', role || '']);

            return res.status(201).json({
                message: "Admin registered successfully",
                admin: result.rows[0]
            });
    }catch (error) {
        res.status(500).json({
            message: "Error registering admin",
            error: error.message
        })
    }
}

export const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
     if (!username || !password) {
      return res.status(400).json({
        success: false, message: "Username and password are required"});
    }

    const result = await db.query("select * from admin where username = $1",[username]);

    if (result.rows.length === 0) {
      return res.status(401).json({success: false,message: "Invalid username or password"
      });
    }

    const admin = result.rows[0];
   const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({success: false,message: "Invalid username or password"
      });
    }

    const token = jwt.sign({ id: admin.id, role: admin.role },process.env.SHANEKRUPA_SECRET,{ expiresIn: "27d" }
    );

    return res.status(200).json({success: true,message: "Admin logged in successfully",
      token,admin});
    } catch (error) {
    return res.status(500).json({success: false, message: "Error logging in admin",error: error.message
    });
  }
};

export const getAllUsers = async (req, res) => {
    try {
        const result = await db.query(
            `select id, username, email from users`);
        res.status(200).json({
            message: "Users fetched successfully",
            users: result.rows
        });
    }catch (error) {
        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        });
    }
}

export const getAllOrders = async (req, res) => {
    try {
        const result = await db.query(
            `select * from orders order by updated_at desc`
);
return res.status(200).json({
    message: "Orders fetched successfully",
    orders: result.rows
});
    }catch (error) {
        res.status(500).json({
            message: "Error fetching orders",
            error: error.message
        });
    }
}

export const getAllProducts = async (req, res) => {
    try {
        const result = await db.query(
            `select * from products order by created_at desc`
        );
        return res.status(200).json({
            message: "Products fetched successfully",
            products: result.rows
        });
    }catch (error) {
        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
}

export const getAllInquiries = async (req, res) => {
    try {
        const result = await db.query(
            `select * from inquiries order by created_at desc`
        );
        return res.status(200).json({
            message: "Inquiries fetched successfully",
            inquiries: result.rows
        });   
     }catch (error) {
        res.status(500).json({
            message: "Error fetching inquiries",
            error: error.message
        });
        }
    }

    export const getAllAdmin = async (req, res) => {
        try {
            const result = await db.query(
                `select id, username, email, full_name, role, created_at from admin order by created_at desc`
            );
            return res.status(200).json({
                message: "Admins fetched successfully",
                admins: result.rows
            });   
         }catch (error) {
            res.status(500).json({
                message: "Error fetching admins",
                error: error.message
            });
        }
    }

    export const deleteAdmin = async (req, res) => {
    try{
        const {id} = req.params;

        const result = await db.query(
            `delete from admin where id = $1 returning *`, [id]);

            return res.status(200).json({
                message: "Admin deleted successfully",
 });
    }catch (error) {        
        res.status(500).json({      
            message: "Error deleting admin",
            error: error.message
        });
    } 
    }