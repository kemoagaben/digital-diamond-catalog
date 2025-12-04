import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import IntroPage from "@/pages/IntroPage";
import PortalPage from "@/pages/PortalPage";
import SetPage from "@/pages/SetPage";
import CustomizationStudio from "@/pages/CustomizationStudio";
import QuantumAvatar from "@/components/QuantumAvatar";

function Router() {
  return (
    <Switch>
      <Route path="/" component={IntroPage} />
      <Route path="/portal" component={PortalPage} />
      <Route path="/set/:id" component={SetPage} />
      <Route path="/customization" component={CustomizationStudio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <QuantumAvatar />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
