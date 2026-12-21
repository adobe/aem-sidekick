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
/* eslint-disable no-unused-expressions */

// @ts-nocheck

import { expect } from '@open-wc/testing';
import { setUserAgent } from '@web/test-runner-commands';
import sinon from 'sinon';

import {
  configureAuthAndCorsHeaders,
  setAuthToken,
  updateUserAgent,
} from '../src/extension/auth.js';
import { log } from '../src/extension/log.js';
import chromeMock from './mocks/chrome.js';
import { error } from './test-utils.js';

// @ts-ignore
window.chrome = chromeMock;

function createExpectedAuthToolsRules(authToken, owner = 'test', repo = 'site') {
  return [{
    id: sinon.match.number,
    priority: 1,
    action: {
      type: 'modifyHeaders',
      requestHeaders: [
        {
          operation: 'set',
          header: 'x-auth-token',
          value: authToken,
        },
      ],
    },
    condition: {
      initiatorDomains: ['tools.aem.live'],
      regexFilter: `/((config|api)/)?${owner}/${repo}/[^/?#]+(?:/.*)?(?:\\?.*)?$`,
      requestDomains: ['helix-json2html.adobeaem.workers.dev'],
      requestMethods: [
        'get',
        'put',
        'post',
        'delete',
      ],
      resourceTypes: [
        'xmlhttprequest',
      ],
    },
  }];
}

function createExpectedSiteToolsRules(siteToken, owner = 'test', repo = 'site') {
  return [{
    id: sinon.match.number,
    priority: 1,
    action: {
      type: 'modifyHeaders',
      requestHeaders: [
        {
          operation: 'set',
          header: 'authorization',
          value: `token ${siteToken}`,
        },
      ],
    },
    condition: {
      initiatorDomains: ['tools.aem.live'],
      regexFilter: `\\?url=https%3A%2F%2F(?:[a-z0-9-]+--)?${repo}--${owner}\\.aem\\.(page|live|reviews)%2F`,
      requestDomains: ['da-etc.adobeaem.workers.dev'],
      requestMethods: [
        'get',
        'head',
      ],
      resourceTypes: [
        'xmlhttprequest',
      ],
    },
  }];
}

/**
 * Stubs updateSessionRules to reject the whole update if one rule has a
 * regexFilter chrome can't use, like chrome does (#862).
 * @param {sinon.SinonSandbox} sandbox The sandbox
 * @param {RegExp} rejected Matches the regexFilters chrome can't use
 * @returns {sinon.SinonStub} The stub
 */
function stubUpdateSessionRules(sandbox, rejected) {
  return sandbox
    .stub(chrome.declarativeNetRequest, 'updateSessionRules')
    .callsFake(async ({ addRules = [] }) => {
      if (addRules.some(({ condition }) => rejected.test(condition.regexFilter))) {
        throw new Error('chrome skipped a rule');
      }
    });
}

