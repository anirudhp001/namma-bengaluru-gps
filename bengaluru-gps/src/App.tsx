import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sidebar } from "@/components/layout/sidebar";
import { GridBackground, ParticleCanvas } from "@/components/ui/animated-bg";
import MapPage from "@/pages/map-page";
import PopularRoutes from "@/pages/popular-routes";
import About from "@/pages/about";
import NotFound from "@/pages/not-found";
import { AuthProvider } from "@/context/AuthContext";

const queryClient = new QueryClient();

const pageVariants = {
  initial: { opacity: 0, x: 20, filter: "blur(4px)" },
  enter:   { opacity: 1, x: 0,  filter: "blur(0px)", transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, x: -20, filter: "blur(4px)", transition: { duration: 0.2, ease: "easeIn" } },
};

function AnimatedRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <motion.div
      key={typeof Component}
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="h-full w-full"
    >
      <Component />
    </motion.div>
  );
}

function AnimatedRouter() {
  const [location] = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Switch key={location} location={location}>
        <Route path="/" component={() => <AnimatedRoute component={MapPage} />} />
        <Route path="/popular" component={() => <AnimatedRoute component={PopularRoutes} />} />
        <Route path="/about" component={() => <AnimatedRoute component={About} />} />
        <Route component={() => <AnimatedRoute component={NotFound} />} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <GridBackground />
            <ParticleCanvas />
            <div className="relative z-10 flex h-screen w-screen overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-hidden relative">
                <AnimatedRouter />
              </main>
            </div>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
