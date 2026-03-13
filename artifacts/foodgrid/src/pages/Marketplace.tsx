import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { useGetMarketplaceListings, usePurchaseMarketplaceListing } from '@workspace/api-client-react';
import { ShoppingCart, Timer, Tag, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

function CountdownTimer({ expiryStr }: { expiryStr: string }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const expiry = new Date(expiryStr).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft('Expired');
        clearInterval(timer);
      } else {
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${h}h ${m}m`);
        setIsUrgent(h < 2);
      }
    }, 60000);
    // Init immediately
    const expiry = new Date(expiryStr).getTime();
    const h = Math.floor((expiry - new Date().getTime()) / (1000 * 60 * 60));
    const m = Math.floor(((expiry - new Date().getTime()) % (1000 * 60 * 60)) / (1000 * 60));
    setTimeLeft(`${h}h ${m}m`);
    setIsUrgent(h < 2);

    return () => clearInterval(timer);
  }, [expiryStr]);

  return (
    <div className={`flex items-center gap-1.5 text-sm font-medium px-2 py-1 rounded-md ${isUrgent ? 'bg-destructive/20 text-destructive' : 'bg-white/10 text-muted-foreground'}`}>
      <Timer className="w-3.5 h-3.5" />
      {timeLeft}
    </div>
  );
}

export default function Marketplace() {
  const { data: listings } = useGetMarketplaceListings();
  const purchaseMutation = usePurchaseMarketplaceListing();
  const { toast } = useToast();

  const mockListings = [
    { id: '1', foodItem: 'Organic Tomatoes', vendorName: 'Green Valley Farm', vendorType: 'farm', quantity: 50, unit: 'kg', originalPrice: 150, discountedPrice: 30, discountPercent: 80, expiryTime: new Date(Date.now() + 1.5 * 3600000).toISOString(), pickupLocation: 'Hub Beta', status: 'available' },
    { id: '2', foodItem: 'Assorted Bread', vendorName: 'City Bakery', vendorType: 'restaurant', quantity: 20, unit: 'loaves', originalPrice: 80, discountedPrice: 40, discountPercent: 50, expiryTime: new Date(Date.now() + 5 * 3600000).toISOString(), pickupLocation: 'Downtown Store', status: 'available' }
  ];

  const items = listings || mockListings;

  const handlePurchase = (id: string) => {
    purchaseMutation.mutate({ id, data: { quantity: 1, buyerName: 'Current User', contactInfo: 'user@foodgrid.ai' } }, {
      onSuccess: () => {
        toast({ title: "Purchase Confirmed", description: "Your pickup code has been generated.", variant: "default" });
      }
    });
  };

  return (
    <AppLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
            <ShoppingCart className="text-primary w-8 h-8" />
            Surplus Rescue Market
          </h1>
          <p className="text-muted-foreground">Dynamic algorithmic pricing rescues food before expiration.</p>
        </div>
        <Button>Post Surplus</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item: any, i: number) => (
          <GlassCard key={item.id} delay={i * 0.1} glowColor="none" className="flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 capitalize">
                {item.vendorType}
              </Badge>
              <CountdownTimer expiryStr={item.expiryTime} />
            </div>

            <h3 className="text-xl font-display font-bold mb-1">{item.foodItem}</h3>
            <p className="text-sm text-muted-foreground mb-4">{item.vendorName}</p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <MapPin className="w-4 h-4" />
              {item.pickupLocation}
            </div>

            <div className="mt-auto border-t border-white/10 pt-4 flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl font-bold text-accent">${item.discountedPrice}</span>
                  <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-0.5 rounded inline-flex">
                  <Tag className="w-3 h-3" />
                  {item.discountPercent}% OFF (Algorithmic)
                </div>
              </div>
              
              <Button 
                onClick={() => handlePurchase(item.id)}
                disabled={purchaseMutation.isPending || item.status !== 'available'}
              >
                Claim {item.quantity}{item.unit}
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppLayout>
  );
}
