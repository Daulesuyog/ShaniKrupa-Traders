import db from "../Model/db.js";

export const getAllInquiries = async (req, res) =>{
    try {
        const result = await db.query(
            `select i.id, i.customer_name,i.email, i.phone, i.message, i.status, i.created_at,
            p.name as product_name from inquiries i
            left join products p on i.product_id = p.id
            order by i.created_at desc`
        );
        res.status(200).json({message: "Inquiries fetched successfully", inquiries: result.rows});
    }catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
}

export const createInquiry = async (req, res) =>{
    try {
      const {customer_name, email,phone,message,product_id} = req.body;  

      if(!customer_name || !message || !email){
        return res.status(400).json({
            message: "Customer name, email and message are required"
        });
      }

      const result = await db.query(
        `insert into inquiries(customer_name, email, phone, message, product_id)
        values ($1,$2,$3,$4,$5) returning *`,[
            customer_name,
            email || '',
            phone || '',
            message,
            product_id || null
        ])
        res.status(201).json({
            message: "Inquiry created successfully",
            inquiry: result.rows[0]});
    }catch(error) {
        res.status(500).json({
            message: "Error creating inquiry",
        });
    }
}

export const updateInquiryStatus = async (req, res) =>{
    try {
        const {id}  = req.params;
        const {status} = req.body;

        const validStatus = ['pending', 'in_progress', 'resolved', 'closed'];
        if(!validStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid status value"
            });
        }

        const result = await db.query(
            `update inquiries set status = $1 where id = $2 returning *`,
            [status, id]);

            if(result.rows.length === 0) {
                return res.status(404).json({
                    message: "Inquiry not found"
                });
            }

            res.status(200).json({
                message: "Inquiry status updated successfully",
                inquiry: result.rows[0]
            });
    }catch (error) {
        res.status(500).json({
            message: "Error updating Inquiry status",
            error: error.message});
    }
}

export const deleteInquiry = async (req, res) =>{
    try {
        const {id} = req.params;

        const result = await db.query(
            `Delete  from inquiries where id = $1 `, [id]
        );

        if(result.rows.length === 0) {
            return res.status(404).json({
                message: "Inquiry not found"
            });
        }
        res.status(200).json({
            message: "Inquiry deleted successfully"
        })
    }catch(error) {
        res.status(500).json({
            message: "Error deleting inquiry",
            error: error.message
        });
    }
}