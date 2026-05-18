# Computer Agents Functions Examples

Practical examples for Computer Agents Functions.

Functions are lightweight backend endpoints that export a default handler:

```js
export default async function handler(request, context) {
  return Response.json({ ok: true });
}
```

Computer Agents wraps the handler in a managed HTTP runtime. The handler receives:

- `request`: a standard Web `Request`
- `context.testbase`: connected project resource metadata
- `context.env`: runtime environment variables

## Examples

| Example | What it shows |
| --- | --- |
| [`hello-world`](./hello-world) | The smallest deployable function. |
| [`database-contact-form`](./database-contact-form) | Validate a form submission and write it into a connected Computer Agents database. |
| [`secure-webhook`](./secure-webhook) | Verify a signed webhook with a secret stored in a connected Secrets vault. |
| [`agent-run-api`](./agent-run-api) | Start a connected Agent Runtime from an API endpoint and return the run id. |

## Deploy

1. Create or open a Computer Agents project.
2. Create a Function resource.
3. Upload one example folder as the function source.
4. Connect the resources required by that example.
5. Deploy the function.

Each example includes its own setup notes.
