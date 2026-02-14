import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 dreamy-gradient">
      <Card className="w-full max-w-md mx-4 bg-white/80 backdrop-blur-md border-rose-100 shadow-xl">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-rose-500" />
            <h1 className="text-2xl font-bold font-serif text-gray-900">Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600 mb-6 font-sans">
            Even love loses its way sometimes. Let's get you back to the heart of things.
          </p>

          <Link href="/">
            <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-serif">
              Return Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
