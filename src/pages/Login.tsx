import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChefHat, Eye, EyeOff, LogIn, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock user data - In real app, this would come from backend
  const mockUsers = {
    admin: { email: "admin@dapurbunda.com", password: "admin123", role: "admin" },
    customer: { email: "customer@example.com", password: "customer123", role: "customer" }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials
    const user = Object.values(mockUsers).find(
      u => u.email === email && u.password === password
    );

    if (user) {
      toast({
        title: "Login Berhasil",
        description: `Selamat datang ${user.role === 'admin' ? 'Admin' : 'Pelanggan'}!`,
      });

      // Route based on role
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/customer/dashboard');
      }
    } else {
      toast({
        title: "Login Gagal",
        description: "Email atau password salah",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  const handleDemoLogin = (role: 'admin' | 'customer') => {
    const user = mockUsers[role];
    setEmail(user.email);
    setPassword(user.password);
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="gradient-card shadow-elegant border-border/50">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-3 bg-primary/10 rounded-full">
                <ChefHat className="h-8 w-8 text-primary" />
              </div>
            </div>
            
            <div>
              <CardTitle className="font-display text-2xl font-bold text-foreground">
                Masuk Sistem
              </CardTitle>
              <CardDescription className="text-muted-foreground mt-2">
                Dapur Bunda Bahagia
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@dapurbunda.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-border/60 focus:border-primary transition-smooth"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-border/60 focus:border-primary transition-smooth pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-warm transition-smooth"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Memuat..."
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Masuk
                  </>
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/60" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Demo Akun</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="border-border/60 hover:bg-secondary/80 transition-smooth"
                onClick={() => handleDemoLogin('admin')}
              >
                <User className="mr-2 h-4 w-4" />
                Admin
              </Button>
              <Button
                variant="outline"
                className="border-border/60 hover:bg-secondary/80 transition-smooth"
                onClick={() => handleDemoLogin('customer')}
              >
                <User className="mr-2 h-4 w-4" />
                Pelanggan
              </Button>
            </div>

            <div className="text-center">
              <Button
                variant="link"
                className="text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => navigate('/')}
              >
                Kembali ke Beranda
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;