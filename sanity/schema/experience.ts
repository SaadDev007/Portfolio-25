import { defineField, defineType } from "sanity";

export default defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({ name: "company", title: "Company", type: "string" }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({
      name: "startDate",
      title: "Start date",
      type: "string",
      description: "Free text or YYYY-MM format"
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "string"
    }),
    defineField({
      name: "isCurrent",
      title: "Current role",
      type: "boolean",
      initialValue: false
    }),
    defineField({
      name: "summary",
      title: "Summary (Bullet Points)",
      type: "array",
      of: [{ type: "string" }]
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [{ type: "string" }]
    })
  ]
});
