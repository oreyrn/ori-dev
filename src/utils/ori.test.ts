import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import {
  filterProjects,
  getAdjacentProjectId,
  buildWhatsAppUrl,
  formatEnquiryWhatsAppMessage,
  validateEnquiryForm,
  extractHostname,
} from './ori';

test('filterProjects returns all 6 projects for All and filters accurately by category', () => {
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'All').length, 6);
  const beauty = filterProjects(PORTFOLIO_PROJECTS, 'Beauty');
  assert.equal(beauty.length, 2);
  assert.deepEqual(
    beauty.map((p) => p.id),
    ['anisas-salon', 'the-beauty-edit']
  );
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'Automotive').length, 2);
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'Food and drink').length, 1);
  assert.equal(filterProjects(PORTFOLIO_PROJECTS, 'Education').length, 1);
});

test('getAdjacentProjectId wraps smoothly forward and backward', () => {
  const firstId = PORTFOLIO_PROJECTS[0].id;
  const lastId = PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1].id;
  assert.equal(getAdjacentProjectId(PORTFOLIO_PROJECTS, lastId, 'next'), firstId);
  assert.equal(getAdjacentProjectId(PORTFOLIO_PROJECTS, firstId, 'prev'), lastId);
  assert.equal(
    getAdjacentProjectId(PORTFOLIO_PROJECTS, firstId, 'next'),
    PORTFOLIO_PROJECTS[1].id
  );
});

test('buildWhatsAppUrl targets 27824104035 with URL-encoded message', () => {
  const url = buildWhatsAppUrl("Hi ORI DEV, let's chat!");
  assert.ok(url.startsWith('https://wa.me/27824104035?text='));
  assert.ok(url.includes(encodeURIComponent("Hi ORI DEV, let's chat!")));
});

test('validateEnquiryForm rejects empty or invalid contact values and accepts valid phone or email', () => {
  const emptyResult = validateEnquiryForm({
    name: '',
    contact: '',
    businessType: '',
    message: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.contact);
  assert.ok(emptyResult.errors.businessType);
  assert.ok(emptyResult.errors.message);

  const badContact = validateEnquiryForm({
    name: 'Sipho',
    contact: 'abc',
    businessType: 'Bakery',
    message: 'We need a simple site showing our menu and hours.',
  });
  assert.equal(badContact.valid, false);
  assert.ok(badContact.errors.contact);

  const validPhone = validateEnquiryForm({
    name: 'Sipho',
    contact: '082 555 0147',
    businessType: 'Bakery',
    message: 'We need a simple site showing our menu and hours.',
  });
  assert.equal(validPhone.valid, true);

  const validEmail = validateEnquiryForm({
    name: 'Naledi',
    contact: 'naledi@example.co.za',
    businessType: 'Nail studio',
    message: 'Looking for a booking-friendly website with prices.',
  });
  assert.equal(validEmail.valid, true);
});

test('formatEnquiryWhatsAppMessage includes all submitted fields cleanly', () => {
  const msg = formatEnquiryWhatsAppMessage({
    name: ' Thabo ',
    contact: ' 0825550101 ',
    businessType: ' Auto workshop ',
    message: ' I need a website for my service bay. ',
  });
  assert.ok(msg.includes('Name: Thabo'));
  assert.ok(msg.includes('Contact: 0825550101'));
  assert.ok(msg.includes('Business type: Auto workshop'));
  assert.ok(msg.includes('What I need: I need a website for my service bay.'));
});

test('extractHostname returns clean hostname for demo URLs', () => {
  assert.equal(
    extractHostname('https://street-spec-mk-2.oreyrn.workers.dev/#top'),
    'street-spec-mk-2.oreyrn.workers.dev'
  );
});
