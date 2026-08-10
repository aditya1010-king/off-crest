-- OFF CREST — add Razorpay payment tracking to orders
-- Run this in the Supabase SQL editor after 0001_init.sql.
--
-- Adds a payment_status column (separate from the existing fulfilment
-- `status` enum, which tracks pending/confirmed/processing/shipped/etc.)
-- plus the Razorpay order/payment identifiers needed to reconcile a
-- payment back to an order.

create type payment_status as enum ('unpaid', 'paid', 'failed');

alter table orders
  add column payment_status payment_status not null default 'unpaid',
  add column razorpay_order_id text,
  add column razorpay_payment_id text;

create index orders_razorpay_order_id_idx on orders (razorpay_order_id);
