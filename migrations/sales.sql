CREATE TABLE Sales (
    id SERIAL PRIMARY KEY,
    product_id  int REFERENCES Products(id) Not null,
    quantity_sold int Not null,
    sale_date date Not null
);