import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronRight, Clock, Video, Award, Smartphone, Infinity, Star, User, CheckCircle, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import YouTubePlayer from "@/components/youtube-player";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { getProgressPercentage } from "@/lib/progress";
import type { Course, UserProgress } from "@shared/schema";

export default function CourseDetail() {
  const params = useParams();
  const courseId = params.id!;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: course, isLoading: courseLoading } = useQuery<Course>({
    queryKey: ["/api/courses", courseId],
  });

  const { data: progress } = useQuery<UserProgress | null>({
    queryKey: ["/api/progress", courseId],
  });

  const enrollMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/courses/${courseId}/enroll`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress", courseId] });
      toast({
        title: "Enrolled successfully!",
        description: "You can now start learning this course.",
      });
    },
    onError: () => {
      toast({
        title: "Enrollment failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  if (courseLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-6 w-64" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="aspect-video bg-gray-200 rounded-lg mb-6" />
              <div className="h-8 bg-gray-200 rounded mb-4" />
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="h-64 bg-gray-200 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
          <Link href="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const rating = course.rating / 10;
  const progressPercentage = progress ? getProgressPercentage(progress, course.lessons) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex mb-6" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <Link href="/courses">
              <a className="text-gray-500 hover:text-primary-600">Courses</a>
            </Link>
          </li>
          <li>
            <div className="flex items-center">
              <ChevronRight className="h-4 w-4 text-gray-400 mx-2" />
              <span className="text-gray-700 font-medium">{course.title}</span>
            </div>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Video Player */}
          <YouTubePlayer
            videoId={course.youtubeVideoId}
            title={course.videoTitle}
            className="mb-6"
          />

          {/* Course Content */}
          <Card className="border border-gray-200">
            <CardContent className="p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">{course.title}</h1>
              
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6">
                  <div className="prose max-w-none">
                    <h3 className="text-xl font-semibold mb-4">Course Description</h3>
                    <p className="text-gray-600 mb-6">{course.description}</p>
                    
                    <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                      {course.skills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                      ))}
                    </ul>
                    
                    <h3 className="text-xl font-semibold mb-4">Prerequisites</h3>
                    <p className="text-gray-600">{course.prerequisites}</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="curriculum" className="mt-6">
                  <div className="space-y-4">
                    <Card className="border border-gray-200">
                      <div className="p-4 bg-gray-50 border-b border-gray-200">
                        <h4 className="font-semibold text-gray-900">Course Content</h4>
                        <p className="text-sm text-gray-600">{course.lessons} lessons • {course.duration}</p>
                      </div>
                      <div className="divide-y divide-gray-200">
                        {[...Array(Math.min(course.lessons, 5))].map((_, index) => (
                          <div key={index} className="p-4 flex items-center justify-between hover:bg-gray-50">
                            <div className="flex items-center">
                              {progress && index < progress.lessonsCompleted ? (
                                <CheckCircle className="h-5 w-5 text-success-600 mr-3" />
                              ) : (
                                <PlayCircle className="h-5 w-5 text-gray-400 mr-3" />
                              )}
                              <span className={progress && index < progress.lessonsCompleted ? "text-gray-900" : "text-gray-600"}>
                                Lesson {index + 1}: Introduction to {course.category}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500">
                              {Math.floor(Math.random() * 15) + 5}:{Math.floor(Math.random() * 60).toString().padStart(2, '0')}
                            </span>
                          </div>
                        ))}
                        {course.lessons > 5 && (
                          <div className="p-4 text-center text-gray-500">
                            ... and {course.lessons - 5} more lessons
                          </div>
                        )}
                      </div>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="reviews" className="mt-6">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="text-4xl font-bold text-gray-900">{rating}</div>
                      <div>
                        <div className="flex text-yellow-400 mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < Math.floor(rating) 
                                  ? "fill-current" 
                                  : i < rating 
                                  ? "fill-current opacity-50" 
                                  : ""
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">Based on {course.studentsCount.toLocaleString()} reviews</p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <h5 className="font-semibold mr-3">Alex Johnson</h5>
                            <div className="flex text-yellow-400 text-sm">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600">
                            Excellent course! The explanations are clear and the hands-on projects really help reinforce the concepts.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="border border-gray-200 sticky top-24">
            <CardContent className="p-6">
              {/* Course Info */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-primary-600">FREE</span>
                  <Badge className="bg-success-50 text-success-600">100% Free</Badge>
                </div>
                
                {!progress?.isEnrolled ? (
                  <Button 
                    onClick={() => enrollMutation.mutate()}
                    disabled={enrollMutation.isPending}
                    className="w-full bg-accent-400 hover:bg-accent-500 text-white font-semibold py-3 mb-4"
                  >
                    {enrollMutation.isPending ? "Enrolling..." : "Enroll Now"}
                  </Button>
                ) : (
                  <Button 
                    disabled
                    className="w-full bg-success-500 text-white font-semibold py-3 mb-4 cursor-default"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Enrolled
                  </Button>
                )}
                
                <p className="text-sm text-gray-600 text-center">{course.studentsCount.toLocaleString()} students enrolled</p>
              </div>

              {/* Course Details */}
              <div className="space-y-4 border-t border-gray-200 pt-6">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-600">{course.duration} total</span>
                </div>
                <div className="flex items-center">
                  <Video className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-600">{course.lessons} video lessons</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-600">Certificate of completion</span>
                </div>
                <div className="flex items-center">
                  <Smartphone className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-600">Mobile friendly</span>
                </div>
                <div className="flex items-center">
                  <Infinity className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-600">Lifetime access</span>
                </div>
              </div>

              {/* Progress (if enrolled) */}
              {progress?.isEnrolled && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Your Progress</h4>
                  <div className="mb-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{progress.lessonsCompleted} of {course.lessons} lessons completed</span>
                      <span className="font-semibold text-primary-600">{progressPercentage}%</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>
                  <Link href="/progress">
                    <Button variant="link" className="p-0 text-primary-600 hover:text-primary-700 text-sm font-medium">
                      View detailed progress →
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
