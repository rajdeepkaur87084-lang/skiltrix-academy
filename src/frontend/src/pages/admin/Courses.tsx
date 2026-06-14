import { PublishStatus } from "@/backend";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { useBackend } from "@/hooks/useBackend";
import type { Course, CreateCourseInput, UpdateCourseInput } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminCoursesPage() {
  const { backend } = useBackend();
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
  });
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const { data: courses, isLoading } = useQuery<Course[]>({
    queryKey: ["admin", "courses"],
    queryFn: async () => {
      if (!backend || !token) return [];
      const result = await backend.adminGetAllCourses(token);
      if (result.__kind__ === "ok") return result.ok;
      return [];
    },
    enabled: !!backend,
  });

  const createMutation = useMutation({
    mutationFn: async (input: CreateCourseInput) => {
      if (!backend || !token) throw new Error("Not authenticated");
      const result = await backend.adminCreateCourse(token, input);
      if (result.__kind__ === "err") throw new Error("Failed to create course");
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "courses"] });
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      toast.success("Course created successfully");
      closeDialog();
    },
    onError: () => toast.error("Failed to create course"),
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      input,
    }: { id: bigint; input: UpdateCourseInput }) => {
      if (!backend || !token) throw new Error("Not authenticated");
      const result = await backend.adminUpdateCourse(token, id, input);
      if (result.__kind__ === "err") throw new Error("Failed to update course");
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "courses"] });
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      toast.success("Course updated successfully");
      closeDialog();
    },
    onError: () => toast.error("Failed to update course"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!backend || !token) throw new Error("Not authenticated");
      const result = await backend.adminDeleteCourse(token, id);
      if (result.__kind__ === "err") throw new Error("Failed to delete course");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "courses"] });
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      toast.success("Course deleted successfully");
      setDeleteId(null);
    },
    onError: () => toast.error("Failed to delete course"),
  });

  const toggleMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!backend || !token) throw new Error("Not authenticated");
      const result = await backend.adminTogglePublishStatus(token, id);
      if (result.__kind__ === "err") throw new Error("Failed to toggle status");
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "courses"] });
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const openCreate = () => {
    setEditingCourse(null);
    setForm({ title: "", description: "", category: "" });
    setDialogOpen(true);
  };

  const openEdit = (course: Course) => {
    setEditingCourse(course);
    setForm({
      title: course.title,
      description: course.description,
      category: course.category,
    });
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingCourse(null);
    setForm({ title: "", description: "", category: "" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCourse) {
      updateMutation.mutate({ id: editingCourse.id, input: { ...form } });
    } else {
      createMutation.mutate({ ...form });
    }
  };

  const filtered = courses?.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Courses
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your academy courses
          </p>
        </div>
        <Button onClick={openCreate} data-ocid="admin.courses.add_button">
          <Plus className="size-4 mr-1" />
          Add Course
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Search className="size-4 text-muted-foreground" />
        <Input
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
          data-ocid="admin.courses.search_input"
        />
        {search && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearch("")}
            data-ocid="admin.courses.clear_search"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>

      {isLoading ? (
        <Skeleton className="h-96 rounded-xl" />
      ) : filtered && filtered.length > 0 ? (
        <div className="border rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((course, idx) => (
                <TableRow
                  key={String(course.id)}
                  data-ocid={`admin.courses.item.${idx + 1}`}
                >
                  <TableCell className="font-medium">{course.title}</TableCell>
                  <TableCell>{course.category}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        course.publishStatus === PublishStatus.published
                          ? "default"
                          : "secondary"
                      }
                    >
                      {course.publishStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleMutation.mutate(course.id)}
                        disabled={toggleMutation.isPending}
                        data-ocid={`admin.courses.toggle_button.${idx + 1}`}
                      >
                        {course.publishStatus === PublishStatus.published ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEdit(course)}
                        data-ocid={`admin.courses.edit_button.${idx + 1}`}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteId(course.id)}
                        data-ocid={`admin.courses.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="text-center py-16 border rounded-xl bg-muted/20">
          <p className="text-muted-foreground">No courses found</p>
          <Button variant="outline" className="mt-4" onClick={openCreate}>
            Create your first course
          </Button>
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editingCourse ? "Edit Course" : "Create Course"}
            </DialogTitle>
            <DialogDescription>
              {editingCourse
                ? "Update the course details below."
                : "Fill in the details to create a new course."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="course-title">Title</Label>
              <Input
                id="course-title"
                value={form.title}
                onChange={(e) =>
                  setForm((p) => ({ ...p, title: e.target.value }))
                }
                required
                data-ocid="admin.courses.form.input.title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course-category">Category</Label>
              <Input
                id="course-category"
                value={form.category}
                onChange={(e) =>
                  setForm((p) => ({ ...p, category: e.target.value }))
                }
                required
                placeholder="e.g. Web Development, Design"
                data-ocid="admin.courses.form.input.category"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course-desc">Description</Label>
              <Textarea
                id="course-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                required
                rows={4}
                data-ocid="admin.courses.form.input.description"
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={closeDialog}
                data-ocid="admin.courses.form.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-ocid="admin.courses.form.save_button"
              >
                {(createMutation.isPending || updateMutation.isPending) && (
                  <LoadingSpinner size={16} className="mr-2" />
                )}
                {editingCourse ? "Save Changes" : "Create Course"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Delete Course</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this course? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="admin.courses.delete_cancel"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
              disabled={deleteMutation.isPending}
              data-ocid="admin.courses.delete_confirm"
            >
              {deleteMutation.isPending && (
                <LoadingSpinner size={16} className="mr-2" />
              )}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
