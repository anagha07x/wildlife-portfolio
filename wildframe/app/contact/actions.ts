'use server';

export type ContactState = { status: 'idle' | 'success' | 'error'; message: string };

export async function submitInquiry(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();
  if (!name || !email || !subject || !message) return { status: 'error', message: 'Please complete each required field.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Enter a valid email address.' };
  // Ready for Resend: add server-side delivery once an API key and recipient are configured.
  return { status: 'success', message: 'Your enquiry is ready. Email delivery is not connected yet; please use the direct email link while this portfolio is in preview.' };
}
