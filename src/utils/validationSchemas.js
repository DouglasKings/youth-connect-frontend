 /**
 * Validation Schemas
 * This file contains simple validation functions for various forms in the application.
 * Each function takes form values and returns an object of errors.
 */

/**
 * Validates the login form data.
 * @param {object} values - The form values { email, password }.
 * @returns {object} An object containing error messages, if any.
 */
export const validateLoginForm = (values) => {
  const errors = {};
  if (!values.email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!values.password) {
    errors.password = "Password is required";
  }
  return errors;
};

/**
 * Validates the signup form data.
 * @param {object} values - The form values.
 * @returns {object} An object containing error messages, if any.
 */
export const validateSignupForm = (values) => {
  const errors = {};
  if (!values.firstName) errors.firstName = "First name is required";
  if (!values.lastName) errors.lastName = "Last name is required";

  // Re-use email validation logic
  const emailErrors = validateLoginForm({ email: values.email });
  if (emailErrors.email) errors.email = emailErrors.email;

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters long";
  }
  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
};

/**
 * Validates the user profile update form.
 * @param {object} values - The form values.
 * @returns {object} An object containing error messages, if any.
 */
export const validateProfileForm = (values) => {
  const errors = {};
  if (!values.firstName) errors.firstName = "First name is required";
  if (!values.lastName) errors.lastName = "Last name is required";
  if (values.bio && values.bio.length > 500) {
    errors.bio = "Bio must be less than 500 characters";
  }
  return errors;
};
