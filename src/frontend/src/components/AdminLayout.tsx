import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { Link, useRouter } from "@tanstack/react-router";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
} from "lucide-react";
import { useState } from "react";

const adminNav = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Courses", to: "/admin/courses", icon: BookOpen },
  { label: "Enquiries", to: "/admin/enquiries", icon: Mail },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.navigate({ to: "/admin/login" });
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-card border-r border-border">
        <div className="flex h-16 items-center gap-2 px-6 border-b border-border">
          <GraduationCap className="size-6 text-primary" />
          <span className="font-display text-lg font-bold">Skiltrix</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {adminNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              activeProps={{
                className:
                  "flex items-center gap-3 px-3 py-2.5 text-sm font-medium bg-primary/10 text-primary rounded-md",
              }}
              data-ocid={`admin.nav.${item.label.toLowerCase()}`}
            >
              <item.icon className="size-4.5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted-foreground truncate max-w-[140px]">
              {user?.email}
            </span>
          </div>
          <Button
            variant="outline"
            className="w-full justify-start gap-2 text-sm"
            onClick={handleLogout}
            data-ocid="admin.logout_button"
          >
            <LogOut className="size-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile header + content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex h-14 items-center justify-between px-4 bg-card border-b border-border">
          <div className="flex items-center gap-2">
            <GraduationCap className="size-5 text-primary" />
            <span className="font-display font-bold">Skiltrix Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground hidden sm:inline">
              {user?.email}
            </span>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open admin menu"
                  data-ocid="admin.mobile_menu_open"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="flex h-16 items-center gap-2 px-6 border-b border-border">
                  <GraduationCap className="size-6 text-primary" />
                  <span className="font-display text-lg font-bold">
                    Skiltrix
                  </span>
                </div>
                <nav className="px-3 py-4 space-y-1">
                  {adminNav.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                      activeProps={{
                        className:
                          "flex items-center gap-3 px-3 py-2.5 text-sm font-medium bg-primary/10 text-primary rounded-md",
                      }}
                      onClick={() => setMobileOpen(false)}
                      data-ocid={`admin.mobile.nav.${item.label.toLowerCase()}`}
                    >
                      <item.icon className="size-4.5" />
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <Separator />
                <div className="p-4">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 text-sm"
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    data-ocid="admin.mobile.logout_button"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
