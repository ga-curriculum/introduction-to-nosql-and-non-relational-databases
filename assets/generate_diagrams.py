"""
generate_diagrams.py
Module 5 — Introduction to NoSQL and Non-Relational Databases
Database Management with AI Integration | General Assembly

Generates: assets/nosql_data_models.png
A 4-panel side-by-side comparison of NoSQL data models.
"""

import matplotlib
matplotlib.use("Agg")

import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch
import numpy as np

# ── Color palette ──────────────────────────────────────────────────────────────
BG     = "#0D1117"
CARD   = "#161B22"
BORDER = "#30363D"
BLUE   = "#58A6FF"
GREEN  = "#3FB950"
ORANGE = "#F78166"
PURPLE = "#BC8CFF"
YELLOW = "#E3B341"
WHITE  = "#E6EDF3"
MUTED  = "#8B949E"

# ── Figure setup ───────────────────────────────────────────────────────────────
fig, axes = plt.subplots(1, 4, figsize=(22, 10))
fig.patch.set_facecolor(BG)

for ax in axes:
    ax.set_facecolor(CARD)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 14)
    ax.axis("off")
    # Panel border
    for spine in ax.spines.values():
        spine.set_visible(True)
        spine.set_edgecolor(BORDER)
        spine.set_linewidth(1.5)


# ── Helper functions ────────────────────────────────────────────────────────────
def fancy_box(ax, x, y, w, h, color, alpha=1.0, radius=0.3):
    box = FancyBboxPatch(
        (x, y), w, h,
        boxstyle=f"round,pad=0.0,rounding_size={radius}",
        linewidth=1.2,
        edgecolor=color,
        facecolor=color + "22",  # semi-transparent fill
        alpha=alpha,
        zorder=3
    )
    ax.add_patch(box)
    return box

def panel_title(ax, title, subtitle, color):
    ax.text(5, 13.3, title, ha="center", va="center",
            fontsize=13, fontweight="bold", color=color, zorder=5)
    ax.text(5, 12.65, subtitle, ha="center", va="center",
            fontsize=8.5, color=MUTED, style="italic", zorder=5)
    # Divider line
    ax.plot([0.5, 9.5], [12.25, 12.25], color=BORDER, linewidth=1.0, zorder=4)

def label_below(ax, lines, color):
    text = "\n".join(lines)
    ax.text(5, 0.7, text, ha="center", va="center",
            fontsize=8, color=color, linespacing=1.6,
            bbox=dict(boxstyle="round,pad=0.4", facecolor=CARD, edgecolor=color + "55", linewidth=1))


# ── Panel 1: Document Store ─────────────────────────────────────────────────────
ax = axes[0]
panel_title(ax, "Document Store", "MongoDB · CouchDB", ORANGE)

# Outer document box
fancy_box(ax, 0.6, 2.2, 8.8, 9.6, ORANGE, radius=0.4)
ax.text(5, 11.55, "{ document }", ha="center", va="center",
        fontsize=10, fontweight="bold", color=ORANGE, zorder=5)

# Top-level key-value lines
fields_top = [
    ('_id:', '"prod_001"'),
    ('name:', '"Laptop Pro"'),
    ('price:', '1299'),
    ('in_stock:', 'true'),
]
y = 10.7
for key, val in fields_top:
    ax.text(1.4, y, key, ha="left", va="center", fontsize=8.5, color=MUTED, zorder=5)
    ax.text(4.2, y, val, ha="left", va="center", fontsize=8.5, color=WHITE, zorder=5)
    y -= 0.72

# Nested sub-box: specs
fancy_box(ax, 1.0, 5.35, 8.0, 2.35, BLUE, radius=0.3)
ax.text(1.5, 7.45, "specs:", ha="left", va="center", fontsize=8.5, color=BLUE, fontweight="bold", zorder=5)
ax.text(2.3, 6.85, 'ram:', ha="left", va="center", fontsize=8, color=MUTED, zorder=5)
ax.text(4.5, 6.85, '"16GB"', ha="left", va="center", fontsize=8, color=WHITE, zorder=5)
ax.text(2.3, 6.2, 'cpu:', ha="left", va="center", fontsize=8, color=MUTED, zorder=5)
ax.text(4.5, 6.2, '"M3"', ha="left", va="center", fontsize=8, color=WHITE, zorder=5)

