INSERT INTO suppliers (name,number) values ('FreshFoods' , '01001234567');

INSERT into products (name,price,stock_quantity,supplier_id) values 
('Milk', 15.00, 50,(Select id from suppliers where name = 'FreshFoods')),
('Bread', 10.00, 30,(Select id from suppliers where name = 'FreshFoods')),
('Eggs', 20.00, 40,(Select id from suppliers where name = 'FreshFoods'));

INSERT INTO sales (product_id , quantity_sold , sale_date ) VALUES(
    (Select id from products where name = 'Milk') , 2,'2025-05-20' 
);