import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center text-center px-4">
      <div className="glass-panel p-10 rounded-2xl max-w-md w-full border-white/10">
        <div className="text-6xl font-display font-bold text-primary mb-4">404</div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Sector Not Found</h2>
        <p className="text-muted-foreground mb-8 text-sm">
          The requested coordinate does not exist in the active FoodGrid directory. 
          Return to the command center to recalibrate.
        </p>
        <Button asChild className="w-full">
          <Link href="/">Return to Core</Link>
        </Button>
      </div>
    </div>
  );
}
