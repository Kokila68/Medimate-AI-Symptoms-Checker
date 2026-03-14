import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const patientProfilesTable = pgTable("patient_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().unique(),
  bloodGroup: text("blood_group"),
  height: real("height"),
  weight: real("weight"),
  allergies: text("allergies"),
  medicalConditions: text("medical_conditions"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertProfileSchema = createInsertSchema(patientProfilesTable).omit({ id: true, updatedAt: true });
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type PatientProfile = typeof patientProfilesTable.$inferSelect;
