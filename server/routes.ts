import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all courses
  app.get("/api/courses", async (_req, res) => {
    try {
      const courses = await storage.getAllCourses();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch courses" });
    }
  });

  // Get single course
  app.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch course" });
    }
  });

  // Get user progress for all courses (using a mock user ID for demo)
  app.get("/api/progress", async (_req, res) => {
    try {
      const userId = "mock-user-id"; // In a real app, this would come from authentication
      const progress = await storage.getAllUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  // Get user progress for specific course
  app.get("/api/progress/:courseId", async (req, res) => {
    try {
      const userId = "mock-user-id"; // In a real app, this would come from authentication
      const progress = await storage.getUserProgress(userId, req.params.courseId);
      res.json(progress || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch course progress" });
    }
  });

  // Enroll in course
  app.post("/api/courses/:courseId/enroll", async (req, res) => {
    try {
      const userId = "mock-user-id"; // In a real app, this would come from authentication
      const courseId = req.params.courseId;
      
      // Check if already enrolled
      const existing = await storage.getUserProgress(userId, courseId);
      if (existing) {
        return res.json(existing);
      }

      // Create new progress entry
      const progress = await storage.createUserProgress({
        userId,
        courseId,
        lessonsCompleted: 0,
        isEnrolled: true,
        isCompleted: false,
        enrolledAt: new Date().toISOString(),
        completedAt: null,
      });

      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to enroll in course" });
    }
  });

  // Update progress
  app.patch("/api/progress/:courseId", async (req, res) => {
    try {
      const userId = "mock-user-id"; // In a real app, this would come from authentication
      const courseId = req.params.courseId;
      const updates = req.body;

      const progress = await storage.updateUserProgress(userId, courseId, updates);
      if (!progress) {
        return res.status(404).json({ error: "Progress not found" });
      }

      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to update progress" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
