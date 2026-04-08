import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site title",
      type: "string"
    }),
    defineField({
      name: "aboutSection",
      title: "About section",
      type: "object",
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string"
        }),
        defineField({
          name: "body",
          title: "Body",
          type: "text"
        }),
        defineField({
          name: "bullets",
          title: "Bullets",
          type: "array",
          of: [{ type: "string" }]
        })
      ]
    })
  ]
});
