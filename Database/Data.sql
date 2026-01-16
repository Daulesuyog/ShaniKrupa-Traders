insert into categories (name, description, image_url) values
('Cement', 'All types of cement - OPC, PPC, PSC from top brands like ACC, Ultratech, Ambuja', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmwpxgQAYEoofqHXGzCxgc8Mcp8YtbRPGZyA&s' ),
('Steel & Iron', 'TMT bars, angles, channels, sheets, MS bars, reinforcement steel', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIIQoNE0tzI5CxPazeMUc6yiuiuwXsUJ5Xow&s'),
('Tiles', 'Floor tiles, wall tiles, vitrified tiles, ceramic tiles, granite tiles', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmVPQNsPhBQZgitCO1QoOnHgooFV0IS-zwrA&s'),
('Bathroom Fittings', 'Taps, showers, sanitaryware, bathroom accessories', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI9q_-3C_a_-wtKsSUu0OOFsBJYVV_SeKerg&s'),
('Paints', 'Interior paints, exterior paints, primers, wood finish, enamel', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGmo9DSF5F9cnYCFsUm0vSCMRc7M05nd4OIQ&s'),
('Plumbing', 'PVC pipes, CPVC pipes, fittings, valves, water tanks', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTzTrIRG9S64HzlM6_tnvTgmHjsq5yOEkZ0Q&s'),
('Hardware', 'Door handles, locks, hinges, nails, screws, tools', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk8I0KJwxy0b2-N56hK92bBQ66FG4PYz2QoQ&s');

INSERT INTO products (name, description, price, category_id, stock_quantity, unit, brand) VALUES
-- Cement Products
('ACC Cement 53 Grade', 'OPC 53 Grade Cement - High strength cement for all construction, 50kg bag', 380.00, 1, 500, 'bag', 'ACC'),
('Ultratech Cement 43 Grade', 'PPC 43 Grade Cement - Best for plastering and masonry, 50kg bag', 340.00, 1, 400, 'bag', 'Ultratech'),
('Ambuja Cement Plus', 'Premium quality PPC cement with extra strength, 50kg bag', 360.00, 1, 300, 'bag', 'Ambuja'),
('Shree Cement', 'PPC Cement - Eco-friendly and durable, 50kg bag', 335.00, 1, 250, 'bag', 'Shree'),

-- Steel Products
('TMT Bar 8mm', 'Fe500D Grade TMT Steel Bar - High tensile strength', 55.00, 2, 2000, 'kg', 'TATA Tiscon'),
('TMT Bar 10mm', 'Fe500D Grade TMT Steel Bar - Corrosion resistant', 54.50, 2, 1800, 'kg', 'TATA Tiscon'),
('TMT Bar 12mm', 'Fe500D Grade TMT Steel Bar - Earthquake resistant', 54.00, 2, 1500, 'kg', 'TATA Tiscon'),
('TMT Bar 16mm', 'Fe500D Grade TMT Steel Bar - For pillars and beams', 53.50, 2, 1200, 'kg', 'TATA Tiscon'),
('MS Angle 50x50mm', 'Mild Steel Angle - For structural support', 65.00, 2, 500, 'kg', 'SAIL'),
('MS Channel 100mm', 'Mild Steel Channel - Heavy duty applications', 68.00, 2, 400, 'kg', 'SAIL'),

-- Tiles
('Vitrified Tile 2x2', 'Glossy finish floor tile - Premium quality, 600x600mm', 48.00, 3, 800, 'sq.ft', 'Kajaria'),
('Vitrified Tile 2x4', 'Double charge vitrified tile - High gloss, 600x1200mm', 65.00, 3, 500, 'sq.ft', 'Kajaria'),
('Ceramic Wall Tile 1x2', 'Bathroom wall tile - Glossy finish, 300x600mm', 32.00, 3, 1000, 'sq.ft', 'Somany'),
('Designer Wall Tile', 'Premium designer tiles for feature walls', 85.00, 3, 300, 'sq.ft', 'Nitco'),
('Granite Tile 2x2', 'Natural granite tile - Polished finish', 95.00, 3, 200, 'sq.ft', 'Johnson'),

-- Bathroom Fittings
('Basin Mixer Tap', 'Chrome plated brass basin mixer with waste', 850.00, 4, 50, 'piece', 'Jaquar'),
('Sink Mixer Tap', 'Wall mounted sink mixer - Single lever', 650.00, 4, 60, 'piece', 'Jaquar'),
('Health Faucet', 'ABS health faucet with 1 meter tube', 250.00, 4, 100, 'piece', 'Cera'),
('Overhead Shower 8 inch', 'Round overhead shower - Rain shower effect', 1200.00, 4, 40, 'piece', 'Hindware'),
('EWC (Western Toilet)', 'Wall hung European water closet - White', 4500.00, 4, 25, 'piece', 'Kohler'),

-- Paints
('Asian Royale Luxury Emulsion', 'Premium interior emulsion paint - 20 liter', 6500.00, 5, 100, 'liter', 'Asian Paints'),
('Berger Easy Clean', 'Washable interior emulsion - 20 liter', 5800.00, 5, 80, 'liter', 'Berger'),
('Dulux Weathershield Exterior', 'Exterior emulsion - Weather resistant, 20 liter', 7200.00, 5, 60, 'liter', 'Dulux'),
('Asian Primer', 'Wall primer - 20 liter', 2800.00, 5, 120, 'liter', 'Asian Paints'),
('Enamel Paint', 'Oil based enamel - For metal and wood, 1 liter', 380.00, 5, 150, 'liter', 'Asian Paints'),

-- Electrical
('Polycab Wire 2.5 sqmm', 'FR PVC insulated copper wire - 90 meter coil', 2800.00, 6, 200, 'coil', 'Polycab'),
('Havells Wire 4 sqmm', 'HRFR cable - Fire retardant, 90 meter', 4500.00, 6, 150, 'coil', 'Havells'),
('Modular Switch', '6A switch with indicator - White', 85.00, 6, 500, 'piece', 'Legrand'),
('MCB 32A Single Pole', 'Miniature circuit breaker - C-curve', 180.00, 6, 300, 'piece', 'Schneider'),
('LED Bulb 9W', 'Cool white LED bulb - B22 base', 120.00, 6, 400, 'piece', 'Philips'),

-- Plumbing
('PVC Pipe 2 inch', 'Schedule 40 PVC pipe - 3 meter length', 280.00, 7, 500, 'piece', 'Supreme'),
('CPVC Pipe 3/4 inch', 'Hot and cold water pipe - 3 meter', 185.00, 7, 400, 'piece', 'Astral'),
('PVC Elbow 2 inch', 'PVC 90 degree elbow fitting', 18.00, 7, 1000, 'piece', 'Supreme'),
('Ball Valve 1/2 inch', 'Brass ball valve with lever handle', 95.00, 7, 200, 'piece', 'Marc'),
('Water Tank 500 Liter', 'Triple layer polyethylene water tank', 3800.00, 7, 50, 'piece', 'Sintex');

--image
INSERT INTO product_images (product_id, image_url, is_primary, alt_text) VALUES
(38, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqAQceEK2aHAMCIceN0cz6baQyH27TJxuY6A&s', true, 'Front view of cement bag' ),
(36, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwKILgsEdHmb3vDDU5quCuvYx12hLn0-2mdw&s', true, 'Front view of cement bag' ),
(37, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBzArC7et1aHGUkQiwXorXSKckmx9-tFr_ng&s', true, 'Front view of cement bag' ),
(39, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSs9Mtzvuswd0n48psVNf_1TGA-YpesyU6cQ&s', true, 'Front view of cement bag' ),
INSERT INTO product_images (product_id, image_url, is_primary, alt_text) VALUES
(40, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx3aCTDkMVFoYrHxM_mfwSGg2LM5zgxrPsHw&s', true, 'TMT Bar 8mm' ),
(41, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzdWdzhmW_huCIdqdRBEVrlm943_hX7mc7_A&s', true, 'TMT Bae 10mm'),
(42, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-dKNIQthD7kB-_V3FLSzuwG7QsbIlSCF6Iw&s', true, 'TMT bar 12mm'), 
(43, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkpDWiLceqXAR9dbDS7Xg2lA2K-O0osBwxbg&s', true, 'TMT bar 16mm'), 
(44, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT82Q848wMbEGgVdbOf88PZ0yTlmAupIiUZPw&s', true, 'Ms angle 50x50mm'), 
(45, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmaO72RpzwxEFNWjlXJySH4nGWt6pO9LteDA&s', true, 'Ms channel 100mm'),

--tiles
(46, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMQOGsKtlmecJMCsHu6T9vCyIK8HhOtYro_w&s', true, 'Vertified 2x2'), 
(47, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_BWzqTMMhJEdVYd3JtJK-c_OI2T7nQb6Ueg&s',true, 'Vertified 2x4'), 
(48, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk2muavyRCtraR3siizXkDe8oQGtLMGGxl8A&s', true, 'Ceramic wall 1x2'), 
(49, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxQr6wS8rEGFkIUyPQwX2292L61PZVSXl_yQ&s', true, 'Designer wall tile'), 
(50, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZs6xxIjsZsMctUlb0Q58a9FC6dkJNXWVAFA&s', true, 'Grenite wall tile'),

--bathroom
(51, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Zr6fAz0ZUwMk6FM6yfGuQYMkMjEhzcEsBQ&s', true, 'Basin mixer tap' ),
(52, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT3l85auBtW3WfmItdkPfqyLxMG78V8hjdIQ&s', true, 'sink mixer tap'), 
(53, ' https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv9BgfVgQAnqsVS6pewjmr0BbrI_XlH55wtw&s',true, 'health faucet'), 
(54, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3iYiaKmllK9R0JDyJYP9D3rDdHx8G51ClqQ&s', true, 'Overhead shower'),
(55, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXLGRb6FesXCwJbI3LhyPAj-flKzJb6F6V3A&s', true, 'EWC'),

-- Paints
(56, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNao94xDMUinjrKYdWM8N98TwKmZyFExkhdA&s', true, 'Asiam Royal Paint'),
(57, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWofLt6dw0up7Seq25YnvS-r2QsU7bgIJJrA&s', true, 'Berger Easy Clean'), 
(58, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNNs6nqRL7BjpOO2L_U0mK5kS3pzF-bZsAdg&s', true, 'Dulux weathershield'),
(59, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxtM9VoZWX-bq9soh83xnFUFG8yM5GweSBmw&s', true, 'Asian Primer'),
(60, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlA_gnii_t1Bsfv7z51vDKziW6LxDEAYqh9g&s', true, 'Enamel paints'),
 
 --electrical
 (61, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStBKCgzoa_GHx9CPZ8hv8ELwB5l8_0T18Hkg&s', true, 'Polycab'),
 (62,  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQspV4Co0VEILgejAdukPdkxCZ8g9zzA_VPFw&s', true, 'Havelles'), 
 (63, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRP1cTKZZrTQ6BileiXh5o760JcAzajMYb7w&s', true, 'Modular switch'),
 (64,  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlYGeJnrTKIeKllZIUzgDWTW5MDY7UvcZ-iA&s', true, 'MCB 32A'), 
 (65,  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfHF0fJcC0kl0hO1H_OuHGGuHaemW_b8u8yw&s', true, 'Led bulb 9w'),

 --plubing
 (66,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWypiNzIGCe812YHjiWDgWDwquEeZ3rUSuHw&s', true, 'PVC pipe'),
 (67,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwsNC-nEEwUfpxwa0QOY13_ji3PY6EumdIwQ&s', true, 'CPVC pipe'),
 (68,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTGQ0KjlpJxckrJlgeTz9WzKmKBEQEJ7Vtgw&s', true, 'PVC elbow'),
 (69,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwb1lly14DCbq5E0hgqCu3jnU3A5hgU1nUlw&s', true, 'Ball valve'),
 (70,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN6SwNa2mvevQwVu1Vtv_-p43-tGsE6Ak-fQ&s', true, 'water tank 500 liter');

--admin
INSERT INTO admin (username, email, password, full_name, role) VALUES
('admin', 'admin@shaneswarsteel.com', 'admin123', 'Shop Owner', 'super_admin'),
('manager', 'manager@shaneswarsteel.com', 'manager123', 'Shop Manager', 'admin');

--inquiries
INSERT INTO inquiries (customer_name, email, phone, product_id, message, status) VALUES
('Suyog Daule', 'suyog@example.com', '9876543210', 36, 'Need 100 bags of ACC cement for my construction project. What is the bulk price and delivery time?', 'pending'),
('Priya daule', 'priya@example.com', '9988776655', 47, 'I want to see samples of vitrified tiles. Can I visit your shop today?', 'responded'),
('Suresh Kumar', 'suresh.k@example.com', '9123456789', 41, 'Required 2 tons of 8mm TMT bars. Please provide quote.', 'pending'),
('Anita Desai', 'anita.d@example.com', '9234567890', 52, 'Looking for bathroom fittings for 2 bathrooms. Need consultation.', 'completed');

--users
INSERT INTO users (username, email, password) VALUES
('suyog ', 'john.doe@example.com', 'password123'),
('raosaheb', 'jane.smith@example.com', 'securePass456'),
('daule', 'alex.jones@example.com', 'mySecret789'),
('Rutuja', 'emily.clark@example.com', 'passWord101'),
('usha', 'mike.brown@example.com', 'qwerty2023');

INSERT INTO cart_items (user_id, product_id, quantity) VALUES
(1,39, 2),  -- User 1 adds 2 of product 1 (e.g., cement)
(2, 36, 1), -- User 2 adds 1 of product 36 (e.g., ACC Cement)
(3, 70, 3), -- User 3 adds 3 of product 70 (e.g., Water Tank)
(4, 37, 1), -- User 4 adds 1 of product 37 (e.g., Ultra Cement)
(5, 38, 5); -- User 5 adds 5 of product 38 (e.g., Ambuja Cement)

--orders
INSERT INTO orders (user_id, order_number, customer_name, email, phone, address, city, state, pincode, total_amount, status, delivery_date) VALUES
(1, 'ORD-001', 'Suyog', 'john.doe@example.com', '+91-9876543210', '123 Main St, Sector 5', 'Delhi', 'Delhi', '110001', 7600.00, 'pending', NULL),
(2, 'ORD-002', 'Raosaheb', 'jane.smith@example.com', '+91-9876543211', '456 Oak Ave, Block A', 'Mumbai', 'Maharashtra', '400001', 3800.00, 'shipped', '2023-10-15 10:00:00'),
(3, 'ORD-003', 'Daule', 'alex.jones@example.com', '+91-9876543212', '789 Pine Rd, Apartment 10', 'Bangalore', 'Karnataka', '560001', 11400.00, 'delivered', '2023-10-10 14:30:00'),
(4, 'ORD-004', 'Rutuja', 'emily.clark@example.com', '+91-9876543213', '101 Elm St, Floor 2', 'Chennai', 'Tamil Nadu', '600001', 5000.00, 'pending', NULL),
(5, 'ORD-005', 'Usha', 'mike.brown@example.com', '+91-9876543214', '202 Maple Ln, Villa 5', 'Kolkata', 'West Bengal', '700001', 19000.00, 'processing', '2023-10-20 09:00:00');

-- ============================================
-- INDEXES FOR BETTER QUERY PERFORMANCE
-- ============================================

-- Products indexes
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_brand ON products(brand);

-- Product images indexes
CREATE INDEX idx_product_images_product ON product_images(product_id);
CREATE INDEX idx_product_images_primary ON product_images(is_primary);

-- Inquiries indexes
CREATE INDEX idx_inquiries_status ON inquiries(status);
CREATE INDEX idx_inquiries_product ON inquiries(product_id);

-- Cart items indexes (updated to user_id)
CREATE INDEX idx_cart_user ON cart_items(user_id);
CREATE INDEX idx_cart_product ON cart_items(product_id);

-- Orders indexes (updated to user_id)
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_date ON orders(order_date);

-- Order items indexes
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);
