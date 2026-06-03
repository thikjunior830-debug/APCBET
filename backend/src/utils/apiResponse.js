export function ok(res, data = {}, message = "OK") {
  return res.json({ ok: true, message, data });
}

export function created(res, data = {}, message = "Created") {
  return res.status(201).json({ ok: true, message, data });
}
