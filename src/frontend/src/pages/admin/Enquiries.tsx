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
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/hooks/useAuth";
import { useBackend } from "@/hooks/useBackend";
import type { Enquiry } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, Mail, MailOpen, Search, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminEnquiriesPage() {
  const { backend } = useBackend();
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const { data: enquiries, isLoading } = useQuery<Enquiry[]>({
    queryKey: ["admin", "enquiries"],
    queryFn: async () => {
      if (!backend || !token) return [];
      const result = await backend.adminGetAllEnquiries(token);
      if (result.__kind__ === "ok") return result.ok;
      return [];
    },
    enabled: !!backend && !!token,
  });

  const markReadMutation = useMutation({
    mutationFn: async ({ id, isRead }: { id: bigint; isRead: boolean }) => {
      if (!backend || !token) throw new Error("Not authenticated");
      const result = await backend.adminMarkEnquiryRead(token, id, isRead);
      if (result.__kind__ === "err") throw new Error("Failed to update");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "enquiries"] });
      toast.success("Enquiry updated");
    },
    onError: () => toast.error("Failed to update enquiry"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!backend || !token) throw new Error("Not authenticated");
      const result = await backend.adminDeleteEnquiry(token, id);
      if (result.__kind__ === "err") throw new Error("Failed to delete");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "enquiries"] });
      toast.success("Enquiry deleted");
      setDeleteId(null);
      setViewing(null);
    },
    onError: () => toast.error("Failed to delete enquiry"),
  });

  const filtered = enquiries?.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.message.toLowerCase().includes(search.toLowerCase()),
  );

  const unreadCount = enquiries?.filter((e) => !e.isRead).length ?? 0;

  const handleView = (enquiry: Enquiry) => {
    setViewing(enquiry);
    if (!enquiry.isRead) {
      markReadMutation.mutate({ id: enquiry.id, isRead: true });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Enquiries
          </h1>
          <p className="text-muted-foreground mt-1">
            {unreadCount > 0
              ? `${unreadCount} unread enquiry${unreadCount > 1 ? "ies" : ""}`
              : "All enquiries read"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Search className="size-4 text-muted-foreground" />
        <Input
          placeholder="Search enquiries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
          data-ocid="admin.enquiries.search_input"
        />
        {search && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearch("")}
            data-ocid="admin.enquiries.clear_search"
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
                <TableHead className="w-10" />
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((enquiry, idx) => (
                <TableRow
                  key={String(enquiry.id)}
                  className={!enquiry.isRead ? "bg-primary/5" : undefined}
                  data-ocid={`admin.enquiries.item.${idx + 1}`}
                >
                  <TableCell>
                    {enquiry.isRead ? (
                      <MailOpen className="size-4 text-muted-foreground" />
                    ) : (
                      <Mail className="size-4 text-primary" />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{enquiry.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {enquiry.email}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {enquiry.phone}
                  </TableCell>
                  <TableCell>
                    <Badge variant={enquiry.isRead ? "secondary" : "default"}>
                      {enquiry.isRead ? "Read" : "New"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleView(enquiry)}
                        data-ocid={`admin.enquiries.view_button.${idx + 1}`}
                      >
                        <Eye className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          markReadMutation.mutate({
                            id: enquiry.id,
                            isRead: !enquiry.isRead,
                          })
                        }
                        disabled={markReadMutation.isPending}
                        data-ocid={`admin.enquiries.toggle_read_button.${idx + 1}`}
                      >
                        {enquiry.isRead ? (
                          <Mail className="size-4" />
                        ) : (
                          <MailOpen className="size-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteId(enquiry.id)}
                        data-ocid={`admin.enquiries.delete_button.${idx + 1}`}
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
          <Mail className="size-10 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No enquiries found</p>
        </div>
      )}

      {/* View Dialog */}
      <Dialog open={!!viewing} onOpenChange={() => setViewing(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">Enquiry Details</DialogTitle>
            <DialogDescription>
              Submitted on{" "}
              {viewing
                ? new Date(
                    Number(viewing.submittedAt) / 1_000_000,
                  ).toLocaleString()
                : ""}
            </DialogDescription>
          </DialogHeader>
          {viewing && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase">
                    Name
                  </p>
                  <p className="text-sm font-medium">{viewing.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">
                    Email
                  </p>
                  <p className="text-sm font-medium">{viewing.email}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">
                    Phone
                  </p>
                  <p className="text-sm font-medium">{viewing.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">
                    Course ID
                  </p>
                  <p className="text-sm font-medium">
                    {viewing.courseId ? String(viewing.courseId) : "N/A"}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase mb-1">
                  Message
                </p>
                <p className="text-sm bg-muted/30 p-3 rounded-lg">
                  {viewing.message}
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setViewing(null)}
              data-ocid="admin.enquiries.view_close"
            >
              Close
            </Button>
            {viewing && (
              <Button
                variant="destructive"
                onClick={() => setDeleteId(viewing.id)}
                data-ocid="admin.enquiries.view_delete"
              >
                Delete
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Delete Enquiry</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this enquiry? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="admin.enquiries.delete_cancel"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
              disabled={deleteMutation.isPending}
              data-ocid="admin.enquiries.delete_confirm"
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
