import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, patientProfilesTable } from "@workspace/db";
import { UpdateProfileBody } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  if (!req.session.userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, req.session.userId)).limit(1);
  const [profile] = await db.select().from(patientProfilesTable).where(eq(patientProfilesTable.userId, req.session.userId)).limit(1);

  if (!user || !profile) {
    res.status(404).json({ error: "Profile not found" });
    return;
  }

  res.json({
    id: profile.id,
    userId: profile.userId,
    name: user.name,
    age: user.age,
    gender: user.gender,
    bloodGroup: profile.bloodGroup,
    height: profile.height,
    weight: profile.weight,
    allergies: profile.allergies,
    medicalConditions: profile.medicalConditions,
  });
});

router.put("/", async (req, res) => {
  if (!req.session.userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const parsed = UpdateProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const [updated] = await db
    .update(patientProfilesTable)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(patientProfilesTable.userId, req.session.userId))
    .returning();

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, req.session.userId)).limit(1);

  res.json({
    id: updated.id,
    userId: updated.userId,
    name: user.name,
    age: user.age,
    gender: user.gender,
    bloodGroup: updated.bloodGroup,
    height: updated.height,
    weight: updated.weight,
    allergies: updated.allergies,
    medicalConditions: updated.medicalConditions,
  });
});

export default router;
