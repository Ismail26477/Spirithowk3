import { useState, useEffect } from "react";
import { X } from "lucide-react";

const PromoPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("spirithowk_promo_seen");
    if (!seen) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setShow(false);
    localStorage.setItem("spirithowk_promo_seen", "true");
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-6">
      <div className="relative bg-card rounded-lg p-6 max-w-sm w-full text-center shadow-2xl">
        <button onClick={close} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground" aria-label="Close">
          <X className="w-5 h-5" />
        </button>
        <div className="text-3xl mb-2">🎉</div>
        <h2 className="font-street text-xl text-primary mb-1">Welcome to Spirithowk!</h2>
        <p className="text-sm text-muted-foreground mb-3">Get 25% off on your first order</p>
        <div className="bg-muted rounded p-3 mb-3">
          <p className="text-xs text-muted-foreground">Use code</p>
          <p className="font-street text-xl text-primary tracking-wider">SPIRIT25</p>
        </div>
        <button onClick={close} className="w-full bg-primary text-primary-foreground py-2.5 rounded text-sm font-medium">
          Start Shopping
        </button>
      </div>
    </div>
  );
};

export default PromoPopup;