# Array indicator: tags
fancy_box(ax, 1.0, 3.9, 8.0, 1.1, GREEN, radius=0.3)
ax.text(1.5, 4.47, 'tags:', ha="left", va="center", fontsize=8.5, color=GREEN, fontweight="bold", zorder=5)
ax.text(3.8, 4.47, '[ "laptop",  "apple", ... ]', ha="left", va="center", fontsize=7.8, color=WHITE, zorder=5)

# Reviews hint
ax.text(1.5, 3.35, 'reviews:', ha="left", va="center", fontsize=8.5, color=PURPLE, zorder=5)
ax.text(4.5, 3.35, '[ { user, score }, ... ]', ha="left", va="center", fontsize=7.8, color=MUTED, zorder=5)

label_below(ax, ["Flexible schema", "Nested structures", "JSON-like documents"], ORANGE)


# ── Panel 2: Key-Value Store ────────────────────────────────────────────────────
ax = axes[1]
panel_title(ax, "Key-Value Store", "Redis · DynamoDB", GREEN)

# Table header
fancy_box(ax, 0.4, 11.2, 4.3, 0.85, GREEN, radius=0.2)
fancy_box(ax, 4.9, 11.2, 4.7, 0.85, GREEN, radius=0.2)
ax.text(2.55, 11.63, "KEY", ha="center", va="center", fontsize=9, fontweight="bold", color=GREEN, zorder=5)
ax.text(7.25, 11.63, "VALUE", ha="center", va="center", fontsize=9, fontweight="bold", color=GREEN, zorder=5)

# Arrow label between columns
ax.text(4.65, 11.63, "→", ha="center", va="center", fontsize=12, color=MUTED, zorder=5)

rows = [
    ("session:abc123",       '{ user_id: 42,\n  name: "Alice" }'),
    ("cache:product:99",     '{ name: "Phone",\n  price: 599 }'),
    ("rate_limit:user:7",    '"42 req/min"'),
    ("leaderboard",          "[ score1, score2,\n  score3 ]"),
]

y = 10.3
for key, val in rows:
    box_h = 1.45 if "\n" in val else 1.0
    fancy_box(ax, 0.4, y - box_h + 0.2, 4.0, box_h - 0.05, GREEN, alpha=0.7, radius=0.2)
    fancy_box(ax, 4.6, y - box_h + 0.2, 5.0, box_h - 0.05, BLUE, alpha=0.7, radius=0.2)
    ax.text(0.7, y - (box_h / 2) + 0.2, key, ha="left", va="center",
            fontsize=7.2, color=GREEN, zorder=5, style="italic")
    ax.text(4.9, y - (box_h / 2) + 0.2, val, ha="left", va="center",
            fontsize=7.2, color=WHITE, zorder=5)
    ax.text(4.65, y - (box_h / 2) + 0.2, "→", ha="center", va="center",
            fontsize=11, color=MUTED, zorder=5)
    y -= box_h + 0.25

label_below(ax, ["Ultra-fast lookups", "No query language", "O(1) access time"], GREEN)


# ── Panel 3: Columnar Store ──────────────────────────────────────────────────────
ax = axes[2]
panel_title(ax, "Columnar Store", "Cassandra · HBase", PURPLE)

col_labels = ["name", "email", "last_login", "phone"]
col_x      = [1.2, 3.1, 5.3, 7.6]
col_w      = 1.65

# Column headers
for lbl, cx in zip(col_labels, col_x):
    fancy_box(ax, cx, 10.8, col_w, 0.85, PURPLE, radius=0.2)
    ax.text(cx + col_w / 2, 11.23, lbl, ha="center", va="center",
            fontsize=7.5, fontweight="bold", color=PURPLE, zorder=5)

# Row key column header
ax.text(0.35, 11.23, "Row Key", ha="center", va="center",
        fontsize=7, color=MUTED, zorder=5)

row_data = [
    ("user:001", [True,  True,  True,  False]),
    ("user:002", [True,  True,  False, False]),
    ("user:003", [True,  False, False, True ]),
]

y_start = 10.1
for rk, filled in row_data:
    ax.text(0.35, y_start - 0.42, rk, ha="center", va="center",
            fontsize=6.8, color=MUTED, zorder=5, style="italic")
    for j, (fill, cx) in enumerate(zip(filled, col_x)):
        color  = PURPLE if fill else BORDER
        alpha  = 1.0    if fill else 0.5
        fcolor = PURPLE + "33" if fill else BORDER + "11"
        box = FancyBboxPatch(
            (cx, y_start - 0.85), col_w, 0.82,
            boxstyle="round,pad=0.0,rounding_size=0.15",
            linewidth=1.0,
            edgecolor=color,
            facecolor=fcolor,
            alpha=alpha,
            zorder=3
        )
        ax.add_patch(box)
        if fill:
            ax.text(cx + col_w / 2, y_start - 0.44, "■", ha="center", va="center",
                    fontsize=10, color=PURPLE, zorder=5)
        else:
            ax.text(cx + col_w / 2, y_start - 0.44, "∅", ha="center", va="center",
                    fontsize=9, color=BORDER, zorder=5)
    # Divider
    ax.plot([0.5, 9.5], [y_start - 0.88, y_start - 0.88], color=BORDER, linewidth=0.5, zorder=4)
    y_start -= 1.5

