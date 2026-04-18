export class BaseInsightStrategy {
  generate() {
    throw new Error('BaseInsightStrategy.generate must be implemented');
  }
}
