import { apiClient } from './apiClient'
import type { Competition, CreateCompetitionDto, PaginatedResponse } from '@/types'
import { mockCompetitions } from './mockData'

function toCompetition(raw: Record<string, unknown>): Competition {
  return {
    id: raw.id as string,
    name: raw.name as string,
    sport: (raw.sport ?? 'beach_volleyball') as Competition['sport'],
    eventId: (raw.eventId ?? raw.event_id) as string | undefined,
    location: (raw.location ?? raw.Location) as Competition['location'],
    status: raw.status as Competition['status'],
    inscriptionDeadline: (raw.inscriptionDeadline ?? raw.inscription_deadline) as string | undefined,
    startDate: (raw.startDate ?? raw.start_date) as string,
    endDate: (raw.endDate ?? raw.end_date) as string,
    maxTeams: (raw.maxTeams ?? raw.max_teams) as number | undefined,
    registeredTeams: (raw.registeredTeams ?? raw.registered_teams) as number | undefined,
    description: raw.description as string | undefined,
    createdAt: (raw.createdAt ?? raw.created_at) as string,
    updatedAt: (raw.updatedAt ?? raw.updated_at) as string | undefined,
  }
}

export const competitionsService = {
  async list(): Promise<Competition[]> {
    try {
      const res = await apiClient.get<Competition[] | PaginatedResponse<Competition>>('/api/v1/competitions')
      const raw = Array.isArray(res) ? res : (res as PaginatedResponse<Competition>).data
      return raw.map(c => toCompetition(c as unknown as Record<string, unknown>))
    } catch {
      return mockCompetitions
    }
  },

  async get(id: string): Promise<Competition> {
    try {
      const res = await apiClient.get<Competition>(`/api/v1/competitions/${id}`)
      return toCompetition(res as unknown as Record<string, unknown>)
    } catch {
      const found = mockCompetitions.find(c => c.id === id)
      if (!found) throw new Error('Competition not found')
      return found
    }
  },

  async create(dto: CreateCompetitionDto): Promise<Competition> {
    try {
      const body = {
        name: dto.name,
        sport: dto.sport,
        event_id: dto.eventId,
        location: dto.location,
        status: dto.status,
        inscription_deadline: dto.inscriptionDeadline,
        start_date: dto.startDate,
        end_date: dto.endDate,
        max_teams: dto.maxTeams,
        description: dto.description,
      }
      const res = await apiClient.post<Competition>('/api/v1/competitions', body)
      return toCompetition(res as unknown as Record<string, unknown>)
    } catch {
      const newComp: Competition = {
        id: `c${Date.now()}`,
        ...dto,
        registeredTeams: 0,
        createdAt: new Date().toISOString(),
      }
      mockCompetitions.push(newComp)
      return newComp
    }
  },

  async update(id: string, dto: Partial<CreateCompetitionDto>): Promise<Competition> {
    try {
      const res = await apiClient.put<Competition>(`/api/v1/competitions/${id}`, dto)
      return toCompetition(res as unknown as Record<string, unknown>)
    } catch {
      const idx = mockCompetitions.findIndex(c => c.id === id)
      if (idx === -1) throw new Error('Not found')
      mockCompetitions[idx] = { ...mockCompetitions[idx], ...dto }
      return mockCompetitions[idx]
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await apiClient.delete(`/api/v1/competitions/${id}`)
    } catch {
      const idx = mockCompetitions.findIndex(c => c.id === id)
      if (idx !== -1) mockCompetitions.splice(idx, 1)
    }
  },
}
