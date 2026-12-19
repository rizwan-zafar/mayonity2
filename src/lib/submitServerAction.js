export function formDataForAction(form) {
  const fd = new FormData(form);
  for (const key of [...fd.keys()]) {
    if (key.startsWith("$ACTION")) fd.delete(key);
  }
  return fd;
}