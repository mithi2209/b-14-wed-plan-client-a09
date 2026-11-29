


export const passwordRules = [
  {
    label: "At least 6 characters",
    test: (password: string) => password.length >= 6,
  },
  {
    label: "One uppercase letter",
    test: (password: string) => /[A-Z]/.test(password),
  },
  {
    label: "One lowercase letter",
    test: (password: string) => /[a-z]/.test(password),
  },
];

export const validatePassword = (password: string) => {
    
  return passwordRules.every((rule) => rule.test(password));
};
