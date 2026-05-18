# Database Contact Form

Accepts a contact form submission, validates the payload, and stores it in a connected Computer Agents database.

## Required connected resource

- Database

## Request

```bash
curl -X POST https://your-function-url.example.com \
  -H 'content-type: application/json' \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","message":"Tell me more."}'
```

## Notes

The function creates a `contact_submissions` collection if needed, then writes each valid submission as a document.
