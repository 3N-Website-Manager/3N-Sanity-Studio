export default {
  name: "whitePaper",
  title: "White Paper",
  type: "document",
  fields: [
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
    },
    {
      name: "summary",
      title: "Summary (shown on listing page)",
      type: "text",
      rows: 3,
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "body",
      title: "White Paper Content",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "pdf",
      title: "PDF Download (optional)",
      type: "file",
      options: { storeOriginalFilename: true },
    },
  ],
};
