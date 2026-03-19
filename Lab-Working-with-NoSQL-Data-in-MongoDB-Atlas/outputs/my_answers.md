# My Answers — Lab: Working with NoSQL Data in MongoDB Atlas

**Module:** 5 — Introduction to NoSQL and Non-Relational Databases
**Name:** ___________________________
**Date:** ___________________________

---

## Part 1: CRUD Operations

### Task 1 — Explore the collection

**Your query:**
```javascript
// paste here
```

**Total document count:**

**Distinct categories:**

---

### Task 2 — Filter by category and price

**Your query:**
```javascript
// paste here
```

**Number of Electronics products under $500:**

**Products returned (names + prices):**

---

### Task 3 — Sort and limit

**Your query:**
```javascript
// paste here
```

**Top 5 most expensive in-stock products:**

| Name | Price |
|------|-------|
|      |       |
|      |       |
|      |       |
|      |       |
|      |       |

---

### Task 4 — Insert a new document

**Your inserted document (full JSON):**
```javascript
// paste here
```

**Confirmation — findOne result:**
```javascript
// paste here
```

---

### Task 5 — Update a single document

**Your update query:**
```javascript
// paste here
```

**Verification — document after update (relevant fields only):**
```javascript
// paste here
```

---

### Task 6 — Update multiple documents

**Your updateMany query:**
```javascript
// paste here
```

**Result (matchedCount / modifiedCount):**

**Verification count query + result:**
```javascript
// paste here
```

---

### Task 7 — Delete a document

**Your delete query:**
```javascript
// paste here
```

**deletedCount:**

**Verification — findOne after delete:**
```javascript
// paste here (should be null)
```

---

## Part 2: Aggregation Pipeline

### Task 8 — Group by category, average price

**Your aggregation pipeline:**
```javascript
// paste here
```

**Results:**

| Category | Product Count | Avg Price |
|----------|--------------|-----------|
|          |              |           |
|          |              |           |
|          |              |           |
|          |              |           |
|          |              |           |

---

### Task 9 — Query a nested field

**Your query:**
```javascript
// paste here
```

**Products returned:**

| Name | specs.ram | Price |
|------|-----------|-------|
|      |           |       |

**Why don't Books and Clothing appear in these results?**

_Your explanation:_

---

### Task 10 — Your own business query

**Your business question:**

**Your query:**
```javascript
// paste here
```

**Results and insight:**

---

## Part 3: MongoDB vs SQL Comparison

### Question 1

_The MongoDB catalog uses a single `products` collection with a flexible schema. The SQL version in `products_sql_equivalent.sql` uses 6 tables. What are 2 advantages of the MongoDB approach and 2 advantages of the SQL approach for this product catalog use case?_

**2 advantages of MongoDB:**

1.
2.

**2 advantages of SQL:**

1.
2.

---

### Question 2

_In MongoDB, you can add a new field (`discount_pct`) to a single document without changing any schema. In PostgreSQL, you would need to `ALTER TABLE`. For a team that ships product features every week, which approach is easier to maintain? What risks does the MongoDB approach introduce?_

**Your answer:**

---

### Question 3

_The MongoDB aggregation in Task 8 (group by category, average price) required a pipeline with `$group`. Write the SQL equivalent of this query below. Which felt more readable to you, and why?_

**SQL equivalent:**
```sql
-- your SQL here
```

**Which felt more readable and why:**

---

## AI Reflection

Use an AI assistant of your choice and ask:

> *"Explain what a vector database is and how it differs from a document store like MongoDB. When would you use each one? Give me a concrete example of a production AI system that uses each."*

**Summarize the AI's response in your own words (3–5 sentences):**

> Your summary:

**Did the AI's explanation of RAG (Retrieval-Augmented Generation) match what you read in the module? What would you add or correct?**

> Your answer:

**Did anything in the AI response surprise you or challenge what you assumed?**

> Your answer:

---

## Final Reflection

What is the single most important thing you learned in this lab about the difference between document databases and relational databases?

_Your answer:_

---

## Stretch Goal (Optional)

### Index Performance Comparison

**Query explain BEFORE index:**
```javascript
// paste executionStats output here
```

**totalDocsExamined (before):**
**executionTimeMillis (before):**

**Create index query:**
```javascript
// paste here
```

**Query explain AFTER index:**
```javascript
// paste executionStats output here
```

**totalDocsExamined (after):**
**executionTimeMillis (after):**

**Your observations:**

_Does the index make a measurable difference at 19 documents? At what data size would you expect to see a meaningful improvement?_
