import { Link } from "wouter";
import { Star, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@shared/schema";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const rating = course.rating / 10; // Convert from integer to decimal

  return (
    <Card className="course-card bg-white border border-gray-200 overflow-hidden">
      <div className="aspect-video relative">
        <img 
          src={course.imageUrl} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge className="bg-success-50 text-success-600 hover:bg-success-50">
            FREE
          </Badge>
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-1" />
            {course.lessons} lessons
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{course.shortDescription}</p>
        
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(rating) 
                    ? "fill-current" 
                    : i < rating 
                    ? "fill-current opacity-50" 
                    : ""
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600 flex items-center">
            ({rating}) · <Users className="h-4 w-4 ml-1 mr-1" /> {course.studentsCount.toLocaleString()} students
          </span>
        </div>
        
        <Link href={`/courses/${course.id}`}>
          <Button className="w-full bg-primary-600 hover:bg-primary-700">
            Start Learning
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
