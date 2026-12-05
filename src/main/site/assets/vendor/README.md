# Third-party Site Assets

Unmodified copies of the parts of the third-party libraries that the site is built from. The SCSS is compiled and the
JavaScript is bundled by Hugo (see `layouts/partials/head_assets.html`). The Font Awesome and Montserrat fonts are in
`static/css/fonts`.

| Library      | Version | License                                 | Source                                           |
|--------------|---------|-----------------------------------------|--------------------------------------------------|
| anchor-js    | 4.3.1   | MIT                                     | https://www.npmjs.com/package/anchor-js          |
| bootstrap    | 4.6.2   | MIT                                     | https://www.npmjs.com/package/bootstrap          |
| font-awesome | 4.7.0   | MIT (code), SIL OFL 1.1 (font)          | https://www.npmjs.com/package/font-awesome       |
| highlight.js | 9.18.5  | BSD-3-Clause                            | https://www.npmjs.com/package/highlight.js       |
| jquery       | 3.7.1   | MIT                                     | https://www.npmjs.com/package/jquery             |
| popper.js    | 1.16.1  | MIT                                     | https://www.npmjs.com/package/popper.js          |

To upgrade a library, replace its files here with the same files from the new version of the npm package (the paths
inside each library directory match the package layout).
