---
name: tufte-charts
description: Generate Tufte-style SVG charts for MDX blog posts — no chartjunk, high data-ink ratio, range-frame axes, inline labels
---

# Tufte-Style Chart Generation

Generate inline SVG charts for MDX blog posts following Edward Tufte's principles from *The Visual Display of Quantitative Information*.

## When to trigger

User asks to "add a chart", "visualize this data", "plot this", or "create a graph" in the context of a blog post or MDX file.

## Output format

Inline `<svg>` elements directly in MDX. No external chart library. No React components unless interactivity is required (hover tooltips). Pure SVG keeps the bundle at zero extra bytes.

## Tufte Principles (mandatory)

Every chart MUST follow these rules. Score each chart 0-9 before outputting:

### 1. Data-ink ratio (maximize)
Every pixel of ink should represent data. Remove anything that doesn't encode information:
- NO grid lines (remove them entirely)
- NO background fills or gradients
- NO decorative borders around the chart area
- NO 3D effects
- Use the thinnest readable stroke width (1-1.5px)

### 2. No chartjunk
- NO moiré patterns (hatching, crosshatching)
- NO gradient fills on bars or areas
- NO drop shadows
- NO rounded corners on data elements
- NO decorative icons or illustrations ("ducks")

### 3. Range-frame axes
Axis lines ONLY span the actual data range, not the full plot area:
```svg
<!-- BAD: axis from 0 to max -->
<line x1="40" y1="10" x2="40" y2="190" stroke="#222" />

<!-- GOOD: axis from data-min to data-max only -->
<line x1="40" y1="30" x2="40" y2="170" stroke="#222" stroke-width="1" />
<!-- Tick at min value -->
<line x1="36" y1="170" x2="40" y2="170" stroke="#222" />
<!-- Tick at max value -->
<line x1="36" y1="30" x2="40" y2="30" stroke="#222" />
```

### 4. Inline labels (no legends)
Label data directly on or next to the data element:
```svg
<!-- BAD: separate legend box -->
<!-- GOOD: label at the end of the line -->
<text x="385" y="52" font-size="11" fill="#555">Revenue</text>
```

### 5. Small multiples
For comparisons across categories, use a grid of small charts with shared scales — not one busy chart with many overlapping lines.

### 6. Lie factor = 1
The visual representation of a number must be proportional to the number itself. A value that is 2x larger must be visually 2x larger.

### 7. Muted palette
- Primary data: `var(--accent)` (the site's accent color, default `#025F4C`)
- Secondary data: `#888`
- Tertiary: `#bbb`
- NEVER use rainbow colors, high-saturation fills, or more than 3-4 colors
- For emphasis, use stroke-width variation, not color

### 8. Typography
- Labels: `font-family="var(--font-body)"` (site's body font)
- Titles: `font-family="var(--font-heading)"` (site's heading font)
- Font sizes: 10-12px for axis labels, 13-14px for titles

### 9. Aspect ratio
Default to ~3:1 (wide) for time series, ~1:1 for scatterplots. Never taller than wide unless the data demands it.

## Construction Recipes

### Line Chart (time series)
```svg
<svg viewBox="0 0 400 150" style="width:100%;max-width:400px" role="img" aria-label="Line chart: [description]">
  <!-- Range-frame Y axis: only spans data range -->
  <line x1="40" y1="20" x2="40" y2="120" stroke="#222" stroke-width="1" />
  <text x="36" y="124" text-anchor="end" font-size="10" fill="#666" font-family="var(--font-body)">min</text>
  <text x="36" y="24" text-anchor="end" font-size="10" fill="#666" font-family="var(--font-body)">max</text>

  <!-- Data line -->
  <polyline points="50,110 100,90 150,95 200,60 250,45 300,30 350,25"
    fill="none" stroke="var(--accent)" stroke-width="1.5" />

  <!-- Inline labels at data points -->
  <text x="355" y="22" font-size="11" fill="#555" font-family="var(--font-body)">$4.2M</text>

  <!-- X axis labels (years) -->
  <text x="50" y="138" font-size="10" fill="#888" text-anchor="middle" font-family="var(--font-body)">2018</text>
  <text x="350" y="138" font-size="10" fill="#888" text-anchor="middle" font-family="var(--font-body)">2024</text>
</svg>
```

### Bar Chart
- Bars should be thin (60-70% of available width per category)
- NO fills — use the accent color as a solid fill, no gradients
- Label each bar directly above or inside it
- Sort bars by value (largest first) unless temporal order matters

### Scatterplot
- Dots: 3-4px radius, accent color, 50% opacity for overlapping
- Optional: dot-dash marginal distributions on axes (Tufte's invention)
- Range-frame axes only

### Sparkline
For inline use in text: tiny line chart with no axes, no labels, just the data shape:
```svg
<svg viewBox="0 0 80 20" style="width:80px;vertical-align:middle">
  <polyline points="0,15 10,12 20,14 30,8 40,10 50,5 60,3 70,2 80,4"
    fill="none" stroke="var(--accent)" stroke-width="1.2" />
</svg>
```

### Small Multiples
Grid of 2x2 or 3x2 mini-charts. Each chart shares the same scale. Title each with a single word/label. Minimal ink.

## Scoring checklist

Before outputting a chart, verify:

| # | Criterion | Pass? |
|---|-----------|-------|
| 1 | No grid lines | |
| 2 | No gradient/3D/shadow | |
| 3 | Range-frame axes (not full-length) | |
| 4 | Inline labels (no legend box) | |
| 5 | Lie factor = 1 | |
| 6 | Max 3-4 colors | |
| 7 | Uses site CSS vars for colors/fonts | |
| 8 | Has `role="img"` and `aria-label` | |
| 9 | Aspect ratio appropriate for data type | |

Score: count of passes. Target: 9/9. Do not output a chart scoring below 7.

## Integration

Place the SVG directly in the `.mdx` file. No imports needed. Wrap in a `<figure>` with a `<figcaption>` for accessibility:

```mdx
<figure>
  <svg viewBox="0 0 400 150" ...>
    ...
  </svg>
  <figcaption>Figure 1: Revenue growth 2018-2024</figcaption>
</figure>
```
