import { PGlite } from "@electric-sql/pglite";

let db: PGlite | null = null;

interface ContentNode {
  slug: string;
  title: string;
  type: string;
  links: string[];
}

interface GraphEdge {
  source: string;
  target: string;
}

async function getDb(): Promise<PGlite> {
  if (db) return db;

  db = new PGlite("idb://content-graph");

  await db.exec(`
    CREATE TABLE IF NOT EXISTS content_nodes (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'page',
      frontmatter JSONB DEFAULT '{}'
    );
    CREATE TABLE IF NOT EXISTS content_links (
      source_slug TEXT NOT NULL,
      target_slug TEXT NOT NULL,
      PRIMARY KEY (source_slug, target_slug)
    );
  `);

  return db;
}

export async function indexContent(nodes: ContentNode[]): Promise<void> {
  const db = await getDb();

  for (const node of nodes) {
    await db.query(
      `INSERT INTO content_nodes (slug, title, type, frontmatter)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (slug) DO UPDATE SET title = $2, type = $3, frontmatter = $4`,
      [node.slug, node.title, node.type, JSON.stringify({ links: node.links })],
    );

    for (const target of node.links) {
      await db.query(
        `INSERT INTO content_links (source_slug, target_slug)
         VALUES ($1, $2)
         ON CONFLICT DO NOTHING`,
        [node.slug, target],
      );
    }
  }
}

export async function getGraphEdges(): Promise<GraphEdge[]> {
  const db = await getDb();
  const result = await db.query<{ source_slug: string; target_slug: string }>(
    `SELECT source_slug, target_slug FROM content_links`,
  );
  return result.rows.map((r) => ({
    source: r.source_slug,
    target: r.target_slug,
  }));
}

export async function getNodeBySlug(slug: string): Promise<ContentNode | null> {
  const db = await getDb();
  const result = await db.query<{
    slug: string;
    title: string;
    type: string;
    frontmatter: any;
  }>(`SELECT slug, title, type, frontmatter FROM content_nodes WHERE slug = $1`, [slug]);

  if (result.rows.length === 0) return null;

  const row = result.rows[0];
  const fm = typeof row.frontmatter === "string" ? JSON.parse(row.frontmatter) : row.frontmatter;
  return {
    slug: row.slug,
    title: row.title,
    type: row.type,
    links: fm.links || [],
  };
}

export async function getRelatedNodes(slug: string): Promise<ContentNode[]> {
  const db = await getDb();
  const result = await db.query<{
    slug: string;
    title: string;
    type: string;
    frontmatter: any;
  }>(
    `SELECT DISTINCT n.slug, n.title, n.type, n.frontmatter
     FROM content_nodes n
     JOIN content_links l ON n.slug = l.target_slug
     WHERE l.source_slug = $1
     UNION
     SELECT DISTINCT n.slug, n.title, n.type, n.frontmatter
     FROM content_nodes n
     JOIN content_links l ON n.slug = l.source_slug
     WHERE l.target_slug = $1`,
    [slug],
  );

  return result.rows.map((row) => {
    const fm = typeof row.frontmatter === "string" ? JSON.parse(row.frontmatter) : row.frontmatter;
    return {
      slug: row.slug,
      title: row.title,
      type: row.type,
      links: fm.links || [],
    };
  });
}

export async function closeDb(): Promise<void> {
  if (db) {
    await db.close();
    db = null;
  }
}
