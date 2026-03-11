# Lab: Working with NoSQL Data in MongoDB Atlas

**Module:** 5 — Introduction to NoSQL and Non-Relational Databases
**Estimated Time:** 60 minutes
**Tools Required:** MongoDB Atlas (free M0 cluster), mongosh

---

## Overview

In this lab, you will import a product catalog into MongoDB Atlas and work through hands-on CRUD and aggregation tasks using the mongosh shell. You will then compare the MongoDB approach side by side with a normalized SQL schema to understand the practical trade-offs between document and relational data models.

---

## Learning Objectives

By completing this lab, you'll be able to:

- Perform CRUD operations (insert, find, update, delete) on a MongoDB collection.
- Build aggregation pipeline queries to group, count, and calculate statistics across documents.
- Compare the document model to a normalized relational schema and articulate the trade-offs.

---

## Setup

### 1. Connect to MongoDB Atlas with mongosh

Replace `<cluster>` and `<username>` with your Atlas cluster URL and database user credentials:

```bash
mongosh "mongodb+srv://<cluster>.mongodb.net/" --apiVersion 1 --username <username>
```

Enter your password when prompted.

### 2. Switch to the lab database

```javascript
use ecommerce_db
```

### 3. Load the seed data

From within the `Lab-Working-with-NoSQL-Data-in-MongoDB-Atlas/` directory, run:

```javascript
load("data/seed_products.json")
```

You should see:

```
Seeded 19 products into ecommerce_db.products
```

> **Tip:** If `load()` has a file path issue, you can paste the `insertMany` array from `data/seed_products.json` directly into the mongosh shell as an alternative.

### 4. Verify the data loaded

```javascript
db.products.countDocuments()
// Expected: 19

db.products.findOne()
// Should return one document
```

---

## Part 1: CRUD Operations

Work through the tasks in `data/lab_starter.js` (Tasks 1–7). Open the file in a text editor alongside your mongosh session and complete each task.

**Tasks covered:**
- Task 1: Count total documents and list all distinct categories
- Task 2: Find Electronics products priced under $500
- Task 3: Find in-stock products sorted by price descending, limit 5
- Task 4: Insert a new product document of your own design
- Task 5: Update a document — add a `discount_pct` field using `$set`
- Task 6: Update multiple documents — mark all Clothing products as `featured: true`
- Task 7: Delete a document by `_id`

As you complete each task, record your queries and results in `outputs/my_answers.md`.

---

## Part 2: Aggregation Pipeline

Work through Tasks 8–10 in `data/lab_starter.js`.

**Tasks covered:**
- Task 8: Group by category — count documents and calculate average price per category, sorted by average price descending
- Task 9: Query a nested field — find all products where `specs.ram` equals `"16GB"` using dot notation
- Task 10: Write your own query that answers an interesting business question

The aggregation pipeline (`$group`, `$sort`, `$project`) is the primary analytics tool in MongoDB. Compare the syntax and readability with the SQL equivalent, which you will write in Part 3.

---

## Part 3: Compare with SQL

Open `data/products_sql_equivalent.sql` in your text editor and read through the normalized schema.

Answer the three comparison questions in `outputs/my_answers.md` under the **Part 3 Comparison** section:

1. The MongoDB catalog uses a single `products` collection with a flexible schema. The SQL version uses 6 tables. What are 2 advantages of the MongoDB approach and 2 advantages of the SQL approach for this product catalog use case?

2. In MongoDB, you can add a new field (`discount_pct`) to a single document without changing any schema. In PostgreSQL, you would need to `ALTER TABLE`. For a team that ships product features every week, which approach is easier to maintain? What risks does the MongoDB approach introduce?

3. The MongoDB aggregation in Task 8 (group by category, average price) required a pipeline with `$group`. Write the SQL equivalent of this query. Which felt more readable to you, and why?

---

## Deliverables

Save your answers in `outputs/my_answers.md`:

- [ ] Task 1: Count and distinct categories query + results
- [ ] Task 2: Electronics under $500 query + results
- [ ] Task 3: In-stock, sorted, limited query + results
- [ ] Task 4: Your inserted product document (paste the full document)
- [ ] Task 5: Update query for `discount_pct` field
- [ ] Task 6: Update query for `featured: true` on Clothing
- [ ] Task 7: Delete query and confirmation
- [ ] Task 8: Aggregation pipeline query + results table
- [ ] Task 9: Nested field query + results
- [ ] Task 10: Your custom business query with explanation
- [ ] Part 3: All three comparison questions answered

---

## Stretch Goal (Optional)

Create an index on the `category` field and use `.explain("executionStats")` to compare the query plan before and after:

```javascript
// Without index — check executionStats
db.products.find({ category: "Electronics" }).explain("executionStats")

// Create an index
db.products.createIndex({ category: 1 })

// With index — check executionStats again
db.products.find({ category: "Electronics" }).explain("executionStats")
```

Look for the difference in `totalDocsExamined` and `executionTimeMillis`. Record your observations in `outputs/my_answers.md` under a **Stretch Goal** section. What changed? Does the index matter at this data size? When would it matter?
