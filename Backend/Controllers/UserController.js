import db from "../Model/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
      if (!username || !email || !password) {
      return res.status(400).json({ message: "Username, email, and password are required"});
    }
    const existing = await db.query(
      "select id from users where email = $1 or username = $2",[email, username]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      `INSERT INTO users (username, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, username, email`,
      [username, email, hashpassword]
    );

    const user = result.rows[0];
    const token = jwt.sign({ id: user.id },process.env.SHANEKRUPA_SECRET,{ expiresIn: "27d" }
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error registering user",
      error: error.message
    });
  }
};


export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const result = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const user = result.rows[0];


    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }
    const token = jwt.sign(
      { id: user.id, role: "user" },
      process.env.SHANEKRUPA_SECRET,
      { expiresIn: "7d" }
    );
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error logging in user"
    });
  }
};

export const userProfile = async (req, res) => {
  try {
       const user_id = req.user.id;

        const result = await db.query(
          `select id, username, email from users where id = $1`,
          [user_id]
        );
        return res.status(200).json({
          user: result.rows[0]
        });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user profile",
      error: error.message
    });
  } 
}

export const updateProfile = async (rq, res) => {
  try {
    const user_id = req.user.id;

    const {username, email} = req.body;

    const result = await db.query(
      `update users set username = $1, email = $2 where id = $3 returning *`,
      [username, email, user_id]);
    return res.status(200).json({
      message: "Profile updated successfully",
      user: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });
  } 
}

export const getCartItemsByID = async(req, res) => {
  try {
      const {user_id} = req.params;

      const result = await db.query(
        `select * from cart_items where user_id = $1`,
        [user_id]);
      return res.status(200).json({
        message: "Cart items fetched successfully",
        cart_items: result.rows
      });
  }catch (error) {
    res.status(500).json({
      message: "Error fetching cart items",
      error: error.message
    });
  } 
} 

export const deleteUser = async (req, res) => {
  try {
    const {id} = req.params;

    const result = await db.query(
      `delete from users where id = $1 returning *`,
      [id]
    );
    return res.status(200).json({   
      message: "User deleted successfully",
      user: result.rows[0]
    });
  }catch (error) {
    res.status(500).json({
      message: "Error deleting user",
      error: error.message
    });
  }
}

export const getPublicProducts = async (req, res) => {
  try {
    const result = await db.query(`
   select * from products where is_active = true ORDER BY created_at DESC
    `);

    return res.status(200).json({
      products: result.rows
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching products"
    });
  }
};

