/*
 * Copyright 2023 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

/**
 * @typedef {import('@Types').ElemConfig} ElemConfig
 */

/**
 * @typedef {import('./keyboard.js').KeyboardListener} KeyboardListener
 */

/**
 * Returns the location of the current document.
 * @param {URL} url The url
 * @private
 * @returns {URL} The location object
 */
export function getResourceURL(url) {
  const { origin, search } = url;
  // check for resource proxy url
  const searchParams = new URLSearchParams(search);
  const resource = searchParams.get('path');
  if (resource) {
    return new URL(resource, origin);
  }
  return url;
}

/**
 * Returns the location of the current document.
 * @private
 * @returns {URL} The location object
 */
export function getLocation() {
  // use window location by default
  let url = new URL(window.location.href);
  // first check if there is a test location
  const test = document.getElementById('sidekick_test_location');
  if (test && test instanceof HTMLInputElement) {
    try {
      url = new URL(test.value);
    } catch (e) {
      return null;
    }
  }

  return getResourceURL(url);
}

/**
 * Retrieves project details from a host name.
 * @private
 * @param {string} host The host name
 * @returns {string[]} The project details
 * @throws {Error} if host is not a project host
 */
export function getProjectDetails(host) {
  const details = host.split('.')[0].split('--');
  if (details.length < 2) {
    throw new Error('not a project host');
  }
  while (details.length > 2) {
    // keep only repo and owner
    details.shift();
  }
  return details;
}

/**
 * Checks if a project host name matches another, regardless of ref.
 * @private
 * @param {string} baseHost The base host
 * @param {string} host The host to match against the base host
 * @returns {boolean} <code>true</code> if the hosts match, else <code>false</code>
 */
export function matchProjectHost(baseHost, host) {
  if (!baseHost || !host) {
    return false;
  }
  // direct match
  if (baseHost === host) {
    return true;
  }
  // check for matching domain suffixes
  const previewSuffix = '.aem.page';
  const reviewSuffix = '.aem.reviews';
  const liveSuffix = '.aem.live';
  const mixerSuffix = '.aem.network';
  const isPreview = baseHost.endsWith(previewSuffix)
      && host.endsWith(previewSuffix);
  const isLive = baseHost.endsWith(liveSuffix)
    && host.endsWith(liveSuffix);
  const isReview = baseHost.endsWith(reviewSuffix) && host.endsWith(reviewSuffix);
  const isMixer = baseHost.endsWith(mixerSuffix) && host.endsWith(mixerSuffix);
  if (!isPreview && !isReview && !isLive && !isMixer) {
    return false;
  }

  // project details
  try {
    const [baseHostRepo, baseHostOwner] = getProjectDetails(baseHost);
    const [hostRepo, hostOwner] = getProjectDetails(host);
    return baseHostOwner === hostOwner && baseHostRepo === hostRepo;
  } catch (e) {
    // ignore if no project host
  }
  return false;
}

/**
 * Checks a path against supported file extensions.
 * @private
 * @param {string} path The path to check
 * @returns {boolean} <code>true</code> if file extension supported, else <code>false</code>
 */
export function isSupportedFileExtension(path) {
  const file = path.split('/').pop();
  const extension = file.split('.').pop();
  if (extension === file) {
    return true;
  } else {
    return [
      'json',
      'jpg',
      'jpeg',
      'png',
      'pdf',
      'svg',
    ].includes(extension.toLowerCase());
  }
}

/**
 * Extends a tag.
 * @private
 * @param {HTMLElement} tag The tag to extend
 * @param {ElemConfig}  config The tag configuration object
 * @returns {HTMLElement} The extended tag
 */
export function extendTag(tag, config) {
  if (config.attrs && typeof config.attrs === 'object') {
    for (const [key, value] of Object.entries(config.attrs)) {
      tag.setAttribute(key, value);
    }
  }
  if (config.lstnrs && typeof config.lstnrs === 'object') {
    for (const [name, fn] of Object.entries(config.lstnrs)) {
      if (typeof fn === 'function') {
        tag.addEventListener(name, fn);
      }
    }
  }
  if (typeof config.text === 'string') {
    tag.textContent = config.text;
  }
  return tag;
}

/**
 * Creates a tag.
 * @private
 * @param {ElemConfig} config The tag configuration
 * @returns {HTMLElement} The new tag
 */
export function createTag(config) {
  if (typeof config.tag !== 'string') {
    return null;
  }
  const el = document.createElement(config.tag);
  return extendTag(el, config);
}

/**
 * Determines whether to open a new tab or reuse the existing window.
 * @private
 * @param {KeyboardListener | PointerEvent} keyboard The keyboard state
 * @returns {boolean} true if a new tab should be opened, else false
 */
export function newTab(keyboard) {
  if (keyboard instanceof PointerEvent) {
    return keyboard.metaKey || keyboard.shiftKey || keyboard.which === 2;
  }

  return keyboard.keysPressed?.Meta || keyboard.keysPressed?.Shift || false;
}

/**
   * Turns a globbing into a regular expression.
   * @private
   * @param {string} glob The globbing
   * @returns The regular expression
   */
export function globToRegExp(glob) {
  if (!glob) {
    glob = '**';
  }
  const reString = glob
    .replace('.', '\\.') // don't match every char, just real dots
    .replace(/\*\*/g, '_')
    .replace(/\*/g, '[0-9a-z-.]*')
    .replace(/_/g, '.*');
  return new RegExp(`^${reString}$`);
}

/**
 * Detects the browser.
 * @private
 * @param {string} userAgent The user agent
 * @returns {string} The browser
 */
export function detectBrowser(userAgent) {
  userAgent = userAgent.toLowerCase();
  if (userAgent.includes('edg/')) {
    return 'edge';
  } else if (userAgent.includes('opr/')) {
    return 'opera';
  } else if (userAgent.includes('samsung')) {
    return 'samsung';
  } else if (userAgent.includes('chrome/')) {
    return 'chrome';
  } else if (userAgent.includes('safari/')) {
    return 'safari';
  } else if (userAgent.includes('firefox/')) {
    return 'firefox';
  }
  return 'other';
}

/**
 * Converts a rect object to a style string.
 * Only width, height, top, left, right, and bottom properties are accepted.
 * @param {Object} rect The rect object
 * @returns {string} The style string
 */
export function rectToStyles(rect) {
  if (!rect || typeof rect !== 'object' || Object.keys(rect).length === 0) {
    return '';
  }
  return Object
    .entries(rect)
    .filter(([key]) => ['width', 'height', 'top', 'left', 'right', 'bottom'].includes(key))
    .map(([key, value]) => `${key}: ${value}`)
    .join('; ');
}

/**
 * Returns the RUM target for a plugin: the name and plugin id, plus the origin and path
 * of an http(s) plugin url.
 * @param {string} name The target name
 * @param {Object} plugin The plugin config
 * @returns {string} The RUM target
 */
export function getPluginRUMTarget(name, plugin) {
  const { id, url } = plugin;
  if (!url?.startsWith('http')) {
    return `${name}:${id}`;
  }
  try {
    const { origin, pathname } = new URL(url);
    return `${name}:${id}:${origin}${pathname}`;
  } catch (e) {
    return `${name}:${id}`;
  }
}

// re-exported from a content-script-accessible module so both the bundled app
// and the copied content script can share the same error-page detection
export { isErrorPage } from '../../utils/error.js';
