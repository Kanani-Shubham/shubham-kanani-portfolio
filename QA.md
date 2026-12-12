# Static export checks

**Passed**

Run `npm run build` followed by `npm test` to regenerate this report.


- Checked 22 pages for titles, descriptions, viewport settings and page language.
- Inspected 966 internal references and matched 179 fragment links to static IDs.
- Checked alt attributes on 141 image elements. Decorative images may have empty alt text.
- Checked 13 project routes, 73 WebP files including covers, and 3 résumé PDFs with download links.
- Scanned exported text and readable PDF streams for the private phone number. Image pixels and custom PDF glyph encodings need separate review.
- External URLs (58 link occurrences) and browser interactions are outside this offline test.

## Initial HTML sizes

The gzip column estimates compression locally. Each row excludes scripts, styles, fonts, images and subsequent requests.

| Route | HTML (KiB) | Gzip (KiB) |
| --- | ---: | ---: |
| / | 129.3 | 20.4 |
| /about/ | 20.9 | 5.7 |
| /achievements/ | 19.0 | 5.0 |
| /contact/ | 22.1 | 5.4 |
| /experience/ | 21.5 | 5.5 |
| /lab/ | 20.9 | 5.2 |
| /projects/ | 27.2 | 6.0 |
| /projects/daily247/ | 31.7 | 6.8 |
| /projects/ecosphere/ | 36.2 | 7.6 |
| /projects/gov-exam/ | 34.4 | 7.2 |
| /projects/jagdish/ | 34.4 | 7.2 |
| /projects/mockmate/ | 35.2 | 7.3 |
| /projects/phonkify/ | 31.4 | 6.6 |
| /projects/prakriti/ | 34.6 | 7.2 |
| /projects/referee/ | 34.9 | 7.3 |
| /projects/secure-notes/ | 33.9 | 7.1 |
| /projects/talentos/ | 35.1 | 7.4 |
| /projects/tender/ | 34.0 | 7.1 |
| /projects/trademind/ | 35.2 | 7.3 |
| /projects/veg-recipe/ | 34.2 | 7.1 |
| /recruiter/ | 42.9 | 8.7 |
| /resume/ | 24.5 | 5.0 |

## Asset sizes across the full export

These are file sizes before HTTP compression. Only a subset transfers on a given visit. This test measures neither browser timings nor Lighthouse scores.

| Asset type | Size (KiB) |
| --- | ---: |
| JavaScript | 1164.4 |
| CSS | 58.7 |
| Fonts | 204.9 |
| Images | 5210.8 |
| PDFs | 1132.3 |
