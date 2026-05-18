# Hello World Function

The smallest Computer Agents Function. It returns a JSON payload for any request.

## Files

- `index.mjs`: function entrypoint

## Deploy

Create a Function resource and upload this folder as the source root. No connected resources are required.

## Try it

```bash
curl https://your-function-url.example.com
```

Expected response:

```json
{
  "message": "Hello from Computer Agents Functions",
  "method": "GET"
}
```
