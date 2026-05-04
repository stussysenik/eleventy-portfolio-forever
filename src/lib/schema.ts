/**
 * Zod Schema — Runtime validation for .md frontmatter constraint schema
 * Every .md frontmatter field is validated against these schemas
 */
import { z } from "zod";

export const layoutModeSchema = z.enum([
  "editorial",
  "grid",
  "masonry",
  "paged",
  "canvas",
  "ledger",
]);

export const gapModeSchema = z.enum(["golden", "perfect-fourth"]);

export const mediaTypeSchema = z.enum([
  "mux-video",
  "cloudinary-image",
  "youtube",
  "vimeo",
]);

export const mediaBlockSchema = z.object({
  type: mediaTypeSchema,
  playbackId: z.string().optional(),
  src: z.string().optional(),
  url: z.string().optional(),
  aspect: z.string().optional(),
  group: z.string().optional(),
  priority: z.number().min(1).max(10).optional(),
  constraints: z.array(z.string()).optional(),
  transform: z.string().optional(),
});

export const layoutSchema = z.object({
  mode: layoutModeSchema.optional().default("editorial"),
  columns: z.number().int().min(1).max(24).optional().default(13),
  gap: gapModeSchema.optional().default("golden"),
  align: z.enum(["start", "center", "end"]).optional().default("start"),
});

export const typographySchema = z.object({
  opticalSizing: z.boolean().optional().default(false),
  minWidth: z.string().optional(),
  maxWidth: z.string().optional(),
  scale: gapModeSchema.optional(),
});

export const frontmatterSchema = z.object({
  title: z.string(),
  nav: z.boolean().optional().default(false),
  draft: z.boolean().optional().default(false),
  layoutConfig: layoutSchema.optional().default({}),
  typography: typographySchema.optional().default({}),
  media: z.array(mediaBlockSchema).optional().default([]),
  math: z.boolean().optional().default(false),
  graph: z.boolean().optional().default(false),
  links: z.array(z.string()).optional().default([]),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type LayoutConfig = z.infer<typeof layoutSchema>;
export type TypographyConfig = z.infer<typeof typographySchema>;
export type MediaBlock = z.infer<typeof mediaBlockSchema>;

export function validateFrontmatter(data: unknown): Frontmatter {
  return frontmatterSchema.parse(data);
}
