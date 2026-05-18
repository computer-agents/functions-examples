# Agent Run API

Starts a connected Agent Runtime from a function endpoint.

## Required connected resource

- Agent Runtime

## Request

```bash
curl -X POST https://your-function-url.example.com \
  -H 'content-type: application/json' \
  -d '{"prompt":"Research this lead and write a short account brief."}'
```

## Notes

Use this pattern when another product should trigger an agent to do work from an API call.
