import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import {
  buildContainer,
  CATALOGUE_FILE,
  OUTPUT_FILE,
  readCatalogue,
  render,
} from './gtm-container';

const catalogue = readCatalogue(readFileSync(CATALOGUE_FILE, 'utf8'));

describe('GTM container (docs/analytics/gtm-container.json)', () => {
  it('is up to date with the event catalogue (run pnpm analytics:gtm)', () => {
    assert.equal(readFileSync(OUTPUT_FILE, 'utf8'), render());
  });

  it('reads every catalogue event with its parameters, and the key events', () => {
    assert.ok(Object.keys(catalogue.events).length >= 20);
    assert.deepEqual(catalogue.events['cta_click'], ['cta_id', 'location']);
    assert.deepEqual(catalogue.events['contact_form_start'], []);
    assert.ok(catalogue.keyEvents.includes('contact_form_submit'));
    for (const key of catalogue.keyEvents) assert.ok(key in catalogue.events, key);
  });

  it('fires one GA4 event tag on every catalogue event and page_view, gated on analytics', () => {
    const { containerVersion } = buildContainer(catalogue, 'G-TEST');
    const [trigger] = containerVersion.trigger;
    const regex = trigger.customEventFilter[0].parameter[1].value;
    for (const name of [...Object.keys(catalogue.events), 'page_view'])
      assert.match(name, new RegExp(regex), name);
    assert.doesNotMatch('gtm.js', new RegExp(regex));
    const [tag] = containerVersion.tag;
    assert.equal(tag.type, 'gaawe');
    assert.deepEqual(tag.consentSettings.consentType.list, [
      { type: 'TEMPLATE', value: 'analytics_storage' },
    ]);
    const measurement = tag.parameter.find((p) => 'key' in p && p.key === 'measurementIdOverride');
    assert.equal(measurement && 'value' in measurement ? measurement.value : '', 'G-TEST');
  });

  it('maps each parameter to a Data Layer Variable of the same name', () => {
    const { containerVersion } = buildContainer(catalogue, 'G-TEST');
    const params = new Set(Object.values(catalogue.events).flat());
    for (const param of [...params, 'page_location', 'page_title']) {
      const variable = containerVersion.variable.find((v) => v.name === `DLV - ${param}`);
      assert.ok(variable, param);
    }
  });
});
