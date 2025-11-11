import { Link } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="text-center">
          <div className="text-8xl font-bold text-primary/20 mb-4">404</div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Page Not Found
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md">
            Sorry, we couldn't find the page you're looking for. Let's get you
            back on track.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            <Home className="w-5 h-5" />
            <span>Back to Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
