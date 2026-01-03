import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Store,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const settingsSections = [
  { id: "store", name: "Store Settings", icon: Store },
  { id: "account", name: "Account", icon: User },
  { id: "notifications", name: "Notifications", icon: Bell },
  { id: "security", name: "Security", icon: Shield },
  { id: "appearance", name: "Appearance", icon: Palette },
  { id: "regional", name: "Regional", icon: Globe },
];

const Settings = () => {
  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8 opacity-0 animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your store configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="stat-card opacity-0 animate-slide-up stagger-1 lg:col-span-1 h-fit">
          <nav className="space-y-1">
            {settingsSections.map((section, index) => (
              <button
                key={section.id}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <section.icon className="w-5 h-5" />
                <span className="font-medium">{section.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Store Settings */}
          <div className="stat-card opacity-0 animate-slide-up stagger-2">
            <h3 className="font-display font-semibold text-foreground mb-6 flex items-center gap-2">
              <Store className="w-5 h-5 text-primary" />
              Store Information
            </h3>
            <div className="grid gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input id="storeName" defaultValue="Mamo Mulki Store" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="storePhone">Phone Number</Label>
                  <Input id="storePhone" defaultValue="+252 61 123 4567" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="storeAddress">Address</Label>
                <Input id="storeAddress" defaultValue="Bakara Market, Mogadishu, Somalia" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="storeEmail">Email</Label>
                  <Input id="storeEmail" type="email" defaultValue="info@mamomulki.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="taxNumber">Tax ID / Registration</Label>
                  <Input id="taxNumber" defaultValue="TIN-123456789" />
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="stat-card opacity-0 animate-slide-up stagger-3">
            <h3 className="font-display font-semibold text-foreground mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Low Stock Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Daily Sales Summary</p>
                  <p className="text-sm text-muted-foreground">Receive daily sales reports via email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">New Order Notifications</p>
                  <p className="text-sm text-muted-foreground">Sound alert for new POS transactions</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Credit Payment Reminders</p>
                  <p className="text-sm text-muted-foreground">Remind customers about pending payments</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          {/* Regional Settings */}
          <div className="stat-card opacity-0 animate-slide-up stagger-4">
            <h3 className="font-display font-semibold text-foreground mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Regional Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="currency">Currency</Label>
                <Input id="currency" defaultValue="USD ($)" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Input id="timezone" defaultValue="East Africa Time (EAT)" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dateFormat">Date Format</Label>
                <Input id="dateFormat" defaultValue="DD/MM/YYYY" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="language">Language</Label>
                <Input id="language" defaultValue="English" />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end opacity-0 animate-fade-in stagger-5">
            <Button size="lg" className="gap-2" onClick={handleSave}>
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Settings;
