import { PublishStatus } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Course } from "@/types";
import { ArrowRight, BarChart3, Clock } from "lucide-react";

interface CourseCardProps {
  course: Course;
  onView?: (course: Course) => void;
  showStatus?: boolean;
}

export function CourseCard({
  course,
  onView,
  showStatus = false,
}: CourseCardProps) {
  const isPublished = course.publishStatus === PublishStatus.published;

  return (
    <Card className="group flex flex-col h-full border-border/60 hover:border-primary/40 transition-smooth">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {course.category}
            </span>
            <CardTitle className="mt-1 text-lg leading-tight line-clamp-2">
              {course.title}
            </CardTitle>
          </div>
          {showStatus && (
            <Badge
              variant={isPublished ? "default" : "secondary"}
              className="shrink-0"
            >
              {isPublished ? "Published" : "Draft"}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 pt-0">
        <CardDescription className="line-clamp-3 text-sm leading-relaxed">
          {course.description}
        </CardDescription>
        <div className="mt-auto flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            Self-paced
          </span>
          <span className="flex items-center gap-1">
            <BarChart3 className="size-3.5" />
            All Levels
          </span>
        </div>
        {onView && (
          <Button
            variant="outline"
            className="w-full mt-2 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth"
            onClick={() => onView(course)}
            data-ocid="course.view_button"
          >
            View Course
            <ArrowRight className="size-4 ml-1" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
