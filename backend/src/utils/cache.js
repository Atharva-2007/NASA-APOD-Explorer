class ApodCache {
  constructor({ ttlMs = 60 * 60 * 1000, maxSize = 100 } = {}) {
    this.ttlMs = ttlMs;
    this.maxSize = maxSize;
    this.map = new Map();
  }

  _isExpired(entry) {
    const now = Date.now();
    return now - entry.timestamp > this.ttlMs;
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;

    if (this._isExpired(entry)) {
      this.map.delete(key);
      return null;
    }

    this.map.delete(key);
    this.map.set(key, { ...entry, timestamp: entry.timestamp });

    return entry.value;
  }

  set(key, value) {
    if (this.map.size >= this.maxSize) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }

    this.map.set(key, { value, timestamp: Date.now() });
  }
}

module.exports = ApodCache;
