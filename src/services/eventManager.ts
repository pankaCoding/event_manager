
import { Event } from "../models/event";

// EventManager handles all event operations using Map
export class EventManager {
  private events: Map<number, Event> = new Map();

  // Add a new event
  addEvent(event: Event): void {
    if (this.events.has(event.id)) {
      throw new Error("Event with this ID already exists");
    }
    this.events.set(event.id, event);
  }

  // Get all events
  getAllEvents(): Event[] {
    return Array.from(this.events.values());
  }

  // Get event by ID
  getEventById(id: number): Event | undefined {
    return this.events.get(id);
  }

  // Remove an event
  removeEvent(id: number): void {
    if (!this.events.has(id)) {
      throw new Error("Event not found");
    }
    this.events.delete(id);
  }

  // Add participant to an event
  addParticipant(eventId: number, participant: string): void {
    const event = this.events.get(eventId);

    if (!event) {
      throw new Error("Event not found");
    }

    event.participants.push(participant);
  }


  
}
