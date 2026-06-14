import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useRouter } from "@tanstack/react-router";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

const publicNav = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/#courses" },
  { label: "About", to: "/#about" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.navigate({ to: "/" }).then(() => {
          setTimeout(() => {
            const retry = document.getElementById(id);
            retry?.scrollIntoView({ behavior: "smooth" });
          }, 100);
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
              data-ocid="nav.logo"
            >
              <GraduationCap className="size-7 text-primary" />
              <span className="font-display text-xl font-bold text-foreground">
                Skiltrix
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {publicNav.map((item) =>
                item.to.startsWith("/#") ? (
                  <Button
                    key={item.to}
                    variant="ghost"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground"
                    onClick={() => scrollToSection(item.to)}
                    data-ocid={`nav.${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </Button>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                    activeProps={{ className: "text-foreground bg-muted" }}
                    data-ocid={`nav.${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Link to="/admin/login">
                <Button variant="ghost" size="sm" data-ocid="nav.admin_login">
                  Admin
                </Button>
              </Link>
              <Button
                size="sm"
                onClick={() => scrollToSection("/#enquiry")}
                data-ocid="nav.enrol_now"
              >
                Enrol Now
              </Button>
            </div>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  data-ocid="nav.mobile_menu_open"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-6 mt-6">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="size-6 text-primary" />
                    <span className="font-display text-lg font-bold">
                      Skiltrix
                    </span>
                  </div>
                  <Separator />
                  <nav className="flex flex-col gap-2">
                    {publicNav.map((item) =>
                      item.to.startsWith("/#") ? (
                        <Button
                          key={item.to}
                          variant="ghost"
                          className="justify-start text-muted-foreground"
                          onClick={() => scrollToSection(item.to)}
                          data-ocid={`nav.mobile.${item.label.toLowerCase()}`}
                        >
                          {item.label}
                        </Button>
                      ) : (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md"
                          onClick={() => setMobileOpen(false)}
                          data-ocid={`nav.mobile.${item.label.toLowerCase()}`}
                        >
                          {item.label}
                        </Link>
                      ),
                    )}
                  </nav>
                  <Separator />
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/admin/login"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Button
                        variant="outline"
                        className="w-full"
                        data-ocid="nav.mobile.admin_login"
                      >
                        Admin Login
                      </Button>
                    </Link>
                    <Button
                      className="w-full"
                      onClick={() => scrollToSection("/#enquiry")}
                      data-ocid="nav.mobile.enrol_now"
                    >
                      Enrol Now
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="size-6 text-primary" />
                <span className="font-display text-lg font-bold">Skiltrix</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Empowering learners with cutting-edge tech skills. Join
                thousands of students building their future.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Courses</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Full Stack Web Development</li>
                <li>Data Science Bootcamp</li>
                <li>UI/UX Design Masterclass</li>
                <li>Digital Marketing</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <span>Skiltrix.com</span>
            <span>
              &copy; {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
