/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-5d155c7a'], (function (workbox) { 'use strict';

  importScripts("/sw-custom.js");
  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "sw-custom.js",
    "revision": "504fbbdc869313b457629de5f9812d57"
  }, {
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "f016e6002f5a689989383ce8853257d4"
  }, {
    "url": "pwa-512x512.png",
    "revision": "f016e6002f5a689989383ce8853257d4"
  }, {
    "url": "pwa-192x192.png",
    "revision": "9a1ad0342dd16e8c768ae873e045a159"
  }, {
    "url": "index.html",
    "revision": "bcd8c1c400c54b891f7f78eb734f7e20"
  }, {
    "url": "icon.svg",
    "revision": "caa3ce49cf1be1efa4113c9cbdca6d41"
  }, {
    "url": "favicon.ico",
    "revision": "c9bf94401aee75547f7c58115ffc88a8"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "c688df2940c092b50a76e8dc59ecfb57"
  }, {
    "url": "assets/index-Dr26Z9S1.js",
    "revision": null
  }, {
    "url": "assets/index-BjfylObf.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "c688df2940c092b50a76e8dc59ecfb57"
  }, {
    "url": "favicon.ico",
    "revision": "c9bf94401aee75547f7c58115ffc88a8"
  }, {
    "url": "icon.svg",
    "revision": "caa3ce49cf1be1efa4113c9cbdca6d41"
  }, {
    "url": "pwa-192x192.png",
    "revision": "9a1ad0342dd16e8c768ae873e045a159"
  }, {
    "url": "pwa-512x512.png",
    "revision": "f016e6002f5a689989383ce8853257d4"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "f016e6002f5a689989383ce8853257d4"
  }, {
    "url": "manifest.webmanifest",
    "revision": "2686844b2de7be2ef60c67d496572329"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^\/assets\/aistudio\/.*/i, new workbox.CacheFirst({
    "cacheName": "adzan-audio-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/api\.aladhan\.com\/.*/i, new workbox.NetworkFirst({
    "cacheName": "aladhan-api-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 50,
      maxAgeSeconds: 604800
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
