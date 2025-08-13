/**
 * Minimal DI container for optional service overrides in tests.
 */
export type Token<T> = symbol & { __type?: T };

const registry = new Map<symbol, unknown>();

export function createToken<T>(description: string): Token<T> {
  return Symbol.for(description) as Token<T>;
}

export function provide<T>(token: Token<T>, instance: T): void {
  registry.set(token, instance as unknown);
}

export function resolve<T>(token: Token<T>, fallback: T): T {
  return (registry.get(token as unknown as symbol) as T) ?? fallback;
}
