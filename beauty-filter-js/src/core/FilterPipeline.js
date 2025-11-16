/**
 * Filter Pipeline
 * Manages a chain of filters and processes frames through them
 */

export class FilterPipeline {
  constructor(gl) {
    this.gl = gl;
    this.filters = [];
  }

  addFilter(filter) {
    this.filters.push(filter);
  }

  removeFilter(filter) {
    const index = this.filters.indexOf(filter);
    if (index > -1) {
      this.filters.splice(index, 1);
    }
  }

  clearFilters() {
    this.filters = [];
  }

  process(inputTexture, width, height) {
    let texture = inputTexture;

    // Process through each filter in sequence
    for (const filter of this.filters) {
      if (filter.enabled !== false) {
        texture = filter.process(texture, width, height);
      }
    }

    return texture;
  }

  destroy() {
    for (const filter of this.filters) {
      filter.destroy();
    }
    this.filters = [];
  }
}
