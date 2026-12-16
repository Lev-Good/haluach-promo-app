import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseReferralCode,
  buildChannelUrl,
  computeCountdown,
  padTwo,
  calculateProgressPercent,
  pickRandomCoinValue,
  normalizeCampaignState,
} from './campaign';

test('parseReferralCode extracts valid ref parameter and rejects empty or invalid values', () => {
  assert.equal(parseReferralCode('?ref=ABC123'), 'ABC123');
  assert.equal(parseReferralCode('?foo=bar&ref=moshe_42&x=1'), 'moshe_42');
  assert.equal(parseReferralCode('?ref=%20%20'), null);
  assert.equal(parseReferralCode(''), null);
  assert.equal(parseReferralCode('?other=123'), null);
  assert.equal(parseReferralCode('?ref=CODE<script>'), 'CODEscript');
});

test('buildChannelUrl attaches ref query only when present', () => {
  assert.equal(buildChannelUrl(null), 'https://haluach.clickgodev.com/');
  assert.equal(buildChannelUrl('DAVID77'), 'https://haluach.clickgodev.com/?ref=DAVID77');
});

test('computeCountdown calculates exact remaining time and handles expired dates', () => {
  const start = Date.parse('2026-12-16T12:00:00Z');
  const end = '2026-12-19T14:35:09Z'; // 3 days, 2 hours, 35 minutes, 9 seconds
  const result = computeCountdown(end, start);

  assert.equal(result.isExpired, false);
  assert.equal(result.days, 3);
  assert.equal(result.hours, 2);
  assert.equal(result.minutes, 35);
  assert.equal(result.seconds, 9);

  const expired = computeCountdown('2026-01-01T00:00:00Z', start);
  assert.equal(expired.isExpired, true);
  assert.equal(expired.days, 0);
  assert.equal(expired.seconds, 0);
});

test('padTwo pads single digits and preserves multi-digit values', () => {
  assert.equal(padTwo(0), '00');
  assert.equal(padTwo(7), '07');
  assert.equal(padTwo(24), '24');
  assert.equal(padTwo(120), '120');
});

test('calculateProgressPercent handles zero, partial, and max values', () => {
  assert.equal(calculateProgressPercent(0, 100), 0);
  assert.equal(calculateProgressPercent(100, 0), 0);
  assert.equal(calculateProgressPercent(160, 160), 100);
  assert.equal(calculateProgressPercent(80, 160), 50);
  assert.equal(calculateProgressPercent(5, 1000), 12);
});

test('pickRandomCoinValue returns 10, 20, or 50 across weighted thresholds', () => {
  assert.equal(pickRandomCoinValue(0.0), 10);
  assert.equal(pickRandomCoinValue(0.54), 10);
  assert.equal(pickRandomCoinValue(0.55), 20);
  assert.equal(pickRandomCoinValue(0.84), 20);
  assert.equal(pickRandomCoinValue(0.85), 50);
  assert.equal(pickRandomCoinValue(0.99), 50);
});

test('normalizeCampaignState parses live RPC payload, sorts prizes, and keeps sponsors conditional', () => {
  const state = normalizeCampaignState({
    settings: {
      title: 'מבצע מיוחד',
      currency_name: 'אסימונים',
      end_date: '2027-02-01T00:00:00Z',
      prizes: [
        { rank: 3, title: 'שלישי', desc: 'תיאור 3' },
        { rank: 1, title: 'ראשון', desc: 'תיאור 1' },
        { rank: 2, title: 'שני', desc: 'תיאור 2' },
      ],
      sponsors: [{ name: 'חסות א', image_url: 'https://example.com/a.png', link_url: 'https://example.com' }],
      terms_text: 'תקנון המבצע המלא',
    },
    top_coins: [{ name: 'לב ט.', coins: 160, referrals_count: 2 }],
    top_refs: [],
  });

  assert.equal(state.settings.title, 'מבצע מיוחד');
  assert.equal(state.settings.prizes[0].rank, 1);
  assert.equal(state.settings.prizes[1].rank, 2);
  assert.equal(state.settings.prizes[2].rank, 3);
  assert.equal(state.settings.sponsors.length, 1);
  assert.equal(state.top_coins.length, 1);
  assert.equal(state.top_coins[0].coins, 160);
  assert.equal(state.top_refs.length, 0);
});
