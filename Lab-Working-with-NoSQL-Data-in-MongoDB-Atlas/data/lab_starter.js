// =============================================================
// Lab: Working with NoSQL Data in MongoDB Atlas
// Student Starter File
// Module 5 — Introduction to NoSQL and Non-Relational Databases
// Database Management with AI Integration | General Assembly
// =============================================================
// Instructions:
//   Connect to MongoDB Atlas with mongosh
//   Run: use ecommerce_db
//   Load seed data: load("data/seed_products.json")
//   Work through each task in order
//   Save your answers in outputs/my_answers.md
// =============================================================

use('ecommerce_db');

// ──────────────────────────────────────────────────────────────
// TASK 1 — Explore the collection
// ──────────────────────────────────────────────────────────────
// Count the total number of documents in the products collection.
// Then list all distinct category values.
//
// Hints:
//   db.products.countDocuments()
//   db.products.distinct("category")
//
// Record: the total count AND the array of category names.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 2 — Filter by category and price
// ──────────────────────────────────────────────────────────────
// Find all Electronics products priced under $500.
// Return only: name, price, in_stock
//
// Hints:
//   db.collection.find( <filter>, <projection> )
//   Projection syntax: { field: 1 }  (include)  or  { field: 0 }  (exclude)
//   Comparison operators: $lt, $lte, $gt, $gte
//
// Record: your query AND how many documents were returned.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 3 — Sort and limit
// ──────────────────────────────────────────────────────────────
// Find all products that are currently in stock.
// Sort by price descending.
// Limit the results to the top 5.
//
// Hints:
//   .sort({ field: -1 })   — descending
//   .sort({ field:  1 })   — ascending
//   .limit(N)
//
// Record: the names and prices of the top 5 most expensive in-stock products.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 4 — Insert a new document
// ──────────────────────────────────────────────────────────────
// Insert a brand-new product of your own design.
// Requirements:
//   - _id: "prod_020" (or higher)
//   - Must include: name, category, price, in_stock, created_at
//   - Must include at least one nested object OR one array field
//   - Category should be one of the existing 5 (or a new one — your choice)
//
// Hint:
//   db.products.insertOne({ ... })
//
// Record: paste your full inserted document into my_answers.md.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 5 — Update a single document
// ──────────────────────────────────────────────────────────────
// Add a `discount_pct` field of 15 to the product with _id "prod_001".
// Use the $set operator so you only update this one field (not replace the whole doc).
//
// Then verify: retrieve the document and confirm the new field is there.
//
// Hint:
//   db.products.updateOne( <filter>, { $set: { field: value } } )
//
// Record: your update query and the result of the verification find.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 6 — Update multiple documents
// ──────────────────────────────────────────────────────────────
// Mark ALL Clothing products with `featured: true`.
// Use updateMany — you should update 5 documents (4 original + your insert, if it was Clothing).
//
// Then verify: count how many Clothing products now have featured = true.
//
// Hint:
//   db.products.updateMany( <filter>, { $set: { featured: true } } )
//   db.products.countDocuments({ category: "Clothing", featured: true })
//
// Record: your update query and the matched/modified counts from the result.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 7 — Delete a document
// ──────────────────────────────────────────────────────────────
// Delete the product with _id "prod_020" (or whichever _id you used in Task 4).
//
// Then verify: try to find it — confirm it returns null.
//
// Hint:
//   db.products.deleteOne({ _id: "prod_020" })
//   db.products.findOne({ _id: "prod_020" })
//
// Record: your delete query and the deletedCount from the result.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 8 — Aggregation pipeline
// ──────────────────────────────────────────────────────────────
// Write an aggregation pipeline that:
//   1. Groups documents by category
//   2. Counts the number of products per category ($sum: 1)
//   3. Calculates the average price per category ($avg: "$price")
//   4. Rounds the average price to 2 decimal places (use $round in a $project stage)
//   5. Sorts results by average price descending
//
// Hint — pipeline structure:
//   db.products.aggregate([
//     { $group: { _id: "$category", count: { $sum: 1 }, avg_price: { $avg: "$price" } } },
//     { $project: { category: "$_id", count: 1, avg_price: { $round: ["$avg_price", 2] }, _id: 0 } },
//     { $sort: { avg_price: -1 } }
//   ])
//
// Record: your full pipeline query AND a table of results in my_answers.md.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 9 — Query a nested field
// ──────────────────────────────────────────────────────────────
// Find all products where specs.ram equals "16GB".
// Use dot notation to access the nested field.
//
// Hint:
//   db.products.find({ "specs.ram": "16GB" })
//
// How many products have 16GB RAM? What are their names and prices?
// Why do Books and Clothing products not appear in these results?
//
// Record: your query, the results, and your explanation.

// YOUR CODE HERE:


// ──────────────────────────────────────────────────────────────
// TASK 10 — Your own business query
// ──────────────────────────────────────────────────────────────
// Write any query that answers an interesting business question.
// This is open-ended — be creative. Some ideas to spark thinking:
//
//   - Which products have reviews with an average score above 4.5?
//   - What is the total inventory value (sum of price) per category?
//   - Which products are out of stock and cost more than $200?
//   - Are there any products that have certifications?
//   - Which product has the most reviews?
//
// You can use find(), aggregate(), or a combination.
//
// Record: your question, your query, and your answer/insight in my_answers.md.

// YOUR CODE HERE:
