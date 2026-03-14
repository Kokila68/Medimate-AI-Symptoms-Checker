import { Router } from "express";
import { db } from "@workspace/db";
import { blogsTable } from "@workspace/db";
import { GetBlogParams } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (_req, res) => {
  const blogs = await db.select().from(blogsTable).orderBy(blogsTable.publishedAt);
  res.json(blogs.map((b) => ({ ...b, publishedAt: b.publishedAt.toISOString() })));
});

router.get("/:id", async (req, res) => {
  const parsed = GetBlogParams.safeParse({ id: parseInt(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [blog] = await db.select().from(blogsTable).where(eq(blogsTable.id, parsed.data.id)).limit(1);
  if (!blog) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }

  res.json({ ...blog, publishedAt: blog.publishedAt.toISOString() });
});

export default router;
