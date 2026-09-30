import assert from 'node:assert/strict';
import { test } from 'node:test';

import { config } from './vercel';

test('only marketing copies are excluded; customer sites and CloudFront remain indexable', () => {
  const indexingRules = config.headers.filter((rule) =>
    rule.headers.some((header) => header.key === 'X-Robots-Tag'),
  );

  // Vercel consumes this shape directly; pin the domain and proxy boundary.
  assert.deepEqual(
    indexingRules,
    ['kite-v3.kite.space', 'kite-marketing-website.kite.space'].map((host) => ({
      source: '/(.*)',
      has: [{ type: 'host', value: { eq: host } }],
      missing: [{ type: 'header', key: 'x-amz-cf-id' }],
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    })),
  );
});
