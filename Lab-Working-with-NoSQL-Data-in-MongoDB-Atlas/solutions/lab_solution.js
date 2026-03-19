// =============================================================
// Lab Solutions: Working with NoSQL Data in MongoDB Atlas
// Module 5 — Introduction to NoSQL and Non-Relational Databases
// Database Management with AI Integration | General Assembly
// =============================================================
// INSTRUCTOR USE ONLY — do not distribute to students before the lab
// =============================================================

use('ecommerce_db');

// ──────────────────────────────────────────────────────────────
// TASK 1 — Explore the collection
// ──────────────────────────────────────────────────────────────

// Count all documents
db.products.countDocuments()
// Expected: 19

// List all distinct category values
db.products.distinct("category")
// Expected: ["Books", "Clothing", "Electronics", "Home & Garden"]
// (order may vary)


// ──────────────────────────────────────────────────────────────
// TASK 2 — Filter by category and price
// ──────────────────────────────────────────────────────────────

// Find all Electronics products under $500, projecting name, price, in_stock
db.products.find(
  { category: "Electronics", price: { $lt: 500 } },
  { name: 1, price: 1, in_stock: 1, _id: 0 }
)
// Expected results (3 documents):
//   Wireless Noise-Cancelling Headphones — $349.99
//   4K USB-C Monitor 27"               — $449.00
//   Mechanical Keyboard TKL            — $129.99


// ──────────────────────────────────────────────────────────────
// TASK 3 — Sort and limit
// ──────────────────────────────────────────────────────────────

// In-stock products sorted by price descending, top 5
db.products.find(
  { in_stock: true },
  { name: 1, price: 1, _id: 0 }
).sort({ price: -1 }).limit(5)
// Expected (approximate — depends on whether student inserted prod_020):
//   1. Refurbished Enterprise Server 2U — $1,899.00
//   2. Laptop Pro 16                   — $1,299.99
//   3. Smartphone Ultra X              — $999.00
//   4. Standing Desk Electric 160cm    — $599.00
//   5. Waterproof Hiking Jacket        — $229.00


// ──────────────────────────────────────────────────────────────
// TASK 4 — Insert a new document
// ──────────────────────────────────────────────────────────────

// Sample answer — students may choose any valid product
db.products.insertOne({
  _id: "prod_020",
  name: "Ergonomic Office Chair",
  category: "Home & Garden",
  price: 349.00,
  in_stock: true,
  created_at: "2025-03-10T09:00:00Z",
  dimensions: {
    width_cm: 65,
    depth_cm: 70,
    height_cm: 115
  },
  weight_kg: 18.5,
  material: "Mesh back, foam seat",
  colors: ["Black", "Gray"],
  features: ["lumbar support", "adjustable armrests", "5-year warranty"],
  assembly_required: true
})
// Expected: { acknowledged: true, insertedId: 'prod_020' }

// Verify
db.products.findOne({ _id: "prod_020" })


// ──────────────────────────────────────────────────────────────
// TASK 5 — Update a single document
// ──────────────────────────────────────────────────────────────

// Add discount_pct: 15 to prod_001 using $set
db.products.updateOne(
  { _id: "prod_001" },
  { $set: { discount_pct: 15 } }
)
// Expected: { acknowledged: true, matchedCount: 1, modifiedCount: 1 }

// Verify
db.products.findOne(
  { _id: "prod_001" },
  { name: 1, price: 1, discount_pct: 1, _id: 0 }
)
// Expected: { name: 'Laptop Pro 16', price: 1299.99, discount_pct: 15 }


// ──────────────────────────────────────────────────────────────
// TASK 6 — Update multiple documents
// ──────────────────────────────────────────────────────────────

// Mark all Clothing products as featured: true
db.products.updateMany(
  { category: "Clothing" },
  { $set: { featured: true } }
)
// Expected: { acknowledged: true, matchedCount: 4, modifiedCount: 4 }
// (or 5 if the student inserted a Clothing product in Task 4)

// Verify
db.products.countDocuments({ category: "Clothing", featured: true })
// Expected: 4 (or 5)


// ──────────────────────────────────────────────────────────────
// TASK 7 — Delete a document
// ──────────────────────────────────────────────────────────────

// Delete the document inserted in Task 4
db.products.deleteOne({ _id: "prod_020" })
// Expected: { acknowledged: true, deletedCount: 1 }

