/** Simple event bus for decoupled game events */
export type EventMap = Record<string, unknown>;

export class EventBus<TEvents extends EventMap = EventMap> {
  private listeners = new Map<keyof TEvents, Set<(payload: unknown) => void>>();

  on<K extends keyof TEvents>(type: K, handler: (payload: TEvents[K]) => void) {
    const set = this.listeners.get(type) ?? new Set();
    set.add(handler as (payload: unknown) => void);
    this.listeners.set(type, set);
    return () => set.delete(handler as (payload: unknown) => void);
  }

  emit<K extends keyof TEvents>(type: K, payload: TEvents[K]) {
    const set = this.listeners.get(type);
    if (!set) return;
    for (const h of set) (h as (p: TEvents[K]) => void)(payload);
  }
}
