export const validateEmail = (value: string): string | null => {
  const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const regex = new RegExp(pattern);

  if (value.length === 0) {
    return 'Email cannot be empty';
  } else if (!regex.test(value)) {
    return 'Email format is invalid';
  }
  return null;
};

export const validatePassword = (value: string): string | null => {
  if (value.length === 0) {
    return 'Password cannot be empty';
  } else if (value.length < 8) {
    return 'Password must be longer than 8 characters';
  }
  return null;
};

export const validateName = (value: string): string | null => {
  if (value.length < 3) {
    return 'Please enter a valid name!';
  }
  return null;
};
