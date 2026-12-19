/*
 * Copyright 2024 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */
/* eslint-disable no-unused-expressions, import/no-extraneous-dependencies */

import { expect } from '@open-wc/testing';
import { render } from 'lit';
import sinon from 'sinon';
import chromeMock from '../../../mocks/chrome.js';
import { Plugin } from '../../../../src/extension/app/components/plugin/plugin.js';
import { AppStore } from '../../../../src/extension/app/store/app.js';
import { EventBus } from '../../../../src/extension/app/utils/event-bus.js';
import { EVENTS } from '../../../../src/extension/app/constants.js';

// @ts-ignore
window.chrome = chromeMock;

const TEST_CONFIG = {
  id: 'test',
  condition: () => true,
  button: {
    text: 'Test',
    // eslint-disable-next-line no-console
    action: () => console.log('test'),
  },
};

const TEST_CHILD_CONFIG = {
  id: 'test-child',
  container: 'test',
  button: {
    text: 'Test Child',
    action: () => {},
  },
};

const TEST_BADGE_CONFIG = {
  id: 'test',
  isBadge: true,
  badgeVariant: 'orange',
  button: {
    text: 'Test Child',
    action: () => {},
  },
};

const TEST_POPOVER_CONFIG = {
  id: 'test',
  title: 'Test Popover',
  isPopover: true,
  popoverRect: 'width: 100px; height: 100px;',
  url: 'https://tools.aem.live/tools/snapshot-admin/palette.html?foo=bar&theme=dark',
  passConfig: false,
  passReferrer: false,
  button: {
    text: 'Test Child',
    action: () => {},
  },
};

