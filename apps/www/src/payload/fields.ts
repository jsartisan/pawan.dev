import type { TextField } from 'payload';

// A text field holding a Cloudinary image URL. Rendered with Payload's stock
// text input; the `isImage` marker is the single source of truth for "this text
// field holds an image URL" and is read by `scripts/export-block-schemas.ts`.
export function imageUrlField(
  name: string,
  opts: { label?: string; required?: boolean; width?: string } = {},
): TextField {
  return {
    name,
    type: 'text',
    label: opts.label,
    required: opts.required,
    admin: {
      width: opts.width,
      custom: { isImage: true },
    },
  };
}