describe('Test auth', () => {
  const sandbox = sinon.createSandbox();

  before(async () => {
    await setUserAgent('HeadlessChrome');
  });

  afterEach(() => {
    sandbox.restore();
  });

  it('configureAuthAndCorsHeaders', async () => {
    const getSessionRules = sandbox.stub(chrome.declarativeNetRequest, 'getSessionRules')
      // @ts-ignore
      .resolves([{ id: 1 }]);
    const updateSessionRules = sandbox.spy(chrome.declarativeNetRequest, 'updateSessionRules');
    await configureAuthAndCorsHeaders();
    expect(getSessionRules.called).to.be.true;
    expect(updateSessionRules.called).to.be.true;
    // error handling
    updateSessionRules.restore();
    sandbox.stub(chrome.declarativeNetRequest, 'updateSessionRules')
      .throws(error);
    await configureAuthAndCorsHeaders();
  });

  it('setAuthToken', async () => {
    const updateSessionRules = sandbox.spy(chrome.declarativeNetRequest, 'updateSessionRules');
    const getConfig = sandbox.spy(chrome.storage.session, 'get');
    const setConfig = sandbox.spy(chrome.storage.session, 'set');
    const owner = 'test';
    const repo = 'site';
    const authToken = '1234567890';
    const authTokenExpiry = Date.now() + 60000;

    // set auth token
    await setAuthToken(owner, repo, authToken, authTokenExpiry);
    expect(getConfig.callCount).to.equal(2);
    expect(setConfig.callCount).to.be.equal(1);
    // update auth token without expiry
    await setAuthToken(owner, repo, authToken);
    expect(getConfig.callCount).to.equal(4);
    expect(setConfig.callCount).to.be.equal(2);
    // remove auth token
    await setAuthToken(owner, repo, '');
    expect(setConfig.callCount).to.equal(3);
    // remove auth token again
    await setAuthToken(owner, repo, '');
    expect(setConfig.callCount).to.equal(4);
    // testing else paths
    getConfig.resetHistory();
    setConfig.resetHistory();
    // @ts-ignore
    await setAuthToken();
    expect(getConfig.notCalled).to.be.true;
    expect(setConfig.notCalled).to.be.true;

    expect(updateSessionRules.calledWith({
      removeRuleIds: sinon.match.array,
      addRules: [
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                operation: 'set',
                header: 'x-auth-token',
                value: '1234567890',
              },
            ],
          },
          condition: {
            excludedInitiatorDomains: ['da.live', 'author.aem.live'],
            regexFilter: '^https://admin.hlx.page/(config/test\\.json|[a-z]+/test/.*)',
            requestDomains: [
              'admin.hlx.page',
            ],
            requestMethods: [
              'get',
              'put',
              'post',
              'delete',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                operation: 'set',
                header: 'x-auth-token',
                value: '1234567890',
              },
            ],
          },
          condition: {
            excludedInitiatorDomains: ['da.live', 'author.aem.live'],
            regexFilter: '^https://api.aem.live/(test/.*|profile\\?org\\=test\\&)',
            requestDomains: [
              'api.aem.live',
            ],
            requestMethods: [
              'get',
              'put',
              'post',
              'delete',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            responseHeaders: [
              {
                header: 'Access-Control-Allow-Origin',
                operation: 'set',
                value: '*',
              },
            ],
          },
          condition: {
            regexFilter: '^https://[0-9a-z-]+--[0-9a-z-]+--test\\.aem\\.(page|live|reviews)/.*',
            initiatorDomains: [
              'tools.aem.live',
            ],
            requestMethods: [
              'get',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        ...createExpectedAuthToolsRules('1234567890'),
      ],
    },
    )).to.be.true;
  });

  it('setAuthToken (added project)', async () => {
    const updateSessionRules = sandbox.spy(chrome.declarativeNetRequest, 'updateSessionRules');
    const getConfig = sandbox.spy(chrome.storage.session, 'get');
    const setConfig = sandbox.spy(chrome.storage.session, 'set');
    const owner = 'test';
    const repo = 'site';
    const authToken = '1234567890';

    sandbox.stub(chrome.storage.sync, 'get').resolves({
      'test/site': {
        host: 'production-host.com',
        previewHost: 'custom-preview.com',
        liveHost: 'custom-live.com',
      },
    });

    await setAuthToken(owner, repo, authToken);
    expect(setConfig.callCount).to.equal(1);
    expect(getConfig.callCount).to.equal(2);

    expect(updateSessionRules.calledWith({
      removeRuleIds: sinon.match.array,
      addRules: [
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                operation: 'set',
                header: 'x-auth-token',
                value: '1234567890',
              },
            ],
          },
          condition: {
            excludedInitiatorDomains: ['da.live', 'author.aem.live'],
            regexFilter: '^https://admin.hlx.page/(config/test\\.json|[a-z]+/test/.*)',
            requestDomains: [
              'admin.hlx.page',
            ],
            requestMethods: [
              'get',
              'put',
              'post',
              'delete',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                operation: 'set',
                header: 'x-auth-token',
                value: '1234567890',
              },
            ],
          },
          condition: {
            excludedInitiatorDomains: ['da.live', 'author.aem.live'],
            regexFilter: '^https://api.aem.live/(test/.*|profile\\?org\\=test\\&)',
            requestDomains: [
              'api.aem.live',
            ],
            requestMethods: [
              'get',
              'put',
              'post',
              'delete',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            responseHeaders: [
              {
                header: 'Access-Control-Allow-Origin',
                operation: 'set',
                value: '*',
              },
            ],
          },
          condition: {
            regexFilter: '^https://[0-9a-z-]+--[0-9a-z-]+--test\\.aem\\.(page|live|reviews)/.*',
            initiatorDomains: [
              'tools.aem.live',
            ],
            requestMethods: [
              'get',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            responseHeaders: [
              {
                header: 'Access-Control-Allow-Origin',
                operation: 'set',
                value: '*',
              },
            ],
          },
          condition: {
            regexFilter: '^https://production-host.com/.*',
            initiatorDomains: [
              'tools.aem.live',
            ],
            requestMethods: [
              'get',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            responseHeaders: [
              {
                header: 'Access-Control-Allow-Origin',
                operation: 'set',
                value: '*',
              },
            ],
          },
          condition: {
            regexFilter: '^https://custom-preview.com/.*',
            initiatorDomains: [
              'tools.aem.live',
            ],
            requestMethods: [
              'get',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            responseHeaders: [
              {
                header: 'Access-Control-Allow-Origin',
                operation: 'set',
                value: '*',
              },
            ],
          },
          condition: {
            regexFilter: '^https://custom-live.com/.*',
            initiatorDomains: [
              'tools.aem.live',
            ],
            requestMethods: [
              'get',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        ...createExpectedAuthToolsRules(authToken),
      ],
    },
    )).to.be.true;
  });

  it('setAuthToken with transient site token', async () => {
    const updateSessionRules = sandbox.spy(chrome.declarativeNetRequest, 'updateSessionRules');
    const getConfig = sandbox.spy(chrome.storage.session, 'get');
    const setConfig = sandbox.spy(chrome.storage.session, 'set');
    const owner = 'test';
    const repo = 'site';
    const authToken = '1234567890';
    const siteToken = '0987654321';
    let expiry = Date.now() + 60000;

    await setAuthToken(owner, repo, authToken, expiry, siteToken, expiry);
    expect(setConfig.callCount).to.equal(1);
    expect(getConfig.callCount).to.equal(2);

    expect(updateSessionRules.calledWith({
      removeRuleIds: sinon.match.array,
      addRules: [
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                operation: 'set',
                header: 'x-auth-token',
                value: authToken,
              },
            ],
          },
          condition: {
            excludedInitiatorDomains: ['da.live', 'author.aem.live'],
            regexFilter: '^https://admin.hlx.page/(config/test\\.json|[a-z]+/test/.*)',
            requestDomains: [
              'admin.hlx.page',
            ],
            requestMethods: [
              'get',
              'put',
              'post',
              'delete',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [
              {
                operation: 'set',
                header: 'x-auth-token',
                value: authToken,
              },
            ],
          },
          condition: {
            excludedInitiatorDomains: ['da.live', 'author.aem.live'],
            regexFilter: '^https://api.aem.live/(test/.*|profile\\?org\\=test\\&)',
            requestDomains: [
              'api.aem.live',
            ],
            requestMethods: [
              'get',
              'put',
              'post',
              'delete',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            responseHeaders: [
              {
                header: 'Access-Control-Allow-Origin',
                operation: 'set',
                value: '*',
              },
            ],
          },
          condition: {
            regexFilter: '^https://[0-9a-z-]+--[0-9a-z-]+--test\\.aem\\.(page|live|reviews)/.*',
            initiatorDomains: [
              'tools.aem.live',
            ],
            requestMethods: [
              'get',
            ],
            resourceTypes: [
              'xmlhttprequest',
            ],
          },
        },
        ...createExpectedAuthToolsRules(authToken),
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [{ operation: 'set', header: 'authorization', value: `token ${siteToken}` }],
          },
          condition: {
            regexFilter: '^https://[a-z0-9-]+--site--test\\.aem\\.(page|live|reviews|network)/',
            requestMethods: ['get', 'post', 'head'],
            resourceTypes: ['main_frame', 'sub_frame', 'script', 'stylesheet', 'image', 'xmlhttprequest', 'media', 'font', 'other'],
          },
        },
        {
          id: sinon.match.number,
          priority: 1,
          action: {
            type: 'modifyHeaders',
            requestHeaders: [{ operation: 'set', header: 'authorization', value: `token ${siteToken}` }],
          },
          condition: {
            regexFilter: '^http://localhost:3000/',
            requestMethods: ['get', 'post', 'head'],
            resourceTypes: ['main_frame', 'sub_frame', 'script', 'stylesheet', 'image', 'xmlhttprequest', 'media', 'font', 'other'],
          },
        },
        ...createExpectedSiteToolsRules(siteToken),
      ],
    },
    )).to.be.true;

    // update existing auth and site tokens
    expiry = Date.now() + 120000;
    await setAuthToken(owner, repo, authToken, expiry, siteToken, expiry);
    expect(setConfig.callCount).to.equal(2);
    expect(getConfig.callCount).to.equal(4);
    expect(updateSessionRules.callCount).to.equal(2);

    // remove existing auth and site tokens
    await setAuthToken(owner, repo, '', undefined, '', undefined);
    expect(setConfig.callCount).to.equal(3);
    expect(getConfig.callCount).to.equal(6);
    expect(updateSessionRules.callCount).to.equal(3);
  });

  it('setAuthToken adds site token rule matching aem.network', async () => {
    const updateSessionRules = sandbox.spy(chrome.declarativeNetRequest, 'updateSessionRules');
    const owner = 'test';
    const repo = 'site';
    const siteToken = '0987654321';

    await setAuthToken(owner, repo, '', undefined, siteToken, Date.now() + 60000);

    const { addRules } = updateSessionRules.args
      .map(([args]) => args)
      .findLast(({ addRules: rules }) => rules);
    const mainFrameRules = addRules
      .filter(({ condition }) => condition.resourceTypes?.includes('main_frame'));
    const matches = (url) => mainFrameRules
      .some(({ condition }) => new RegExp(condition.regexFilter).test(url));

    expect(matches('https://main--site--test.aem.network/de/de/produkte/thermomix-tm7')).to.be.true;
    expect(matches('https://main--site--test.aem.live/')).to.be.true;
    expect(matches('https://main--site--other.aem.network/')).to.be.false;

    // clean up
    await setAuthToken(owner, repo, '', undefined, '', undefined);
  });

  it('updateUserAgent', async () => {
    const updateDynamicRules = sandbox.spy(chrome.declarativeNetRequest, 'updateDynamicRules');
    await updateUserAgent();
    expect(updateDynamicRules.callCount).to.equal(2); // remove all and add new
    expect(updateDynamicRules.calledWith({
      addRules: [{
        id: sinon.match.number,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          requestHeaders: [{
            header: 'User-Agent',
            operation: 'set',
            value: 'HeadlessChrome AEMSidekick/0.0.0',
          }],
        },
        condition: {
          requestDomains: ['admin.hlx.page', 'api.aem.live'],
          requestMethods: ['get', 'put', 'post', 'delete'],
          resourceTypes: ['xmlhttprequest'],
        },
      }],
    })).to.be.true;
  });

  it('keeps the site auth rule active during reconfiguration (no gap)', async () => {
    // DNR session rules persist across service-worker restarts, so on a cold
    // start the site-token rule is already live. Reconfiguration must swap it
    // atomically — if the rule is ever absent, an in-flight JS/CSS request 401s.
    const owner = 'test';
    const repo = 'site';
    const siteToken = '0987654321';
    const siteAsset = 'https://main--site--test.aem.page/scripts/scripts.js';

    // Stateful stand-in for the browser's session ruleset.
    let sessionRules = [];
    const siteTokenFor = (url) => sessionRules
      .filter((r) => r.condition?.regexFilter
        && new RegExp(r.condition.regexFilter).test(url)
        && (r.condition.resourceTypes ?? []).includes('script'))
      .flatMap((r) => r.action?.requestHeaders ?? [])
      .find((h) => h.header === 'authorization')?.value;

    sandbox.stub(chrome.declarativeNetRequest, 'getSessionRules')
      .callsFake(async () => sessionRules);

    const observedDuringReconfigure = [];
    let recording = false;
    sandbox.stub(chrome.declarativeNetRequest, 'updateSessionRules')
      .callsFake(async ({ removeRuleIds = [], addRules = [] }) => {
        sessionRules = sessionRules
          .filter((r) => !removeRuleIds.includes(r.id))
          .concat(addRules);
        if (recording) {
          // what an in-flight request would see right after this mutation lands
          observedDuringReconfigure.push(siteTokenFor(siteAsset));
        }
      });

    chrome.storage.session.set({
      projects: [{
        id: `${owner}/${repo}`, owner, repo, siteToken, siteTokenExpiry: Date.now() + 60000,
      }],
    });

    // login: rule goes live
    await configureAuthAndCorsHeaders();
    expect(siteTokenFor(siteAsset)).to.equal(`token ${siteToken}`);

    // service-worker cold start re-runs configuration while the rule is live
    recording = true;
    await configureAuthAndCorsHeaders();

    expect(observedDuringReconfigure).to.not.include(undefined);
    expect(siteTokenFor(siteAsset)).to.equal(`token ${siteToken}`);

    chrome.storage.session.set({ projects: [] });
  });

  it('leaves out rules chrome cannot compile and adds the others', async () => {
    const owner = 'test';
    const repo = 'site';
    const siteToken = '0987654321';
    const isRegexSupported = sandbox.stub(chrome.declarativeNetRequest, 'isRegexSupported')
      .callsFake(async ({ regex }) => (regex.includes('url=https')
        ? { isSupported: false, reason: 'memoryLimitExceeded' }
        : { isSupported: true }));
    const updateSessionRules = stubUpdateSessionRules(sandbox, /url=https/);
    const logWarn = sandbox.stub(log, 'warn');

    await setAuthToken(owner, repo, '', undefined, siteToken, Date.now() + 60000);

    await updateSessionRules.lastCall.returnValue;
    const { addRules } = updateSessionRules.lastCall.args[0];
    const regexFilters = addRules.map(({ condition }) => condition.regexFilter);
    expect(regexFilters.join()).to.not.include('url=https');
    expect(regexFilters).to.include('^https://[a-z0-9-]+--site--test\\.aem\\.(page|live|reviews|network)/');
    expect(isRegexSupported.calledWithMatch({ isCaseSensitive: false })).to.be.true;
    expect(logWarn.calledWithMatch('memoryLimitExceeded')).to.be.true;

    // clean up
    await setAuthToken(owner, repo, '', undefined, '', undefined);
  });

  it('leaves out rules with non-ascii characters and adds the others', async () => {
    // isRegexSupported accepts them, but chrome rejects the whole update.
    // the site config allows them in cdn.preview.host and cdn.live.host
    sandbox.stub(chrome.storage.sync, 'get').resolves({
      'test/site': { previewHost: 'www.bäckerei.de' },
    });
    const updateSessionRules = stubUpdateSessionRules(sandbox, /[^\x20-\x7e]/);
    const logWarn = sandbox.stub(log, 'warn');

    await setAuthToken('test', 'site', '1234567890');

    await updateSessionRules.lastCall.returnValue;
    const { addRules } = updateSessionRules.lastCall.args[0];
    const regexFilters = addRules.map(({ condition }) => condition.regexFilter);
    expect(regexFilters.join()).to.not.include('bäckerei');
    expect(regexFilters).to.include('^https://[0-9a-z-]+--[0-9a-z-]+--test\\.aem\\.(page|live|reviews)/.*');
    expect(logWarn.calledWithMatch('not ascii')).to.be.true;

    // clean up
    await setAuthToken('test', 'site', '');
  });
});
