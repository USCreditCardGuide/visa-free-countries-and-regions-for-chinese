// The first JSFiddle color for China also represented mainland China itself.
export const categories = {
  visa_free:  { title: '免签', color: '#00B300' },
  on_arrival: { title: '落地签', color: '#0000B3' },
  evisa:      { title: '电子签', color: '#00BFFF' },
  us_visa:    { title: '持有美签可以免签', color: '#CCCC00' }
};

export function toAreas(records, ids) {
  if (!Array.isArray(records) || records.length === 0) throw Error('Missing country list');
  const seen = new Set();
  return records.map(({ id, zh, en, display, also = [] }) => {
    if (!/^[A-Z]{2}$/.test(id) || !ids.has(id) || seen.has(id)) {
      throw Error('Unknown or duplicate area ' + id);
    }
    seen.add(id);
    for (const label of [zh, en]) {
      if (typeof label !== 'string' || !label.trim() || /[<>\r\n]/.test(label)) {
        throw Error('Check label for ' + id);
      }
    }
    if (!Array.isArray(also) || new Set([display, ...also]).size !== also.length + 1 ||
        [display, ...also].some(key => typeof key !== 'string' || !Object.hasOwn(categories, key))) {
      throw Error('Check categories for ' + id);
    }
    return { id, title: en, customData: zh, color: categories[display].color };
  });
}
