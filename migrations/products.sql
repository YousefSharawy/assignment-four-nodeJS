CREATE TABLE products (
    id Serial primary key,
    name varchar(200)Not null,
    price Decimal Not null,
    stock_quantity integer Not null,
    supplier_id int REFERENCES Suppliers(id) Not null
);

