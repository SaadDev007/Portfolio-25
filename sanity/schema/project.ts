import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text"
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true }
    }),

    defineField({
      name: "videoUrl",
      title: "Video URL (optional)",
      type: "url",
      description: "If provided, clicking play opens this video."
    }),
    defineField({
      name: "techStack",
      title: "Tech stack",
      type: "array",
      of: [{ type: "string" }]
    }),
    defineField({
      name: "highlight",
      title: "Highlight",
      type: "boolean",
      initialValue: false
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url"
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url"
    }),
    defineField({
      name: "orderRank",
      title: "Order",
      type: "number"
    })
  ]
});
