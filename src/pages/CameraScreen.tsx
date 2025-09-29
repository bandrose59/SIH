import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { X, Circle } from "lucide-react";
import cowOutline from "@/assets/cow-outline.png";

const CameraScreen = () => {
  const navigate = useNavigate();

  const handleShutterClick = () => {
    navigate("/analysis");
  };

  const handleBackClick = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-hidden">
      {/* Camera Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBackClick}
            className="text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </Button>
          <h1 className="text-white font-semibold">AI Camera</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Camera View Simulation */}
      <div className="flex-1 relative bg-gradient-to-b from-green-800 via-green-600 to-green-400 overflow-hidden">
        {/* Simulated rural field background */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-b from-blue-200 via-green-300 to-green-600 opacity-80" />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-green-800 to-green-600" />
          
          {/* Ground texture */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-green-900 to-transparent opacity-60" />
        </div>

        {/* Cow Outline Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <img 
              src={cowOutline} 
              alt="Cow outline guide"
              className="w-80 h-60 opacity-70 filter brightness-200"
            />
            <div className="absolute inset-0 border-2 border-dashed border-white/80 rounded-lg flex items-center justify-center">
              <p className="text-white text-sm font-medium bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                Position animal within guide
              </p>
            </div>
          </div>
        </div>

        {/* Grid lines for better framing */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="border border-white/20" />
            ))}
          </div>
        </div>
      </div>

      {/* Camera Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/40 backdrop-blur-sm">
        <div className="flex items-center justify-center py-6">
          <Button
            onClick={handleShutterClick}
            size="icon"
            className="w-20 h-20 rounded-full bg-white hover:bg-gray-100 shadow-2xl ring-4 ring-white/30 transition-all duration-200 hover:scale-105"
          >
            <Circle className="h-16 w-16 text-gray-800 fill-current" />
          </Button>
        </div>
        
        <div className="text-center pb-4">
          <p className="text-white text-sm">Tap to capture image</p>
        </div>
      </div>
    </div>
  );
};

export default CameraScreen;