// Prepares test data and a dedicated test account on a local Toolshop API.
// Same steps for sprint5 and sprint5-with-bugs. Run after the database is seeded.
//
//   node scripts/toolshop-data.mjs [apiUrl]      (default http://localhost:8091)
//
// Writes the generated account to docker/toolshop/.env.test (gitignored).
// The password is random per run and never committed.
import { randomBytes } from 'node:crypto';
import { writeFileSync, appendFileSync } from 'node:fs';

const API = process.argv[2] || process.env.TOOLSHOP_API_URL || 'http://localhost:8091';
const ENV_FILE = new URL('../docker/toolshop/.env.test', import.meta.url);

// Products the TC needs but the seed data does not contain.
// The search needs 3+ characters, and the normal version only finds words from their
// start (known defect, issues/29), so each name is searchable by a word of its own and
// no word is the start of another word ("Testdata Minprice" finds exactly one product).
// tests/main/helpers.ts refers to these names (TEST_PRODUCTS, PAGE_BOUNDARY).
const PRODUCTS = [
  { name: 'Testdata Maxprice', price: 100.0, stock: 10 },  // price filter max boundary
  { name: 'Testdata Minprice', price: 10.0, stock: 10 },    // price filter min boundary, cart TCs
  { name: 'Testdata Underone', price: 0.99, stock: 10 },     // below default min (1)
  { name: 'Testdata Soldout', price: 20.0, stock: 0 },     // out of stock
  // Page size boundary (spec v0.2 policy 2-5: 9 products per page):
  // searching "Ninelot" gives exactly 9 results (one page), "Tenlot" gives 10 (two pages)
  ...Array.from({ length: 9 }, (_, i) => ({ name: `Ninelot Item ${i + 1}`, price: 30.0, stock: 10 })),
  ...Array.from({ length: 10 }, (_, i) => ({ name: `Tenlot Item ${i + 1}`, price: 30.0, stock: 10 })),
];

async function call(method, path, body, token) {
  const res = await fetch(API + path, {
    method,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${text.slice(0, 300)}`);
  return data;
}

const list = (d) => (Array.isArray(d) ? d : d.data);

// Brands named in the spec (MAIN-01 (7)). The with-bugs seed uses placeholder
// names ("Brand name 1" ...), so make sure both versions have these.
const SPEC_BRANDS = ['ForgeFlex Tools', 'MightyCraft Hardware'];

async function main() {
  for (const name of SPEC_BRANDS) {
    const existing = list(await call('GET', '/brands'));
    if (existing.some((b) => b.name === name)) continue;
    await call('POST', '/brands', { name, slug: name.toLowerCase().replace(/\s+/g, '-') });
    console.log(`created brand: ${name}`);
  }
  const brands = list(await call('GET', '/brands'));
  const categories = list(await call('GET', '/categories/tree'));
  const images = list(await call('GET', '/images'));
  const brand = brands.find((b) => b.name === 'MightyCraft Hardware') ?? brands[0];
  // A leaf category under "Other" so hand/power tool category tests are not affected
  const other = categories.find((c) => c.name === 'Other') ?? categories[0];
  const leaf = (other.sub_categories ?? [])[0] ?? other;
  const image = images[0];

  for (const p of PRODUCTS) {
    const found = list(await call('GET', `/products/search?q=${encodeURIComponent(p.name)}`));
    if (found.some((x) => x.name === p.name)) {
      console.log(`skip (exists): ${p.name}`);
      continue;
    }
    const created = await call('POST', '/products', {
      name: p.name,
      description: 'Test data for boundary, stock and page size TCs.',
      price: p.price,
      stock: p.stock,
      category_id: leaf.id,
      brand_id: brand.id,
      product_image_id: image.id,
      is_location_offer: 0,
      is_rental: 0,
      co2_rating: 'C',
    });
    const check = await call('GET', `/products/${created.id}`);
    console.log(`created: ${p.name} price=${check.price} stock=${check.stock ?? check.in_stock}`);
  }

  // Dedicated account with a random password for this run
  const email = `qa-${randomBytes(4).toString('hex')}@example.test`;
  const password = `Qa!${randomBytes(9).toString('base64url')}9`;
  const person = { first_name: 'QA', last_name: 'Tester', email, password, dob: '1990-01-01', phone: '0123456789' };
  try {
    // sprint5: nested address object
    await call('POST', '/users/register', {
      ...person,
      address: { street: 'Test street 1', city: 'Test city', state: 'Test', country: 'NL', postal_code: '1234AA' },
    });
  } catch (e) {
    if (!String(e.message).includes('-> 422')) throw e;
    // sprint5-with-bugs: flat address fields
    await call('POST', '/users/register', {
      ...person,
      address: 'Test street 1', city: 'Test city', state: 'Test', country: 'NL', postcode: '1234AA',
    });
  }
  await call('POST', '/users/login', { email, password });
  writeFileSync(ENV_FILE, `TOOLSHOP_EMAIL=${email}\nTOOLSHOP_PASSWORD=${password}\n`);
  console.log(`account created: ${email} (credentials in docker/toolshop/.env.test)`);

  if (process.env.GITHUB_ENV) {
    console.log(`::add-mask::${password}`);
    appendFileSync(process.env.GITHUB_ENV, `TOOLSHOP_EMAIL=${email}\nTOOLSHOP_PASSWORD=${password}\n`);
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
