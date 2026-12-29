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

Pages verifies Node and actual Chromium before deployment. The pinned CodeQL workflow scans JavaScript and Actions with full extractor opt-in. The observed hosted and independent replay results are recorded below.

## Verified deployment (2026-12-29)

The original exact 36-file source commit [8bd5b1b](https://github.com/brajesh31-dev/contour-ink-atlas/commit/8bd5b1bae483b88c9d7e76eabf057888e3ff2913) passed [Pages 52518518427](https://github.com/brajesh31-dev/contour-ink-atlas/actions/runs/52518518427): both Node suites, the actual Chromium suite at eight viewport/motion combinations, artifact and deployment. [CodeQL 52518518564](https://github.com/brajesh31-dev/contour-ink-atlas/actions/runs/52518518564) passed both analyses; logs confirm 4/4 JavaScript and 2/2 Actions files extracted, with results uploaded. The original six-route sitemap was validated against the six canonical pages. A separate independent affine level and boundary verification checked 194 settings, 668 nondegenerate line segments and 8,256 assertions, with maximum numeric deviation approximately 3.55×10⁻¹⁵.

Independent live replay verified Basin/3.5 has 18 actual SVG lines, 25 sample circles, length 8.7362 and first line (200,80)→(170,90). Keyboard End changed the draft while leaving applied lines unchanged; Apply Basin/7.5 gave 6 lines, length 0.9521 and first SVG line (200,186.6667)→(192,192). Undo restored the earlier state, native field and keyboard Home then Apply Saddle/0.5 gave 2 pieces, length 0.7071 and first SVG line (340,40)→(360,60). Reset restored Basin/3.5 and disabled Undo. All four archive illustrations loaded, and Islands/3.5 opened with 24 lines, 25 sample points, length 16.7975 and first SVG line (120,60)→(75,75). No desktop document overflow or app-origin errors were observed in the separate replay.

At that checkpoint GitHub showed zero open code scanning, dependency vulnerability, malware and secret scanning alerts, only main and no open pull requests or issues. The dated evidence covers the synthetic piecewise-linear artwork, not geographic mapping, real-world geometry or blanket security/accessibility claims.

## Provenance
The public official Framer [Creative2tudio](https://www.framer.com/marketplace/templates/creative2tudio/) listing informed only a broad editorial portfolio hierarchy. The independent source, original SVG prints and fictional studio copy do not copy any Framer source, exact layout, text, imagery or external fonts. No real clients, geographic datasets, audio, licensing grant, release or registry package are included.
