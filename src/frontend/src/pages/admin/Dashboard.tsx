import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useBackend } from "@/hooks/useBackend";
import type { Course, Enquiry } from "@/types";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Mail,
  TrendingUp,
  Users,
} from "lucide-react";

function useAdminData(token: string | null) {
  const { backend, isLoading } = useBackend();

  const coursesQuery = useQuery<Course[]>({
    queryKey: ["admin", "courses"],
    queryFn: async () => {
      if (!backend || !token) return [];
      const result = await backend.adminGetAllCourses(token);
      if (result.__kind__ === "ok") return result.ok;
      return [];
    },
    enabled: !!backend && !isLoading,
  });

  const enquiriesQuery = useQuery<Enquiry[]>({
    queryKey: ["admin", "enquiries"],
    queryFn: async () => {
      if (!backend || !token) return [];
      const result = await backend.adminGetAllEnquiries(token);
      if (result.__kind__ === "ok") return result.ok;
      return [];
    },
    enabled: !!backend && !isLoading && !!token,
  });

  return { coursesQuery, enquiriesQuery };
}

export default function AdminDashboardPage() {
  const { token } = useAuth();
  const { coursesQuery, enquiriesQuery } = useAdminData(token);

  const courses = coursesQuery.data ?? [];
  const enquiries = enquiriesQuery.data ?? [];
  const publishedCount = courses.filter(
    (c) => c.publishStatus === "published",
  ).length;
  const unreadCount = enquiries.filter((e) => !e.isRead).length;

  const stats = [
    {
      title: "Total Courses",
      value: courses.length,
      change: "+2 this month",
      trend: "up" as const,
      icon: BookOpen,
    },
    {
      title: "Published",
      value: publishedCount,
      change: `${courses.length > 0 ? Math.round((publishedCount / courses.length) * 100) : 0}% active`,
      trend: "up" as const,
      icon: TrendingUp,
    },
    {
      title: "Total Enquiries",
      value: enquiries.length,
      change: "All time",
      trend: "up" as const,
      icon: Users,
    },
    {
      title: "Unread Enquiries",
      value: unreadCount,
      change: unreadCount > 0 ? "Needs attention" : "All caught up",
      trend: unreadCount > 0 ? ("down" as const) : ("up" as const),
      icon: Mail,
    },
  ];

  const isLoading = coursesQuery.isLoading || enquiriesQuery.isLoading;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Overview of your academy performance
        </p>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton placeholders
            <Skeleton key={`stat-skeleton-${i}`} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.title} className="border-border/60">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{s.title}</p>
                    <p className="font-display text-3xl font-bold">{s.value}</p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <s.icon className="size-5" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-4 text-xs">
                  {s.trend === "up" ? (
                    <ArrowUpRight className="size-3 text-emerald-400" />
                  ) : (
                    <ArrowDownRight className="size-3 text-amber-400" />
                  )}
                  <span
                    className={
                      s.trend === "up" ? "text-emerald-400" : "text-amber-400"
                    }
                  >
                    {s.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Recent Courses
            </CardTitle>
            <CardDescription>
              Latest courses added to the platform
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {coursesQuery.isLoading ? (
              <Skeleton className="h-20 rounded-lg" />
            ) : courses.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No courses yet
              </p>
            ) : (
              courses.slice(0, 5).map((c) => (
                <div
                  key={String(c.id)}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{c.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.category}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                      c.publishStatus === "published"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {c.publishStatus}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Recent Enquiries
            </CardTitle>
            <CardDescription>
              Latest student enquiries submitted
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {enquiriesQuery.isLoading ? (
              <Skeleton className="h-20 rounded-lg" />
            ) : enquiries.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No enquiries yet
              </p>
            ) : (
              enquiries.slice(0, 5).map((e) => (
                <div
                  key={String(e.id)}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{e.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {e.email}
                    </p>
                  </div>
                  {!e.isRead && (
                    <span className="size-2 rounded-full bg-primary shrink-0" />
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
