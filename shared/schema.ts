import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  imageUrl: text("image_url").notNull(),
  youtubeVideoId: text("youtube_video_id").notNull(),
  videoTitle: text("video_title").notNull(),
  category: text("category").notNull(),
  lessons: integer("lessons").notNull(),
  duration: text("duration").notNull(),
  rating: integer("rating").notNull(), // out of 5, stored as integer (e.g., 49 for 4.9)
  studentsCount: integer("students_count").notNull(),
  skills: jsonb("skills").$type<string[]>().notNull(),
  prerequisites: text("prerequisites").notNull(),
});

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  courseId: varchar("course_id").notNull(),
  lessonsCompleted: integer("lessons_completed").notNull().default(0),
  isEnrolled: boolean("is_enrolled").notNull().default(false),
  isCompleted: boolean("is_completed").notNull().default(false),
  enrolledAt: text("enrolled_at"),
  completedAt: text("completed_at"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
