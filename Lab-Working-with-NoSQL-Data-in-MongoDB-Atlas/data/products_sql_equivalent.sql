-- =============================================================
-- SQL Equivalent: E-Commerce Product Catalog
-- Module 5 — Introduction to NoSQL and Non-Relational Databases
-- Database Management with AI Integration | General Assembly
-- =============================================================
-- This file shows how the MongoDB product catalog would be modeled
-- in a normalized relational schema. Compare with seed_products.json
-- to understand the trade-offs between document and relational models.
--
-- The MongoDB catalog stores everything in a single `products`
-- collection with a flexible schema. Here, normalization splits that
-- into 6 tables to eliminate redundancy and enforce referential integrity.
-- =============================================================

-- ── 1. Categories table ───────────────────────────────────────
-- Extracted from the `category` string field in MongoDB.
-- In MongoDB, category is just a string embedded in every document.
-- In SQL, we normalize it to a separate table to avoid repeating the
-- string "Electronics" across hundreds of rows, and to allow category-level
-- metadata (e.g., tax_rate, display_order) to be added without touching products.

CREATE TABLE categories (
    id          SERIAL        PRIMARY KEY,
    name        VARCHAR(100)  NOT NULL UNIQUE,
    created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);


-- ── 2. Products table ─────────────────────────────────────────
-- Core fields only: the fields that every product shares.
-- Notice what is NOT here: specs, tags, sizes, author, isbn, dimensions —
-- those fields are either absent on most products (sparse) or have variable structure.
-- In MongoDB, those live inside each document. In SQL, they need separate tables.

