// name validation
export const validateName = (name) => {
  const nameRegex = /^[A-Za-z\s]{3,30}$/;

  return nameRegex.test(name);
};

// email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  return emailRegex.test(email);
};

// password validation
export const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d#$%&*?]{8,}$/;

  return passwordRegex.test(password);
};
