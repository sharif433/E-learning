import type { UserProgress } from "@shared/schema";

export const getProgressPercentage = (progress: UserProgress, totalLessons: number): number => {
  if (totalLessons === 0) return 0;
  return Math.round((progress.lessonsCompleted / totalLessons) * 100);
};

export const getProgressStatus = (progress: UserProgress): string => {
  if (progress.isCompleted) return "Completed";
  if (progress.lessonsCompleted === 0) return "Just Started";
  return "In Progress";
};

export const getProgressColor = (progress: UserProgress): string => {
  if (progress.isCompleted) return "success";
  if (progress.lessonsCompleted === 0) return "yellow";
  return "primary";
};

export const formatDate = (dateString: string | null): string => {
  if (!dateString) return "";
  
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long", 
    day: "numeric"
  });
};
