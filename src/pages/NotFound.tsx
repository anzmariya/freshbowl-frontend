import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        <h1 className="mb-4 text-6xl font-bold text-primary">404</h1>
        <h2 className="mb-4 text-2xl font-semibold text-foreground">Oops! Page not found</h2>
        <p className="mb-8 text-muted-foreground">
          The page you're looking for doesn't exist. How about ordering some fresh salads instead?
        </p>
        <div className="space-y-4">
          <a 
            href="/" 
            className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full font-semibold transition-colors duration-200"
          >
            Return to Home
          </a>
          <p className="text-sm text-muted-foreground">
            or contact us at{' '}
            <a href="mailto:hello@freshbowldubai.com" className="text-primary hover:underline">
              hello@freshbowldubai.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
