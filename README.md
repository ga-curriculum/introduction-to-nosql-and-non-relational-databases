# Module 5: Introduction to NoSQL and Non-Relational Databases

**Session Time:** 120 minutes

![Module](https://img.shields.io/badge/Module_5-Introduction_to_NoSQL-58A6FF?style=for-the-badge)
![Duration](https://img.shields.io/badge/Duration-120_min-3FB950?style=for-the-badge)
![Tools](https://img.shields.io/badge/Tools-MongoDB_Atlas-F78166?style=for-the-badge&logo=mongodb&logoColor=white)
![Level](https://img.shields.io/badge/Level-Intermediate-BC8CFF?style=for-the-badge)

---

## Prerequisites

- Completion of Module 4: Scaling Databases for Performance and Reliability
- Understanding of relational schemas, tables, and SQL queries (Modules 2–3)
- Familiarity with the CAP theorem and consistency trade-offs (Module 4)
- A MongoDB Atlas account (free tier is sufficient — sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas))

---

## Table of Contents

1. [Learning Objectives](#learning-objectives)
2. [What You Will Learn](#what-you-will-learn)
3. [Identifying NoSQL Types and Their Applications](#identifying-nosql-types-and-their-applications)
4. [Describing the Four Data Models](#describing-the-four-data-models)
5. [Evaluating When to Use NoSQL](#evaluating-when-to-use-nosql)
6. [Wrap-Up Reflection](#wrap-up-reflection)
7. [Resources](#resources)

---

## Learning Objectives

By the end of this module, you'll be able to:

- Identify different types of NoSQL databases and their ideal applications.
- Describe document, key-value, columnar, and graph data models.
- Evaluate when to use NoSQL over relational systems.

---

## What You Will Learn

If a relational database is like a spreadsheet — every row has the same columns, every column has a defined type — then a document database is like a filing cabinet: each folder can hold different types of documents with different structures, and you can search the contents without knowing the exact shape of every file. This module introduces the four major categories of NoSQL databases and the reasoning behind each one. You will learn what problems drove engineers to create alternatives to the relational model, and how each NoSQL type solves a specific class of problem differently. By the end of the session, you will be able to look at a data problem and select the right storage tool — not just the one you already know. The lab reinforces this by putting you inside MongoDB Atlas with a real product catalog, giving you hands-on practice before Module 6 goes deeper into document and key-value workflows.

> 💡 **Big idea:** NoSQL is not a replacement for relational databases — it is an expansion of your toolkit, and knowing when to reach for MongoDB, Redis, or Cassandra is what separates a data engineer from someone who only knows one way to store data.

---

## Identifying NoSQL Types and Their Applications

### The NoSQL Landscape

The term "NoSQL" emerged around 2009 to describe a wave of databases built for specific workloads that relational systems struggled with: massive horizontal scale, flexible schemas, and ultra-low-latency access. The name is commonly interpreted as "Not Only SQL" — acknowledging that SQL is a powerful tool but not the only one.

There are four major categories, each optimized for a different data shape and access pattern:

| Category | Core Idea | Primary Strength |
|---|---|---|
| **Document Store** | Data as self-contained JSON-like documents | Flexible schema, rich nested data |
| **Key-Value Store** | Instant lookup by a single key | Sub-millisecond reads, caching |
| **Columnar Store** | Wide rows with dynamic columns | Write throughput, time-series, analytics |
| **Graph Database** | Nodes and edges as first-class objects | Relationship traversal at any depth |

The diagram below maps the landscape and shows the most widely used system in each category:

```mermaid
flowchart TD
    NS["NoSQL Databases\n(Non-Relational)"]
    DV["Document\nStores"]
    KV["Key-Value\nStores"]
    CO["Columnar\nStores"]
    GR["Graph\nDatabases"]
    DVE["MongoDB\nCouchDB\nFirestore"]
    KVE["Redis\nDynamoDB\nMemcached"]
    COE["Cassandra\nHBase\nBigTable"]
    GRE["Neo4j\nAmazon Neptune\nTigerGraph"]
    NS --> DV & KV & CO & GR
    DV --> DVE
    KV --> KVE
    CO --> COE
    GR --> GRE
    style NS  fill:#161B22,color:#E3B341,stroke:#E3B341
    style DV  fill:#161B22,color:#F78166,stroke:#F78166
    style KV  fill:#161B22,color:#3FB950,stroke:#3FB950
    style CO  fill:#161B22,color:#BC8CFF,stroke:#BC8CFF
    style GR  fill:#161B22,color:#E3B341,stroke:#E3B341
    style DVE fill:#2A1C1C,color:#F78166,stroke:#F78166
    style KVE fill:#1A2A1A,color:#3FB950,stroke:#3FB950
    style COE fill:#1A1A2E,color:#BC8CFF,stroke:#BC8CFF
    style GRE fill:#2A2A1A,color:#E3B341,stroke:#E3B341
```

The diagram below shows the four models side by side, visualizing how each one structures data differently:

![NoSQL Data Model Comparison](assets/nosql_data_models.png)

### Type-by-Type Overview

**Document stores** (MongoDB, CouchDB, Firestore) represent each record as a self-contained document — typically JSON or BSON. Documents in the same collection can have completely different fields, making this model ideal when data shapes vary across records: product catalogs, user profiles, content management systems, and event logs.

**Key-value stores** (Redis, DynamoDB, Memcached) provide the simplest possible interface: store a value under a key, retrieve it by that key. Every lookup is O(1). There is no concept of querying by content — you must know the key. This makes key-value stores the fastest database tier in most architectures, typically used for session management, caching, real-time leaderboards, and rate limiting.

**Columnar stores** (Cassandra, HBase, Google Bigtable) are sometimes called "wide-column" stores. Each row has a unique key, and the columns for each row can be different — meaning most cells are empty. This sparse structure is highly efficient for time-series data, IoT sensor streams, analytics event logs, and any workload that requires extremely high write throughput at scale.

**Graph databases** (Neo4j, Amazon Neptune, TigerGraph) model data as nodes (entities) and edges (relationships). The relationships are first-class objects with their own properties. When your core question is about how things are connected — fraud rings, social networks, recommendation paths, supply chain dependencies — graph databases answer it orders of magnitude faster than a relational JOIN chain.

### Comparison Table

| Model | Best for | Examples | Query style | Schema |
|---|---|---|---|---|
| Document | Variable-schema records, catalogs, profiles | MongoDB, CouchDB | MQL / aggregation pipeline | Flexible (schema-on-read) |
| Key-Value | Caching, sessions, counters, leaderboards | Redis, DynamoDB | GET / SET / SCAN | None (opaque values) |
| Columnar | Time-series, IoT, high-write analytics | Cassandra, HBase | CQL (SQL-like) | Query-driven design |
| Graph | Fraud detection, social, recommendations | Neo4j, Neptune | Cypher / Gremlin | Flexible (node/edge properties) |

> 🧠 **Key concept:** NoSQL does not mean "No SQL" — many NoSQL databases have SQL-like query languages (Cassandra CQL, Google BigQuery). The name means "Not Only SQL" — acknowledging that SQL is one tool among many.

### Follow-Along: Connect to MongoDB Atlas and Insert Your First Document

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com) and create a free M0 cluster.
2. Click **Connect** → **Shell** and copy the `mongosh` connection string.
3. In your terminal, paste the connection string and authenticate.
4. Run the ping command to confirm the connection:

```javascript
// Confirm the connection is healthy
db.runCommand({ ping: 1 })
// Expected: { ok: 1 }
```

5. Switch to a new database and insert a document with a flexible schema:

```javascript
// Create (or switch to) the ecommerce_db database
use ecommerce_db

// Insert a product — note it has a nested specs object and a tags array
db.products.insertOne({
  _id: "prod_demo",
  name: "Wireless Mouse",
  category: "Electronics",
  price: 49.99,
  specs: { dpi: 1600, connectivity: "USB-C", battery: "AA" },
  tags: ["mouse", "wireless", "peripheral"],
  in_stock: true
})

// Retrieve it to confirm
db.products.findOne({ _id: "prod_demo" })
```

No `CREATE TABLE`. No schema definition. The document was stored and retrieved immediately.

---

## Describing the Four Data Models

### Document Model — MongoDB

A document in MongoDB is a BSON object (Binary JSON) stored in a **collection**. Collections group related documents but impose no structure requirements. A single collection can contain documents with entirely different fields.

The key structural features are:
- **Nested objects**: sub-documents embedded directly inside the parent
- **Arrays**: ordered lists of values or nested documents
- **Rich types**: dates, binary data, ObjectId references, decimals

```javascript
// Inserting a product document — note the nested specs and tags array
db.products.insertOne({
  _id: "prod_001",
  name: "Laptop Pro 16",
  category: "Electronics",
  price: 1299.99,
  specs: {
    ram: "16GB",
    storage: "512GB SSD",
    cpu: "Apple M3",
    display: "16-inch Retina"
  },
  tags: ["laptop", "apple", "professional"],
  in_stock: true,
  reviews: [
    { user: "alice", score: 5, text: "Excellent performance" },
    { user: "bob",   score: 4, text: "Great but pricey" }
  ]
})
```

The same collection can hold a book with no `specs` field and no `reviews`, or a clothing item with a `sizes` array and a `material` field. MongoDB will not reject either — this is the **schema-on-read** model: structure is interpreted at query time, not enforced at write time.

> ⚠️ **Warning:** MongoDB does not enforce a schema by default. Two documents in the same collection can have entirely different fields. This is powerful but requires application-level validation — without it, you can end up with data inconsistency at query time.

**Querying document data** uses the MongoDB Query Language (MQL):

```javascript
// Find all Electronics products under $1,500 with 16GB RAM
db.products.find({
  category: "Electronics",
  price: { $lt: 1500 },
  "specs.ram": "16GB"          // dot notation to query nested fields
})

// Aggregation: average price per category
db.products.aggregate([
  { $group: { _id: "$category", avg_price: { $avg: "$price" }, count: { $sum: 1 } } },
  { $sort: { avg_price: -1 } }
])
```

---

### Key-Value Model — Redis

Redis stores every value under a string key. The value can be a string, number, hash, list, set, sorted set, or stream. All data lives in memory (with optional disk persistence), making it the fastest database tier in most stacks.

```bash
# Cache a user session (expires in 30 minutes)
SET session:user:42 '{"user_id": 42, "name": "Alice", "role": "admin"}' EX 1800

# Retrieve it
GET session:user:42

# Increment a rate-limit counter
INCR rate_limit:api:user:42
EXPIRE rate_limit:api:user:42 60

# Store a sorted set for a leaderboard
ZADD leaderboard 9850 "alice" 8720 "bob" 9100 "carol"
ZREVRANGE leaderboard 0 2 WITHSCORES  -- top 3 players
```

Key design matters enormously in Redis. A common convention is `object_type:id:field` — for example, `session:user:42` or `cache:product:99`. Because there is no query language, the only way to retrieve a value is to already know its key.

> 🧠 **Key concept:** Redis stores all data in memory, making it the fastest database tier in most architectures. It is rarely used as a primary data store — instead, it sits in front of PostgreSQL or MongoDB as a caching layer, absorbing 80–95% of read traffic.

**Common Redis use cases in production:**
- Session tokens (authenticated web requests)
- API rate limiting (INCR + EXPIRE per user key)
- Real-time leaderboards (sorted sets)
- Pub/sub messaging (lightweight event bus)
- Distributed locks (SETNX with expiry)

---

### Columnar Model — Cassandra

Apache Cassandra is a distributed columnar store designed for extreme write throughput and linear horizontal scalability. It has no single point of failure — every node is equal, and data is replicated across multiple nodes automatically.

Cassandra uses **CQL (Cassandra Query Language)**, which resembles SQL but has critical differences:

```sql
-- Cassandra uses CQL (Cassandra Query Language), which resembles SQL
-- Primary key design is critical — it determines data distribution and query patterns
CREATE TABLE user_activity (
    user_id       UUID,
    activity_date DATE,
    event_type    TEXT,
    metadata      MAP<TEXT, TEXT>,
    PRIMARY KEY (user_id, activity_date)
) WITH CLUSTERING ORDER BY (activity_date DESC);

-- Write-optimized: inserts are always fast regardless of table size
INSERT INTO user_activity (user_id, activity_date, event_type, metadata)
VALUES (uuid(), '2025-03-10', 'login', {'ip': '192.168.1.1', 'device': 'mobile'});

-- Query must include the partition key
SELECT * FROM user_activity WHERE user_id = <uuid> LIMIT 100;
```

The **partition key** (`user_id` above) determines which node stores the data. The **clustering key** (`activity_date`) controls the sort order within each partition. This design means every read goes directly to the correct node — no scatter-gather across the cluster.

> ⚠️ **Warning:** In Cassandra, you design tables around your query patterns, not around your data relationships. There is no JOIN in Cassandra — if you need data from two "tables," you either denormalize it into one table or make two separate queries.

**Cassandra shines when:**
- Write volume is very high (millions of events per second)
- Data is naturally time-ordered (IoT, clickstreams, financial ticks)
- The system must survive multiple node failures without downtime
- Reads always filter by a known partition key

---

### Graph Model — Neo4j

A graph database stores data as **nodes** (entities) and **edges** (relationships). Both nodes and edges can have properties. The power is in **traversal** — following a chain of relationships without computing expensive JOINs.

Neo4j uses **Cypher**, a pattern-matching query language designed to look like the graph it queries:

```cypher
// Create nodes
CREATE (alice:Person { name: "Alice", age: 34 })
CREATE (bob:Person { name: "Bob", age: 29 })
CREATE (techcorp:Company { name: "TechCorp", industry: "Software" })
CREATE (laptop:Product { name: "Laptop Pro", price: 1299 })

// Create relationships
CREATE (alice)-[:FRIENDS_WITH { since: 2019 }]->(bob)
CREATE (bob)-[:WORKS_AT { role: "Engineer" }]->(techcorp)
CREATE (alice)-[:PURCHASED { date: "2025-01-15" }]->(laptop)

// Traverse: who are Alice's friends who work at TechCorp?
MATCH (alice:Person { name: "Alice" })-[:FRIENDS_WITH]->(friend)-[:WORKS_AT]->(company)
RETURN friend.name, company.name
```

The Cypher pattern `(a)-[:REL]->(b)` reads almost like a sentence: "find a node `a` connected to node `b` by a relationship of type `REL`." Traversal depth can be extended to arbitrary hops: `[:FRIENDS_WITH*1..6]` finds friends-of-friends up to 6 degrees of separation — a query that would require 6 self-joins in SQL.

> 🧠 **Key concept:** Graph databases excel when the relationship between data points is as important as the data itself. Fraud detection, recommendation engines, and network analysis are cases where a relational JOIN across many tables becomes thousands of times slower than a graph traversal.

**Graph databases are the right choice when:**
- The central questions are "how are these entities connected?"
- Relationship depth is variable or unknown (social graphs, fraud rings)
- You need to traverse paths efficiently at query time
- Relationship properties matter (e.g., `since`, `role`, `score`)

---

## Evaluating When to Use NoSQL

### Decision Framework

Choosing a database is an architectural decision with long-term consequences. The flowchart below guides you through the most important questions:

```mermaid
flowchart TD
    Q1{"Is your schema\nfixed and well-defined?"}
    Q2{"Do you need\nACID transactions?"}
    Q3{"Is read speed\nthe top priority?"}
    Q4{"Are relationships\nthe core of your data?"}
    Q5{"Is data volume\nextremely large?"}
    SQL["Use PostgreSQL\n(Relational)"]
    DOC["Use MongoDB\n(Document Store)"]
    KV["Use Redis\n(Key-Value Cache)"]
    GR["Use Neo4j\n(Graph DB)"]
    COL["Use Cassandra\n(Columnar Store)"]
    Q1 -->|Yes| Q2
    Q1 -->|No| Q4
    Q2 -->|Yes| SQL
    Q2 -->|No| Q3
    Q3 -->|Yes| KV
    Q3 -->|No| DOC
    Q4 -->|Yes| GR
    Q4 -->|No| Q5
    Q5 -->|Yes| COL
    Q5 -->|No| DOC
    style Q1  fill:#161B22,color:#E3B341,stroke:#E3B341
    style Q2  fill:#161B22,color:#E3B341,stroke:#E3B341
    style Q3  fill:#161B22,color:#E3B341,stroke:#E3B341
    style Q4  fill:#161B22,color:#E3B341,stroke:#E3B341
    style Q5  fill:#161B22,color:#E3B341,stroke:#E3B341
    style SQL fill:#1C2A3A,color:#58A6FF,stroke:#58A6FF
    style DOC fill:#2A1C1C,color:#F78166,stroke:#F78166
    style KV  fill:#1A2A1A,color:#3FB950,stroke:#3FB950
    style GR  fill:#2A2A1A,color:#E3B341,stroke:#E3B341
    style COL fill:#1A1A2E,color:#BC8CFF,stroke:#BC8CFF
```

### Detailed Comparison

| Use case | Data model | Schema | Consistency | Typical throughput | When to choose |
|---|---|---|---|---|---|
| Financial transactions, ERP | PostgreSQL (Relational) | Fixed | Strong (ACID) | Thousands/sec | Strict consistency, complex joins, regulated data |
| Product catalogs, CMS, user profiles | MongoDB (Document) | Flexible | Tunable | Tens of thousands/sec | Variable document shape, rapid iteration, nested data |
| Session caches, rate limiting | Redis (Key-Value) | None | Eventual (configurable) | Millions/sec | Sub-millisecond reads, ephemeral data, real-time counters |
| IoT streams, time-series, clickstreams | Cassandra (Columnar) | Query-driven | Tunable (eventual by default) | Millions writes/sec | Extreme write volume, time-ordered data, multi-region |
| Fraud detection, social graphs | Neo4j (Graph) | Flexible | Strong | Thousands of traversals/sec | Relationship depth, connected data, path queries |

### PostgreSQL as the Bridge: JSONB

Before reaching for MongoDB, consider that PostgreSQL supports semi-structured data natively through its `jsonb` column type. This can handle many document-style workloads without leaving the relational ecosystem:

```sql
-- PostgreSQL can store and query JSON natively with jsonb
CREATE TABLE products_json (
    id   SERIAL PRIMARY KEY,
    data JSONB NOT NULL
);

INSERT INTO products_json (data) VALUES
('{"name": "Laptop Pro", "category": "Electronics", "specs": {"ram": "16GB"}, "tags": ["laptop", "pro"]}');

-- Query nested JSON fields
SELECT data->>'name' AS name, data->'specs'->>'ram' AS ram
FROM products_json
WHERE data->>'category' = 'Electronics';

-- Index a JSONB field for performance
CREATE INDEX idx_products_category ON products_json ((data->>'category'));
```

`jsonb` is indexed, binary-stored, and queryable with operators like `@>` (contains) and `?` (key exists). For many teams, this eliminates the need for a separate MongoDB deployment.

> ✅ **Best practice:** Start with PostgreSQL. It handles more workloads than most engineers expect, and its JSON column support (`jsonb`) gives you MongoDB-like flexibility within a relational context. Only migrate to a specialized NoSQL system when you have a concrete, measured reason — not because it sounds modern.

### Polyglot Persistence

Most production systems at scale do not choose a single database — they use multiple databases, each playing the role it is best suited for. This is called **polyglot persistence**:

- PostgreSQL stores the authoritative transactional record (orders, payments, user accounts)
- MongoDB stores flexible product catalog documents and content
- Redis caches hot data and manages sessions in front of both
- Cassandra stores the event stream (clicks, views, sensor readings)
- Neo4j powers the recommendation engine (who bought this also bought...)

The challenge of polyglot persistence is operational complexity: each system has its own backup strategy, scaling approach, monitoring requirements, and failure modes. This is why you should add a new database type only when there is a clear, measured need.

---

---

## AI Integration: NoSQL Databases in AI Pipelines

![AI Integration](https://img.shields.io/badge/AI_Integration-Enabled-E3B341?style=for-the-badge&logo=anthropic&logoColor=white)

The four NoSQL data models you studied in this module map directly onto the four most common data storage problems in AI systems. Understanding which model fits which AI use case is one of the most practical decisions a data engineer makes when designing an AI-powered platform.

### Document Stores for AI Training Data and Model Outputs

AI models train on examples — and examples rarely have a fixed schema. A sentiment analysis model trains on customer reviews, which have a star rating, a text body, and sometimes a title, sometimes a photo, sometimes a verified-purchase flag. A content moderation model trains on social posts, which have text, sometimes images, sometimes location tags. This schema variability is exactly the problem document stores solve.

```javascript
// Training example for a sentiment model — stored in MongoDB
// Schema varies by review type: no rigid column structure needed
{
  "_id": "review_00423",
  "source": "product_reviews",
  "text": "Battery life is excellent but the screen scratches easily.",
  "label": "mixed",           // human-annotated label for supervised training
  "confidence": 0.87,         // annotator confidence score
  "metadata": {
    "product_id": "PROD-042",
    "reviewer_tier": "verified",
    "annotation_date": "2025-03-01"
  },
  "model_predictions": [      // predictions from previous model versions
    { "model": "sentiment_v1", "label": "positive", "score": 0.61 },
    { "model": "sentiment_v2", "label": "mixed",    "score": 0.87 }
  ]
}
```

Storing model predictions alongside the source document and the human label lets you query for cases where the model disagreed with the annotator — the most valuable examples for retraining.

### Key-Value Stores for Model Caching and Feature Serving

The most common performance bottleneck in AI systems is not the model itself — it is the data retrieval before inference. A recommendation model that needs a user's purchase history, browsing behaviour, and demographic features to make one prediction may hit the database dozens of times per second. Redis solves this with a pattern called a **feature store cache**:

```
// User feature vector — precomputed and cached, refreshed hourly
SET features:user:12345  '{"total_orders": 14, "avg_order_value": 87.50,
                           "preferred_category": "Electronics",
                           "days_since_last_order": 3}'  EX 3600

// At inference time: one Redis GET instead of three SQL JOINs
GET features:user:12345
```

The TTL (3600 seconds = 1 hour) controls feature freshness. A model making real-time product recommendations can tolerate features that are one hour old. A model detecting fraudulent transactions in the next 30 seconds cannot — it needs features with a 60-second TTL or no cache at all.

### Choosing the Right Model for AI Data

| AI use case | Best data model | Why |
|---|---|---|
| Training dataset storage | Document (MongoDB) | Variable schema per example type |
| Feature cache for inference | Key-Value (Redis) | Sub-millisecond reads, TTL control |
| User activity stream for ML | Columnar (Cassandra) | High write throughput, time-ordered |
| Knowledge graph for RAG | Graph (Neo4j) | Relationship traversal for context retrieval |

> 🧠 **Key insight:** Polyglot persistence — using multiple database types together — is not just a production architecture pattern. It is the standard architecture for AI systems. The PostgreSQL you know handles transactions, MongoDB handles training data, Redis serves features, and each plays to its strengths. The data engineer's job is to know which tool belongs where.

---
### 🧪 Lab Preview: Working with NoSQL Data in MongoDB Atlas

In the companion lab for this module, you will:

1. **Connect** to a MongoDB Atlas cluster and import a product catalog into a collection
2. **Perform** CRUD operations — insert, find, update, and delete documents using mongosh
3. **Build** aggregation pipeline queries to group products by category and calculate statistics
4. **Query** nested fields using dot notation to find products by specific hardware specs
5. **Create** an index and use `.explain("executionStats")` to measure its impact
6. **Compare** the MongoDB document model against the normalized SQL equivalent and articulate the trade-offs

The lab is in [`Lab-Working-with-NoSQL-Data-in-MongoDB-Atlas/README.md`](./Lab-Working-with-NoSQL-Data-in-MongoDB-Atlas/README.md).

---

## Wrap-Up Reflection

1. **Apply to a new scenario:** A social platform stores user profiles, posts, comments, and friendship connections. Describe which database type(s) you would use for each data type and why. Would you use a single database or multiple? What are the operational trade-offs of that choice?

2. **Explain to a colleague:** How would you explain the difference between a document database and a key-value store to a product manager who has never worked with databases? What analogy would you use, and what would you highlight as the single most important practical difference?

3. **Looking ahead:** Module 6 goes hands-on with MongoDB and Redis. Based on what you learned about the document and key-value models today, what do you predict will be the most challenging aspect of working with MongoDB compared to PostgreSQL? What habits from relational thinking might cause problems?

---

## Resources

### Core Reading

- [MongoDB Documentation — Introduction to MongoDB](https://www.mongodb.com/docs/manual/introduction/)
- [Redis Documentation — Data Types](https://redis.io/docs/data-types/)
- [Apache Cassandra Documentation — Data Modeling](https://cassandra.apache.org/doc/latest/cassandra/data_modeling/intro.html)

### Deep Dives

- [Martin Fowler — NoSQL Distilled (book summary)](https://martinfowler.com/books/nosql.html)
- [Neo4j — Graph Database Concepts](https://neo4j.com/docs/getting-started/graph-database/)

### Interactive Practice

- [MongoDB University — MongoDB Basics (free)](https://learn.mongodb.com/learning-paths/introduction-to-mongodb)
- [Redis — Try Redis (browser-based)](https://try.redis.io/)

### Next in This Course

- 📘 Module 6: Working with Document and Key-Value Stores
- 📘 Module 7: Cloud Databases and Data Warehouses
