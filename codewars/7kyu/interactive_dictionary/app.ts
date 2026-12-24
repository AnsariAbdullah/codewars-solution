export class Dictionary {
  private entries: Record<string, string>;

  constructor() {
    this.entries = {};
  }

  newEntry(key: string, value: string): void {
    this.entries[key] = value;
  }

  look(key: string): string {
    return this.entries[key] || `Can't find entry for ${key}`;
  }
}
