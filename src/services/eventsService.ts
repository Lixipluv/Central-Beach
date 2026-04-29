import { apiClient } from './apiClient'
import type { Event, CreateEventDto, PaginatedResponse } from '@/types'
import { mockEvents } from './mockData'

function toEvent(raw: Record<string, unknown>): Event {
  return {
    id: raw.id as string,
    name: raw.name as string,
    description: raw.description as string | undefined,
    location: (raw.location ?? raw.Location) as Event['location'],
    startDate: (raw.startDate ?? raw.start_date) as string,
    endDate: (raw.endDate ?? raw.end_date) as string,
    status: (raw.status) as Event['status'],
    createdAt: (raw.createdAt ?? raw.created_at) as string,
    updatedAt: (raw.updatedAt ?? raw.updated_at) as string | undefined,
  }
}

export const eventsService = {
  async list(): Promise<Event[]> {
    try {
      const res = await apiClient.get<Event[] | PaginatedResponse<Event>>('/api/v1/events')
      const raw = Array.isArray(res) ? res : (res as PaginatedResponse<Event>).data
      return raw.map(e => toEvent(e as unknown as Record<string, unknown>))
    } catch {
      return mockEvents
    }
  },

  async get(id: string): Promise<Event> {
    try {
      const res = await apiClient.get<Event>(`/api/v1/events/${id}`)
      return toEvent(res as unknown as Record<string, unknown>)
    } catch {
      const found = mockEvents.find(e => e.id === id)
      if (!found) throw new Error('Event not found')
      return found
    }
  },

  async create(dto: CreateEventDto): Promise<Event> {
    try {
      const body = {
        name: dto.name,
        description: dto.description,
        location: dto.location,
        start_date: dto.startDate,
        end_date: dto.endDate,
        status: dto.status,
      }
      const res = await apiClient.post<Event>('/api/v1/events', body)
      return toEvent(res as unknown as Record<string, unknown>)
    } catch {
      const newEvent: Event = {
        id: `e${Date.now()}`,
        ...dto,
        createdAt: new Date().toISOString(),
      }
      mockEvents.push(newEvent)
      return newEvent
    }
  },
}
