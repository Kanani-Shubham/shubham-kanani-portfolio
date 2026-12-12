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
| / | 129.1 | 20.4 |
| /about/ | 20.7 | 5.7 |
| /achievements/ | 18.8 | 4.9 |
| /contact/ | 21.9 | 5.4 |
| /experience/ | 21.3 | 5.5 |
| /lab/ | 20.6 | 5.1 |
| /projects/ | 27.0 | 6.0 |
| /projects/daily247/ | 31.2 | 6.7 |
| /projects/ecosphere/ | 35.8 | 7.6 |
| /projects/gov-exam/ | 33.7 | 7.1 |
| /projects/jagdish/ | 33.8 | 7.2 |
| /projects/mockmate/ | 34.7 | 7.3 |
| /projects/phonkify/ | 30.8 | 6.6 |
| /projects/prakriti/ | 34.0 | 7.2 |
| /projects/referee/ | 34.4 | 7.3 |
| /projects/secure-notes/ | 33.4 | 7.1 |
| /projects/talentos/ | 34.6 | 7.3 |
| /projects/tender/ | 33.4 | 7.0 |
| /projects/trademind/ | 34.6 | 7.2 |
| /projects/veg-recipe/ | 33.8 | 7.1 |
| /recruiter/ | 42.6 | 8.7 |
| /resume/ | 24.3 | 5.0 |

## Asset sizes across the full export

These are file sizes before HTTP compression. Only a subset transfers on a given visit. This test measures neither browser timings nor Lighthouse scores.

| Asset type | Size (KiB) |
| --- | ---: |
| JavaScript | 1164.5 |
| CSS | 58.7 |
| Fonts | 204.9 |
| Images | 5210.8 |
| PDFs | 1132.3 |
