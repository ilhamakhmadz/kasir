/**
 * Migration 001 — Core schema P0 (§6.2).
 * HANYA SQL statis yang dipercaya. Jalankan lewat transaksi eksklusif.
 * Tabel retur/draft/supplier/pembelian/pelanggan menyusul di migrasi tersendiri.
 */
export const MIGRATION_001 = `
CREATE TABLE settings (
  key TEXT PRIMARY KEY, value TEXT NOT NULL
);

CREATE TABLE categories (
  id TEXT PRIMARY KEY, name TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);

CREATE TABLE users (
  id TEXT PRIMARY KEY, username TEXT NOT NULL COLLATE NOCASE UNIQUE,
  display_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('OWNER','ADMIN','CASHIER')),
  credential_hash TEXT NOT NULL, credential_salt TEXT NOT NULL,
  credential_algorithm TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  category_id TEXT REFERENCES categories(id),
  name TEXT NOT NULL, description TEXT,
  image_path TEXT,
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);

CREATE TABLE product_variants (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id),
  name TEXT NOT NULL DEFAULT 'Default',
  sku TEXT NOT NULL COLLATE NOCASE UNIQUE,
  barcode TEXT UNIQUE,
  sell_price INTEGER NOT NULL CHECK(sell_price >= 0),
  cost_price INTEGER NOT NULL CHECK(cost_price >= 0),
  stock_managed INTEGER NOT NULL DEFAULT 1 CHECK(stock_managed IN (0,1)),
  min_qty INTEGER NOT NULL DEFAULT 0 CHECK(min_qty >= 0),
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);

CREATE TABLE stock_balances (
  variant_id TEXT PRIMARY KEY REFERENCES product_variants(id),
  quantity INTEGER NOT NULL DEFAULT 0 CHECK(quantity >= 0),
  updated_at TEXT NOT NULL
);

CREATE TABLE shifts (
  id TEXT PRIMARY KEY,
  cashier_id TEXT NOT NULL REFERENCES users(id),
  opened_at TEXT NOT NULL,
  closed_at TEXT,
  business_date TEXT NOT NULL,
  opening_cash INTEGER NOT NULL CHECK(opening_cash >= 0),
  closing_cash INTEGER,
  expected_cash INTEGER,
  cash_difference INTEGER,
  status TEXT NOT NULL CHECK(status IN ('OPEN','CLOSED'))
);
CREATE UNIQUE INDEX one_open_shift ON shifts(status) WHERE status = 'OPEN';

CREATE TABLE document_sequences (
  document_type TEXT PRIMARY KEY, next_number INTEGER NOT NULL CHECK(next_number > 0)
);

CREATE TABLE sales (
  id TEXT PRIMARY KEY,
  checkout_key TEXT NOT NULL UNIQUE,
  request_fingerprint TEXT NOT NULL,
  receipt_no TEXT NOT NULL UNIQUE,
  cashier_id TEXT NOT NULL REFERENCES users(id),
  shift_id TEXT NOT NULL REFERENCES shifts(id),
  business_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('COMPLETED','PARTIALLY_REFUNDED','REFUNDED','VOIDED')),
  subtotal INTEGER NOT NULL CHECK(subtotal >= 0),
  discount_total INTEGER NOT NULL CHECK(discount_total >= 0),
  tax_total INTEGER NOT NULL CHECK(tax_total >= 0),
  service_charge INTEGER NOT NULL DEFAULT 0 CHECK(service_charge >= 0),
  rounding INTEGER NOT NULL DEFAULT 0,
  grand_total INTEGER NOT NULL CHECK(grand_total >= 0),
  note TEXT, created_at TEXT NOT NULL
);

CREATE TABLE sale_items (
  id TEXT PRIMARY KEY,
  sale_id TEXT NOT NULL REFERENCES sales(id),
  variant_id TEXT NOT NULL REFERENCES product_variants(id),
  product_name_snapshot TEXT NOT NULL,
  sku_snapshot TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK(quantity > 0),
  unit_price INTEGER NOT NULL CHECK(unit_price >= 0),
  unit_cost INTEGER NOT NULL CHECK(unit_cost >= 0),
  line_discount INTEGER NOT NULL DEFAULT 0 CHECK(line_discount >= 0),
  line_total INTEGER NOT NULL CHECK(line_total >= 0)
);

CREATE TABLE payments (
  id TEXT PRIMARY KEY,
  sale_id TEXT NOT NULL REFERENCES sales(id),
  method TEXT NOT NULL CHECK(method IN ('CASH','QRIS','TRANSFER','CARD','OTHER')),
  amount_applied INTEGER NOT NULL CHECK(amount_applied >= 0),
  amount_received INTEGER NOT NULL CHECK(amount_received >= 0),
  change_amount INTEGER NOT NULL DEFAULT 0 CHECK(change_amount >= 0),
  verification_status TEXT NOT NULL CHECK(verification_status IN ('CASH','MANUAL_VERIFIED','PROVIDER_VERIFIED')),
  external_reference TEXT,
  verified_by TEXT REFERENCES users(id),
  verified_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE stock_movements (
  id TEXT PRIMARY KEY,
  variant_id TEXT NOT NULL REFERENCES product_variants(id),
  quantity_delta INTEGER NOT NULL CHECK(quantity_delta <> 0),
  unit_cost INTEGER NOT NULL CHECK(unit_cost >= 0),
  kind TEXT NOT NULL CHECK(kind IN ('OPENING','IN','OUT','SALE','REFUND','ADJUSTMENT','PURCHASE','SUPPLIER_RETURN')),
  ref_type TEXT NOT NULL,
  ref_id TEXT NOT NULL,
  ref_item_id TEXT NOT NULL,
  actor_id TEXT NOT NULL REFERENCES users(id),
  reason TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(kind, ref_type, ref_id, ref_item_id)
);

CREATE TABLE cash_movements (
  id TEXT PRIMARY KEY,
  shift_id TEXT NOT NULL REFERENCES shifts(id),
  actor_id TEXT NOT NULL REFERENCES users(id),
  kind TEXT NOT NULL CHECK(kind IN ('SALE_CASH','REFUND_CASH','CASH_IN','CASH_OUT','EXPENSE','RECEIVABLE_PAYMENT')),
  amount_delta INTEGER NOT NULL CHECK(amount_delta <> 0),
  ref_type TEXT NOT NULL, ref_id TEXT NOT NULL,
  reason TEXT, created_at TEXT NOT NULL,
  UNIQUE(kind, ref_type, ref_id)
);

CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY, actor_id TEXT REFERENCES users(id),
  action TEXT NOT NULL, entity_type TEXT NOT NULL, entity_id TEXT,
  detail_json TEXT, reason TEXT, created_at TEXT NOT NULL
);

CREATE INDEX idx_products_name ON products(name COLLATE NOCASE);
CREATE INDEX idx_sales_date ON sales(business_date, status);
CREATE INDEX idx_sales_shift ON sales(shift_id, created_at);
CREATE INDEX idx_sale_items_sale ON sale_items(sale_id);
CREATE INDEX idx_payments_sale ON payments(sale_id);
CREATE INDEX idx_stock_movements_variant ON stock_movements(variant_id, created_at);
CREATE INDEX idx_cash_shift ON cash_movements(shift_id, created_at);
CREATE INDEX idx_audit_created ON audit_logs(created_at);

INSERT INTO document_sequences(document_type, next_number) VALUES ('SALE',1);
`;