CREATE TABLE products (
    id           SERIAL          PRIMARY KEY,
    external_id  VARCHAR(20)     UNIQUE,          -- maps to MongoDB _id (e.g. "prod_001")
    name         VARCHAR(255)    NOT NULL,
    category_id  INTEGER         NOT NULL REFERENCES categories(id),
    price        NUMERIC(10, 2)  NOT NULL CHECK (price >= 0),
    in_stock     BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products (category_id);
CREATE INDEX idx_products_price    ON products (price);


-- ── 3. Product attributes table ───────────────────────────────
-- The MongoDB `specs` object (ram, cpu, storage, battery_hours, etc.) cannot be
-- stored in fixed columns because different categories have completely different
-- spec keys. The EAV (Entity-Attribute-Value) pattern handles this in SQL.
--
-- Trade-off: EAV is flexible but makes querying harder.
-- "Find all products where ram = '16GB'" in MongoDB: { "specs.ram": "16GB" }
-- In SQL: JOIN product_attributes WHERE attribute_key = 'ram' AND attribute_value = '16GB'
-- The SQL version is more verbose and requires a JOIN.

CREATE TABLE product_attributes (
    id               SERIAL       PRIMARY KEY,
    product_id       INTEGER      NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    attribute_key    VARCHAR(100) NOT NULL,    -- e.g. 'ram', 'cpu', 'material', 'isbn'
    attribute_value  TEXT         NOT NULL,    -- always stored as text; cast at application level
    UNIQUE (product_id, attribute_key)
);

CREATE INDEX idx_product_attributes_product ON product_attributes (product_id);
CREATE INDEX idx_product_attributes_key     ON product_attributes (attribute_key);


-- ── 4. Product tags table ──────────────────────────────────────
-- The MongoDB `tags` array (e.g. ["laptop", "apple", "professional"]) becomes
-- a many-to-many relationship in SQL. Each tag is one row in this table.
--
-- Alternative: a separate `tags` table with a join table (normalized).
-- This simplified version uses a direct FK for the lab comparison.

CREATE TABLE product_tags (
    id          SERIAL       PRIMARY KEY,
    product_id  INTEGER      NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    tag         VARCHAR(100) NOT NULL,
    UNIQUE (product_id, tag)
);

CREATE INDEX idx_product_tags_product ON product_tags (product_id);
CREATE INDEX idx_product_tags_tag     ON product_tags (tag);


-- ── 5. Product images table ────────────────────────────────────
-- MongoDB documents could embed image URLs as an array.
-- In SQL, images are a separate table (each image = one row).

CREATE TABLE product_images (
    id          SERIAL        PRIMARY KEY,
    product_id  INTEGER       NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    url         TEXT          NOT NULL,
    alt_text    VARCHAR(255),
    sort_order  INTEGER       NOT NULL DEFAULT 0,
    is_primary  BOOLEAN       NOT NULL DEFAULT FALSE
);


-- ── 6. Product reviews table ──────────────────────────────────
-- MongoDB embeds reviews directly inside the product document:
--   reviews: [{ user: "alice", score: 5, text: "..." }]
-- In SQL, reviews are a separate table because:
--   1. Each review can be queried, updated, or deleted independently
--   2. Indexing by user or score is straightforward
--   3. Atomic updates are simpler (no $push array operator needed)
--
-- Trade-off: retrieving a product WITH its reviews requires a JOIN.
-- MongoDB returns the document + embedded reviews in a single read.

CREATE TABLE product_reviews (
    id          SERIAL        PRIMARY KEY,
    product_id  INTEGER       NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    username    VARCHAR(100)  NOT NULL,
    score       SMALLINT      NOT NULL CHECK (score BETWEEN 1 AND 5),
    review_text TEXT,
    created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_product_reviews_product ON product_reviews (product_id);
CREATE INDEX idx_product_reviews_score   ON product_reviews (score);


-- =============================================================
-- SAMPLE DATA — 5 Electronics products (matching seed_products.json)
-- =============================================================

-- Categories
INSERT INTO categories (name) VALUES
  ('Electronics'),
  ('Books'),
  ('Clothing'),
  ('Home & Garden');


-- Products (Electronics only for comparison)
INSERT INTO products (external_id, name, category_id, price, in_stock, created_at) VALUES
  ('prod_001', 'Laptop Pro 16',                     1, 1299.99, TRUE,  '2024-09-15 08:00:00+00'),
  ('prod_002', 'Smartphone Ultra X',                1,  999.00, TRUE,  '2024-10-01 09:30:00+00'),
  ('prod_003', 'Wireless Noise-Cancelling Headphones', 1, 349.99, TRUE, '2024-08-20 11:00:00+00'),
  ('prod_004', '4K USB-C Monitor 27"',              1,  449.00, FALSE, '2024-07-05 14:00:00+00'),
  ('prod_005', 'Mechanical Keyboard TKL',           1,  129.99, TRUE,  '2024-11-10 10:00:00+00');


-- Product attributes (specs for the 5 Electronics products)
-- prod_001 — Laptop Pro 16
INSERT INTO product_attributes (product_id, attribute_key, attribute_value) VALUES
  (1, 'ram',           '16GB'),
  (1, 'storage',       '512GB SSD'),
  (1, 'cpu',           'Apple M3'),
  (1, 'display',       '16-inch Retina'),
  (1, 'battery_hours', '18'),
  (1, 'color',         'Space Gray'),
  (1, 'warranty_years','1');

-- prod_002 — Smartphone Ultra X
INSERT INTO product_attributes (product_id, attribute_key, attribute_value) VALUES
  (2, 'ram',           '12GB'),
  (2, 'storage',       '256GB'),
  (2, 'cpu',           'Snapdragon 8 Gen 3'),
  (2, 'display',       '6.7-inch AMOLED'),
  (2, 'battery_mah',   '5000'),
  (2, 'camera_mp',     '200'),
  (2, 'color',         'Midnight Black'),
  (2, 'warranty_years','1');

-- prod_003 — Headphones
INSERT INTO product_attributes (product_id, attribute_key, attribute_value) VALUES
  (3, 'driver_size',    '40mm'),
  (3, 'battery_hours',  '30'),
  (3, 'connectivity',   'Bluetooth 5.3'),
  (3, 'anc',            'true'),
  (3, 'weight_g',       '250'),
  (3, 'color',          'Platinum Silver');

-- prod_004 — Monitor
INSERT INTO product_attributes (product_id, attribute_key, attribute_value) VALUES
  (4, 'resolution',      '3840x2160'),
  (4, 'refresh_rate_hz', '144'),
  (4, 'panel',           'IPS'),
  (4, 'hdr',             'HDR600'),
  (4, 'warranty_years',  '3');

-- prod_005 — Keyboard
INSERT INTO product_attributes (product_id, attribute_key, attribute_value) VALUES
  (5, 'switch_type',   'Cherry MX Brown'),
  (5, 'backlight',     'RGB'),
  (5, 'connectivity',  'USB-C wired'),
  (5, 'layout',        'TKL (80%)'),
  (5, 'color',         'Black');


-- Tags (for products that have them)
INSERT INTO product_tags (product_id, tag) VALUES
  (1, 'laptop'), (1, 'apple'), (1, 'professional'), (1, 'm3'),
  (2, 'smartphone'), (2, 'android'), (2, '5g'),
  (3, 'headphones'), (3, 'wireless'), (3, 'anc'), (3, 'audio'),
  (4, 'monitor'), (4, '4k'), (4, 'usb-c'), (4, 'hdr'),
  (5, 'keyboard'), (5, 'mechanical'), (5, 'rgb'), (5, 'tkl');


-- Reviews (prod_001 has 3 reviews, matching seed_products.json)
INSERT INTO product_reviews (product_id, username, score, review_text) VALUES
  (1, 'alice',  5, 'Excellent performance, no thermal throttling.'),
  (1, 'bob',    4, 'Great machine but expensive.'),
  (1, 'carlos', 5, 'Best laptop I have owned.');


-- =============================================================
-- QUERY COMPARISON — MongoDB vs SQL side by side
-- =============================================================
--
-- OPERATION: Find all Electronics products under $500
--
-- MongoDB:
--   db.products.find({
--     category: "Electronics",
--     price: { $lt: 500 }
--   }, { name: 1, price: 1, _id: 0 })
--
-- SQL equivalent:
SELECT p.name, p.price
FROM   products p
JOIN   categories c ON p.category_id = c.id
WHERE  c.name = 'Electronics'
  AND  p.price < 500;
--
-- Observation: SQL requires a JOIN; MongoDB embeds the category string in the document.
-- SQL join is fast with indexes, but adds complexity. MongoDB avoids the join
-- at the cost of denormalization (category string repeated in every document).
--
-- ─────────────────────────────────────────────────────────────
--
-- OPERATION: Find products where specs.ram = "16GB"
--
-- MongoDB:
--   db.products.find({ "specs.ram": "16GB" })
--
-- SQL equivalent (EAV pattern):
SELECT p.name, p.price
FROM   products p
JOIN   product_attributes pa ON p.id = pa.product_id
WHERE  pa.attribute_key   = 'ram'
  AND  pa.attribute_value = '16GB';
--
-- Observation: MongoDB dot notation is much more concise for nested fields.
-- SQL needs a JOIN into product_attributes because there is no `specs.ram` column.
-- This is the core cost of the EAV pattern: every "column" in the specs object
-- requires a JOIN to query.
--
-- ─────────────────────────────────────────────────────────────
--
-- OPERATION: Average price per category
--
-- MongoDB aggregation:
--   db.products.aggregate([
--     { $group: { _id: "$category", avg_price: { $avg: "$price" }, count: { $sum: 1 } } },
--     { $sort: { avg_price: -1 } }
--   ])
--
-- SQL equivalent:
SELECT   c.name           AS category,
         COUNT(p.id)      AS product_count,
         ROUND(AVG(p.price), 2) AS avg_price
FROM     products p
JOIN     categories c ON p.category_id = c.id
GROUP BY c.name
ORDER BY avg_price DESC;
--
-- Observation: SQL GROUP BY syntax is arguably more readable for this aggregation.
-- MongoDB's pipeline is more powerful for complex multi-stage transformations,
-- but for simple grouping SQL is more concise.
-- =============================================================
