import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function calculateDaysAgo(date: string): number {
  const now = new Date();
  const targetDate = new Date(date);
  const diffTime = Math.abs(now.getTime() - targetDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    // General statuses
    'Active': 'bg-green-100 text-green-800',
    'Inactive': 'bg-gray-100 text-gray-800',
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Completed': 'bg-green-100 text-green-800',
    'Cancelled': 'bg-red-100 text-red-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    
    // Invoice statuses
    'Paid': 'bg-green-100 text-green-800',
    'Overdue': 'bg-red-100 text-red-800',
    'Sent': 'bg-blue-100 text-blue-800',
    'Draft': 'bg-gray-100 text-gray-800',
    'Discounted': 'bg-purple-100 text-purple-800',
    
    // Verification statuses
    'Verified': 'bg-green-100 text-green-800',
    'Rejected': 'bg-red-100 text-red-800',
    
    // Order statuses
    'Open': 'bg-blue-100 text-blue-800',
    
    // Roadshow statuses
    'Planned': 'bg-yellow-100 text-yellow-800',
    'Ongoing': 'bg-blue-100 text-blue-800',
    
    // Default
    'default': 'bg-gray-100 text-gray-800'
  };
  
  return statusColors[status] || statusColors['default'];
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
}

export function calculateGrowthPercentage(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

export function isValidGSTIN(gstin: string): boolean {
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstinRegex.test(gstin);
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91-${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
  }
  return phone;
}

export function getSectorIcon(sector: string): string {
  const sectorIcons: Record<string, string> = {
    'Automotive': '🚗',
    'Textile': '👕',
    'Electronics': '📱',
    'Food': '🍽️',
    'Services': '💼',
    'Manufacturing': '🏭',
    'Agriculture': '🌾',
    'Healthcare': '🏥',
    'Education': '📚',
    'Construction': '🏗️',
    'default': '🏢'
  };
  
  return sectorIcons[sector] || sectorIcons['default'];
}

export function getBusinessTypeColor(type: string): string {
  const typeColors: Record<string, string> = {
    'Manufacturer': 'bg-blue-100 text-blue-800',
    'Trader': 'bg-green-100 text-green-800',
    'Service Provider': 'bg-purple-100 text-purple-800',
    'Exporter': 'bg-orange-100 text-orange-800',
  };
  
  return typeColors[type] || 'bg-gray-100 text-gray-800';
}

export function calculateDiscountAmount(invoiceAmount: number, discountRate: number): number {
  return Math.round(invoiceAmount * (discountRate / 100));
}

export function getAdvanceAmount(invoiceAmount: number, discountRate: number): number {
  const discountAmount = calculateDiscountAmount(invoiceAmount, discountRate);
  return invoiceAmount - discountAmount;
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function getRandomColor(): string {
  const colors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
