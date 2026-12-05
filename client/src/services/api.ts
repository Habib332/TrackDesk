import type {
  DashboardStats,
  NewServiceRequest,
  ServiceRequest,
  Status,
} from '../types/request'

const BASE_URL = '/api'

export class ApiError extends Error {
  status: number
  details: Record<string, string[]>

  constructor(status: number, details: Record<string, string[]>) {
    super(`API error ${status}`)
    this.status = status
    this.details = details
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })

  if (!response.ok) {
    let details: Record<string, string[]> = {}
    try {
      details = await response.json()
    } catch {
      // response had no JSON body
    }
    throw new ApiError(response.status, details)
  }

  return response.json() as Promise<T>
}

export function getDashboard(): Promise<DashboardStats> {
  return request<DashboardStats>('/dashboard/')
}

export function listRequests(): Promise<ServiceRequest[]> {
  return request<ServiceRequest[]>('/requests/')
}

export function getRequest(id: number): Promise<ServiceRequest> {
  return request<ServiceRequest>(`/requests/${id}/`)
}

export function createRequest(data: NewServiceRequest): Promise<ServiceRequest> {
  return request<ServiceRequest>('/requests/', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateStatus(id: number, status: Status): Promise<ServiceRequest> {
  return request<ServiceRequest>(`/requests/${id}/`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}