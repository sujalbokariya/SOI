// Email validation utility
export const validateEmail = (email: string): { isValid: boolean; message: string } => {
  if (!email.trim()) {
    return { isValid: false, message: 'Email is required' };
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }

  // Additional checks for common email issues
  if (email.includes('..')) {
    return { isValid: false, message: 'Email cannot contain consecutive dots' };
  }

  if (email.startsWith('.') || email.endsWith('.')) {
    return { isValid: false, message: 'Email cannot start or end with a dot' };
  }

  return { isValid: true, message: '' };
};

// Phone validation utility
export const validatePhone = (phone: string): { isValid: boolean; message: string } => {
  if (!phone.trim()) {
    return { isValid: true, message: '' }; // Phone is optional
  }

  // Remove all non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, '');

  // Check for minimum length (10 digits for Indian numbers)
  if (cleanPhone.length < 10) {
    return { isValid: false, message: 'Phone number must be at least 10 digits' };
  }

  // Check for maximum length (15 digits as per international standard)
  if (cleanPhone.length > 15) {
    return { isValid: false, message: 'Phone number cannot exceed 15 digits' };
  }

  // Indian phone number patterns
  const indianMobileRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
  const internationalRegex = /^(\+\d{1,3})?[1-9]\d{6,14}$/;

  if (!indianMobileRegex.test(phone.replace(/\s|-/g, '')) && !internationalRegex.test(phone.replace(/\s|-/g, ''))) {
    return { isValid: false, message: 'Please enter a valid phone number' };
  }

  return { isValid: true, message: '' };
};

// Format phone number for display
export const formatPhoneNumber = (phone: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  
  if (cleanPhone.length === 10) {
    return cleanPhone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  } else if (cleanPhone.length === 11 && cleanPhone.startsWith('91')) {
    return cleanPhone.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, '+$1 $2-$3-$4');
  } else if (cleanPhone.length === 12 && cleanPhone.startsWith('91')) {
    return cleanPhone.replace(/(\d{2})(\d{4})(\d{3})(\d{3})/, '+$1 $2-$3-$4');
  }
  
  return phone;
};

// General form validation
export const validateForm = (formData: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  // Name validation
  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  } else if (formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (formData.name.trim().length > 50) {
    errors.name = 'Name cannot exceed 50 characters';
  }

  // Email validation
  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.message;
  }

  // Phone validation
  const phoneValidation = validatePhone(formData.phone);
  if (!phoneValidation.isValid) {
    errors.phone = phoneValidation.message;
  }

  // Subject validation
  if (!formData.subject.trim()) {
    errors.subject = 'Subject is required';
  } else if (formData.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters';
  } else if (formData.subject.trim().length > 100) {
    errors.subject = 'Subject cannot exceed 100 characters';
  }

  // Message validation
  if (!formData.message.trim()) {
    errors.message = 'Message is required';
  } else if (formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  } else if (formData.message.trim().length > 1000) {
    errors.message = 'Message cannot exceed 1000 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};