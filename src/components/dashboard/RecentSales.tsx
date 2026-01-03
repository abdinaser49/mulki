import { cn } from "@/lib/utils";

const recentSales: { id: number; customer: string; items: number; total: string; time: string }[] = [];

export function RecentSales() {
  return (
    <div className="stat-card opacity-0 animate-slide-up stagger-3">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">Recent Sales</h3>
      <div className="space-y-4">
        {recentSales.map((sale, index) => (
          <div
            key={sale.id}
            className={cn(
              "flex items-center justify-between py-3 border-b border-border/50 last:border-0",
              "opacity-0 animate-fade-in"
            )}
            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-sm font-semibold text-secondary-foreground">
                  {sale.customer.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{sale.customer}</p>
                <p className="text-xs text-muted-foreground">{sale.items} items</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">{sale.total}</p>
              <p className="text-xs text-muted-foreground">{sale.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
