# Apache Cayenne Website Sources 

Contains sources of [Cayenne website](http://cayenne.apache.org).

## How To Run

### Preview Locally

Requires Maven and macOS or Linux. Nothing else needs to be installed.

```
git clone https://gitbox.apache.org/repos/asf/cayenne-website.git
cd cayenne-website
mvn
```

Then open http://localhost:3000. Any changes to the site sources show up in the browser automatically. Stop with
`Ctrl+C`.

### Publish Site Update

To publish a new version just run Maven with `publish` profile. This will build a production version of the site (with cayenne.apache.org base URL) and push commit into `asf-site` branch that will be synced with actual site content location:
    
```
mvn -Ppublish -Dmsg="commit message describing site changes"
```
    
That's all, so be careful and review your changes before publishing (also don't forget to check them after).

Don't forget to push your source's changes so others won't rewrite them.

*NOTE*: This process can be automated by Jenkins. It can run publish on every commit to `master`.


### Create News

To publish news simply add new file at `src/main/site/content/news/` folder.
You can use the following template: 

`some-good-news.md`

```
---
title: Good news everyone!
date: 2017-01-01T00:00:00+03:00
---

Content goes here
```

### Update for New Cayenne Version

To update site content with information about new Cayenne version you need to perform these steps:

* Update data in `src/main/site/data/cayenne.yaml` file.
* Write news (see information above).
* Update documentation, see next section.
  
###  Update Cayenne Documentation

There are two helpers shell scripts to update Cayenne documentation:

* build-docs.sh that updates both JavaDoc and Asciidoc
* build-asciidocs.sh that update Asciidoc only

Usage:

* Update all docs after the release
```
./build-docs.sh 4.1.RC2
```
    
* Add fixes to the docs
```
./build-asciidocs.sh STABLE-4.0 4.0.2
```
    
These scripts don't commit changes so you should commit them manually and publish the site as usual. 


## Advanced 

The site is built by [Hugo](https://gohugo.io). Maven only runs it via the `bin/hugo` script, which downloads the
pinned versions of Hugo and [Dart Sass](https://sass-lang.com/dart-sass) (used by Hugo to compile the styles) on the
first run and caches them in `~/.cache/cayenne-website`. The script can also be used directly, e.g.:

```
bin/hugo server --source src/main/site
```

To upgrade Hugo or Dart Sass, change the versions and the checksums at the top of `bin/hugo`.

### Src structure

* `bin/hugo` - runs the pinned Hugo version
* `src/main/site` - the site sources processed by Hugo

    * `/assets/` - styles and scripts compiled and bundled by Hugo, see `/layouts/partials/head_assets.html`
        * `/scripts/` - JavaScript sources, `main.js` is an entry point for the final bundle
        * `/styles/` - Sass sources, `main.scss` is an entry point for the final bundle
        * `/vendor/` - third-party libraries (Bootstrap, jQuery, highlight.js, etc.), see `/vendor/README.md`
    * `/content/` - main content part of the site, markdown and HTML files
    * `/data/` - data files in *yaml* format
    * `/layouts/` - site templates, using [GO templates](https://golang.org/pkg/text/template/)
    * `/static/` - files that will be copied as is to the final site content, including images (`/img/`) and
    fonts (`/css/fonts/`)
    * `config.yaml` - Hugo configuration
