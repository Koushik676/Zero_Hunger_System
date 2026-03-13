import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import Satellite from "@/pages/Satellite";
import Hunger from "@/pages/Hunger";
import Marketplace from "@/pages/Marketplace";
import Passport from "@/pages/Passport";
import Traffic from "@/pages/Traffic";
import Kiosks from "@/pages/Kiosks";
import Twin from "@/pages/Twin";
import Disaster from "@/pages/Disaster";
import Climate from "@/pages/Climate";
import Hubs from "@/pages/Hubs";
import Negotiation from "@/pages/Negotiation";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/satellite" component={Satellite} />
      <Route path="/hunger" component={Hunger} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/passport" component={Passport} />
      <Route path="/traffic" component={Traffic} />
      <Route path="/kiosks" component={Kiosks} />
      <Route path="/twin" component={Twin} />
      <Route path="/disaster" component={Disaster} />
      <Route path="/climate" component={Climate} />
      <Route path="/hubs" component={Hubs} />
      <Route path="/negotiation" component={Negotiation} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
