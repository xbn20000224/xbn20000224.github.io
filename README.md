# Bingnan Xiao

This static academic website runs without a build step. Open `index.html` in a browser to preview it locally. Keep the folder structure intact when copying the site.

## Pages

- `index.html` contains the biography, research interests and updates.
- `publications.html` lists preprints, journal articles and conference papers.
- `education.html` lists degrees, visits, awards and honors.

The header and profile are present in all three pages so that navigation and contact links work without JavaScript. Update all three copies when changing those details.

## Layout and assets

- `css/style.css` controls the layout, type, colors and responsive portrait cropping. At narrower widths the profile moves above the main column. Short windows use a scrolling profile.
- `images/profile.jpg` is the original portrait. If replacing it, update the image dimensions in the three HTML files and check the face position at phone and desktop widths.
- `theme.js` follows the system color preference and remembers manual changes when browser storage is available. With JavaScript disabled, the pages use the light theme.
- `images/mark.svg` and `images/wave.svg` supply the site mark and the title illustration.
- [Newsreader](https://fontsource.org/fonts/newsreader) sets the name and section headings. [Source Sans 3](https://fontsource.org/fonts/source-sans-3) sets the body, navigation and publication details, including genuine italics. The Latin variable fonts are bundled locally with the [Newsreader license](fonts/Newsreader-LICENSE.txt) and [Source Sans 3 license](fonts/SourceSans3-LICENSE.txt).
- The [GitHub icon](https://github.com/FortAwesome/Font-Awesome/blob/6.4.0/svgs/brands/github.svg) is from Font Awesome Free 6.4.0 by Fonticons, Inc. under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Its fill color has been adjusted.
