export type EventType = 'conference' | 'workshop' | 'meetup' | 'festival' | 'hackathon' | 'expo';

export type Continent = 'North America' | 'Europe' | 'Asia' | 'South America' | 'Africa' | 'Oceania';

export interface Speaker {
  name: string;
  role: string;
  company: string;
  image: string;
}

export interface CalendarEvent {
  id: string;
  name: string;
  type: EventType;
  date: string; // ISO date string
  endDate?: string;
  location: string;
  city: string;
  country: string;
  continent: Continent;
  venue: string;
  description: string;
  image: string;
  speakers: Speaker[];
  url?: string;
  tags: string[];
  price?: string;
  attendees?: number;
}

export interface UserBookmark {
  eventId: string;
  userId: string;
  createdAt: string;
}

export interface EventSubmission {
  name: string;
  type: EventType;
  date: string;
  endDate?: string;
  location: string;
  city: string;
  country: string;
  continent: Continent;
  venue: string;
  description: string;
  url?: string;
  contactEmail: string;
  submitterName: string;
}
