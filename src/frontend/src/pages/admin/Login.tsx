import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { useBackend } from "@/hooks/useBackend";
import { useRouter } from "@tanstack/react-router";
import { Eye, EyeOff, GraduationCap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const { backend } = useBackend();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backend) {
      toast.error("Backend not ready. Please try again.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const encoder = new TextEncoder();
      const encoded = encoder.encode(password);
      const buf = await crypto.subtle.digest("SHA-256", encoded);
      const passwordHash = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");

      const result = await backend.adminLogin(email, passwordHash);
      if (result.__kind__ === "ok") {
        login(email, result.ok);
        toast.success("Welcome back, admin!");
        router.navigate({ to: "/admin/dashboard" });
      } else {
        const msg =
          result.err.__kind__ === "unauthorized"
            ? "Invalid email or password"
            : result.err.__kind__ === "validationError"
              ? result.err.validationError
              : "Login failed";
        setError(msg);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border-border/60">
        <CardHeader className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-2">
            <GraduationCap className="size-8 text-primary" />
            <span className="font-display text-2xl font-bold">Skiltrix</span>
          </div>
          <CardTitle className="font-display text-xl">Admin Login</CardTitle>
          <CardDescription>
            Sign in to manage courses and enquiries
          </CardDescription>
          <p className="text-xs text-muted-foreground mt-1">
            Default credentials: admin@skiltrix.com / Admin@123
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@skiltrix.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-ocid="admin.login.input.email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-10"
                  data-ocid="admin.login.input.password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  data-ocid="admin.login.toggle_password"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>
            {error && (
              <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </div>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={loading || !backend}
              data-ocid="admin.login.submit_button"
            >
              {loading ? <LoadingSpinner size={16} className="mr-2" /> : null}
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
