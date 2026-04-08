import { defineField, defineType } from "sanity";

export default defineType({
  name: "hero",
  title: "Hero",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "availabilityLabel",
      title: "Availability Label",
      type: "string"
    }),
    defineField({
      name: "availabilityValue",
      title: "Availability Value",
      type: "string"
    }),
    defineField({
      name: "highlightBadge",
      title: "Highlight Badge",
      type: "string"
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text"
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Primary CTA label",
      type: "string"
    }),
    defineField({
      name: "primaryCtaHref",
      title: "Primary CTA href",
      type: "string"
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Secondary CTA label",
      type: "string"
    }),
    defineField({
      name: "secondaryCtaHref",
      title: "Secondary CTA href",
      type: "string"
    }),
    defineField({
      name: "resumeUrl",
      title: "Résumé URL",
      type: "url"
    }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "value", title: "Value", type: "string" }
          ]
        }
      ]
    })
  ]
});
