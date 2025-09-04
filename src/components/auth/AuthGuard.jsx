import { useLocation, Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"; // Assuming useAuth is created

/**
 * AuthGuard Component
 * A wrapper to protect routes that require authentication.
 *
 * - If the user is authenticated, it renders the `children` components.
 * - If the user is not authenticated, it redirects them to the /login page.
 * - It shows a loading state while authentication status is being checked.
 */
const AuthGuard = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Show a loading indicator while checking auth status
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        {/* You can replace this with a branded loading spinner component */}
        <p>Loading...</p>
      </div>
    );
  }

  // If authenticated, render the protected component
  if (isAuthenticated) {
    return children;
  }

  // If not authenticated, redirect to login, saving the intended destination
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default AuthGuard;
