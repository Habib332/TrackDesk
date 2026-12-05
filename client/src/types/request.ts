export type Category = 'IT_SUPPORT' | 'MAINTENANCE' | 'EVENT_ASSISTANCE' | 'OTHER'
export type Status = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'

export interface ServiceRequest {
  id: number
  title: string
  description: string
  category: Category
  submitted_by: string
  status: Status
  created_at: string
}

export interface NewServiceRequest {
  title: string
  description: string
  category: Category
  submitted_by: string
}

export interface DashboardStats {
  total: number
  pending: number
  in_progress: number
  completed: number
  recent: ServiceRequest[]
}

export const CATEGORY_LABELS: Record<Category, string> = {
  IT_SUPPORT: 'IT Support',
  MAINTENANCE: 'Maintenance',
  EVENT_ASSISTANCE: 'Event Assistance',
  OTHER: 'Other',
}

export const STATUS_LABELS: Record<Status, string> = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
}