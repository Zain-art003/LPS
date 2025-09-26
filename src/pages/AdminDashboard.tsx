import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  BarChart3,
  ChefHat, 
  Coffee, 
  Cookie, 
  Edit3,
  LogOut, 
  Package,
  Plus,
  Printer,
  Settings,
  ShoppingBag,
  Trash2,
  Users,
  Utensils,
  TrendingUp,
  DollarSign,
  Clock,
  Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("overview");

  // Mock data
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Nasi Gudeg Yogya", category: "Makanan Utama", price: 25000, stock: 50, status: "Tersedia" },
    { id: 2, name: "Soto Ayam Lamongan", category: "Makanan Utama", price: 20000, stock: 30, status: "Tersedia" },
    { id: 3, name: "Es Teh Manis", category: "Minuman", price: 5000, stock: 100, status: "Tersedia" },
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: "Customer 1", email: "customer@example.com", role: "customer", status: "Active" },
    { id: 2, name: "Admin User", email: "admin@dapurbunda.com", role: "admin", status: "Active" },
  ]);

  const [orders, setOrders] = useState([
    { id: "ORD001", customer: "Customer 1", items: "Nasi Gudeg, Es Teh", total: 30000, status: "Pending", table: "5", type: "dine-in" },
    { id: "ORD002", customer: "Customer 2", items: "Soto Ayam", total: 20000, status: "Completed", table: "-", type: "takeaway" },
  ]);

  const stats = {
    totalOrders: 156,
    todayRevenue: 2450000,
    activeUsers: 48,
    menuItems: menuItems.length
  };

  const handleLogout = () => {
    toast({
      title: "Logout berhasil",
      description: "Sampai jumpa Admin!",
    });
    navigate('/');
  };

  const handleDeleteItem = (id: number) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
    toast({
      title: "Item dihapus",
      description: "Menu berhasil dihapus dari sistem",
    });
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter(user => user.id !== id));
    toast({
      title: "User dihapus",
      description: "Akun pengguna berhasil dihapus",
    });
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast({
      title: "Status diperbarui",
      description: `Pesanan ${orderId} diubah ke ${newStatus}`,
    });
  };

  const handlePrintReceipt = (orderId: string) => {
    toast({
      title: "Struk dicetak",
      description: `Struk untuk pesanan ${orderId} sedang dicetak`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border/60 shadow-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ChefHat className="h-8 w-8 text-primary" />
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">Dashboard Admin</h1>
                <p className="text-sm text-muted-foreground">Dapur Bunda Bahagia</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-accent text-white">Administrator</Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-border/60 hover:bg-secondary/80 transition-smooth"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="menu" className="flex items-center space-x-2">
              <Utensils className="h-4 w-4" />
              <span className="hidden sm:inline">Menu</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center space-x-2">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Pesanan</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Laporan</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="gradient-card shadow-card border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Pesanan</p>
                      <p className="text-2xl font-bold text-foreground">{stats.totalOrders}</p>
                    </div>
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pendapatan Hari Ini</p>
                      <p className="text-2xl font-bold text-foreground">Rp {stats.todayRevenue.toLocaleString()}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pengguna Aktif</p>
                      <p className="text-2xl font-bold text-foreground">{stats.activeUsers}</p>
                    </div>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Item Menu</p>
                      <p className="text-2xl font-bold text-foreground">{stats.menuItems}</p>
                    </div>
                    <Package className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="gradient-card shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="font-display">Pesanan Terbaru</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.items}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-primary">Rp {order.total.toLocaleString()}</p>
                          <Badge className={order.status === 'Completed' ? 'bg-success' : 'bg-warning'}>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="font-display">Menu Populer</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {menuItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-primary">Rp {item.price.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">Stok: {item.stock}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Menu Management Tab */}
          <TabsContent value="menu" className="space-y-6 mt-6">
            <Card className="gradient-card shadow-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-display flex items-center">
                      <Utensils className="mr-2 h-6 w-6 text-primary" />
                      Manajemen Menu
                    </CardTitle>
                    <CardDescription>Kelola menu restoran</CardDescription>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-white shadow-warm">
                    <Plus className="mr-2 h-4 w-4" />
                    Tambah Menu
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {menuItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-border/60 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-primary font-semibold">Rp {item.price.toLocaleString()}</span>
                          <span className="text-sm text-muted-foreground">Stok: {item.stock}</span>
                          <Badge className={item.status === 'Tersedia' ? 'bg-success' : 'bg-warning'}>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6 mt-6">
            <Card className="gradient-card shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display flex items-center">
                  <ShoppingBag className="mr-2 h-6 w-6 text-primary" />
                  Manajemen Pesanan
                </CardTitle>
                <CardDescription>Kelola dan pantau pesanan pelanggan</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="p-4 border border-border/60 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-foreground">{order.id}</h3>
                          <p className="text-sm text-muted-foreground">
                            {order.customer} • {order.type === 'dine-in' ? `Meja ${order.table}` : 'Takeaway'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">Rp {order.total.toLocaleString()}</p>
                          <Badge className={order.status === 'Completed' ? 'bg-success' : order.status === 'Pending' ? 'bg-warning' : 'bg-secondary'}>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{order.items}</p>
                      
                      <div className="flex items-center space-x-2">
                        <Select 
                          value={order.status} 
                          onValueChange={(value) => handleUpdateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Processing">Processing</SelectItem>
                            <SelectItem value="Ready">Ready</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handlePrintReceipt(order.id)}
                        >
                          <Printer className="mr-1 h-4 w-4" />
                          Cetak Struk
                        </Button>
                        
                        <Button variant="outline" size="sm">
                          <Eye className="mr-1 h-4 w-4" />
                          Detail
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6 mt-6">
            <Card className="gradient-card shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display flex items-center">
                  <Users className="mr-2 h-6 w-6 text-primary" />
                  Manajemen Pengguna
                </CardTitle>
                <CardDescription>Kelola akun pengguna sistem</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border border-border/60 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-foreground">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={user.role === 'admin' ? 'bg-accent' : 'bg-secondary'}>
                            {user.role}
                          </Badge>
                          <Badge className={user.status === 'Active' ? 'bg-success' : 'bg-warning'}>
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="gradient-card shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="font-display flex items-center">
                    <TrendingUp className="mr-2 h-6 w-6 text-primary" />
                    Laporan Penjualan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                      <span className="text-foreground">Penjualan Hari Ini</span>
                      <span className="font-bold text-primary">Rp {stats.todayRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                      <span className="text-foreground">Penjualan Minggu Ini</span>
                      <span className="font-bold text-primary">Rp {(stats.todayRevenue * 7).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                      <span className="text-foreground">Penjualan Bulan Ini</span>
                      <span className="font-bold text-primary">Rp {(stats.todayRevenue * 30).toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="font-display flex items-center">
                    <Package className="mr-2 h-6 w-6 text-primary" />
                    Laporan Stok
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {menuItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <div>
                          <span className="text-foreground font-medium">{item.name}</span>
                          <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                        <div className="text-right">
                          <span className={`font-bold ${item.stock < 20 ? 'text-destructive' : 'text-success'}`}>
                            {item.stock}
                          </span>
                          <p className="text-xs text-muted-foreground">unit</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;