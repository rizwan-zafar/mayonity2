/**
 * Public ISR window (24h). Admin save still uses revalidatePath for immediate updates.
 * Next.js segment config requires a numeric literal in each route file:
 *   export const revalidate = 86400;
 */
export const PUBLIC_REVALIDATE_SECONDS = 86_400;