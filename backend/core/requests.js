export function JsonResponse(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: Object.assign(headers ?? {}, {
      'Content-Type': 'application/json',
    })
  })
}
