/**
 * Seed script — populates MongoDB with the same data used by the frontend
 * mock layer (frontend/lib/mockListings.js + frontend/lib/categories.js).
 *
 * GharSeDeal is an India marketplace, so locale-specific fields are mapped to
 * India: currency INR, country India, +91 phone numbers, Indian states and
 * city coordinates. Listing content (title, description, price, tags,
 * images) is preserved exactly as in the mock data.
 *
 * Usage: npm run seed   (reads MONGODB_URI from backend/.env)
 *
 * NOTE: this wipes the `listings`, `categories` and `chats`/`messages`
 * collections and re-creates the 5 mock seller accounts
 * (*@gharsedeal.in, password: Password@123). It is intended for
 * development/staging databases.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');
const { pathToFileURL } = require('url');

const Listing = require('../src/models/Listing');
const { User } = require('../src/models/User');
const { Category } = require('../src/models/Category');
const { Chat } = require('../src/models/Chat');
const { Message } = require('../src/models/Message');

// ---------- India locale mappings ----------

// [longitude, latitude] — city centroids (mock data used Kathmandu coords)
const CITY_DATA = {
  Jalandhar: { state: 'Punjab', coordinates: [75.5579, 31.326] },
  Ludhiana: { state: 'Punjab', coordinates: [75.8573, 30.901] },
  Bengaluru: { state: 'Karnataka', coordinates: [77.5946, 12.9716] },
  Amritsar: { state: 'Punjab', coordinates: [74.8723, 31.634] },
};
const DEFAULT_CITY = { state: 'Delhi', coordinates: [77.209, 28.6139] };

// ---------- helpers ----------

const humanize = (id) =>
  String(id)
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 50);

// "2 hours ago" / "3 days ago" / "Just now" -> Date
function parsePostedAt(value) {
  if (!value) return new Date();
  if (/just now/i.test(value)) return new Date();
  const m = value.match(/(\d+)\s+(minute|hour|day|week|month)s?\s+ago/i);
  if (!m) return new Date();
  const unitMs = {
    minute: 60 * 1000,
    hour: 60 * 60 * 1000,
    day: 24 * 60 * 60 * 1000,
    week: 7 * 24 * 60 * 60 * 1000,
    month: 30 * 24 * 60 * 60 * 1000,
  }[m[2].toLowerCase()];
  return new Date(Date.now() - Number(m[1]) * unitMs);
}

// "+977-9801234567" -> "+919801234567"
function toIndianPhone(phone) {
  if (!phone) return '+919000000000';
  let digits = String(phone).replace(/\D/g, '');
  if (digits.startsWith('977')) digits = digits.slice(3);
  digits = digits.slice(-10);
  return `+91${digits}`;
}

// ---------- seed ----------

async function main() {
  const frontendLib = (file) =>
    pathToFileURL(path.join(__dirname, '..', '..', 'frontend', 'lib', file)).href;

  const { MOCK_LISTINGS, MOCK_USERS, MOCK_CONVERSATIONS } = await import(
    frontendLib('mockListings.js')
  );
  const { CATEGORIES } = await import(frontendLib('categories.js'));

  // Build lookup: category id -> { name, icon, color }, subcategory id -> name
  const catMeta = new Map();
  const subMeta = new Map(); // `${catId}/${subId}` -> { name, icon }
  for (const cat of CATEGORIES) {
    catMeta.set(cat.id, cat);
    for (const sub of cat.subcategories || []) {
      subMeta.set(`${cat.id}/${sub.id}`, sub);
    }
  }

  const mongoURI = process.env.MONGODB_URI;
  if (!mongoURI) {
    throw new Error('MONGODB_URI is not set (check backend/.env)');
  }

  await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 10000 });
  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);

  // ----- wipe previous seed data -----
  await Promise.all([
    Listing.deleteMany({}),
    Category.deleteMany({}),
    Chat.deleteMany({}),
    Message.deleteMany({}),
    User.deleteMany({ email: /@gharsedeal\.in$/ }),
  ]);

  // ----- users -----
  const userDocs = [];
  for (const [i, u] of MOCK_USERS.entries()) {
    const username = u.name.toLowerCase().replace(/[^a-z0-9]+/g, '');
    const [firstName, ...rest] = u.name.split(' ');
    userDocs.push({
      username,
      email: `${username}${i > 0 ? i : ''}@gharsedeal.in`,
      phone: toIndianPhone(u.phone),
      password: 'Password@123',
      firstName,
      lastName: rest.join(' '),
      avatar: u.avatar,
      isEmailVerified: true,
      isPhoneVerified: !!u.verified,
      isProfileComplete: true,
      stats: { rating: u.rating || 0, reviewCount: u.reviews || 0 },
      badges: u.verified ? [{ type: 'verified', issued: new Date() }] : [],
      preferences: { currency: 'INR', language: 'en' },
      memberSince: u.memberSince,
    });
  }
  const users = [];
  for (const doc of userDocs) {
    const user = await User.create(doc);
    // honour mock memberSince year on createdAt
    const year = parseInt(doc.memberSince, 10);
    if (year) {
      await User.collection.updateOne(
        { _id: user._id },
        { $set: { createdAt: new Date(`${year}-01-01T00:00:00Z`) } }
      );
    }
    users.push(user);
  }
  const userByMockId = new Map(MOCK_USERS.map((u, i) => [u.id, users[i]]));
  console.log(`Seeded ${users.length} users`);

  // ----- categories -----
  const catIds = [...new Set(MOCK_LISTINGS.map((l) => l.category))];
  const categoryDocs = catIds.map((id, i) => {
    const meta = catMeta.get(id) || {};
    return {
      name: meta.name || humanize(id),
      slug: id,
      icon: meta.icon || null,
      color: meta.color || null,
      order: i,
    };
  });
  const createdCats = await Category.insertMany(categoryDocs);
  const catBySlug = new Map(createdCats.map((c) => [c.slug, c]));

  // subcategories keyed by `${categoryId}/${subcategoryId}` so the same
  // subcategory slug under different parents stays distinct
  const subKeys = [
    ...new Set(MOCK_LISTINGS.map((l) => `${l.category}/${l.subcategory}`)),
  ];
  const subDocs = subKeys.map((key) => {
    const [catId, subId] = key.split('/');
    const meta = subMeta.get(key) || {};
    return {
      name: meta.name || humanize(subId),
      slug: `${catId}-${subId}`,
      parent: catBySlug.get(catId)._id,
      icon: meta.icon || null,
    };
  });
  const createdSubs = await Category.insertMany(subDocs);
  // key: `${catId}/${subId}` -> subcategory doc
  const subByKey = new Map(
    subKeys.map((key, i) => [key, createdSubs[i]])
  );
  console.log(
    `Seeded ${createdCats.length} categories, ${createdSubs.length} subcategories`
  );

  // ----- listings -----
  const now = Date.now();
  const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
  const listingDocs = MOCK_LISTINGS.map((l) => {
    const city = CITY_DATA[l.city] ? l.city : null;
    const cityInfo = city ? CITY_DATA[l.city] : DEFAULT_CITY;
    const cat = catBySlug.get(l.category);
    const sub = subByKey.get(`${l.category}/${l.subcategory}`);
    const postedAt = parsePostedAt(l.postedAt);
    const slug = `${slugify(l.title) || 'listing'}-${l.id}`;

    if (!cat) throw new Error(`Unknown category for listing ${l.id}: ${l.category}`);
    const seller = userByMockId.get(l.seller.id);
    if (!seller) throw new Error(`Unknown seller for listing ${l.id}: ${l.seller.id}`);

    return {
      title: l.title,
      description: l.description,
      price: Number(l.price) || 0,
      currency: 'INR',
      negotiable: l.priceType === 'negotiable' || /negotiable/i.test(l.description || ''),
      category: cat._id,
      subcategory: sub ? sub._id : undefined,
      condition: 'good',
      location: {
        address: (l.location && l.location.area) || l.city,
        city: city || 'New Delhi',
        state: cityInfo.state,
        country: 'India',
        coordinates: cityInfo.coordinates,
      },
      images: (l.images || []).map((url, i) => ({
        url,
        publicId: `mock-${l.id}-${i}`,
        mimeType: 'image/jpeg',
        isPrimary: i === 0,
        order: i,
      })),
      videos: [],
      status: 'active',
      featured: !!l.featured,
      featuredUntil: l.featured ? new Date(now + THIRTY_DAYS) : null,
      premium: !!l.boosted,
      premiumUntil: l.boosted ? new Date(now + THIRTY_DAYS) : null,
      seller: seller._id,
      stats: {
        views: l.views || 0,
        messages: l.contacts || 0,
      },
      tags: l.tags || [],
      attributes: [
        { name: 'priceType', value: l.priceType },
        { name: 'city', value: l.city },
        { name: 'area', value: (l.location && l.location.area) || '' },
        { name: 'mockId', value: l.id },
      ],
      seo: {
        slug,
        metaTitle: l.title,
        metaDescription: (l.description || '').slice(0, 160),
        keywords: l.tags || [],
      },
      offers: [],
      reports: [],
      createdAt: postedAt,
      updatedAt: postedAt,
    };
  });

  await Listing.collection.insertMany(listingDocs, { ordered: false });
  console.log(`Seeded ${listingDocs.length} listings`);

  // ----- conversations (mock chats) -----
  let chatCount = 0;
  for (const conv of MOCK_CONVERSATIONS || []) {
    const listingSeller = userByMockId.get(
      ((conv.listing || {}).seller || {}).id
    );
    const buyer = userByMockId.get((conv.user || {}).id);
    if (!listingSeller || !buyer) continue;
    const seller = listingSeller._id;

    const chat = await Chat.create({
      type: 'direct',
      participants: [buyer._id, seller],
      status: 'active',
    });

    const msgs = [];
    for (const [i, m] of (conv.messages || []).entries()) {
      const isMine = m.sender === 'me';
      const ts = new Date(Date.now() - (conv.messages.length - i) * 60000);
      msgs.push({
        _id: new mongoose.Types.ObjectId(),
        chatId: chat._id,
        sender: isMine ? buyer._id : seller,
        type: 'text',
        content: m.text,
        status: isMine ? 'read' : 'delivered',
        deliveryStatus: 'delivered',
        readBy: [isMine ? seller : buyer._id],
        createdAt: ts,
        updatedAt: ts,
      });
    }
    await Message.collection.insertMany(msgs);
    const lastMsg = msgs[msgs.length - 1];

    await Chat.collection.updateOne(
      { _id: chat._id },
      {
        $set: {
          lastMessage: lastMsg._id,
          lastActivity: new Date(),
          'metadata.messageCount': msgs.length,
        },
      }
    );
    chatCount++;
  }
  console.log(`Seeded ${chatCount} conversations`);

  // ----- summary -----
  const [u, l, c, ch, m] = await Promise.all([
    User.countDocuments(),
    Listing.countDocuments(),
    Category.countDocuments(),
    Chat.countDocuments(),
    Message.countDocuments(),
  ]);
  console.log('\nSeed complete:');
  console.log(`  Users:       ${u}`);
  console.log(`  Categories:  ${c}`);
  console.log(`  Listings:    ${l}`);
  console.log(`  Chats:       ${ch}`);
  console.log(`  Messages:    ${m}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('Seed failed:', err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
