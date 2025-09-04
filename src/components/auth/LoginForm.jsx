/**
 * Login Form Component
 * Handles user authentication with validation.
 * This version is corrected to make the input fields interactive.
 */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Input from "../ui/Input"; // Assuming you have a reusable Input component
import Button from "../ui/Button"; // Assuming you have a reusable Button component
import Alert from "../ui/Alert";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export function LoginForm() {
  const { login, error: authError } = useAuth();
  const navigate = useNavigate();

  // --- FIX #1: Create a state to hold the form data ---
  // We need a place to store what the user is typing.
  const [formData, setFormData] = useState({ email: "", password: "" });

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // --- FIX #2: Create a function to handle input changes ---
  // This function will run every time the user types a character in an input field.
  const handleInputChange = (e) => {
    // 'e.target.name' is the name of the input ('email' or 'password')
    // 'e.target.value' is the new text the user has typed
    const { name, value } = e.target;

    // We update our formData state with the new value.
    // This will cause React to re-render the component with the updated input text.
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Pass the formData from our state to the login function
      await login(formData);
      // On successful login, navigate to the dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      // The error will be shown via the authError from the useAuth hook.
      // We don't need to do anything else here.
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {authError && <Alert variant="error">{authError}</Alert>}

      <Input
        id="email"
        name="email" // 'name' must match the key in our formData state
        type="email"
        label="Email Address *"
        placeholder="Enter your email"
        // --- FIX #3: Connect the input to the state ---
        value={formData.email} // Tell the input what its value should be
        onChange={handleInputChange} // Tell the input what to do when it changes
        required
        className="bg-gray-700 border-gray-600 text-white"
      />

      <div className="relative">
        <Input
          id="password"
          name="password" // 'name' must match the key in our formData state
          type={showPassword ? "text" : "password"}
          label="Password *"
          placeholder="Enter your password"
          // --- FIX #4: Connect the password input to the state ---
          value={formData.password} // Tell the input what its value should be
          onChange={handleInputChange} // Tell the input what to do when it changes
          required
          className="bg-gray-700 border-gray-600 text-white"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-9 text-gray-400"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      <Button
        type="submit"
        className="w-full bg-uganda-red hover:bg-red-700 text-white"
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          "Sign In"
        )}
      </Button>

      <div className="text-center">
        <p className="text-sm text-gray-400">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="text-uganda-yellow hover:underline font-medium"
          >
            Sign up for free
          </button>
        </p>
      </div>
    </form>
  );
}
