// Turning database rows into form values and back

const empty = { checkbox: false, images: [], items: [], position: '50% 50%' };

export function toForm(fields, row) {
  return Object.fromEntries(fields.map((field) => {
    const value = row?.[field.name] ?? field.initial ?? empty[field.type] ?? '';
    if (field.type === 'items') return [field.name, value.map((item) => ({ ...item, ...toForm(field.fields, item) }))];
    return [field.name, field.type === 'number' || field.type === 'select' ? String(value) : value];
  }));
}

export function fromForm(fields, values) {
  return { ...values, ...Object.fromEntries(fields.map((field) => {
    let value = values[field.name];
    if (field.type === 'items') return [field.name, value.map((item) => fromForm(field.fields, item))];
    if (typeof value === 'string') value = value.trim();
    if (value === '' && field.nullable) return [field.name, null];
    if (field.type === 'number' || field.number) value = Number(value);
    return [field.name, value];
  })) };
}

// The browser checks text fields itself, but not photos
export function missingPhoto(fields, values) {
  for (const field of fields) {
    const value = values[field.name];
    if (field.type === 'items') {
      const index = value.findIndex((item) => missingPhoto(field.fields, item));
      if (index >= 0) return `${field.itemLabel} ${index + 1}: ${missingPhoto(field.fields, value[index])}`;
    }
    if (field.required && ((field.type === 'image' && !value) || (field.type === 'images' && !value.length))) return field.label;
  }
  return null;
}
