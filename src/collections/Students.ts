import type { CollectionConfig } from 'payload'

export const Students: CollectionConfig = {
  slug: 'students',
  admin:{
    useAsTitle:'name'
  },
  access: {
    read: () => true,
    update:({req})=>Boolean(req.user),
    delete:({req})=>Boolean(req.user),
    create:()=>true
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'course',
      type: "relationship",
      relationTo:"courses"
    },
    {
      name: 'marks',
      type: 'number',
    },
  ],
}
