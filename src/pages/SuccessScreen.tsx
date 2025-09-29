import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Home, FileText, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SuccessScreen = () => {
  const navigate = useNavigate();

  const handleNewRegistration = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-success text-white p-4 rounded-lg mb-6 text-center">
        <h1 className="text-xl font-bold">Registration Complete</h1>
        <p className="text-sm opacity-90">Animal successfully registered</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        <Card className="w-full text-center">
          <CardContent className="p-8">
            {/* Success Icon */}
            <div className="mb-6">
              <div className="w-24 h-24 bg-gradient-success rounded-full flex items-center justify-center mx-auto shadow-2xl animate-pulse">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
            </div>

            {/* Success Message */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                Registration Saved Successfully!
              </h2>
              
              <p className="text-muted-foreground">
                The animal has been registered in the government database with AI-identified breed information.
              </p>

              {/* Registration Details */}
              <div className="bg-success/10 border border-success/20 rounded-lg p-4 text-left">
                <h3 className="font-semibold text-sm mb-3 text-center">Registration Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Registration ID:</span>
                    <span className="font-mono font-semibold">BPA-2024-001234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Identified Breed:</span>
                    <span className="font-semibold text-primary">Gir</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Confidence:</span>
                    <span className="font-semibold text-success">92%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date & Time:</span>
                    <span className="font-semibold">{new Date().toLocaleDateString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="w-full space-y-4 mt-6">
          <Button
            onClick={handleNewRegistration}
            size="lg"
            className="w-full h-12 text-base font-semibold bg-gradient-primary hover:bg-primary-hover transition-all duration-300"
          >
            <Home className="mr-2 h-5 w-5" />
            New Registration
          </Button>

          {/* Additional Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-10 text-sm"
              onClick={() => {}} // Placeholder for future functionality
            >
              <FileText className="mr-2 h-4 w-4" />
              View Report
            </Button>
            
            <Button
              variant="outline"
              className="h-10 text-sm"
              onClick={() => {}} // Placeholder for future functionality
            >
              <Users className="mr-2 h-4 w-4" />
              View All
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground mt-8">
          <p>Government of India • Digital India Initiative</p>
          <p className="mt-1">Powered by AI Technology</p>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;