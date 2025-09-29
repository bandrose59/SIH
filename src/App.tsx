import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegistrationScreen from "./pages/RegistrationScreen";
import CameraScreen from "./pages/CameraScreen";
import AnalysisScreen from "./pages/AnalysisScreen";
import ResultsScreen from "./pages/ResultsScreen";
import SuccessScreen from "./pages/SuccessScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RegistrationScreen />} />
          <Route path="/camera" element={<CameraScreen />} />
          <Route path="/analysis" element={<AnalysisScreen />} />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/success" element={<SuccessScreen />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
