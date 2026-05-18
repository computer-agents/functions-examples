# Secure Webhook

Verifies an incoming webhook signature with a secret stored in a connected Computer Agents Secrets vault.

## Required connected resource

- Secrets vault with a secret named `WEBHOOK_SIGNING_SECRET`

## Request

Signatures are HMAC SHA-256 hex digests of the raw request body.

```bash
body='{"event":"order.created","id":"evt_123"}'
signature=$(printf "$body" | openssl dgst -sha256 -hmac "$WEBHOOK_SIGNING_SECRET" -hex | awk '{print $2}')

curl -X POST https://your-function-url.example.com \
  -H "x-webhook-signature: $signature" \
  -H 'content-type: application/json' \
  -d "$body"
```

## Notes

Use this pattern for Stripe-like webhooks, internal product events, or vendor integrations.
