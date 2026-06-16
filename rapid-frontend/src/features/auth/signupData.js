export const SIGNUP_PAGE = {
  badge: 'INVITE-ONLY ACCESS',
  infoTitle: 'Secure first-time login',
  infoDescription:
    'Your administrator creates the initial account shell, allowing access to be granted only through an approved invite. To activate your account, complete your profile information, create a secure password, verify your work email using the one-time password (OTP), and complete Microsoft Authenticator enrollment. This controlled activation process ensures that only authorized users can access the Rapid platform.',
  stepsTitle: 'What happens next',
  steps: [
    'Save your  details and create your secure password.',
    'Receive and enter the email OTP sent to your registered work email.',
    'Complete Microsoft Authenticator enrollment and verify the generated 6-digit code.',
    'Activate your account and securely enter your assigned workspace.',
  ],
}

export const SIGNUP_FORM = {
  label: 'ENTERPRISE SIGN UP',
  heading: 'Complete your invited-user sign up.',
  description:
    'Complete your invited-user registration using the details provided by your administrator. Only accounts created through the official RAPID admin process can be activated. After registration, your email address is verified through OTP authentication, followed by Microsoft Authenticator enrollment to establish secure platform access.',
  fields: [
    {
      id: 'fullName',
      label: 'Full name',
      placeholder: 'Enter your full name',
      description: 'Used for account identification. Associated with workspace assignment.',
      type: 'text',
    },
    {
      id: 'email',
      label: 'Mail ID',
      placeholder: 'Enter your work email',
      description: 'Administrator-approved email only. Used for OTP verification and password recovery.',
      type: 'email',
    },
    {
      id: 'password',
      label: 'Password',
      placeholder: 'Create password',
      type: 'password',
    },
    {
      id: 'confirmPassword',
      label: 'Confirm password',
      placeholder: 'Confirm password',
      type: 'password',
    },
  ],
  sendOtp: 'Send OTP',
  backToSignIn: 'Back to sign in',
}

export const OTP_SECTION = {
  title: 'Verify your email',
  description: 'Enter the 6-digit code sent to your registered work email.',
  placeholder: 'Enter OTP',
  submitLabel: 'Verify OTP',
  resendLabel: 'Resend code',
}

export const VALIDATION_MESSAGES = {
  fullNameRequired: 'Full name is required',
  emailRequired: 'Work email is required',
  emailInvalid: 'Please enter a valid email address',
  passwordRequired: 'Password is required',
  passwordMinLength: 'Password must be at least 6 characters',
  confirmPasswordRequired: 'Please confirm your password',
  passwordsMismatch: 'Passwords do not match',
  otpRequired: 'Please enter the OTP code',
  otpInvalid: 'OTP must be 6 digits',
  genericError: 'Something went wrong. Please try again.',
}

export const NAV_ACTIONS = {
  secureAccess: 'Secure access',
  backToWebsite: 'Back to website',
}
