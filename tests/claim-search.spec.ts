import { test, expect } from '@playwright/test';
import {
  applyHrefForName,
  matchListings,
  normalizeBusinessName,
  type ClaimListing,
} from '@/app/lib/claimSearch';
import { getClaimListings, getDirectoryCounts } from '@/app/lib/claimListings';
import { allBusinesses, industries } from '@/data/localBusinesses';

/**
 * The claim search is plain functions over a list of names. No page is
 * opened here. Expected values are worked out from the raw directory data,
 * not from the functions under test.
 */

const L: ClaimListing[] = [
  { id: 'salty-dog-cafe', name: 'The Salty Dog Cafe', category: 'Restaurants & Dining' },
  { id: 'hudsons', name: "Hudson's Seafood House on the Docks", category: 'Restaurants & Dining' },
  { id: 'cafe-ole', name: 'Café Olé', category: 'Restaurants & Dining' },
  { id: 'bw', name: 'Black & White Charters', category: 'Fishing Charters' },
  { id: 'salt', name: 'Salt Marsh Outfitters', category: 'Water Activities & Tours' },
];

const ids = (list: ClaimListing[]) => list.map((x) => x.id);

test('finds a business without "The"', () => {
  expect(matchListings('salty dog', L)[0].id).toBe('salty-dog-cafe');
});

test('apostrophes are optional', () => {
  expect(ids(matchListings('hudsons', L))).toContain('hudsons');
  expect(ids(matchListings('hudson’s seafood', L))).toContain('hudsons');
});

test('accents and "&" are optional', () => {
  expect(matchListings('cafe ole', L)[0].id).toBe('cafe-ole');
  expect(matchListings('black and white', L)[0].id).toBe('bw');
});

test('prefix of each word matches', () => {
  expect(matchListings('sal mar', L)[0].id).toBe('salt');
});

test('names starting with the query come first', () => {
  expect(ids(matchListings('salt', L))).toEqual(['salt', 'salty-dog-cafe']);
});

test('too short, blank, unknown and regex-like input return nothing', () => {
  for (const q of ['s', '   ', 'zzzz qqq', '(.*', '[a-', '\\']) {
    expect(matchListings(q, L), `query ${JSON.stringify(q)}`).toEqual([]);
  }
});

test('limit is respected', () => {
  expect(matchListings('sa', L, 1)).toHaveLength(1);
});

test('names are normalised the same way on both sides', () => {
  expect(normalizeBusinessName("  The  Hudson’s & Sons, Café! ")).toBe('hudsons and sons cafe');
  expect(normalizeBusinessName('Theatre on the Sound')).toBe('theatre on the sound');
});

test('apply link carries the name, encoded and cut to 120', () => {
  expect(applyHrefForName('  Joe & Sons #1 ')).toBe('/business/apply?name=Joe%20%26%20Sons%20%231');
  expect(applyHrefForName('   ')).toBe('/business/apply');
  expect(
    new URL(applyHrefForName('x'.repeat(300)), 'http://h').searchParams.get('name'),
  ).toHaveLength(120);
});

test('cutting a long name never splits an emoji', () => {
  // The cut falls in the middle of the emoji's two code units.
  const href = applyHrefForName('x'.repeat(119) + '😀 Bakery');
  expect(new URL(href, 'http://h').searchParams.get('name')).toBe('x'.repeat(119));
});

test('claim listings are unique and complete', () => {
  const list = getClaimListings();
  expect(new Set(ids(list)).size).toBe(list.length);
  expect(list.length).toBe(new Set(allBusinesses.map((b) => b.id)).size);
  expect(list.find((x) => x.id === 'salty-dog-cafe')).toBeTruthy();
  expect(list.every((x) => x.name && x.category)).toBe(true);
  expect(getDirectoryCounts()).toEqual({
    businesses: list.length,
    categories: industries.length,
  });
});

test('a real listing is found by a partial, lower-case name', () => {
  const found = matchListings('salty dog', getClaimListings());
  expect(ids(found)).toContain('salty-dog-cafe');
});
