import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format numbers with funny descriptions
export function formatHealthScore(score: number): string {
  if (score >= 90) return "Website Superhero"
  if (score >= 80) return "SEO Champion"
  if (score >= 70) return "Getting There"
  if (score >= 60) return "Room for Improvement"
  if (score >= 50) return "Needs Some TLC"
  if (score >= 30) return "Emergency Mode"
  return "Critical Patient"
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-400"
  if (score >= 60) return "text-yellow-400"
  if (score >= 40) return "text-orange-400"
  return "text-red-400"
}

export function formatPoints(points: number): string {
  if (points >= 10000) return `${Math.floor(points / 1000)}k`
  return points.toString()
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Funny loading messages
export const loadingMessages = [
  "Scanning your website like a nosy neighbor...",
  "Teaching Google to love your site...",
  "Checking if your website passes the vibe check...",
  "Investigating your SEO like a digital detective...",
  "Putting your website through a fitness test...",
  "Seeing if your site sparks joy (for search engines)..."
]

export function getRandomLoadingMessage(): string {
  return loadingMessages[Math.floor(Math.random() * loadingMessages.length)]
}