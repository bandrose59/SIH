import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Loader2, Zap } from "lucide-react";
import girCow from "@/assets/gir-cow.jpg";

const AnalysisScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-navigate to results after 2 seconds
    const timer = setTimeout(() => {
      navigate("/results");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-4 rounded-lg mb-6 text-center">
        <h1 className="text-xl font-bold">AI Analysis</h1>
        <p className="text-sm opacity-90">Processing captured image</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        <Card className="w-full p-6 text-center">
          {/* Captured Image */}
          <div className="relative mb-6">
            <img 
              src={girCow} 
              alt="Captured cow"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
            {/* Analysis Overlay */}
            <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-xl">
                <Loader2 className="h-12 w-12 text-primary animate-spin" />
              </div>
            </div>
          </div>

          {/* Loading Animation */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Zap className="h-5 w-5 text-warning animate-pulse" />
              <h2 className="text-xl font-bold text-foreground">
                Analyzing Image...
              </h2>
            </div>
            
            <p className="text-muted-foreground">
              Please wait while our AI identifies the breed
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div className="h-full bg-gradient-primary animate-pulse bg-opacity-80 rounded-full w-full transition-all duration-1000" />
            </div>

            {/* Processing Steps */}
            <div className="text-left space-y-2 text-sm text-muted-foreground mt-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>Image captured successfully</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
                <span>Processing image features</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span>Identifying breed characteristics</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalysisScreen;