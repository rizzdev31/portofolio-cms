import type { CollectionConfig } from 'payload'

// Pengguna admin/editor untuk login ke panel CMS.
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Pengguna', plural: 'Pengguna' },
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: '3. Pengguna',
    defaultColumns: ['name', 'email', 'roles'],
  },
  fields: [
    {
      name: 'name',
      label: 'Nama',
      type: 'text',
    },
    {
      name: 'roles',
      label: 'Peran',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['editor'],
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
    },
  ],
}
