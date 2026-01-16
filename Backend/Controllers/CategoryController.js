import db from "../Model/db.js";

export const getAllCategory = async (req, res) => {
    try {
        const result = await db.query(
            `select c.id, c.name, c.description, c.image_url, c.parent_id,
            count(p.id) as prdoduct_count from categories c 
            left join products p on c.id = p.category_id and p.is_active = true
            group by c.id order by c.name`);
            return res.status(200).json({
                message: "Categories fetched Successfully",
                categories:result.rows
            })
    }catch (error) {
        res.status(500).json({message: "Error fetching categories", error: error.message});
    }
}

export const getCategoryById = async(req, res) => {
    try {
        const {id} = req.params;

        const result = await db.query(
            `select * from categories where id = $1`,[id]);
            if(result.rows.length === 0){
                return res.status(404).json({message: "Category Not Found"});
            }
            res.status(200).json({
                message: "Category fetched Successfully",
                category: result.rows[0]
            });
    }catch (error){
        res.status(500).json({
            message:"Error fetching category",
            error: error.message
        })

    }
}

export const createCategory = async (req, res)=> {
    try {
        const {name, description,image_url,  parent_id, } = req.body;

        if(!name){
            return res.status(400).json({message:"Category Name is required"});
        }

        const result = await db.query (
            `insert into categories (name, description, image_url, parent_id)values
            ($1,$2,$3,$4) returning *`,[
                name,
                description || '',
                image_url || null,
                parent_id || null
            ]);
            return res.status(200).json({
                message: "Category created Successfully",
                category: result.rows[0]
            });
    }catch (error) {
        res.status(500).json({message: "Error creating category", error: error.message});
    }
}

export const updateCategory = async (req, res) => {
    try {
        const {id} = req.params;

        const result = await db.query(
       `update categories set name = $1, description= $2, image_url = $3, parent_id = $4, updated_at = now() where id =$5 returning *`, [
       req.body.name,
       req.body.description || '', 
       req.body.image_url || null ,
       req.body.parent_id || null,
        req.body.id  ]);
    if(result.rows.length === 0){
        return res.status(404).json({message: "Category Not Found"});
    }
    return res.status(200).json({
        message: "Category Updated Successfully",
        category: result.rows[0]
    });
    }catch (error) {
        res.status(500).json({message: "Error updating category", error: error.message});
    }
}

export const deleteCategory = async (req, res) => {
    try {
        const {id} = req.params;

        const result = await db.query(
            `delete from categories where id = $1 returning *`,[id]
    );
    if(result.rows.length === 0){
        return res.status(404).json({message: "Category Not Found"});
    }
    return res.status(200).json({
        message: "Category Deleted Successfully"
    });
    }catch (error) {
        res.status(500).json({message: "Error deleting category", error: error.message});
    }
}