# Contour Ink Atlas

![Original Contour Ink cover](site/art/cover.svg)

Original fictional print portfolio and genuine synthetic level-line workbench. Four artificial 5×5 scalar lattices are drawn through exact piecewise-linear interpolation. This is a small geometric print experiment, not a geographic map, altitude model or navigation tool.

## Contents
- [Live site](https://brajesh31-dev.github.io/contour-ink-atlas/)
- [Plate archive](site/work.html)
- [Ink bench](site/bench.html)
- [Model](docs/MODEL.md)
- [Design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing](docs/TESTING.md)
- [Security](SECURITY.md)
- [Contributing](CONTRIBUTING.md)

## The mathematical print
Each square among 25 integer samples is divided along a fixed northwest–southeast diagonal into two triangles. For a half-integer level L, an edge with endpoint values a,b on opposite sides has crossing parameter t=(L−a)/(b−a). Interpolate its two coordinates with t. Exactly two such edge crossings define each intersected triangle's straight segment. The fixed diagonal defines saddle behavior rather than approximating bilinear square interpolation. Half-integer levels deliberately exclude vertex equality and level-flat edges.

The model shows individual triangle segments, not stitched contour loops. Numeric total length sums Euclidean segment lengths in abstract grid units. The SVG viewport maps one unit to 80 coordinate units and an origin at (40,40); CSS adapts its display size without changing source geometry.

Default Basin/3.5 gives 18 segments and total length 8.7362; the first segment goes from (2,.5) to (1.625,.625). At level7.5 the count is 6 and length .9521. Saddle/.5 contains 2 pieces with total .7071. Islands/3.5 shows 24 pieces with total 16.7975.

## Interaction
Native study and level controls change the draft only. Apply recomputes actual SVG line endpoints, synthetic value table and numerical receipts. Undo restores up to 30 prior states; Reset restores Basin/3.5 and empties history. Archive preset links carry only a fixed field identifier. No state persists on reload or includes personal data.

```mermaid
flowchart LR
 A[Draft field and level] --> B[Apply and history]
 B --> C[Fixed triangulation]
 C --> D[Exact edge crossings]
 D --> E[SVG segments]
 D --> F[Count and lengths]
```

## Development
Runtime uses only local HTML, CSS, ES modules and SVG. Node24 supports deterministic tests. The independent oracle intersects each triangle's affine plane with its boundaries rather than using the implementation's edge walk. It tests all 32 curated field/level settings plus 162 small synthetic configurations.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Pages verifies Node and actual Chromium before deployment. The pinned CodeQL workflow scans JavaScript and Actions with full extractor opt-in. Actual final hosted results must be observed independently of source preparation.

## Provenance
The public official Framer [Creative2tudio](https://www.framer.com/marketplace/templates/creative2tudio/) listing informed only a broad editorial portfolio hierarchy. The independent source, original SVG prints and fictional studio copy do not copy any Framer source, exact layout, text, imagery or external fonts. No real clients, geographic datasets, audio, licensing grant, release or registry package are included.