// Verify deletion
db.products.findOne({ _id: "prod_020" })
// Expected: null


// ──────────────────────────────────────────────────────────────
// TASK 8 — Aggregation pipeline
// ──────────────────────────────────────────────────────────────

// Group by category, count documents, calculate average price, round to 2dp, sort desc
db.products.aggregate([
  {
    // Stage 1: Group by category field
    $group: {
      _id: "$category",
      count: { $sum: 1 },             // count documents per group
      avg_price: { $avg: "$price" }   // average price per group
    }
  },
  {
    // Stage 2: Project cleaner output and round avg_price
    $project: {
      category:  "$_id",
      count:     1,
      avg_price: { $round: ["$avg_price", 2] },
      _id:       0   // suppress the _id field
    }
  },
  {
    // Stage 3: Sort by avg_price descending
    $sort: { avg_price: -1 }
  }
])

// Expected output (approximate):
// { category: 'Electronics', count: 6, avg_price: 706.16 }
// { category: 'Home & Garden', count: 4, avg_price: 254.74 }
// { category: 'Clothing', count: 4, avg_price: 133.5  }
// { category: 'Books', count: 4, avg_price: 35.99  }
// (counts will change if student's Task 4 doc was not deleted)


// ──────────────────────────────────────────────────────────────
// TASK 9 — Query a nested field
// ──────────────────────────────────────────────────────────────

// Find all products where specs.ram equals "16GB" (dot notation)
db.products.find(
  { "specs.ram": "16GB" },
  { name: 1, price: 1, "specs.ram": 1, _id: 0 }
)
// Expected results (2 documents):
//   Laptop Pro 16             — $1,299.99 — 16GB
//   Refurbished Enterprise Server 2U — $1,899.00 — 128GB
//
// Wait — the server has 128GB, not 16GB. So only Laptop Pro 16 should match.
// The query will return 1 document: Laptop Pro 16.

// Books and Clothing do not appear because:
//   1. They do not have a `specs` field at all
//   2. MongoDB does not throw an error — it simply does not match documents
//      where the field path does not exist or does not match the filter value
//   This is schema-on-read: MongoDB tolerates missing fields gracefully.


// ──────────────────────────────────────────────────────────────
// TASK 10 — Sample business queries
// ──────────────────────────────────────────────────────────────

// ── Option A: Which products are out of stock and cost more than $200?
db.products.find(
  { in_stock: false, price: { $gt: 200 } },
  { name: 1, price: 1, category: 1, _id: 0 }
)
// Expected: 4K USB-C Monitor ($449) and Merino Wool Sweater ($149)
// Insight: Out-of-stock premium products represent potential lost revenue.


// ── Option B: Which products have certifications?
db.products.find(
  { certifications: { $exists: true } },
  { name: 1, certifications: 1, category: 1, _id: 0 }
)
// Expected: Mechanical Keyboard TKL, Refurbished Enterprise Server, Smart Air Purifier, Waterproof Hiking Jacket
// Insight: Only 4 of 19 products have certifications — and they are spread across categories.
// This shows MongoDB's schema flexibility: not every product needs this field.


// ── Option C: Total inventory value (sum of price) per category
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      total_value: { $sum: "$price" },
      product_count: { $sum: 1 }
    }
  },
  {
    $project: {
      category: "$_id",
      total_value: { $round: ["$total_value", 2] },
      product_count: 1,
      _id: 0
    }
  },
  { $sort: { total_value: -1 } }
])
// Insight: Electronics has the highest total catalog value despite having similar
// product counts to other categories — driven by the server and laptop prices.


// ── Option D: Average review score per product (for products that have reviews)
db.products.aggregate([
  { $match: { reviews: { $exists: true, $ne: [] } } },  // only docs with reviews
  { $unwind: "$reviews" },                               // flatten reviews array
  {
    $group: {
      _id: "$name",
      avg_score: { $avg: "$reviews.score" },
      review_count: { $sum: 1 }
    }
  },
  {
    $project: {
      product: "$_id",
      avg_score: { $round: ["$avg_score", 2] },
      review_count: 1,
      _id: 0
    }
  },
  { $sort: { avg_score: -1 } }
])
// Expected: Laptop Pro 16 (avg 4.67, 3 reviews), Smart Air Purifier Pro (avg 4.67, 3 reviews)
// Insight: $unwind is the key operator for working with embedded arrays in aggregations.
