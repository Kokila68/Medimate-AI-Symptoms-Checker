import { Router } from "express";
import { db } from "@workspace/db";
import { remindersTable } from "@workspace/db";
import { CreateReminderBody, DeleteReminderParams } from "@workspace/api-zod";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  if (!req.session.userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const reminders = await db
    .select()
    .from(remindersTable)
    .where(eq(remindersTable.userId, req.session.userId))
    .orderBy(remindersTable.time);

  res.json(reminders.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  })));
});

router.post("/", async (req, res) => {
  if (!req.session.userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const parsed = CreateReminderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const [reminder] = await db
    .insert(remindersTable)
    .values({ ...parsed.data, userId: req.session.userId })
    .returning();

  res.status(201).json({ ...reminder, createdAt: reminder.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  if (!req.session.userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const parsed = DeleteReminderParams.safeParse({ id: parseInt(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const deleted = await db
    .delete(remindersTable)
    .where(and(eq(remindersTable.id, parsed.data.id), eq(remindersTable.userId, req.session.userId)))
    .returning();

  if (deleted.length === 0) {
    res.status(404).json({ error: "Reminder not found" });
    return;
  }

  res.json({ message: "Reminder deleted successfully" });
});

export default router;
