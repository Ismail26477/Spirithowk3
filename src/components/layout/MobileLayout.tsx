import Header from "./Header";
import BottomNav from "./BottomNav";

const MobileLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="max-w-[480px] mx-auto min-h-screen bg-background relative">
      <Header />
      <main className="pb-16">{children}</main>
      <BottomNav />
    </div>
  );
};

export default MobileLayout;
