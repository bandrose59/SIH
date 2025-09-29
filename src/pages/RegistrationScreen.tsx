import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera } from "lucide-react";

const RegistrationScreen = () => {
  const navigate = useNavigate();
  const [farmerName, setFarmerName] = useState("");
  const [animalTagId, setAnimalTagId] = useState("");

  const handleIdentifyClick = () => {
    navigate("/camera");
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      {/* Government Header */}
      <div className="bg-gradient-primary text-white p-4 rounded-lg mb-6 text-center">
        <h1 className="text-xl font-bold">भारत पशुधन ऐप</h1>
        <p className="text-sm opacity-90">Bharat Pashudhan App</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        <Card className="mb-6">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-bold text-foreground">
              New Animal Registration
            </CardTitle>
            <p className="text-muted-foreground text-sm">
              Enter farmer details and identify animal breed
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Form Fields */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="farmer-name" className="text-sm font-medium">
                  Farmer Name
                </Label>
                <Input
                  id="farmer-name"
                  type="text"
                  placeholder="Enter farmer's full name"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="animal-tag" className="text-sm font-medium">
                  Animal Tag ID
                </Label>
                <Input
                  id="animal-tag"
                  type="text"
                  placeholder="Enter animal tag ID"
                  value={animalTagId}
                  onChange={(e) => setAnimalTagId(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
            </div>

            {/* AI Camera Button */}
            <Button
              onClick={handleIdentifyClick}
              size="lg"
              className="w-full h-14 text-lg font-semibold bg-gradient-primary hover:bg-primary-hover transition-all duration-300 shadow-lg"
            >
              <Camera className="mr-3 h-6 w-6" />
              Identify with AI Camera
            </Button>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground mt-auto">
          <p>Government of India • Ministry of Animal Husbandry</p>
          <p className="mt-1">Version 1.0</p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationScreen;