'use strict';

const net = require('node:net');

const RESERVED_EXACT_HOSTS = new Set([
  'localhost',
  'example.com',
  'example.net',
  'example.org',
  'example.edu',
  'example.gov',
  'example.mil',
  'example.int'
]);

const RESERVED_SUFFIXES = [
  '.localhost',
  '.local',
  '.internal',
  '.test',
  '.invalid',
  '.example',
  '.example.com',
  '.example.net',
  '.example.org',
  '.onion',
  '.home',
  '.lan',
  '.corp'
];

function hasPublicHostnameSyntax(hostname) {
  const host = String(hostname || '').toLowerCase().replace(/\.$/, '');
  if (!host || host.length > 253 || net.isIP(host) !== 0) return false;
  if (RESERVED_EXACT_HOSTS.has(host) || RESERVED_SUFFIXES.some((suffix) => host.endsWith(suffix))) return false;

  const labels = host.split('.');
  if (labels.length < 2) return false;
  if (!/[a-z]/.test(labels.at(-1))) return false;
  return labels.every((label) => label.length >= 1
    && label.length <= 63
    && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label));
}

function normalizeOrigin(value) {
  const raw = String(value || '').trim();
  if (!raw) {
    return { valid: false, value: '', reason: 'No HTTPS site origin was supplied.' };
  }

  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return { valid: false, value: raw, reason: 'Origin is not a valid absolute URL.' };
  }

  const basicShapeValid = parsed.protocol === 'https:'
    && parsed.username === ''
    && parsed.password === ''
    && parsed.pathname === '/'
    && parsed.search === ''
    && parsed.hash === '';

  if (!basicShapeValid) {
    return {
      valid: false,
      value: raw,
      reason: 'Use HTTPS with a hostname and optional port only; credentials, paths, queries and fragments are not allowed.'
    };
  }

  if (!hasPublicHostnameSyntax(parsed.hostname)) {
    return {
      valid: false,
      value: raw,
      reason: 'Use a public DNS hostname. IP addresses, private/local names and reserved example or test domains are not accepted.'
    };
  }

  return {
    valid: true,
    value: parsed.origin,
    reason: '',
    verificationRequired: true
  };
}

module.exports = { hasPublicHostnameSyntax, normalizeOrigin };
