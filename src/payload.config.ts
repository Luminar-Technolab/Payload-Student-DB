import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { Users } from './collections/Users'
import { Students } from './collections/Students'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { Teachers } from './collections/Teachers'
import { Courses } from './collections/Courses'
import { Posts } from './collections/Posts'


export default buildConfig({
  admin: {
    user: Users.slug
  },
  cors:[
    'http://localhost:5173'
  ],
  collections: [Users, Students,Teachers,Courses,Posts],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
 
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
    email: nodemailerAdapter({
    defaultFromAddress: process.env.EMAIL_USER!,
    defaultFromName: 'My Application',

    transportOptions: {
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    },
  }),
})
