import MobileLayout from "@/components/layout/MobileLayout";
import { User, ShoppingBag, Heart, Settings, LogOut, ChevronRight } from "lucide-react";

const items = [
  { icon: User, label: "My Profile", desc: "Personal information" },
  { icon: ShoppingBag, label: "My Orders", desc: "Track your orders" },
  { icon: Heart, label: "Wishlist", desc: "Your saved items", to: "/wishlist" },
  { icon: Settings, label: "Settings", desc: "App preferences" },
];

const AccountPage = () => {
  return (
    <MobileLayout>
      <div className="px-4 py-4">
        {/* Avatar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
            <User className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-street text-lg text-foreground">Guest User</h1>
            <p className="text-xs text-muted-foreground">Welcome to Spirithowk</p>
          </div>
        </div>

        {/* Menu items */}
        <div className="space-y-1">
          {items.map(({ icon: Icon, label, desc }) => (
            <button key={label} className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted text-left">
              <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
                <Icon className="w-4 h-4 text-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-[11px] text-muted-foreground">{desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        <button className="flex items-center gap-2 mt-6 text-destructive text-sm px-3">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </MobileLayout>
  );
};

export default AccountPage;
