import { CollectionConfig } from "payload";

export const Courses:CollectionConfig = {
    slug:"courses",
    access:{
        read:()=>true,
        create:()=>true,
        update:()=>true
    },
    fields:[
        {
            name:'title',
            type:"text",
            required:true
        },
        {
            name:'duration',
            type:"text",
        },
        {
            name:'teacher',
            type:"relationship",
            relationTo:"teachers"
        }
    ]
}