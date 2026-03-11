# Instructor Guide — Module 5: Introduction to NoSQL and Non-Relational Databases

---

## Session Overview

| Item | Detail |
|------|--------|
| Duration | 120 minutes |
| Format | Instruction + Lab |
| Tools | MongoDB Atlas, mongosh |
| Difficulty | Intermediate |

---

## Timing Breakdown

| Time | Activity |
|------|----------|
| 0:00 – 0:05 | Welcome & module framing |
| 0:05 – 0:30 | LO1 — NoSQL types and their applications (diagram walkthrough, comparison table) |
| 0:30 – 0:50 | LO2 — Deep dive into the four data models (live code demos per model) |
| 0:50 – 1:00 | LO3 — When to use NoSQL: decision flowchart and polyglot persistence |
| 1:00 – 1:05 | Lab introduction and setup check |
| 1:05 – 1:55 | Lab: Working with NoSQL Data in MongoDB Atlas |
| 1:55 – 2:00 | Debrief & preview of Module 6 |

---

## Key Concepts to Emphasize

1. **"Not Only SQL"** — NoSQL is an expansion of the toolkit, not a replacement. Most production systems use both relational and non-relational databases. Help learners understand this is about adding tools, not discarding what they know.

2. **Each NoSQL type solves a different problem** — Document ≠ Key-Value ≠ Columnar ≠ Graph. Students often lump them together. Spend time making each type's use case concrete with a real-world example (product catalog, session cache, IoT stream, fraud ring).

3. **Schema-on-read vs schema-on-write** — PostgreSQL enforces structure at write time; MongoDB interprets structure at read time. This trade-off has consequences: flexibility comes at the cost of data consistency if not managed at the application layer.

4. **PostgreSQL's `jsonb` as a bridge** — Before a team adopts MongoDB, they should evaluate whether `jsonb` in PostgreSQL is sufficient. Many workloads that "sound" like document problems can be handled relationally. Reinforce this during the LO3 section.

5. **Polyglot persistence is normal — but has a cost** — Large systems commonly run 3–5 different database types. Each adds operational burden (backups, monitoring, on-call runbooks, hiring). Students should understand the trade-off clearly before recommending a new database type.

---

## Common Misconceptions

**1. "NoSQL means no SQL"**
Many students interpret the name literally. Correct this early in LO1. Cassandra CQL is almost identical to SQL. BigQuery uses standard SQL. Even MongoDB Atlas supports SQL through Atlas SQL interface. The name means "Not Only SQL." Use the 🧠 callout in the README to anchor this.

**2. "NoSQL is always faster"**
Students often come in with the belief that MongoDB or Redis is universally faster than PostgreSQL. Clarify: Redis is faster for key lookups because it's in-memory — that's a fair comparison. But MongoDB vs PostgreSQL for a complex query with a well-designed schema and proper indexes? PostgreSQL frequently wins. Speed depends entirely on the workload and the data model fit. MongoDB is faster when the data is genuinely document-shaped and you avoid cross-collection joins.

**3. "NoSQL replaces relational databases"**
A related misconception: if NoSQL is newer and scales better, why use PostgreSQL at all? Counter this by pointing to ACID guarantees, the maturity of SQL tooling (every BI tool speaks SQL), and the reality that most business data is naturally relational (orders belong to customers, line items belong to orders). Relational databases are not going away — they are the backbone of most financial, healthcare, and e-commerce systems.

---

## Discussion Prompts

**1.** "You are designing the backend for a food delivery app. You have orders (each tied to a customer and a restaurant), a menu (which changes daily and has complex item options/modifiers), real-time driver location tracking, and a friend-referral network. Which database type would you use for each, and why?"

*Expected outcome:* Students should identify: PostgreSQL for orders and customers (ACID, relational); MongoDB for the menu (variable structure, frequent schema changes); Redis for driver location (real-time, in-memory, key by driver ID); potentially Neo4j or PostgreSQL for the referral graph depending on query depth needed.

**2.** "A startup tells you they are switching from PostgreSQL to MongoDB because 'NoSQL scales better.' What questions would you ask them before agreeing or disagreeing with this decision?"

*Expected outcome:* Questions like: What is the current scale — have they actually hit a PostgreSQL limit? Is their data genuinely document-shaped, or is it relational? Do they need ACID transactions? Have they tried indexing and connection pooling? What is the migration cost? This surfaces critical thinking about evidence-based architectural decisions.

---

## Notes

### Atlas Account Setup (Before Class)

Ask students to create a free MongoDB Atlas account **before** the session. The M0 free tier is sufficient for all lab activities. Steps:
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and sign up.
2. Create a new project and deploy a free M0 cluster (any cloud region works).
3. Under **Security → Database Access**, create a database user with a username and password.
4. Under **Security → Network Access**, add IP address `0.0.0.0/0` (allow all) for lab simplicity.
5. Click **Connect** → **Connect with MongoDB Shell** and copy the `mongosh` connection string.

If students arrive without an account, the setup takes approximately 5–7 minutes. Have the instructions ready on a slide.

### mongosh vs Compass

The lab uses **mongosh** (the CLI shell), which is the recommended approach for this course — it reinforces command fluency and maps directly to the JavaScript-based query examples in the README. However, students who struggle with the CLI can use **MongoDB Compass** (the GUI) to browse collections and run queries visually. Compass is available at [mongodb.com/products/compass](https://www.mongodb.com/products/compass).

For the aggregation tasks in Part 2, Compass has an Aggregation Pipeline Builder that can help students who find the pipeline syntax confusing. Suggest it as a debugging aid, not as the primary interface.

### Free Tier Limitations

The M0 free tier limits:
- **Storage:** 512MB
- **Connections:** 100 simultaneous connections
- **No dedicated RAM/CPU** — queries may be slower than a production cluster
- **No backups** — automated backup requires M10+

None of these limits affect the lab at the scale of 18–20 documents. However, students should be aware that real workloads at scale require a paid tier.

### Seeding the Database

The lab uses `load("data/seed_products.json")` to populate the database. This is the mongosh `load()` function, which executes a JavaScript file in the current shell context. Students need to:
1. Clone or download the module directory.
2. `cd` into the `Lab-Working-with-NoSQL-Data-in-MongoDB-Atlas/` directory before starting mongosh.
3. Run `mongosh <connection_string>`, then `use ecommerce_db`, then `load("data/seed_products.json")`.

Alternatively, students can copy-paste the `db.products.insertMany([...])` array from the JSON file directly into the mongosh shell. This is the fallback if `load()` has a file path issue on Windows.

### Delivery Note: LO2 Code Demos

The four code examples in LO2 (MongoDB, Redis, Cassandra, Neo4j) are meant to be shown and explained, not run live in class — students do not have Cassandra or Neo4j set up. Show the code in the README and walk through the logic verbally, emphasizing the structural differences between each model's query approach. Only the MongoDB example should be run live (in Atlas during the Follow-Along).
