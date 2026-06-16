export const RESOURCES_HERO = {
  title: 'Resources to help you use RAPID effectively',
  description:
    'Access product guidance, onboarding materials, support references, and platform documentation designed to help leadership teams and administrators work confidently inside RAPID.',
  subtext:
    'These resources support first login through advanced admin operations.',
}

export const TRAINING_SUPPORT = [
  {
    title: 'Training and adoption support',
    description:
      'RAPID resources support rollout across teams with internal checklists, onboarding templates, admin training references, and adoption best practices.',
    icon: 'graduation',
  },
  {
    title: 'Everything needed to work confidently in RAPID',
    description:
      'From first login to admin operations, each resource is structured to keep teams productive and protected.',
    buttons: ['Open sign-in page', 'Contact support'],
  },
]

export const FAQ_DATA = [
  {
    question: 'How do I sign in for the first time?',
    answer:
      'Your administrator will send an invite link to your registered email. Click the link, set up your password, complete email OTP verification, and enrol Microsoft Authenticator for TOTP. Once enrolled, you can access your assigned workspace.',
  },
  {
    question: 'What happens if I lose my authenticator device?',
    answer:
      'Contact your workspace administrator to reset your Microsoft TOTP enrolment. After reset, you will receive a new setup link via email to reconfigure the authenticator app on your new device.',
  },
  {
    question: 'Can users reset their own MFA?',
    answer:
      'MFA reset is restricted to workspace administrators for security reasons. Users who need a reset should reach out to their admin. The admin can revoke the existing TOTP enrolment and issue a new setup request.',
  },
  {
    question: 'Where can I get login credentials?',
    answer:
      'Login credentials are provisioned during the invite-only onboarding process. Your administrator creates your account and sends the activation email. If you have not received your credentials, check your spam folder or contact your admin.',
  },
]

export const DOWNLOADABLE_GUIDES = {
  heading: 'Downloadable guides',
  items: [
    'RAPID product guide',
    'Admin operations manual',
    'MFA setup handbook',
    'User access policy guide',
    'Email OTP and password recovery reference sheet',
  ],
}

export const USER_ROLE_GUIDES = {
  heading: 'Guidance for every user role',
  cards: [
    {
      title: 'Executive user guide',
      icon: 'executive',
      bullets: [
        'Access executive dashboards',
        'Review revenue performance',
        'Compare budget vs actuals',
        'Track forecast accuracy',
      ],
    },
    {
      title: 'Admin user guide',
      icon: 'admin',
      bullets: [
        'Manage user lifecycle',
        'Configure role-based access',
        'Oversee authentication policies',
        'Monitor platform governance',
      ],
    },
    {
      title: 'General user guide',
      icon: 'general',
      bullets: [
        'Navigate workspace dashboard',
        'View assigned reports',
        'Update profile and preferences',
        'Use MFA and account recovery',
      ],
    },
  ],
}

export const COVERAGE_DATA = {
  heading: 'What RAPID covers',
  items: [
    'Role-based revenue dashboards',
    'Budget vs actual comparison analytics',
    'Executive scorecards with forecast tracking',
    'Multi-workspace access control',
    'Secure authentication and MFA enrolment',
    'Admin-managed user lifecycle and governance',
  ],
}

export const RESOURCE_SOLUTION_AREAS = {
  heading: 'Solution areas',
  areas: [
    {
      title: 'Executive leadership review',
      description:
        'Dedicated workspaces where executives can monitor revenue performance, review budget health, and track forecast accuracy through interactive dashboards designed for strategic oversight.',
    },
    {
      title: 'Financial performance monitoring',
      description:
        'Finance teams gain real-time access to budget comparisons, actual-versus-forecast reports, and operational metrics that support data-driven planning and review cycles.',
    },
    {
      title: 'Admin-controlled secure access',
      description:
        'Administrators maintain full control over user onboarding, role assignments, authentication policies, and workspace access, ensuring platform security and governance.',
    },
  ],
}

export const RESOURCE_DEPLOYMENT_SCOPE = {
  heading: 'Deployment Scope',
  description:
    'RAPID is deployed as a secure, cloud-based revenue intelligence platform designed for enterprise leadership teams. It integrates with existing identity providers, supports role-based workspace isolation, and provides structured analytics without replacing underlying ERP, CRM, or billing systems. The platform focuses on governance, visualization, and access control rather than transactional processing.',
}

export const RESOURCE_FUNCTIONAL_BOUNDARIES = {
  heading: 'Functional Scope Boundaries',
  included: {
    title: 'Included In Scope',
    items: [
      'Revenue analysis dashboards',
      'Secure login and authentication',
      'MFA-enabled access',
      'Role-based workspaces',
      'Comparison analytics',
      'Admin user management',
    ],
  },
  excluded: {
    title: 'Outside Current Scope',
    items: [
      'ERP transaction processing',
      'Billing execution systems',
      'Payroll modules',
      'CRM pipeline management',
      'External customer-facing portals',
    ],
  },
}
