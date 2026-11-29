/**
 * @fileOverview Dynamic Open Graph generator disabled to favor external high-fidelity image.
 * Next.js prioritizes this file for og:image tags, so we disable its default behavior
 * to allow the metadata in layout.tsx to take precedence for WhatsApp sharing.
 */

export const runtime = 'edge';
export const contentType = 'image/png';

// Returning null or an empty response here to prevent conflict with layout.tsx metadata
export default async function Image() {
  return new Response(null, { status: 404 });
}
