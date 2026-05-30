import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
}

export function getMailtoUrl(): string {
  const email = 'restaurant@letoile-doree.com';
  const subject = encodeURIComponent("Inquiry: Table Reservation / Private Event - L'Étoile Dorée");
  const body = encodeURIComponent(
    "Hello L'Étoile Dorée Concierge Team,\n\n" +
    "I would like to inquire about booking an experience at L'Étoile Dorée. Please find the details of my request below:\n\n" +
    " - Guest Name: \n" +
    " - Desired Date (DD/MM/YYYY): \n" +
    " - Time of Day (Lunch / Dinner): \n" +
    " - Number of Guests: \n" +
    " - Table/Area Preference (Main Dining Salon / Glass Garden Terrace / Obsidian Chef's Counter): \n" +
    " - Special Dietary Requirements / Allergens: \n" +
    " - Special Occasion (Anniversary, Business Dinner, Private buyout): \n\n" +
    "Please let me know of availability and the next steps to finalize our booking.\n\n" +
    "Warm regards,\n" +
    "[My Name]\n" +
    "[My Phone Number]"
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