describe('Plugin', () => {
  const appStore = new AppStore();

  it('creates plugin from config', async () => {
    const plugin = new Plugin(TEST_CONFIG, appStore);
    expect(plugin.config).to.deep.equal(TEST_CONFIG);
  });

  it('validates plugin condition', async () => {
    const plugin = new Plugin(TEST_CONFIG, appStore);
    const res = plugin.isVisible();
    expect(res).to.be.true;
  });

  it('uses id as fallback to button text', async () => {
    const plugin = new Plugin({
      id: 'test',
      condition: () => true,
      button: {
        action: () => {},
      },
    }, appStore);
    expect(plugin.getButtonText()).to.equal('test');
  });

  it('can be a container with children', async () => {
    const parent = new Plugin(TEST_CONFIG, appStore);
    const child = new Plugin(TEST_CHILD_CONFIG, appStore);
    parent.append(child);
    expect(parent.isContainer()).to.be.true;
    expect(child.isChild()).to.be.true;
    expect(child.getContainerId()).to.equal('test');
  });

  it('is pinned by default', async () => {
    const plugin = new Plugin(TEST_CONFIG, appStore);
    const pinned = plugin.isPinned();
    expect(pinned).to.be.true;
  });

  it('uses pinned state from config', async () => {
    const plugin = new Plugin({
      ...TEST_CONFIG,
      pinned: false,
    }, appStore);
    const pinned = plugin.isPinned();
    expect(pinned).to.be.false;
  });

  it('renders plugin as button', async () => {
    const plugin = new Plugin(TEST_CONFIG, appStore);
    // @ts-ignore
    const renderedPlugin = plugin.render().strings.join('');
    expect(renderedPlugin).to.contain('sp-action-button');
  });

  it('renders plugin as badge', async () => {
    const plugin = new Plugin(TEST_BADGE_CONFIG, appStore);
    const badge = plugin.isBadge();
    expect(badge).to.be.true;
    // @ts-ignore
    const renderedPlugin = plugin.render().strings.join('');
    expect(renderedPlugin).to.contain('sp-badge');
  });

  it('renders plugin as badge with default variant', async () => {
    const plugin = new Plugin({ ...TEST_BADGE_CONFIG, badgeVariant: undefined }, appStore);
    const badge = plugin.isBadge();
    expect(badge).to.be.true;

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    expect(container.querySelector('sp-badge')?.getAttribute('variant')).to.equal('default');
  });

  it('renders container plugin as picker', async () => {
    const parent = new Plugin({

    }, appStore);
    const child = new Plugin({
      ...TEST_CONFIG,
      container: 'tools',
    }, appStore);
    parent.append(child);
  });

  it('renders a popover plugin', async () => {
    appStore.theme = 'dark';
    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    const overlayTrigger = container.querySelector('overlay-trigger');
    expect(overlayTrigger).to.exist;
    expect(overlayTrigger.getAttribute('offset')).to.equal('-3');

    const popover = container.querySelector('sp-popover');
    expect(popover).to.exist;
    expect(popover.getAttribute('placement')).to.equal('top');

    const popoverStyle = popover.getAttribute('style');
    expect(popoverStyle).to.include('width: 100px; height: 100px;');

    const iframe = container.querySelector('iframe');
    expect(iframe).to.exist;
    expect(iframe.getAttribute('title')).to.equal(TEST_POPOVER_CONFIG.title);
    expect(iframe.getAttribute('src')).to.be.null;
  });

  it('sets popover iframe url on click', async () => {
    appStore.theme = 'dark';
    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    const overlayTrigger = container.querySelector('overlay-trigger');
    expect(overlayTrigger).to.exist;

    // simulate click on plugin
    // @ts-ignore
    overlayTrigger.firstElementChild.click();

    const iframe = container.querySelector('iframe');
    expect(iframe.getAttribute('src')).to.equal(TEST_POPOVER_CONFIG.url);

    // test else path
    // @ts-ignore
    overlayTrigger.firstElementChild.click();
  });

  it('popover iframe has clipboard-write permission', async () => {
    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    const iframe = container.querySelector('iframe');
    expect(iframe).to.exist;
    expect(iframe.getAttribute('allow')).to.equal('clipboard-write *');
  });

  it('popover plugin renders as menu item', async () => {
    appStore.location = new URL('https://www.example.com');
    appStore.theme = 'dark';
    appStore.siteStore.ref = 'main';
    appStore.siteStore.repo = 'test-repo';
    appStore.siteStore.owner = 'test-owner';
    appStore.siteStore.host = 'example.com';
    appStore.siteStore.project = 'test-project';
    appStore.siteStore.reviewHost = 'review.example.com';
    const config = { ...TEST_POPOVER_CONFIG, pinned: false };

    const plugin = new Plugin({ ...config }, appStore);

    const container = document.createElement('div');
    render(plugin.renderMenuItem(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    const menuItem = container.querySelector('sk-menu-item');
    expect(menuItem).to.exist;
    const iframe = container.querySelector('iframe');
    expect(iframe).to.exist;

    // @ts-ignore
    menuItem.click();

    expect(iframe.getAttribute('src')).to.equal(TEST_POPOVER_CONFIG.url);
  });

  it('default title is used for popover plugin', async () => {
    appStore.location = new URL('https://www.example.com');
    appStore.theme = 'dark';
    appStore.siteStore.ref = 'main';
    appStore.siteStore.repo = 'test-repo';
    appStore.siteStore.owner = 'test-owner';
    appStore.siteStore.host = 'example.com';
    appStore.siteStore.project = 'test-project';
    const config = { ...TEST_POPOVER_CONFIG };
    config.title = undefined;

    const plugin = new Plugin({ ...config }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    expect(container.querySelector('iframe')?.getAttribute('title')).to.equal('Popover content');
  });

  it('renders a popover plugin with filtered popoverRect', async () => {
    const config = { ...TEST_POPOVER_CONFIG };
    config.popoverRect = 'width: 100px; height: 100px; background-color: red;';
    const plugin = new Plugin({ ...config }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    const popover = container.querySelector('sp-popover');
    const popoverStyle = popover.getAttribute('style');
    expect(popoverStyle).to.include('width: 100px; height: 100px;');
  });

  it('renders a popover without a popoverRect', async () => {
    const config = { ...TEST_POPOVER_CONFIG };
    config.popoverRect = undefined;
    const plugin = new Plugin({ ...config }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    const popover = container.querySelector('sp-popover');
    const popoverStyle = popover.getAttribute('style');
    expect(popoverStyle).to.be.null;
  });

  it('config and referrer are passed to url plugin', async () => {
    appStore.location = new URL('https://www.example.com/');
    appStore.theme = 'dark';
    appStore.siteStore.status = 200;
    appStore.siteStore.owner = 'test-owner';
    appStore.siteStore.repo = 'test-repo';
    appStore.siteStore.ref = 'main';
    appStore.siteStore.project = 'test-project';
    appStore.siteStore.previewHost = 'preview.example.com';
    appStore.siteStore.reviewHost = 'review.example.com';
    appStore.siteStore.liveHost = 'live.example.com';
    appStore.siteStore.host = 'example.com';
    appStore.siteStore.plugins = [{
      ...TEST_POPOVER_CONFIG,
      passConfig: true,
      passReferrer: true,
    }];

    appStore.setupCustomPlugins();

    const { test: plugin } = appStore.customPlugins;
    const container = document.createElement('div');
    render(plugin.render(), container);

    const button = container.querySelector('sp-action-button');
    button.click();

    const iframeUrl = new URL(container.querySelector('iframe').getAttribute('src'));
    expect(iframeUrl.searchParams.get('ref')).to.equal('main');
    expect(iframeUrl.searchParams.get('repo')).to.equal('test-repo');
    expect(iframeUrl.searchParams.get('owner')).to.equal('test-owner');
    expect(iframeUrl.searchParams.get('project')).to.equal('test-project');
    expect(iframeUrl.searchParams.get('previewHost')).to.equal('preview.example.com');
    expect(iframeUrl.searchParams.get('reviewHost')).to.equal('review.example.com');
    expect(iframeUrl.searchParams.get('liveHost')).to.equal('live.example.com');
    expect(iframeUrl.searchParams.get('host')).to.equal('example.com');
    expect(iframeUrl.searchParams.get('referrer')).to.equal('https://www.example.com/');
  });

  it('samples popover plugin url without query on click', async () => {
    appStore.location = new URL('https://www.example.com/foo?bar=baz');
    appStore.siteStore.status = 200;
    appStore.siteStore.plugins = [{
      ...TEST_POPOVER_CONFIG,
      passConfig: true,
      passReferrer: true,
    }];

    appStore.setupCustomPlugins();
    const sampleRUMStub = sinon.stub(appStore, 'sampleRUM');

    const { test: plugin } = appStore.customPlugins;
    const container = document.createElement('div');
    render(plugin.render(), container);

    const button = container.querySelector('sp-action-button');
    button.click();
    sampleRUMStub.restore();

    expect(sampleRUMStub.calledOnceWith('click', {
      source: 'sidekick',
      target: 'plugin-used:https://tools.aem.live/tools/snapshot-admin/palette.html',
    })).to.be.true;
  });

  it('does not sample plugin url with other protocols', async () => {
    const plugin = new Plugin({
      ...TEST_CONFIG,
      url: 'mailto:support@example.com',
    }, appStore);
    const validateSessionStub = sinon.stub(appStore, 'validateSession').resolves();
    const sampleRUMStub = sinon.stub(appStore, 'sampleRUM');

    await plugin.onButtonClick(new Event('click'));
    validateSessionStub.restore();
    sampleRUMStub.restore();

    expect(sampleRUMStub.called).to.be.false;
  });

  it('does not render if not pinned', async () => {
    const plugin = new Plugin({
      id: 'test',
      button: {
        text: 'Test',
        action: () => {},
      },
      pinned: false,
    }, appStore);
    const renderedPlugin = plugin.render();
    expect(renderedPlugin).to.equal('');
  });

  it('does not render container plugin if no children are visible', async () => {
    const parent = new Plugin(TEST_CONFIG, appStore);
    const child = new Plugin({
      ...TEST_CHILD_CONFIG,
      condition: () => false, // not visible
    }, appStore);
    parent.append(child);

    const renderedPlugin = parent.render();
    expect(renderedPlugin).to.equal('');
  });

  it('resizes popover via resize event', async () => {
    // Clear any existing listeners BEFORE creating the plugin
    EventBus.instance.listeners = [];

    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    // Verify the plugin is a popover
    expect(plugin.isPopover()).to.be.true;

    const container = document.createElement('div');
    render(plugin.render(), container);

    // Wait for next time to let lit process the update
    await Promise.resolve();

    // Initial popover should have original rect
    const popover = container.querySelector('sp-popover');
    expect(popover.getAttribute('style')).to.include('width: 100px; height: 100px;');

    // Click to open the popover and set the popoverElement reference
    const button = container.querySelector('sp-action-button');

    // Manually trigger initPopover with a mock event
    plugin.initPopover({ target: button });
    await Promise.resolve();

    // Verify popoverElement is set
    expect(plugin.popoverElement).to.exist;
    expect(plugin.popoverElement).to.equal(popover);

    // Verify plugin id
    expect(plugin.id).to.equal('test');

    // Mock the popover as open
    plugin.popoverElement.open = true;

    // Store original setAttribute
    const originalSetAttribute = plugin.popoverElement.setAttribute.bind(plugin.popoverElement);
    let setAttributeCalled = false;
    let setAttributeArgs = [];
    plugin.popoverElement.setAttribute = (...args) => {
      setAttributeCalled = true;
      setAttributeArgs = args;
      return originalSetAttribute(...args);
    };

    // Dispatch resize event with new dimensions (styles string)
    EventBus.instance.dispatchEvent(new CustomEvent(EVENTS.RESIZE_POPOVER, {
      detail: {
        id: 'test',
        styles: 'width: 200px; height: 150px',
      },
    }));

    await Promise.resolve();

    // Verify setAttribute was called with the new styles
    expect(setAttributeCalled).to.be.true;
    expect(setAttributeArgs[0]).to.equal('style');
    expect(setAttributeArgs[1]).to.equal('width: 200px; height: 150px;');

    // Popover should have new dimensions
    const style = plugin.popoverElement.getAttribute('style');
    expect(style).to.equal('width: 200px; height: 150px;');
  });

  it('does not resize popover if id does not match', async () => {
    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);
    await Promise.resolve();

    const popover = container.querySelector('sp-popover');
    const initialStyle = popover.getAttribute('style');

    // Click to open the popover and set the popoverElement reference
    const button = container.querySelector('sp-action-button');
    plugin.initPopover({ target: button });
    await Promise.resolve();

    // Mock the popover as open
    popover.open = true;

    // Dispatch resize event with different id
    EventBus.instance.dispatchEvent(new CustomEvent(EVENTS.RESIZE_POPOVER, {
      detail: {
        id: 'different-plugin',
        styles: 'width: 300px; height: 200px',
      },
    }));

    await Promise.resolve();

    // Popover style should not have changed
    expect(popover.getAttribute('style')).to.equal(initialStyle);
  });

  it('does not resize popover if popover is not open', async () => {
    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);
    await Promise.resolve();

    const popover = container.querySelector('sp-popover');
    const initialStyle = popover.getAttribute('style');

    // Click to open the popover and set the popoverElement reference
    const button = container.querySelector('sp-action-button');
    plugin.initPopover({ target: button });
    await Promise.resolve();

    // Keep popover closed (don't set open = true)
    popover.open = false;

    // Dispatch resize event
    EventBus.instance.dispatchEvent(new CustomEvent(EVENTS.RESIZE_POPOVER, {
      detail: {
        id: 'test',
        styles: 'width: 300px; height: 200px',
      },
    }));

    await Promise.resolve();

    // Popover style should not have changed
    expect(popover.getAttribute('style')).to.equal(initialStyle);
  });

  it('does not resize popover if popoverElement is not set', async () => {
    const plugin = new Plugin({ ...TEST_POPOVER_CONFIG }, appStore);

    const container = document.createElement('div');
    render(plugin.render(), container);
    await Promise.resolve();

    const popover = container.querySelector('sp-popover');
    const initialStyle = popover.getAttribute('style');

    // Don't click to open - popoverElement won't be set

    // Dispatch resize event
    EventBus.instance.dispatchEvent(new CustomEvent(EVENTS.RESIZE_POPOVER, {
      detail: {
        id: 'test',
        styles: 'width: 300px; height: 200px',
      },
    }));

    await Promise.resolve();

    // Popover style should not have changed
    expect(popover.getAttribute('style')).to.equal(initialStyle);
  });

  it('closePopover does nothing when plugin is not a popover', async () => {
    const plugin = new Plugin(TEST_CONFIG, appStore);

    // Call closePopover
    plugin.closePopover();

    // Should not throw and not do anything
    expect(plugin.isPopover()).to.be.undefined;
  });

  it('closePopover does nothing when no popoverElement reference', async () => {
    const plugin = new Plugin(TEST_POPOVER_CONFIG, appStore);

    // Call closePopover without initializing popover first
    plugin.closePopover();

    // Should not throw
    expect(plugin.isPopover()).to.be.true;
    expect(plugin.popoverElement).to.be.undefined;
  });

  it('closePopover dispatches close event when popover is open', async () => {
    const plugin = new Plugin(TEST_POPOVER_CONFIG, appStore);

    // Mock a popover element with dispatchEvent method
    let dispatchedEvent = new Event('dummy', { bubbles: false });
    const mockPopover = {
      open: true,
      dispatchEvent: (event) => {
        dispatchedEvent = event;
        return true;
      },
    };
    // @ts-ignore
    plugin.popoverElement = mockPopover;

    // Call closePopover
    plugin.closePopover();

    // Verify close event was dispatched
    expect(dispatchedEvent).to.exist;
    expect(dispatchedEvent.type).to.equal('close');
    expect(dispatchedEvent.bubbles).to.be.true;
  });

  it('closePopover does nothing when popover is already closed', async () => {
    const plugin = new Plugin(TEST_POPOVER_CONFIG, appStore);

    // Mock a popover element that's already closed
    let eventDispatched = false;
    const mockPopover = {
      open: false,
      dispatchEvent: () => {
        eventDispatched = true;
        return true;
      },
    };
    // @ts-ignore
    plugin.popoverElement = mockPopover;

    // Call closePopover
    plugin.closePopover();

    // Verify no event was dispatched
    expect(eventDispatched).to.be.false;
  });
});
