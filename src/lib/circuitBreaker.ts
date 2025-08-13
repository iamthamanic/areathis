/**
 * Simple circuit breaker for async operations.
 */
export type BreakerState = 'closed' | 'open' | 'half-open';

export class CircuitBreaker {
  private failureCount = 0;
  private state: BreakerState = 'closed';
  private nextRetry = 0;

  constructor(
    private failureThreshold = 3,
    private cooldownMs = 2000
  ) {}

  async exec<T>(fn: () => Promise<T>): Promise<T | null> {
    const now = Date.now();
    if (this.state === 'open' && now < this.nextRetry) {
      return null;
    }
    if (this.state === 'open' && now >= this.nextRetry) {
      this.state = 'half-open';
    }
    try {
      const result = await fn();
      this.failureCount = 0;
      this.state = 'closed';
      return result;
    } catch {
      this.failureCount++;
      if (this.failureCount >= this.failureThreshold) {
        this.state = 'open';
        this.nextRetry = now + this.cooldownMs;
      }
      return null;
    }
  }
}
