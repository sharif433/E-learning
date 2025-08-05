import { type User, type InsertUser, type Course, type InsertCourse, type UserProgress, type InsertUserProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  getUserProgress(userId: string, courseId: string): Promise<UserProgress | undefined>;
  getAllUserProgress(userId: string): Promise<UserProgress[]>;
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateUserProgress(userId: string, courseId: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private courses: Map<string, Course>;
  private userProgress: Map<string, UserProgress>;

  constructor() {
    this.users = new Map();
    this.courses = new Map();
    this.userProgress = new Map();
    
    // Initialize with sample courses
    this.initializeCourses();
  }

  private initializeCourses() {
    const sampleCourses: Course[] = [
      {
        id: "1",
        title: "Web Development Fundamentals",
        description: "This comprehensive course will teach you the fundamentals of web development from scratch. You'll learn HTML for structure, CSS for styling, and JavaScript for interactivity. Perfect for complete beginners who want to start their journey in web development.",
        shortDescription: "Learn HTML, CSS, and JavaScript from scratch",
        imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        youtubeVideoId: "UB1O30fR-EE",
        videoTitle: "HTML CSS JavaScript - Build a Stunning Website",
        category: "Programming",
        lessons: 12,
        duration: "2 hours",
        rating: 49,
        studentsCount: 2543,
        skills: ["HTML5 semantic elements", "CSS3 styling and responsive design", "JavaScript fundamentals", "DOM manipulation", "Interactive web pages", "Modern development techniques"],
        prerequisites: "No prior programming experience required. Basic computer skills and enthusiasm to learn are all you need!"
      },
      {
        id: "2", 
        title: "Python for Beginners",
        description: "Master Python programming step by step. From basic syntax to advanced concepts and real projects. This course covers everything you need to become proficient in Python programming.",
        shortDescription: "Master Python programming step by step",
        imageUrl: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        youtubeVideoId: "rfscVS0vtbw",
        videoTitle: "Learn Python - Full Course for Beginners",
        category: "Programming",
        lessons: 15,
        duration: "3 hours",
        rating: 48,
        studentsCount: 3876,
        skills: ["Python syntax and fundamentals", "Data types and structures", "Functions and modules", "Object-oriented programming", "File handling", "Error handling"],
        prerequisites: "Basic computer literacy. No programming experience required."
      },
      {
        id: "3",
        title: "Data Science Basics", 
        description: "Introduction to data analysis and visualization. Learn to work with datasets and create insights using modern data science tools and techniques.",
        shortDescription: "Introduction to data analysis and visualization",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        youtubeVideoId: "ua-CiDNNj30",
        videoTitle: "Data Science Course 2024",
        category: "Data Science",
        lessons: 20,
        duration: "4 hours",
        rating: 47,
        studentsCount: 1932,
        skills: ["Data analysis fundamentals", "Data visualization", "Statistical concepts", "Working with datasets", "Python for data science", "Creating insights"],
        prerequisites: "Basic mathematics and statistics knowledge recommended."
      },
      {
        id: "4",
        title: "Digital Marketing Essentials",
        description: "Learn SEO, social media marketing, and content strategy to grow your online presence. This course covers all the essential digital marketing techniques.",
        shortDescription: "Learn SEO, social media marketing, and content strategy",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        youtubeVideoId: "nU-IIXBWlS4",
        videoTitle: "Digital Marketing Full Course",
        category: "Business",
        lessons: 18,
        duration: "3.5 hours",
        rating: 46,
        studentsCount: 2154,
        skills: ["Search Engine Optimization", "Social media marketing", "Content strategy", "Email marketing", "Analytics and tracking", "Online advertising"],
        prerequisites: "Basic understanding of the internet and social media platforms."
      },
      {
        id: "5",
        title: "UI/UX Design Fundamentals",
        description: "Master user interface and user experience design principles using industry-standard tools. Learn to create beautiful and functional designs.",
        shortDescription: "Master user interface and user experience design principles",
        imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        youtubeVideoId: "c9Wg6Cb_YlU",
        videoTitle: "UI/UX Design Tutorial - From Zero to Hero",
        category: "Design",
        lessons: 14,
        duration: "2.5 hours",
        rating: 45,
        studentsCount: 1687,
        skills: ["Design principles", "User research", "Wireframing", "Prototyping", "Visual design", "Usability testing"],
        prerequisites: "Creative mindset and basic computer skills. No design experience required."
      },
      {
        id: "6",
        title: "Mobile App Development",
        description: "Build your first mobile app with React Native. Cross-platform development made easy with modern tools and techniques.",
        shortDescription: "Build your first mobile app with React Native",
        imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        youtubeVideoId: "0-S5a0eXPoc",
        videoTitle: "React Native Tutorial for Beginners",
        category: "Programming",
        lessons: 22,
        duration: "4.5 hours",
        rating: 48,
        studentsCount: 987,
        skills: ["React Native fundamentals", "Mobile UI components", "Navigation", "State management", "API integration", "App deployment"],
        prerequisites: "Basic JavaScript knowledge recommended. Familiarity with React is helpful but not required."
      }
    ];

    sampleCourses.forEach(course => {
      this.courses.set(course.id, course);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { ...insertCourse, id };
    this.courses.set(id, course);
    return course;
  }

  async getUserProgress(userId: string, courseId: string): Promise<UserProgress | undefined> {
    const key = `${userId}-${courseId}`;
    return this.userProgress.get(key);
  }

  async getAllUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(
      progress => progress.userId === userId
    );
  }

  async createUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = { ...insertProgress, id };
    const key = `${progress.userId}-${progress.courseId}`;
    this.userProgress.set(key, progress);
    return progress;
  }

  async updateUserProgress(userId: string, courseId: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const key = `${userId}-${courseId}`;
    const existing = this.userProgress.get(key);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.userProgress.set(key, updated);
    return updated;
  }
}

export const storage = new MemStorage();
