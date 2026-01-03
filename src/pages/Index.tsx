import { MainLayout } from "@/components/layout/MainLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentSales } from "@/components/dashboard/RecentSales";
import { TopProducts } from "@/components/dashboard/TopProducts";
import { LowStockAlert } from "@/components/dashboard/LowStockAlert";
import { SalesChart } from "@/components/dashboard/SalesChart";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
} from "lucide-react";

const Dashboard = () => {
  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8 opacity-0 animate-fade-in">
        <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Today's Sales"
          value="$0"
          change={0}
          trend="up"
          icon={<DollarSign className="w-6 h-6 text-primary" />}
          className="stagger-1"
        />
        <StatCard
          title="Total Orders"
          value="0"
          change={0}
          trend="up"
          icon={<ShoppingCart className="w-6 h-6 text-primary" />}
          className="stagger-2"
        />
        <StatCard
          title="Products"
          value="0"
          change={0}
          trend="up"
          icon={<Package className="w-6 h-6 text-primary" />}
          className="stagger-3"
        />
        <StatCard
          title="Customers"
          value="0"
          change={0}
          trend="up"
          icon={<Users className="w-6 h-6 text-primary" />}
          className="stagger-4"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card opacity-0 animate-slide-up stagger-1 col-span-1 md:col-span-2 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Today's Profit</p>
            <p className="text-4xl font-display font-bold text-success mt-1">$0</p>
            <p className="text-sm text-muted-foreground mt-2">
              After $0 in expenses
            </p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-success" />
          </div>
        </div>
        <div className="stat-card opacity-0 animate-slide-up stagger-2 flex flex-col justify-center items-center">
          <p className="text-sm font-medium text-muted-foreground">Active Staff</p>
          <p className="text-4xl font-display font-bold text-foreground mt-1">0</p>
          <p className="text-sm text-muted-foreground mt-2">Out of 0 total</p>
        </div>
      </div>

      {/* Charts and Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SalesChart />
        <RecentSales />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProducts />
        <LowStockAlert />
      </div>
    </MainLayout>
  );
};

export default Dashboard;
