// ── Core domain models for Central Beach ──

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'referee' | 'organizer' | 'player'
  organizationId?: string
  createdAt: string
}

export interface AuthToken {
  accessToken: string
  refreshToken?: string
  expiresIn: number
  tokenType: 'Bearer'
}

export interface AuthState {
  user: User | null
  token: AuthToken | null
  isAuthenticated: boolean
}

export interface Location {
  id?: string
  city: string
  state: string
  country: string
  venue?: string
  address?: string
}

export interface Organization {
  id: string
  name: string
  logo?: string
  website?: string
  contactEmail?: string
}

export type EventStatus =
  | 'future'
  | 'registration_open'
  | 'ongoing'
  | 'completed'
  | 'canceled'

export interface Event {
  id: string
  name: string
  description?: string
  location: Location
  startDate: string
  endDate: string
  organizerId?: string
  organizer?: Organization
  status: EventStatus
  competitionIds?: string[]
  banner?: string
  createdAt: string
  updatedAt?: string
}

export type Sport = 'beach_volleyball' | 'volleyball' | 'futsal' | 'other'

export type CompetitionStatus =
  | 'future'
  | 'registration_open'
  | 'ongoing'
  | 'completed'
  | 'canceled'

export interface Competition {
  id: string
  name: string
  sport: Sport
  eventId?: string
  event?: Event
  location: Location
  status: CompetitionStatus
  inscriptionDeadline?: string
  startDate: string
  endDate: string
  tournamentIds?: string[]
  maxTeams?: number
  registeredTeams?: number
  description?: string
  createdAt: string
  updatedAt?: string
}

export type MatchStatus = 'not_started' | 'live' | 'finished' | 'canceled'

export interface ScoreSet {
  setNumber: number
  teamAScore: number
  teamBScore: number
  finished: boolean
  winner?: 'A' | 'B'
}

export interface MatchScore {
  teamASets: number
  teamBSets: number
  sets: ScoreSet[]
  currentSet: number
}

export interface Match {
  id: string
  competitionId: string
  competition?: Competition
  teamA: Team
  teamB: Team
  score?: MatchScore
  status: MatchStatus
  scheduledAt: string
  startedAt?: string
  finishedAt?: string
  court?: string
  phase?: string
  round?: string
  refereeId?: string
  referee?: User
}

export interface Player {
  id: string
  name: string
  number?: number
  position?: string
  nationality?: string
  avatar?: string
  teamId?: string
  stats?: PlayerStats
}

export interface PlayerStats {
  pointsScored: number
  blocksTotal: number
  acesTotal: number
  matchesPlayed: number
}

export interface Team {
  id: string
  name: string
  shortName?: string
  logo?: string
  city?: string
  state?: string
  players?: Player[]
  competitionId?: string
  status?: 'active' | 'eliminated' | 'withdrawn'
  stats?: TeamStats
}

export interface TeamStats {
  wins: number
  losses: number
  setsWon: number
  setsLost: number
  pointsWon: number
  pointsLost: number
  matchesPlayed: number
  ranking?: number
}

export interface RankingEntry {
  position: number
  team: Team
  wins: number
  losses: number
  setsWon: number
  setsLost: number
  setRatio: number
  points: number
}

export interface DashboardStats {
  activeEvents: number
  ongoingCompetitions: number
  registeredTeams: number
  liveMatches: number
}

// API response wrappers
export interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export interface ApiError {
  message: string
  status: number
  errors?: Record<string, string[]>
}

// Form DTOs
export interface CreateEventDto {
  name: string
  description?: string
  location: Omit<Location, 'id'>
  startDate: string
  endDate: string
  status: EventStatus
}

export interface CreateCompetitionDto {
  name: string
  sport: Sport
  eventId?: string
  location: Omit<Location, 'id'>
  status: CompetitionStatus
  inscriptionDeadline?: string
  startDate: string
  endDate: string
  maxTeams?: number
  description?: string
}

export interface LoginDto {
  email: string
  password: string
}
