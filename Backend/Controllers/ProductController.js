import db from "../Model/db.js";

// export const getAllProducts = async (req, res) => {
//     try {
//         const result = await db.query(
//             `select p.id, p.name,p.description, p.price, p.stock_quantity,p.unit, p.brand,
//             c.name as category_name,(
//             select image_url from product_images 
//             where id = p.id and is_primary = true
//             limit 1
//             )  as image_url from products p left join categories c on p.category_id = c.id
//               where p.is_active = true order by p.created_at desc`);

//               res.status(200).json({message: "Products fetched Successfully", products: result.rows});
//     }catch (error) {
//         res.status(500).json({message: "Error fetching products", error: error.message});
// }
// };

export const getAllProducts = async (req, res) => {
  try {
    const { category } = req.query;

    let query = `
      SELECT 
        p.id,
        p.name,
        p.description,
        p.price,
        p.stock_quantity,
        p.unit,
        p.brand,
        p.category_id,
        c.name AS category_name,
        (
          SELECT image_url
          FROM product_images
          WHERE product_id = p.id
          AND is_primary = true
          LIMIT 1
        ) AS image_url
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = true
    `;

    const values = [];

    if (category) {
      query += ` AND p.category_id = $1`;
      values.push(Number(category));
    }

    query += ` ORDER BY p.created_at DESC`;

    const result = await db.query(query, values);

    res.status(200).json({ products: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching products" });
  }
};



 export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
      SELECT 
        p.id,
        p.name,
        p.description,
        p.price,
        p.stock_quantity,
        p.unit,
        p.brand,
        p.category_id,
        c.name AS category_name,
        (
          SELECT image_url
          FROM product_images
          WHERE product_id = p.id
          ORDER BY is_primary DESC, display_order ASC
          LIMIT 1
        ) AS image_url
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = $1 AND p.is_active = true
    `;

    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ product: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching product" });
  }
};

export const createProduct = async (req, res) => {
    try {
        const {name, description, price, stock_quantity, unit, brand, category_id, image_url, alt_text} = req.body;

        if(!name || !price) {
          return  res.status(400).json({message:
                "Name, Price and Category are required fields."
            });
        }
        
        const result = await db.query(
            `insert into products (name,description, price, stock_quantity, unit, brand, category_id) values 
        ($1,$2,$3,$4,$5,$6,$7) returning *`, 
        [name, description || '', price, stock_quantity || 0, unit || 'piece', brand || '', category_id]
        );

        if(image_url) {
            await db.query(
                `insert into product_images (product_id, image_url, is_primary, alt_text) values (
                $1, $2, true, $3) `, [result.rows[0].id, image_url, alt_text || '']
            )
        }
        res.status(201).json({message: "Product created Successfully", product: result.rows[0]});
    }catch (error){
        res.status(500).json({message: "Error creating product", error: error.message});
    }
}


//to delte id 112

export const updateProduct = async (req, res) => {
    try {
        const {id} = req.params;

        const result = await db.query(`
            update products set name = $1, description = $2, price = $3, category_id = $4, stock_quantity = $5, unit = $6, brand = $7, updated_at = now() where id = $8 returning *`,
            [req.body.name, req.body.description, req.body.price, req.body.category_id, req.body.stock_quantity, req.body.unit, req.body.brand, id]
            );

            if (result.rows.length === 0){
                return res.status(404).json({message:
                    "Product Not Found"
                })
            }
            res.status(200).json({
                message: "Product Successfully updated"
            })
    }catch (error){
        return res.status(500).json({
            message: "Error updating product", error: error.message
        })
    };
}

export const deleteProduct = async (req, res) => {
    try {
        const {id} = req.params;

        const result = await db.query(
            `delete from products where id = $1 returning *`, [id]
        );
        return res.status(200).json({
            message: "Product deleted successfully"
        });
    }catch (error) {
        return res.status(500).json({

            message: "Error deleting product", error: error.message
        });
    }
}

export const searchProduct = async (req, res) => {
  try {
    const { q } = req.query;

    const result = await db.query(
      `SELECT p.id, p.name, p.price, p.category_id,
       (
         SELECT image_url FROM product_images 
         WHERE product_id = p.id AND is_primary = true 
         LIMIT 1
       ) AS image_url
       FROM products p
       WHERE p.is_active = true
       AND (p.name ILIKE $1 OR p.brand ILIKE $1)`,
      [`%${q}%`]
    );

    res.status(200).json({
      products: result.rows
    });
  } catch (error) {
    res.status(500).json({ message: "Search failed" });
  }
};
