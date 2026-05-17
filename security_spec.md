# Security Specification - Chronos Luxury Horology

## Data Invariants
1. A user can only access and modify their own profile, cart, and wishlist.
2. Orders are immutable once created (except for status updates by system/admin).
3. Product catalog and categories are read-only for public/customers.
4. Cart quantities must be positive integers.
5. Prices and ratings must be non-negative.

## The "Dirty Dozen" Payloads (Identity & Integrity Attacks)

1. **Self-Promotion**: User trying to set `role: "admin"` on their own profile.
2. **Identity Spoofing**: User A trying to write to `users/userB/cart/itemC`.
3. **Price Manipulation**: User trying to create an order with `total: 0.01` for a $1200 watch.
4. **Quantity Overflow**: Setting cart quantity to `-1` or `9999999`.
5. **Orphaned Write**: Creating a cart item for a `productId` that doesn't exist in the `products` collection.
6. **Shadow Update**: Adding `isVerified: true` to a user profile update.
7. **Bypassing Invariants**: Creating an order without a `userId` or with a mismatched `userId`.
8. **PII Leak**: Non-owner trying to 'get' a user profile.
9. **Spamming**: Creating 1000s of wishlist items (size limit check).
10. **ID Poisoning**: Using a 1MB string as a document ID.
11. **Time Travel**: Providing a `createdAt` timestamp from 2010.
12. **Status Hijacking**: Moving an order status from `Delivered` back to `Confirmed`.

## Test Runner Logic (Conceptual for firestore.rules)
All write operations will be gated by:
- `auth != null`
- `request.auth.uid == userId` (for relational data)
- `isValid[Entity]()` helper functions
- `incoming().diff(existing()).affectedKeys().hasOnly([...])` for updates.
