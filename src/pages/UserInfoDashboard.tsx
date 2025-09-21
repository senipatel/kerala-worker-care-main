import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Download } from "lucide-react";
import { useRef } from "react";
import QRCode from "qrcode";

const UserInfoDashboard = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    // Use html2canvas to capture the card as an image
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(cardRef.current);
    const link = document.createElement("a");
    link.download = `${user.name}_HealthCard.png`;
    link.href = canvas.toDataURL();
    link.click();
  };
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>User Not Found</CardTitle>
            <CardDescription>
              No user information available. Please login again.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/")}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Check if doctor or worker by presence of doctorId
  const isDoctor = !!user.doctorId;

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-muted">
      <header className="bg-white/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/")}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <User className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">{isDoctor ? "Doctor Dashboard" : "User Dashboard"}</h1>
                <p className="text-xs text-muted-foreground">{isDoctor ? "Your doctor profile info" : "Your digital health card info"}</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-xl mx-auto">
          <div ref={cardRef} className="bg-white rounded-lg shadow-lg p-6 relative w-full">
            <div className="flex flex-col items-center">
              {isDoctor ? (
                <>
                  <div className="text-lg font-bold mb-2">{user.name}</div>
                  <div className="mb-1">Doctor ID: {user.doctorId}</div>
                  <div className="mb-1">License Number: {user.licenseNumber}</div>
                  <div className="mb-1">Verified: {user.verified ? "Yes" : "No"}</div>
                </>
              ) : (
                <>
                  <div className="text-lg font-bold mb-2">{user.name}</div>
                  <div className="mb-1">DOB: {user.age ? `${new Date().getFullYear() - parseInt(user.age)}-01-01` : ""}</div>
                  <div className="mb-1">User ID: {user.userId}</div>
                  <div className="mb-1">Aadhar: {user.aadhar}</div>
                </>
              )}
            </div>
            <div className="flex flex-col items-center mt-6">
              <div className="font-semibold mb-2">Scan for {isDoctor ? "Doctor Profile" : "Health Record"}</div>
              <canvas id="user-qr" width={120} height={120} style={{marginBottom:8}}></canvas>
            </div>
          </div>
          <Button className="mt-6 w-full flex items-center justify-center gap-2" onClick={async () => {
            // Generate QR code before download
            await QRCode.toCanvas(
              document.getElementById("user-qr"),
              isDoctor ? user.doctorId : (user.userId || user.aadhar || ""),
              { width: 120 }
            );
            handleDownloadCard();
          }}>
            <Download className="h-5 w-5" /> Download Card
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserInfoDashboard;
