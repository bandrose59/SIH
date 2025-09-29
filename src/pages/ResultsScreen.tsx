import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Edit3, Award, TrendingUp } from "lucide-react";
import girCow from "@/assets/gir-cow.jpg";

const ResultsScreen = () => {
  const navigate = useNavigate();

  const handleConfirmSave = () => {
    navigate("/success");
  };

  const handleCorrectBreed = () => {
    // In a real app, this would open a breed selection screen
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-4 rounded-lg mb-6 text-center">
        <h1 className="text-xl font-bold">AI Analysis Complete</h1>
        <p className="text-sm opacity-90">Breed identification results</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        <Card className="mb-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold text-center flex items-center justify-center gap-2">
              <Award className="h-5 w-5 text-warning" />
              Analysis Results
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Captured Image */}
            <div className="relative">
              <img 
                src={girCow} 
                alt="Analyzed cow"
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
              <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
                <CheckCircle className="h-3 w-3 mr-1" />
                Analyzed
              </Badge>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {/* Breed Result */}
              <div className="bg-gov-orange-light rounded-lg p-4 border border-gov-orange/20">
                <div className="text-center">
                  <p className="text-sm font-medium text-gov-gray-dark mb-1">
                    Predicted Breed:
                  </p>
                  <h2 className="text-3xl font-bold text-primary">
                    Gir
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Indian dairy cattle breed
                  </p>
                </div>
              </div>

              {/* Confidence Score */}
              <div className="bg-card border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    Confidence Score:
                  </span>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span className="text-2xl font-bold text-success">92%</span>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="h-full bg-gradient-success rounded-full transition-all duration-1000"
                    style={{ width: '92%' }}
                  />
                </div>
                
                <p className="text-xs text-muted-foreground mt-2">
                  High confidence - breed identification is reliable
                </p>
              </div>

              {/* Breed Info */}
              <div className="bg-muted/50 rounded-lg p-3">
                <h3 className="font-semibold text-sm mb-2">Breed Characteristics:</h3>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Origin: Gujarat, India</li>
                  <li>• Known for high milk production</li>
                  <li>• Hardy and disease resistant</li>
                  <li>• Distinctive white/cream coloring</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleConfirmSave}
            size="lg"
            className="w-full h-12 text-base font-semibold bg-gradient-success hover:opacity-90 transition-all duration-300"
          >
            <CheckCircle className="mr-2 h-5 w-5" />
            Confirm & Save
          </Button>
          
          <Button
            onClick={handleCorrectBreed}
            variant="outline"
            size="lg"
            className="w-full h-12 text-base font-medium border-2 hover:bg-muted"
          >
            <Edit3 className="mr-2 h-4 w-4" />
            Correct Breed
          </Button>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-center text-muted-foreground mt-4">
          Registration will be saved to government database
        </p>
      </div>
    </div>
  );
};

export default ResultsScreen;