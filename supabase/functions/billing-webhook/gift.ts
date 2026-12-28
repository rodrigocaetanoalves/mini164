// Free days left on a gifted month are kept when the member subscribes early: the next payment moves later
// by that many days. The database worked out the date once (private.gift_days), so asking twice is harmless.
export interface GiftDeps {
  due(subscriptionId: string): Promise<string | null>;
  move(subscriptionId: string, at: string): Promise<void>;
  done(subscriptionId: string): Promise<void>;
  refused(subscriptionId: string, why: string): Promise<void>;
}
// A 4xx is Paddle's final word, except "too many requests" and "locked", which pass.
function refusedForGood(e: unknown): boolean {
  const { status, code } = (e ?? {}) as { status?: number; code?: string | null };
  return typeof status === 'number' && status >= 400 && status < 500 && status !== 401 && status !== 408 && status !== 429 && !/lock/.test(code ?? '');
}
export async function keepGiftDays(
  sub: { id: string; status: string; next_billed_at?: string | null; scheduled_change?: unknown },
  eventType: string, d: GiftDeps,
): Promise<null | 'kept' | 'failed' | 'owed'> {
  // "created" and "activated" arrive together; only one of them acts. A plan being cancelled has no next payment.
  if (eventType === 'subscription.created' || sub.status !== 'active' || sub.scheduled_change) return null;
  try {
    const at = await d.due(sub.id);
    if (!at) return null;
    const iso = new Date(at).toISOString();
    if (!(sub.next_billed_at && Date.parse(sub.next_billed_at) >= Date.parse(iso))) {
      try { await d.move(sub.id, iso); } catch (e) {
        if (!refusedForGood(e)) throw e;
        const why = `${(e as { status: number }).status} ${(e as { code?: string }).code ?? ''}`;
        await d.refused(sub.id, why);   // asking again would not help: written down, to be added by hand
        console.error('gift days owed, Paddle refused:', why);
        return 'owed';
      }
    }
    await d.done(sub.id);
    return 'kept';
  } catch (e) {
    console.error('gift days:', e instanceof Error ? e.message : 'failed');   // never the member
    return 'failed';
  }
}
