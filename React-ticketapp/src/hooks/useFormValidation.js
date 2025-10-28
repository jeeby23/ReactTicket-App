import { useState } from "react";

export function useFormValidation(initialFields = []) {
  const [errors, setErrors] = useState({});

  const validateRequired = (fields) => {
    const newErrors = {};
    let valid = true;

    for (const field of initialFields) {
      if (!fields[field] || !fields[field].trim()) {
        newErrors[field] =
          field.charAt(0).toUpperCase() + field.slice(1) + " is required";
        valid = false;
      }
    }

    setErrors(newErrors);
    return valid;
  };

  return {
    errors,
    validateRequired,
  };
}