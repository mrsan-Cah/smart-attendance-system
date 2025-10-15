// utils/validators.ts

/**
 * Validate roll number format (e.g., 22691)
 */
export const validateRollNo = (rollNo: string): boolean => {
  const regex = /^[0-9]{5,10}$/; // 5-10 digit number
  return regex.test(rollNo);
};

/**
 * Validate DOB format (yyyy-mm-dd)
 */
export const validateDOB = (dob: string): boolean => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  return regex.test(dob);
};

/**
 * Validate password (min 6 chars)
 */
export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

/**
 * Validate non-empty string
 */
export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};