# Legend
filled_patch = mpatches.Rectangle((0, 0), 1, 1, facecolor=PURPLE + "33", edgecolor=PURPLE, label="Filled")
empty_patch  = mpatches.Rectangle((0, 0), 1, 1, facecolor=BORDER + "11", edgecolor=BORDER, label="Empty (sparse)")
ax.legend(handles=[filled_patch, empty_patch],
          loc="lower center", bbox_to_anchor=(0.5, 0.12),
          fontsize=7, framealpha=0.0, labelcolor=MUTED, handlelength=1.2)

label_below(ax, ["Optimized for writes", "Sparse data OK", "Time-series friendly"], PURPLE)


# ── Panel 4: Graph Database ──────────────────────────────────────────────────────
ax = axes[3]
panel_title(ax, "Graph Database", "Neo4j · Amazon Neptune", YELLOW)

# Node positions
nodes = {
    "Alice":    (3.0, 10.5),
    "Bob":      (7.5, 10.5),
    "TechCorp": (7.5,  6.5),
    "Laptop":   (3.0,  6.5),
}
node_color = {
    "Alice": ORANGE, "Bob": BLUE, "TechCorp": GREEN, "Laptop": PURPLE
}
node_radius = 0.9

# Draw edges first (behind nodes)
edges = [
    ("Alice", "Bob",      "FRIENDS_WITH"),
    ("Bob",   "TechCorp", "WORKS_AT"),
    ("Alice", "Laptop",   "PURCHASED"),
]
for src, tgt, label in edges:
    x1, y1 = nodes[src]
    x2, y2 = nodes[tgt]
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    ax.annotate("", xy=(x2, y2), xytext=(x1, y1),
                arrowprops=dict(
                    arrowstyle="-|>",
                    color=MUTED,
                    lw=1.6,
                    mutation_scale=14,
                    shrinkA=node_radius * 30,
                    shrinkB=node_radius * 30,
                ),
                zorder=2)
    # Rotate label along edge
    angle = np.degrees(np.arctan2(y2 - y1, x2 - x1))
    if angle < -90 or angle > 90:
        angle += 180
    ax.text(mx, my + 0.35, label, ha="center", va="center",
            fontsize=6.8, color=YELLOW, rotation=angle,
            bbox=dict(facecolor=BG, edgecolor="none", pad=1.5), zorder=4)

# Draw nodes
for name, (nx, ny) in nodes.items():
    color = node_color[name]
    circle = plt.Circle((nx, ny), node_radius, color=color + "33",
                         ec=color, linewidth=2.0, zorder=5)
    ax.add_patch(circle)
    ax.text(nx, ny, name, ha="center", va="center",
            fontsize=8.5, fontweight="bold", color=color, zorder=6)

# Node type labels
type_labels = {"Alice": ":Person", "Bob": ":Person", "TechCorp": ":Company", "Laptop": ":Product"}
for name, (nx, ny) in nodes.items():
    ax.text(nx, ny - 1.25, type_labels[name], ha="center", va="center",
            fontsize=7, color=MUTED, style="italic", zorder=5)

label_below(ax, ["Relationship-first", "Graph traversal", "Social / fraud detection"], YELLOW)


# ── Top super-title ────────────────────────────────────────────────────────────
fig.text(0.5, 0.97, "NoSQL Data Models — Four Types Compared",
         ha="center", va="center", fontsize=16, fontweight="bold", color=WHITE)
fig.text(0.5, 0.935, "Module 5  ·  Database Management with AI Integration  ·  General Assembly",
         ha="center", va="center", fontsize=9, color=MUTED)

# ── Layout & save ──────────────────────────────────────────────────────────────
plt.subplots_adjust(left=0.01, right=0.99, top=0.91, bottom=0.05, wspace=0.06)
fig.savefig("assets/nosql_data_models.png", dpi=180, bbox_inches="tight",
            facecolor=BG, edgecolor="none")
print("Saved: assets/nosql_data_models.png")
