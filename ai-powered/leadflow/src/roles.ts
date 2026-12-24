export function isCustomerPath(pathname: string) {
  if (pathname === "/leadflow" || pathname === "/leadflow/") return true;
  if (pathname.startsWith("/leadflow/enquire")) return true;
  if (pathname.startsWith("/leadflow/messages")) return true;
  return false;
}

export function isOwnerPath(pathname: string) {
  return pathname.startsWith("/leadflow") && !isCustomerPath(pathname);
}
