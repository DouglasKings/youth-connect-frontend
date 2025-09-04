/**
 * Signup Form Component with Ugandan Theme
 * Handles new user registration with validation
 * Features Uganda flag colors and local design elements
 */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { validateSignupForm } from "../../utils/validationSchemas";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { Loader2 } from "lucide-react";

export function SignupForm() {
  const { signup, error: authError } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateSignupForm(formData);
    setFormErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);
      try {
        await signup({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        });
        navigate("/dashboard");
      } catch (err) {
        console.error("Signup failed:", err);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {authError && <Alert variant="error">{authError}</Alert>}

      {/* Name Inputs with Ugandan theme */}
      <div className="grid grid-cols-2 gap-4">
        <Input
          name="firstName"
          label="First Name"
          value={formData.firstName}
          onChange={handleInputChange}
          error={formErrors.firstName}
          required
          className="border-uganda-yellow focus:ring-uganda-red"
        />
        <Input
          name="lastName"
          label="Last Name"
          value={formData.lastName}
          onChange={handleInputChange}
          error={formErrors.lastName}
          required
          className="border-uganda-yellow focus:ring-uganda-red"
        />
      </div>

      {/* Email Input with Ugandan theme */}
      <Input
        type="email"
        name="email"
        label="Email Address"
        value={formData.email}
        onChange={handleInputChange}
        error={formErrors.email}
        required
        className="border-uganda-yellow focus:ring-uganda-red"
      />

      {/* Password Inputs with Ugandan theme */}
      <Input
        type="password"
        name="password"
        label="Password"
        value={formData.password}
        onChange={handleInputChange}
        error={formErrors.password}
        required
        className="border-uganda-yellow focus:ring-uganda-red"
      />
      <Input
        type="password"
        name="confirmPassword"
        label="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleInputChange}
        error={formErrors.confirmPassword}
        required
        className="border-uganda-yellow focus:ring-uganda-red"
      />

      {/* Submit Button with Ugandan colors */}
      <Button
        type="submit"
        className="w-full bg-uganda-red hover:bg-uganda-red-dark text-white"
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          "Create Account"
        )}
      </Button>
    </form>
  );
}
