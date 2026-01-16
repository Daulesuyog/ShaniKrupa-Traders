import db from "../Model/db.js";

export const addToCart = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { product_id, quantity = 1 } = req.body;

    if (!product_id) {
      return res.status(400).json({ message: "Product ID is required" });
    } 

    const existing = await db.query(
      "select * from cart_items where user_id = $1 and product_id = $2",[user_id, product_id]
    );

    if (existing.rows.length > 0) {
      await db.query(
        "update cart_items set quantity = quantity + $1, updated_at = NOW() where user_id = $2 and product_id = $3",
        [quantity, user_id, product_id]
      );
    } else {
      await db.query(
        "insert into cart_items (user_id, product_id, quantity, created_at, updated_at) values ($1, $2, $3, NOW(), NOW())",
        [user_id, product_id, quantity]
      );
    }

    res.status(200).json({ message: "Product added to cart successfully" });
  } catch (error) {
    console.error("Add to Cart Error:", error);
    res.status(500).json({ message: "Failed to add to cart", error: error.message });
  }
};


export const getCart = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await db.query(
      `select c.id, c.product_id, c.quantity, p.name, p.price FROM cart_items c 
      join products p ON c.product_id = p.id WHERE c.user_id = $1 ORDER BY c.created_at DESC`, [user_id]
    );

    res.status(200).json({
      message: "Cart fetched successfully",
      cart: result.rows
    });
  } catch (error) {
    console.error("Get Cart Error:", error);
    res.status(500).json({ message: "Failed to fetch cart", error: error.message });
  }
};

export const updateCartItem = async (req, res) => {
    try {
        const {id} = req.params;
        const { quantity} = req.body;

  await db.query(
  `update cart_items set quantity = $1, updated_at = NOW() where id = $2`,[quantity, id]
);
            return res.status(200).json({message: "Updated Succesfully", cart: result.rows
            });
    }catch(error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}
 export const deleteCartItem = async(req, res) =>{
    try {
        const {id} = req.params;

        const result = await db.query(
            `delete from cart_items where id = $1`, [id]);

            return res.status(200).json({
                message: "Deleted successfully"
            });
    }catch(error){
        res.status(500).json({
        message: "Internal server error",
        error:error.message});
    }
 } 

export const placeOrder = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { customer_name, email, phone, address, city, state, pincode } = req.body;

    const cartResult = await db.query(
      `select c.product_id, c.quantity, p.price, p.name from cart_items c
       join products p ON c.product_id = p.id where c.user_id = $1`,[user_id]
    );

    const cartItems = cartResult.rows;

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const total_amount = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

const order_number = `ORD-${Date.now()}`;

const orderResult = await db.query(
  `insert into orders 
   (user_id, order_number, customer_name, email, phone, address, city, state, pincode, total_amount, status)
  values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'pending')
   RETURNING id, order_number`,
  [
    user_id, order_number,customer_name,email,phone,address,city,state,pincode, total_amount]
);

   const order_id = orderResult.rows[0].id;
    for (const item of cartItems) {
      await db.query(`insert into order_items 
         (order_id, product_id, product_name, quantity, price, subtotal)
         values($1, $2, $3, $4, $5, $6)`,
        [order_id, item.product_id, item.name, item.quantity, item.price, item.price * item.quantity]
      );
    }


    await db.query("delete from cart_items where user_id = $1", [user_id]);

    res.status(201).json({
      message: "Order placed successfully",
      order_id,
      order_num
    });
  } catch (error) {
    console.error("Place Order Error:", error);
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

export const getUserOrder = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await db.query(
      `select id, order_number, total_amount,status,order_date from orders where user_id = $1
       order by order_date DESC`, [user_id]
    );

    res.status(200).json({ orders: result.rows });
  } catch (error) {
    console.error("Get Orders Error:", error.message);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

export const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;
    const orderResult = await db.query(
      `select * from orders where id = $1 and user_id = $2`,
      [id, user_id]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    const itemsResult = await db.query(
      `select * from order_items where order_id = $1`,
      [id]
    );

    res.status(200).json({
      order: orderResult.rows[0],
      items: itemsResult.rows
    });
  } catch (error) {
    console.error("Get Order Details Error:", error);
    res.status(500).json({ message: "Failed to fetch order details" });
  }
};
