export default {
  name: "whitePaper",
  title: "White Paper",
  type: "document",
  fields: [
    // --- Basics ---
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "publishDate",
      title: "Publish Date",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "summary",
      title: "Summary (shown on listing page)",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(400),
    },

    // --- P&C-style presentation fields ---
    {
      name: "coverImage",
      title: "Cover Image (shown on listing + detail)",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "authors",
      title: "Author(s)",
      type: "array",
      of: [{ type: "string" }],
      description: "Example: Dr. Rachel Frautschy DeMuth, Soorya Rajendran",
    },
    {
      name: "readTimeMinutes",
      title: "Estimated Read Time (minutes)",
      type: "number",
      validation: (Rule) => Rule.min(1).max(60),
    },
    {
      name: "featured",
      title: "Featured (pin to top)",
      type: "boolean",
      initialValue: false,
    },

    // --- Filters / chips ---
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    },

    // --- Structured outline (recommended) ---
    {
      name: "sections",
      title: "White Paper Sections (Outline)",
      type: "array",
      of: [
        {
          type: "object",
          name: "section",
          title: "Section",
          fields: [
            {
              name: "heading",
              title: "Heading",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "content",
              title: "Content",
              type: "array",
              of: [{ type: "block" }],
            },
          ],
          preview: {
            select: { title: "heading" },
          },
        },
      ],
      description:
        "Build the white paper in consistent sections (Executive Summary, Key Findings, Recommendations, etc.).",
    },

    // --- Optional: Legacy body (keep for now, so you don’t break existing posts) ---
    {
      name: "body",
      title: "Full Body (legacy / optional)",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Optional. Keep using sections above going forward. Existing entries may already use this.",
    },

    // --- PDF ---
    {
      name: "pdf",
      title: "PDF Download (optional)",
      type: "file",
      options: { storeOriginalFilename: true },
    },
  ],

  // Helps preview in Studio lists
  preview: {
    select: {
      title: "title",
      subtitle: "publishDate",
      media: "coverImage",
    },
    prepare({ title, subtitle, media }) {
      const date = subtitle ? new Date(subtitle).toLocaleDateString() : "No publish date";
      return {
        title,
        subtitle: date,
        media,
      };
    },
  },
};
