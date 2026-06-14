import { CourseCard } from "@/components/CourseCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useBackend } from "@/hooks/useBackend";
import type { Course, CreateEnquiryInput } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  GraduationCap,
  Palette,
  Shield,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const stats = [
  { icon: Users, value: "2,500+", label: "Students Enrolled" },
  { icon: Award, value: "50+", label: "Expert Instructors" },
  { icon: Clock, value: "10,000+", label: "Hours of Content" },
  { icon: CheckCircle2, value: "95%", label: "Success Rate" },
];

const features = [
  {
    icon: Code2,
    title: "Full Stack Development",
    desc: "Master React, Node.js, databases, and cloud deployment with hands-on projects.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Learn Figma, design systems, user research, and prototyping from industry experts.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "SEO, social media strategy, content marketing, and analytics to grow any business.",
  },
  {
    icon: Database,
    title: "Data Science",
    desc: "Python, machine learning, data visualization, and real-world analytics projects.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    desc: "Build cross-platform apps with React Native and modern mobile frameworks.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    desc: "Ethical hacking, network security, and defensive strategies for modern threats.",
  },
];

function useCourses() {
  const { backend, isLoading } = useBackend();
  return useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!backend) return [];
      return backend.getPublishedCourses();
    },
    enabled: !!backend && !isLoading,
  });
}

export default function HomePage() {
  const { data: courses, isLoading: coursesLoading } = useCourses();
  const { backend } = useBackend();

  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    courseId: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredCourses =
    selectedCategory === "All"
      ? courses
      : courses?.filter((c) => c.category === selectedCategory);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backend) {
      toast.error("Backend not ready. Please try again.");
      return;
    }
    setSubmitting(true);
    try {
      const input: CreateEnquiryInput = {
        name: enquiryForm.name,
        email: enquiryForm.email,
        phone: enquiryForm.phone,
        message: enquiryForm.message,
        courseId: enquiryForm.courseId
          ? BigInt(enquiryForm.courseId)
          : undefined,
      };
      const result = await backend.createEnquiry(input);
      if (result.__kind__ === "ok") {
        toast.success(
          "Enquiry submitted successfully! We'll get back to you soon.",
        );
        setEnquiryForm({
          name: "",
          email: "",
          phone: "",
          message: "",
          courseId: "",
        });
      } else {
        toast.error(
          result.err.__kind__ === "validationError"
            ? result.err.validationError
            : "Failed to submit enquiry",
        );
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-card border-b border-border overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <GraduationCap className="size-4" />
                Skiltrix Academy
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Unlock Your Potential. Master Modern Tech Skills with{" "}
                <span className="text-primary">Skiltrix</span>.
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Expert-led courses in software engineering, data science, and
                UI/UX design. Start your learning journey today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById("enquiry");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid="hero.enrol_button"
                >
                  Enrol Now
                  <ArrowRight className="size-4 ml-1" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById("courses");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid="hero.view_courses_button"
                >
                  View Courses
                </Button>
              </div>
            </div>

            {/* Enquiry Form Card */}
            <Card className="border-border/60 shadow-lg bg-background/50 backdrop-blur-sm">
              <CardContent className="p-6 sm:p-8 space-y-5">
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    Request Course Info
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Fill in your details and we will get back to you.
                  </p>
                </div>
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="enq-name">Name</Label>
                    <Input
                      id="enq-name"
                      placeholder="Name"
                      value={enquiryForm.name}
                      onChange={(e) =>
                        setEnquiryForm((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                      data-ocid="enquiry.input.name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="enq-email">Email</Label>
                    <Input
                      id="enq-email"
                      type="email"
                      placeholder="Email"
                      value={enquiryForm.email}
                      onChange={(e) =>
                        setEnquiryForm((p) => ({ ...p, email: e.target.value }))
                      }
                      required
                      data-ocid="enquiry.input.email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="enq-phone">Phone</Label>
                    <Input
                      id="enq-phone"
                      type="tel"
                      placeholder="Phone"
                      value={enquiryForm.phone}
                      onChange={(e) =>
                        setEnquiryForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      required
                      data-ocid="enquiry.input.phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="enq-course">Interested Course</Label>
                    <Select
                      value={enquiryForm.courseId}
                      onValueChange={(v) =>
                        setEnquiryForm((p) => ({ ...p, courseId: v }))
                      }
                    >
                      <SelectTrigger
                        id="enq-course"
                        data-ocid="enquiry.select.course"
                      >
                        <SelectValue placeholder="Select Course" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses?.map((c) => (
                          <SelectItem key={String(c.id)} value={String(c.id)}>
                            {c.title}
                          </SelectItem>
                        ))}
                        {!courses?.length && (
                          <SelectItem value="none" disabled>
                            No courses available
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="enq-message">Message</Label>
                    <Textarea
                      id="enq-message"
                      placeholder="Tell us about your goals..."
                      value={enquiryForm.message}
                      onChange={(e) =>
                        setEnquiryForm((p) => ({
                          ...p,
                          message: e.target.value,
                        }))
                      }
                      rows={3}
                      data-ocid="enquiry.input.message"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={submitting || !backend}
                    data-ocid="enquiry.submit_button"
                  >
                    {submitting ? (
                      <LoadingSpinner size={16} className="mr-2" />
                    ) : null}
                    Get Details
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/30 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <s.icon className="size-6" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold">
                    {s.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Explore Our Courses
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Industry-relevant curriculum designed by experts to help you land
              your dream job.
            </p>
          </div>

          {courses && courses.length > 0 && (
            <div
              className="flex flex-wrap justify-center gap-2 mb-8"
              data-ocid="courses.filter_bar"
            >
              {[
                "All",
                ...Array.from(
                  new Set(courses.map((c) => c.category).filter(Boolean)),
                ),
              ].map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  data-ocid={`courses.filter_${String(cat).toLowerCase().replace(/\s+/g, "_")}_button`}
                >
                  {cat}
                </Button>
              ))}
            </div>
          )}

          {coursesLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Skeleton key="sk-0" className="h-72 rounded-xl" />
              <Skeleton key="sk-1" className="h-72 rounded-xl" />
              <Skeleton key="sk-2" className="h-72 rounded-xl" />
              <Skeleton key="sk-3" className="h-72 rounded-xl" />
              <Skeleton key="sk-4" className="h-72 rounded-xl" />
              <Skeleton key="sk-5" className="h-72 rounded-xl" />
            </div>
          ) : filteredCourses && filteredCourses.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={String(course.id)} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <GraduationCap className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold">
                No courses available yet
              </h3>
              <p className="text-muted-foreground mt-1">
                Check back soon for new offerings.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section
        id="about"
        className="bg-muted/30 py-16 sm:py-24 border-y border-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Why Choose Skiltrix?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              We combine expert instruction, hands-on projects, and career
              support to accelerate your growth.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card
                key={f.title}
                className="border-border/60 hover:border-primary/30 transition-smooth"
              >
                <CardContent className="p-6 space-y-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="enquiry"
        className="bg-card py-16 sm:py-24 border-b border-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Join thousands of learners who have transformed their careers with
              Skiltrix. Enquire now and get a free consultation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                onClick={() => {
                  const el = document.getElementById("enquiry");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="cta.enrol_button"
              >
                Submit Enquiry
                <ArrowRight className="size-4 ml-1" />
              </Button>
              <Link to="/admin/login">
                <Button
                  variant="outline"
                  size="lg"
                  data-ocid="cta.admin_button"
                >
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
