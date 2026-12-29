import type { CollectionConfig } from 'payload'

export const Teachers: CollectionConfig = {
  slug: 'teachers',
  admin:{
    useAsTitle:'name'
  },
  access: {
    read: () => true,
   
    create:()=>true
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'subject',
      type: 'text',
    }
  ],
}
