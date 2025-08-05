import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, CheckCircle, Trophy, Award, Star, Flame, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProgressPercentage, getProgressStatus, getProgressColor, formatDate } from "@/lib/progress";
import type { UserProgress, Course } from "@shared/schema";

export default function ProgressPage() {
  const { data: progressList = [], isLoading: progressLoading } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress"],
  });

  const { data: courses = [], isLoading: coursesLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const isLoading = progressLoading || coursesLoading;

  // Create a map of course IDs to courses for easy lookup
  const courseMap = new Map(courses.map(course => [course.id, course]));

  // Calculate stats
  const enrolledCourses = progressList.length;
  const completedCourses = progressList.filter(p => p.isCompleted).length;
  const totalHours = progressList.reduce((acc, progress) => {
    const course = courseMap.get(progress.courseId);
    if (course && progress.isCompleted) {
      // Extract hours from duration string (e.g., "2 hours" -> 2)
      const hours = parseFloat(course.duration.split(' ')[0]) || 0;
      return acc + hours;
    }
    return acc;
  }, 0);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4 w-64" />
          <div className="h-4 bg-gray-200 rounded mb-8 w-96" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg" />
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">My Learning Progress</h1>
        <p className="text-lg text-gray-600">Track your learning journey and achievements</p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="text-center border border-gray-200">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{enrolledCourses}</h3>
            <p className="text-gray-600">Courses Enrolled</p>
          </CardContent>
        </Card>
        
        <Card className="text-center border border-gray-200">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-success-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{completedCourses}</h3>
            <p className="text-gray-600">Courses Completed</p>
          </CardContent>
        </Card>
        
        <Card className="text-center border border-gray-200">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="h-8 w-8 text-accent-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{Math.round(totalHours)}</h3>
            <p className="text-gray-600">Hours Learned</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Progress */}
      <Card className="border border-gray-200 mb-8">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Course Progress</h2>
          
          {progressList.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No courses enrolled yet</h3>
              <p className="text-gray-600 mb-4">Start your learning journey by enrolling in a course!</p>
              <Link href="/courses">
                <Button className="bg-primary-600 hover:bg-primary-700">
                  Browse Courses
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {progressList.map((progress) => {
                const course = courseMap.get(progress.courseId);
                if (!course) return null;

                const progressPercentage = getProgressPercentage(progress, course.lessons);
                const status = getProgressStatus(progress);
                const colorClass = getProgressColor(progress);

                return (
                  <div key={progress.id} className={`border-l-4 pl-6 ${
                    colorClass === 'success' ? 'border-success-500' :
                    colorClass === 'yellow' ? 'border-yellow-500' : 'border-primary-500'
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{course.title}</h3>
                        <p className="text-sm text-gray-600">
                          {progress.completedAt 
                            ? `Completed on ${formatDate(progress.completedAt)}`
                            : `Started on ${formatDate(progress.enrolledAt)}`
                          }
                        </p>
                      </div>
                      <div className="flex items-center">
                        <Badge className={`${
                          colorClass === 'success' ? 'bg-success-50 text-success-600' :
                          colorClass === 'yellow' ? 'bg-yellow-50 text-yellow-700' : 'bg-blue-50 text-primary-600'
                        }`}>
                          {status}
                        </Badge>
                        {progress.isCompleted && (
                          <Award className="h-5 w-5 text-success-600 ml-2" />
                        )}
                      </div>
                    </div>
                    
                    <div className="mb-2">
                      <Progress 
                        value={progressPercentage} 
                        className={`h-2 ${
                          colorClass === 'success' ? '[&>div]:bg-success-500' :
                          colorClass === 'yellow' ? '[&>div]:bg-yellow-500' : '[&>div]:bg-primary-500'
                        }`}
                      />
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {progress.lessonsCompleted} of {course.lessons} lessons completed
                      </span>
                      <span className={`font-semibold ${
                        colorClass === 'success' ? 'text-success-600' :
                        colorClass === 'yellow' ? 'text-yellow-700' : 'text-primary-600'
                      }`}>
                        {progressPercentage}%
                      </span>
                    </div>
                    
                    {!progress.isCompleted && (
                      <Link href={`/courses/${course.id}`}>
                        <Button variant="link" className="p-0 mt-3 text-primary-600 hover:text-primary-700 text-sm font-medium">
                          Continue Learning →
                        </Button>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="border border-gray-200">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Achievements</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedCourses > 0 && (
              <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">First Course</h4>
                <p className="text-sm text-gray-600">Completed your first course</p>
              </div>
            )}

            {enrolledCourses >= 3 && (
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Flame className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Learning Streak</h4>
                <p className="text-sm text-gray-600">Enrolled in multiple courses</p>
              </div>
            )}

            {totalHours >= 10 && (
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Dedicated Learner</h4>
                <p className="text-sm text-gray-600">Spent {Math.round(totalHours)}+ hours learning</p>
              </div>
            )}

            {/* Show placeholder if no achievements */}
            {completedCourses === 0 && enrolledCourses < 3 && totalHours < 10 && (
              <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200 col-span-full">
                <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Start Learning</h4>
                <p className="text-sm text-gray-600">Complete courses to unlock achievements!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
