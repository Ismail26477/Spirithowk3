import MobileLayout from "@/components/layout/MobileLayout";
import HeroSlider from "@/components/home/HeroSlider";
import CategoryCircles from "@/components/home/CategoryCircles";
import FlashSale from "@/components/home/FlashSale";
import NewArrivals from "@/components/home/NewArrivals";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TrendingProducts from "@/components/home/TrendingProducts";
import RecentlyViewed from "@/components/home/RecentlyViewed";
import MembershipBar from "@/components/home/MembershipBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import PromoPopup from "@/components/PromoPopup";

const Index = () => {
  return (
    <MobileLayout>
      <HeroSlider />
      <CategoryCircles />
      <FlashSale />
      <NewArrivals />
      <FeaturedProducts />
      <TrendingProducts />
      <RecentlyViewed />
      <MembershipBar />
      <WhatsAppButton />
      <PromoPopup />
    </MobileLayout>
  );
};

export default Index;
