import { BUSINESS, type PortfolioProject, type ProjectCategory } from '../data/projects';

export interface EnquiryFormValues {
  name: string;
  contact: string;
  businessType: string;
  message: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormValues, string>>;
}

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentProjectId(
  projects: PortfolioProject[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  if (projects.length === 0) return null;
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1) return projects[0].id;
  if (direction === 'next') {
    return projects[(idx + 1) % projects.length].id;
  }
  return projects[(idx - 1 + projects.length) % projects.length].id;
}

export function buildWhatsAppUrl(
  message: string = BUSINESS.defaultWhatsAppMessage,
  phoneNumber: string = BUSINESS.whatsappNumber
): string {
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  const trimmed = message.trim() || BUSINESS.defaultWhatsAppMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(trimmed)}`;
}

export function buildPackageWhatsAppUrl(
  packageMessage: string,
  phoneNumber: string = BUSINESS.whatsappNumber
): string {
  return buildWhatsAppUrl(packageMessage, phoneNumber);
}

export function formatEnquiryWhatsAppMessage(values: EnquiryFormValues): string {
  const lines = [
    "Hi ORI DEV, I'd like to enquire about a website for my business.",
    '',
    `Name: ${values.name.trim()}`,
    `Contact: ${values.contact.trim()}`,
    `Business type: ${values.businessType.trim()}`,
    `What I need: ${values.message.trim()}`,
  ];
  return lines.join('\n');
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormValues, string>> = {};
  const name = values.name.trim();
  const contact = values.contact.trim();
  const businessType = values.businessType.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (contact.length === 0) {
    errors.contact = 'Please enter a phone number or email address.';
  } else {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digitsOnly = contact.replace(/\D/g, '');
    const looksLikePhone = digitsOnly.length >= 9 && digitsOnly.length <= 15;
    if (!looksLikeEmail && !looksLikePhone) {
      errors.contact = 'Enter a valid email address or phone number.';
    }
  }

  if (businessType.length < 2) {
    errors.businessType = 'Please tell us what type of business you run.';
  }

  if (message.length < 10) {
    errors.message = 'Please add a short sentence about what you need.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function extractHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
