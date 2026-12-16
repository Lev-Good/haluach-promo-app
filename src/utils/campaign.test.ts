import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseReferralCode,
  parseMeCode,
  buildChannelUrl,
  buildPersonalReferralUrl,
  computeCountdown,
  padTwo,
  calculateProgressPercent,
  pickRandomCoinValue,
  normalizeCampaignState,
  normalizeSyncedProfile,
} from './campaign';

test('parseReferralCode extracts valid ref parameter and rejects empty or invalid values', () => {
  assert.equal(parseReferralCode('?ref=ABC123'), 'ABC123');
  assert.equal(parseReferralCode('?foo=bar&ref=moshe_42&x=1'), 'moshe_42');
  assert.equal(parseReferralCode('?ref=%20%20'), null);
  assert.equal(parseReferralCode(''), null);
  assert.equal(parseReferralCode('?other=123'), null);
  assert.equal(parseReferralCode('?ref=CODE<script>'), 'CODEscript');
});

test('parseMeCode extracts ?me=CODE and buildPersonalReferralUrl formats worker share link', () => {
  assert.equal(parseMeCode('?me=HL8K2P'), 'HL8K2P');
  assert.equal(parseMeCode('?ref=OTHER&me=USER_99'), 'USER_99');
  assert.equal(parseMeCode('?ref=ONLYREF'), null);
  assert.equal(
    buildPersonalReferralUrl('HL8K2P'),
    'https://haluach-promo.haluach-hub.workers.dev/?ref=HL8K2P'
  );
});

test('normalizeSyncedProfile handles flat, nested, and array Supabase RPC payloads', () => {
  const fallback = { name: 'משה', email: 'm@example.com', avatarUrl: 'https://img/a.png' };

  const flat = normalizeSyncedProfile(
    { ref_code: 'HL8K2P', coins: 250, referrals_count: 3, name: 'משה כהן' },
    fallback
  );
  assert.equal(flat.refCode, 'HL8K2P');
  assert.equal(flat.coins, 250);
  assert.equal(flat.referralsCount, 3);
  assert.equal(flat.name, 'משה כהן');

  const nested = normalizeSyncedProfile(
    { user: { ref_code: 'NEST99', coins: 120, referrals_count: 1 } },
    fallback
  );
  assert.equal(nested.refCode, 'NEST99');
  assert.equal(nested.coins, 120);
  assert.equal(nested.referralsCount, 1);
  assert.equal(nested.name, 'משה');

  const arr = normalizeSyncedProfile(
    [{ ref_code: 'ARR77', coins: 50, referrals_count: 0 }],
    fallback
  );
  assert.equal(arr.refCode, 'ARR77');
  assert.equal(arr.coins, 50);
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
