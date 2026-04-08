// sanity/schema/certification.ts
import { defineField, defineType } from "sanity";

export default defineType({
  name: "certification",
  title: "Certification",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "issuer", title: "Issuer", type: "string" }),

    defineField({
      name: "logo",
      title: "Issuer Logo",
      type: "image",
      options: { hotspot: true }
    }),

    defineField({ name: "date", title: "Date", type: "string" }),
    defineField({ name: "credentialId", title: "Credential ID", type: "string" }),
    defineField({ name: "credentialUrl", title: "Credential URL", type: "url" })
  ]
});
