export const COMPLAINT_TYPES = {
  live_demo: 'Live Demo Request',
  billing_issue: 'Billing Issue',
  technical_issue: 'Technical Issue',
  feedback: 'Feedback'
};

export const COMPLAINT_STATUSES = {
  raised: 'Raised',
  in_progress: 'In Progress',
  waiting_on_user: 'Waiting on User',
  resolved: 'Resolved',
  closed: 'Closed'
};

export const STATUS_COLORS = {
  raised: 'bg-yellow-100 text-yellow-800',
  in_progress: 'bg-blue-100 text-blue-800',
  waiting_on_user: 'bg-orange-100 text-orange-800',
  resolved: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-800'
};

export const ONBOARDING_STAGES = [
  { stage: 0, title: 'Welcome', description: 'Get started with your account' },
  { stage: 1, title: 'Profile Setup', description: 'Complete your profile' },
  { stage: 2, title: 'First Steps', description: 'Learn the basics' }
];