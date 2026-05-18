export default async function handler(request) {
  return Response.json({
    message: 'Hello from Computer Agents Functions',
    method: request.method,
    timestamp: new Date().toISOString(),
  });
}
