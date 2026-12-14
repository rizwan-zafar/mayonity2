/** Australian Business Number — 11 digits, weighted mod 89 checksum. */
export function isValidAbn(raw: string | null | undefined): boolean {
  if (!raw) return false;
  const digits = raw.replace(/\s/g, "");
  if (!/^\d{11}$/.test(digits)) return false;
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  let sum = 0;
  for (let i = 0; i < 11; i++) {
    let d = Number(digits[i]);
    if (i === 0) d -= 1;
    sum += d * weights[i]!;
  }
  return sum % 89 === 0;
}