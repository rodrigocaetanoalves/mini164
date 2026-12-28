// Free days left on a gifted month are kept when the member subscribes early: the next payment moves later
// by that many days. The database worked out the date once (private.gift_days), so asking twice is harmless.
export interface GiftDeps {
  due(subscriptionId: string): Promise<string | null>;
  move(subscriptionId: string, at: string): Promise<void>;
  done(subscriptionId: string): Promise<void>;
}
export async function keepGiftDays(
  sub: { id: string; status: string; next_billed_at?: string | null; scheduled_change?: unknown },
  eventType: string, d: GiftDeps,
): Promise<null | 'kept' | 'failed'> {
  // "created" and "activated" arrive together; only one of them acts. A plan being cancelled has no next payment.
  if (eventType === 'subscription.created' || sub.status !== 'active' || sub.scheduled_change) return null;
  try {
    const at = await d.due(sub.id);
    if (!at) return null;
    const iso = new Date(at).toISOString();
    if (!(sub.next_billed_at && Date.parse(sub.next_billed_at) >= Date.parse(iso))) await d.move(sub.id, iso);
    await d.done(sub.id);
    return 'kept';
  } catch (e) {
    console.error('gift days:', e instanceof Error ? e.message : 'failed');   // never the member
    return 'failed';
  }
}
