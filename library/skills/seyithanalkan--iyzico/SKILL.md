---
name: iyzico
description: Build payments with iyzico (Türkiye) into a site or server - hosted checkout form, instalments, subscriptions, signed notifications, refund and cancel, sandbox. Use when a seller in Türkiye takes cards, or a project names iyzico or iyzipay.
license: MIT
---

> Put together for agent-kit on 30 December 2026: rules and traps from the skill of the unofficial server `seyithanalkan/iyzico-mcp` (MIT, see LICENSE), rewritten for code instead of its tools; paths, signatures and limits from iyzico's own documentation, read on that day. The signature of a response was calculated with the example of the documentation and matches. **Nothing was tried against the sandbox: that needs an account of the user.**

# iyzico

**Read the source first.** Index: `https://docs.iyzico.com/llms.txt`. Every page can be read as text with `.md` at its end. Context7: `/websites/iyzico`, `/iyzico/iyzipay-node`. Official packages: `iyzipay` for Node, also PHP, Python, Java, .NET. Prices, limits and fields change: look before you build.

## Does it fit?
- For a business that sells from Türkiye and is a merchant at iyzico; what is needed for the account, and the commission, stand on their pages: ask the user, do not guess. The seller stays the seller: tax and invoice are theirs. Whoever sells worldwide should compare a service that sells in its own name (Paddle, Polar, Lemon Squeezy).
- Subscriptions are an **add-on with a fee** and must be bought in the panel. It cannot be used together with the add-on for stored cards.

## Set up
- Addresses: `https://sandbox-api.iyzipay.com` and `https://api.iyzipay.com`. Keys of the two are different, the sandbox ones begin with `sandbox-`. Refuse to start when address and key do not fit together.
- The user makes the sandbox account (`sandbox-merchant.iyzipay.com`) and puts both keys into `.env`. Never ask for a key in the chat.
- Use the official package for signing. By hand: `signature = hex(HMAC-SHA256(randomKey + path + body, secretKey))`, then `Authorization: "IYZWSv2 " + base64("apiKey:…&randomKey:…&signature:…")` and `x-iyzi-rnd: randomKey`. Sign exactly the bytes you send. Wrong path or a body formatted anew is the usual reason for a refused signature.

## Take a payment: hosted form
Card numbers never touch our server.
1. Server: `POST /payment/iyzipos/checkoutform/initialize/auth/ecom` with `price`, `paidPrice`, `currency`, `callbackUrl`, `buyer`, `billingAddress`, `basketItems`; `shippingAddress` unless everything is `VIRTUAL`. `basketId` and `conversationId` are our order number. Store the `token` with the order **before** the customer goes there.
   - Amounts are decimals with a point. The items must add up **exactly** to `price`: calculate in whole kuruş, write at the end. `paidPrice` is what is charged.
   - `buyer.identityNumber` is asked for: `11111111111` only in the sandbox. For real buyers never invent it; which value is allowed when we do not have it, the user asks iyzico, and `lawyer` looks at keeping it.
   - `buyer.ip` is the address of the buyer, not of our server.
2. Send the customer to `paymentPageUrl`, or embed `checkoutFormContent`.
3. iyzico posts the `token` to `callbackUrl` (needs a valid certificate). It is a POST from another site: a cookie with `SameSite=Lax` is not sent along, so find the order by the token and not by the session.
4. Server asks: `POST /payment/iyzipos/checkoutform/auth/ecom/detail` with the token. Give goods only when `status` is `success` **and** `paymentStatus` is `SUCCESS`, amount, currency and order are ours, and the signature is right. Keep `paymentId` and each `itemTransactions[].paymentTransactionId`: refunds need them.

**HTTP 200 does not mean paid.** Refusals come as 200 with `status: "failure"`, `errorCode`, `errorMessage`.

## Nothing twice
Most calls are **not** safe to repeat, and there is no key against repetition as at Stripe. So: one row for each order with a state; before a new try ask for the state of the old one; after a timeout ask, never charge or refund again blindly. A second click finds the running token.

## Signature of a response
`hex(HMAC-SHA256(values.join(":"), secretKey))`, prices without zeros at the end (`10.50` becomes `10.5`, `10.0` becomes `10`):

| Answer of | Order of the values |
| - | - |
| form, start | conversationId, token |
| form, result | paymentStatus, paymentId, currency, basketId, conversationId, paidPrice, price, token |
| refund | paymentId, price, currency, conversationId |

Check with the example of the page: key `sandbox-qaIiLIxhjMgx3LSKIVvp6j17NunHOFtD`, text `22416032:TRY:basketId:conversationId:10.5:10.5`, result `836c3a6c8db86c81043f2ca74edb13518b54a813f454f8dd762f0dd658610173`.

## Notifications (webhook)
- Address in the panel, https only. The first comes 10 to 15 seconds after the try; without a 2xx again every 15 minutes, three times. After that nobody tells you: compare daily with the reports.
- The signature `X-IYZ-SIGNATURE-V3` is sent only after iyzico **switched it on for the account** (the user writes to their integration mail). Until then treat a notification only as a hint: ask the API for the state before anything changes. V1 and V2 are no longer supported.
- `hex(HMAC-SHA256(text, secretKey))`, joined **without** a separator, compared in constant time:

| Kind | Text |
| - | - |
| hosted form | secretKey + iyziEventType + iyziPaymentId + token + paymentConversationId + status |
| direct payment | secretKey + iyziEventType + paymentId + paymentConversationId + status |
| subscription | merchantId + secretKey + iyziEventType + subscriptionReferenceCode + orderReferenceCode + customerReferenceCode |

- `iyziReferenceCode` marks the notification: store it, the same one counts once. They may come late and in the wrong order: ask for the state, do not count events. Time stands in milliseconds.

## Subscriptions
Product, then plan (price, currency, interval, `trialPeriodDays`), then start through the form (`/v2/subscription/checkoutform/initialize`).
- States: `ACTIVE`, `PENDING`, `UNPAID`, `UPGRADED`, `CANCELED`, `EXPIRED`. For each decide what the customer sees and may use.
- A plan can change only its name and trial days. A new price is a new plan; those who pay stay on the old one until they are moved.
- All charges, the first too, run **without 3-D Secure**. Say that to the user: disputes are theirs.
- With a trial the card is checked with a charge of 1 TL, which is given back: tell the customer beforehand.
- `subscription.order.failure`: ask for the state, tell the customer, offer a new card (its own form), try again through the retry call. No own loop.
- Cancelling: our button calls their cancel. What was paid stays usable to the end of the period; that is our rule in our table.

## Give money back
- **Same day, whole amount**: cancel with `paymentId`; usually it never appears on the statement.
- **Later or a part**: refund for **one item** with its `paymentTransactionId` (not `paymentId`, the most common mistake), up to what is left of `paidPrice`, within 365 days. V2 works with `paymentId`, not for baskets of several items.
- Each one only after a yes with order, amount and currency. After a fault ask for the state first.

## Test
Sandbox cards stand on `add-ons/test-cards.md`; real cards do not work there. Codes: registration 123456, 3-D Secure 283126. Try: paid, no money (`4111111111111129`), expired (`4125111111111115`), window closed before the way back, callback twice, notification twice and before the callback, wrong signature, basket that does not add up, part refunded, subscription that fails.

**A server for Claude**: only unofficial ones exist (30 December 2026). They want the secret key and can give money back. Do not connect one to a real account; for building it is not needed.
