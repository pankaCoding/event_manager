// Event model - represents a festival or event in the system
export interface Event {
  id: number;
  name: string;
  location: string;
  date: string;
  theme: string;
  participants: string[];
}
