/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// Bundled by Hugo (see "layouts/partials/head_assets.html"). The libraries are in "assets/vendor". Bootstrap modules
// import "jquery" and "popper.js" by their package names, those are mapped to the vendored files in the bundle config.
var $ = require('jquery');

require('vendor/bootstrap/js/dist/tab.js');
require('vendor/bootstrap/js/dist/collapse.js');
require('vendor/bootstrap/js/dist/dropdown.js');
require('vendor/bootstrap/js/dist/scrollspy.js');

var anchorJS = require('vendor/anchor-js/anchor.js');

var hljs     = require('vendor/highlight.js/lib/highlight.js');
var xml      = require('vendor/highlight.js/lib/languages/xml.js');
var java     = require('vendor/highlight.js/lib/languages/java.js');
var sql      = require('vendor/highlight.js/lib/languages/sql.js');
var groovy   = require('vendor/highlight.js/lib/languages/groovy.js');
var bash     = require('vendor/highlight.js/lib/languages/bash.js');

function initHljs() {
    hljs.registerLanguage('xml',    xml);
    hljs.registerLanguage('java',   java);
    hljs.registerLanguage('sql',    sql);
    hljs.registerLanguage('groovy', groovy);
    hljs.registerLanguage('bash',   bash);
    hljs.initHighlightingOnLoad();
}

function initAnchors() {
    var anchors = new anchorJS();
    anchors
        .add(".cd-content h2")
        .add(".cd-content h3")
        .add(".cd-content h4")
        .add(".cd-content h5")
        .add(".cd-content h6");
}

function docTocActivate() {
    var id = currentDocId();
    if(id === undefined) {
        return;
    }
    var element = $("#" + id);
    if(element !== undefined && !element.hasClass('active')) {
        element.addClass('active');
        element.parent().parent().siblings('.nav-link').addClass('active');
        $("#cd-docs-nav").scrollTop(element.offset().top - 210);
    }
}

function currentDocId() {
    var path = document.location.pathname.split('/');
    if(path[1] !== 'docs') {
        return undefined;
    }
    if(path[4] !== undefined) {
        return path[4];
    } else {
        return path[3];
    }
}

$(document).ready(function () {
    initAnchors();
    docTocActivate();
});

initHljs();
