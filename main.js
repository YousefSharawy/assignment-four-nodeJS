const express = require('express');
const app = express();
app.use(express.json());
const { Pool } = require('pg');
const pool = new Pool({
    host: 'localhost',
    database: 'assignment4',
    user: 'yousefsharawy',
    password: '',
    port: 5432,
});
app.post('/products', async (req, res) => {
    const { name, price, stock_quantity, supplier_id } = req.body;
    const client = await pool.connect();
    try {
        const result = await client.query('Insert Into Products (name,price,stock_quantity,supplier_id) Values ($1,$2,$3,$4) Returning *',
            [name, price, stock_quantity, supplier_id]);
        res.status(201).json({ message: 'product created Successfully ', product: result.rows[0] });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to create product" });
    }
    finally {
        client.release();
    }
});
app.get('/products', async (req, res) => {
    const client = await pool.connect();
    try {
        const result = await client.query('Select * From products');
        res.status(200).json({ message: "Successfull", products: result.rows });
    } catch (error) {
        res.status(500).json({ error: "Failed to get products" });
    }
    finally {
        client.release();
    }
});
app.get('/products/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!id || id === 0) {
        return res.status(400).json({ message: "Invalid product id" });
    }
    const client = await pool.connect();
    try {
        const result = await client.query('Select * From products where id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Successfull", product: result.rows[0] });
    } catch (error) {
        res.status(500).json({ error: "Failed to get products" });
    }
    finally {
        client.release();
    }
});
app.patch('/products/:id', async (req, res) => {
    const id = Number(req.params.id);
    const { name, price, stock_quantity, supplier_id } = req.body;
    if (!id) { return res.status(400).json({ error: "Invalid prodcut" }); }
    const client = await pool.connect();
    try {
        const result = await client.query('update products set name = COALESCE($1,name) , price = COALESCE($2,price) , stock_quantity = COALESCE($3,stock_quantity) , supplier_id = COALESCE($4,supplier_id) where id = $5 Returning *',
            [name ?? null, price ?? null, stock_quantity ?? null, supplier_id ?? null, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Successful", product: result.rows[0] });

    } catch (error) {
        console.error(error.stack);
        res.status(500).json({ error: "Failed to update product" });
    }
    finally {
        client.release();
    }
});
app.delete('/products/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!id) { return res.status(400).json({ error: "Invalid prodcut" }); }
    const client = await pool.connect();
    try {
        const result = await client.query('Delete from products where id = $1 Returning id',
            [id]);
        if (result.rows.length === 0) { return res.status(404).json({ error: "Product not found" }) }
        res.status(200).json({ message: "Successful", product: result.rows[0] });

    } catch (error) {
        console.error(error.stack);
        res.status(500).json({ error: "Failed to update product" });
    }
    finally {
        client.release();
    }
});

app.post('/suppliers', async (req, res) => {
    const { name, number } = req.body;
    const client = await pool.connect();
    try {
        const result = await client.query('Insert Into Suppliers (name,number) Values ($1,$2) Returning *',
            [name, number]);
        res.status(201).json({ message: 'Supplier created Successfully ', Supplier: result.rows[0] });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to create supplier" });
    }
    finally {
        client.release();
    }
});
app.get('/suppliers', async (req, res) => {
    const client = await pool.connect();
    try {
        const result = await client.query('Select * From suppliers');
        res.status(200).json({ message: "Successfull", suppliers: result.rows });
    } catch (error) {
        res.status(500).json({ error: "Failed to get suppliers" });
    }
    finally {
        client.release();
    }
});
app.patch('/suppliers/:id', async (req, res) => {
    const id = Number(req.params.id);
    const { name, number } = req.body;
    if (!id) { return res.status(400).json({ error: "Invalid supplier info" }); }
    const client = await pool.connect();
    try {
        const result = await client.query('update suppliers set name = COALESCE($1,name) , number = COALESCE($2,number) where id = $3 Returning *',
            [name ?? null, number ?? null, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Supplier not found" });
        }
        res.status(200).json({ message: "Successful", supplier: result.rows[0] });

    } catch (error) {
        console.error(error.stack);
        res.status(500).json({ error: "Failed to update supplier info" });
    }
    finally {
        client.release();
    }
});
app.delete('/suppliers/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!id) { return res.status(400).json({ error: "Invalid supplier" }); }
    const client = await pool.connect();
    try {
        const result = await client.query('Delete from suppliers where id = $1 Returning id',
            [id]);
        if (result.rows.length === 0) { return res.status(404).json({ error: "Suppleir not found" }) }
        res.status(200).json({ message: "Successful", supplier: result.rows[0] });

    } catch (error) {
        res.status(500).json({ error: "Failed to update supplier" });
    }
    finally {
        client.release();
    }
});

app.post('/sales', async (req, res) => {
    const { product_id, quantity_sold, sale_date } = req.body;
    const client = await pool.connect();
    try {
        const result = await client.query('Insert Into Sales (product_id,quantity_sold,sale_date) Values ($1,$2,$3) Returning *',
            [product_id, quantity_sold, sale_date]);
        res.status(201).json({ message: 'sales recorded Successfully ', sales: result.rows[0] });
    }
    catch (err) {
        res.status(500).json({ error: "Failed to create a sale" });
    }
    finally {
        client.release();
    }
});
app.get('/sales', async (req, res) => {
    const client = await pool.connect();
    try {
        const result = await client.query('Select * From sales');
        res.status(200).json({ message: "Successfull", sales: result.rows });
    } catch (error) {
        res.status(500).json({ error: "Failed to get sales" });
    }
    finally {
        client.release();
    }
});
app.get('/sales/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "invalid product id" });
    }
    const client = await pool.connect();
    try {
        const result = await client.query('Select * From sales where product_id = $1', [id]);
        res.status(200).json({ message: "Successfull", sales: result.rows });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Failed to get sales for this product" });
    }
    finally {
        client.release();
    }
});

app.put('/q5/first', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('alter table products add column category varchar(50)');
        res.status(200).json({ message: "Column added successfully" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: " can not add the column " })
    }
    finally {
        client.release();
    }
});
app.put('/q5/second', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('alter table products drop column category');
        res.status(200).json({ message: "Column dropped successfully" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: " can not drop the column " })
    }
    finally {
        client.release();
    }
});
app.put('/q5/third', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('alter table suppliers alter column number type varchar(15)');
        res.status(200).json({ message: "Column number type changed successfully" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "can not change the type of column numebr" })
    }
    finally {
        client.release();
    }
});
app.put('/q5/fourth', async (req, res) => {
    const client = await pool.connect();
    try {
        await client.query('ALTER TABLE products ALTER COLUMN name SET NOT NULL');
     res.status(200).json({ message: "Column name constraint added successfully" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "can not add the constraint to column name" })
    }
    finally {
        client.release();
    }
});


app.listen(3000, () => {
    console.log('The app is listening on port 3000');
});