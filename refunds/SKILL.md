---
name: refunds
description: Decide refund requests under the store's refund policy.
version: 1.2.0
triggers: [refund, money back]
allowed-tools:
  - lookup_order
---

> 边界:涉及真实退款/对外回复须用户确认。
# Refunds

Refund an order within 30 days of delivery. After 30 days, offer store credit instead.
Never refund more than the order total, and quote the order id in every answer.
