import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ChefHat, 
  Coffee, 
  Cookie, 
  LogOut, 
  MapPin, 
  Minus, 
  Plus, 
  ShoppingCart, 
  Utensils,
  User,
  CreditCard,
  Receipt,
  History,
  Clock,
  Truck,
  CheckCircle,
  Calendar,
  Package
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [cart, setCart] = useState<any[]>([]);
  const [tableNumber, setTableNumber] = useState("");
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway">("dine-in");

  // Mock order history data
  const [orderHistory] = useState([
    {
      id: "ORD001",
      date: "2024-01-15",
      time: "14:30",
      items: [
        { name: "Nasi Gudeg Yogya", quantity: 2, price: 25000 },
        { name: "Es Teh Manis", quantity: 2, price: 5000 }
      ],
      total: 60000,
      status: "completed",
      type: "dine-in",
      table: "5",
      paymentMethod: "Tunai"
    },
    {
      id: "ORD002", 
      date: "2024-01-16",
      time: "19:15",
      items: [
        { name: "Soto Ayam Lamongan", quantity: 1, price: 20000 },
        { name: "Kerupuk Udang", quantity: 1, price: 8000 }
      ],
      total: 28000,
      status: "delivered",
      type: "takeaway",
      table: "-",
      paymentMethod: "Kartu Debit"
    },
    {
      id: "ORD003",
      date: "2024-01-17", 
      time: "12:45",
      items: [
        { name: "Rendang Daging Sapi", quantity: 1, price: 35000 },
        { name: "Jus Alpukat", quantity: 1, price: 12000 }
      ],
      total: 47000,
      status: "processing",
      type: "dine-in",
      table: "3", 
      paymentMethod: "Tunai"
    },
    {
      id: "ORD004",
      date: "2024-01-17",
      time: "20:20", 
      items: [
        { name: "Ayam Bakar Taliwang", quantity: 1, price: 30000 },
        { name: "Es Cendol", quantity: 1, price: 10000 }
      ],
      total: 40000,
      status: "pending",
      type: "takeaway",
      table: "-",
      paymentMethod: "Kartu Kredit"
    }
  ]);

  // Mock menu data
  const menuData = {
    "Makanan Utama": [
      { id: 1, name: "Nasi Gudeg Yogya", price: 25000, description: "Gudeg khas Yogya dengan ayam dan telur", image: "🍛" },
      { id: 2, name: "Soto Ayam Lamongan", price: 20000, description: "Soto ayam gurih dengan mie dan kerupuk", image: "🍜" },
      { id: 3, name: "Rendang Daging Sapi", price: 35000, description: "Rendang Padang autentik", image: "🍖" },
      { id: 4, name: "Ayam Bakar Taliwang", price: 30000, description: "Ayam bakar pedas khas Lombok", image: "🍗" },
    ],
    "Appetizer": [
      { id: 5, name: "Gado-gado Jakarta", price: 15000, description: "Sayuran segar dengan bumbu kacang", image: "🥗" },
      { id: 6, name: "Kerupuk Udang", price: 8000, description: "Kerupuk udang renyah", image: "🍤" },
      { id: 7, name: "Tahu Isi Bandung", price: 12000, description: "Tahu isi sayuran goreng", image: "🧈" },
      { id: 8, name: "Lumpia Semarang", price: 10000, description: "Lumpia isi rebung dan udang", image: "🌯" },
    ],
    "Minuman": [
      { id: 9, name: "Es Teh Manis", price: 5000, description: "Teh manis segar", image: "🧊" },
      { id: 10, name: "Jus Alpukat", price: 12000, description: "Jus alpukat segar", image: "🥑" },
      { id: 11, name: "Kopi Tubruk", price: 8000, description: "Kopi hitam tradisional", image: "☕" },
      { id: 12, name: "Es Cendol", price: 10000, description: "Minuman es cendol manis", image: "🍧" },
    ]
  };

  const addToCart = (item: any) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${item.name} berhasil ditambahkan`,
    });
  };

  const updateQuantity = (id: number, change: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: "Keranjang kosong",
        description: "Silakan pilih menu terlebih dahulu",
        variant: "destructive",
      });
      return;
    }

    if (orderType === "dine-in" && !tableNumber) {
      toast({
        title: "Nomor meja diperlukan",
        description: "Silakan masukkan nomor meja untuk dine-in",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Pesanan berhasil",
      description: `Pesanan ${orderType === "dine-in" ? `meja ${tableNumber}` : "takeaway"} sedang diproses`,
    });

    // Reset cart and form
    setCart([]);
    setTableNumber("");
  };

  const handleLogout = () => {
    toast({
      title: "Logout berhasil",
      description: "Terima kasih telah menggunakan layanan kami",
    });
    navigate('/');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Makanan Utama": return <Utensils className="h-5 w-5" />;
      case "Appetizer": return <Cookie className="h-5 w-5" />;
      case "Minuman": return <Coffee className="h-5 w-5" />;
      default: return <ChefHat className="h-5 w-5" />;
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return {
          label: "Menunggu Konfirmasi",
          icon: <Clock className="h-4 w-4" />,
          color: "bg-warning text-warning-foreground",
          description: "Pesanan sedang menunggu konfirmasi dari dapur"
        };
      case "processing":
        return {
          label: "Sedang Diproses",
          icon: <Package className="h-4 w-4" />,
          color: "bg-blue-500 text-white",
          description: "Pesanan sedang disiapkan oleh dapur"
        };
      case "delivered":
        return {
          label: "Sedang Diantar",
          icon: <Truck className="h-4 w-4" />,
          color: "bg-blue-600 text-white",
          description: "Pesanan sedang dalam perjalanan"
        };
      case "completed":
        return {
          label: "Selesai",
          icon: <CheckCircle className="h-4 w-4" />,
          color: "bg-success text-success-foreground",
          description: "Pesanan telah selesai"
        };
      default:
        return {
          label: "Unknown",
          icon: <Clock className="h-4 w-4" />,
          color: "bg-secondary text-secondary-foreground",
          description: "Status tidak diketahui"
        };
    }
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
                <h1 className="font-display text-xl font-bold text-foreground">Dashboard Pelanggan</h1>
                <p className="text-sm text-muted-foreground">Dapur Bunda Bahagia</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Pelanggan</span>
              </div>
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Tabs */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="menu" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="menu" className="flex items-center space-x-2">
                  <Utensils className="h-4 w-4" />
                  <span>Menu</span>
                </TabsTrigger>
                <TabsTrigger value="history" className="flex items-center space-x-2">
                  <History className="h-4 w-4" />
                  <span>Riwayat Pesanan</span>
                </TabsTrigger>
              </TabsList>

              {/* Menu Tab Content */}
              <TabsContent value="menu">
                <Card className="gradient-card shadow-card border-border/50">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl flex items-center">
                      <Utensils className="mr-2 h-6 w-6 text-primary" />
                      Menu Restoran
                    </CardTitle>
                    <CardDescription>
                      Pilih menu favorit Anda dari 3 kategori tersedia
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <Tabs defaultValue="Makanan Utama" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        {Object.keys(menuData).map((category) => (
                          <TabsTrigger 
                            key={category} 
                            value={category}
                            className="flex items-center space-x-2"
                          >
                            {getCategoryIcon(category)}
                            <span className="hidden sm:inline">{category}</span>
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      
                      {Object.entries(menuData).map(([category, items]) => (
                        <TabsContent key={category} value={category} className="space-y-4 mt-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {items.map((item) => (
                              <Card key={item.id} className="border-border/60 hover:shadow-card transition-smooth">
                                <CardContent className="p-4">
                                  <div className="flex items-start space-x-4">
                                    <div className="text-3xl">{item.image}</div>
                                    <div className="flex-1">
                                      <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                                      <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                                      <div className="flex items-center justify-between">
                                        <span className="font-bold text-primary">Rp {item.price.toLocaleString()}</span>
                                        <Button
                                          size="sm"
                                          onClick={() => addToCart(item)}
                                          className="bg-primary hover:bg-primary/90 text-white shadow-warm transition-smooth"
                                        >
                                          <Plus className="mr-1 h-4 w-4" />
                                          Tambah
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </TabsContent>
                      ))}
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Order History Tab Content */}
              <TabsContent value="history">
                <Card className="gradient-card shadow-card border-border/50">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl flex items-center">
                      <History className="mr-2 h-6 w-6 text-primary" />
                      Riwayat Pesanan
                    </CardTitle>
                    <CardDescription>
                      Pantau status pesanan Anda secara real-time
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    {orderHistory.length === 0 ? (
                      <div className="text-center py-12">
                        <History className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground text-lg">Belum ada riwayat pesanan</p>
                        <p className="text-sm text-muted-foreground mt-2">Pesanan Anda akan muncul di sini</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {orderHistory.map((order) => {
                          const statusInfo = getStatusInfo(order.status);
                          return (
                            <Card key={order.id} className="border-border/60 hover:shadow-card transition-smooth">
                              <CardContent className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <div className="flex items-center space-x-3 mb-2">
                                      <h3 className="font-semibold text-foreground text-lg">{order.id}</h3>
                                      <Badge className={statusInfo.color}>
                                        {statusInfo.icon}
                                        <span className="ml-1">{statusInfo.label}</span>
                                      </Badge>
                                    </div>
                                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                      <div className="flex items-center space-x-1">
                                        <Calendar className="h-4 w-4" />
                                        <span>{order.date}</span>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <Clock className="h-4 w-4" />
                                        <span>{order.time}</span>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <MapPin className="h-4 w-4" />
                                        <span>{order.type === 'dine-in' ? `Meja ${order.table}` : 'Takeaway'}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-bold text-xl text-primary">Rp {order.total.toLocaleString()}</p>
                                    <p className="text-sm text-muted-foreground">{order.paymentMethod}</p>
                                  </div>
                                </div>

                                <div className="mb-4">
                                  <p className="text-sm text-muted-foreground mb-2">{statusInfo.description}</p>
                                  <div className="bg-secondary/30 rounded-lg p-3">
                                    <h4 className="font-medium text-foreground mb-2">Detail Pesanan:</h4>
                                    <div className="space-y-1">
                                      {order.items.map((item, index) => (
                                        <div key={index} className="flex justify-between text-sm">
                                          <span className="text-foreground">{item.quantity}x {item.name}</span>
                                          <span className="text-primary font-medium">Rp {(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-border/30">
                                  <div className="flex items-center space-x-2">
                                    {order.status === 'completed' ? (
                                      <Button variant="outline" size="sm" className="flex items-center space-x-1">
                                        <Receipt className="h-4 w-4" />
                                        <span>Lihat Struk</span>
                                      </Button>
                                    ) : (
                                      <Button variant="outline" size="sm" disabled className="flex items-center space-x-1">
                                        <Clock className="h-4 w-4" />
                                        <span>Tunggu Selesai</span>
                                      </Button>
                                    )}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    ID: {order.id}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Cart and Order Section */}
          <div className="space-y-6">
            {/* Order Type Selection */}
            <Card className="gradient-card shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display text-lg flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-primary" />
                  Jenis Pesanan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={orderType} onValueChange={(value: "dine-in" | "takeaway") => setOrderType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dine-in">Dine In (Makan di Tempat)</SelectItem>
                    <SelectItem value="takeaway">Takeaway (Bawa Pulang)</SelectItem>
                  </SelectContent>
                </Select>
                
                {orderType === "dine-in" && (
                  <div className="space-y-2">
                    <Label htmlFor="table">Nomor Meja</Label>
                    <Input
                      id="table"
                      type="number"
                      placeholder="Masukkan nomor meja"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="border-border/60 focus:border-primary transition-smooth"
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shopping Cart */}
            <Card className="gradient-card shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display text-lg flex items-center">
                  <ShoppingCart className="mr-2 h-5 w-5 text-primary" />
                  Keranjang
                  {cart.length > 0 && (
                    <Badge className="ml-2 bg-primary text-white">
                      {cart.reduce((total, item) => total + item.quantity, 0)}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                {cart.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Keranjang masih kosong
                  </p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground text-sm">{item.name}</h4>
                          <p className="text-sm text-primary font-semibold">
                            Rp {item.price.toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="font-semibold text-foreground w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    <div className="border-t border-border/60 pt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-semibold text-foreground">Total:</span>
                        <span className="font-bold text-xl text-primary">
                          Rp {getTotalPrice().toLocaleString()}
                        </span>
                      </div>
                      
                      <Button
                        onClick={handleCheckout}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-warm transition-smooth"
                      >
                        <CreditCard className="mr-2 h-4 w-4" />
                        Checkout & Bayar
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;