import { EventManager } from "../services/eventManager";
import { Event } from "../models/event";

describe("EventManager", () => {
  let manager: EventManager;

  beforeEach(() => {
    // Create a fresh manager before each test
    manager = new EventManager();
  });

  test("should add a new event", () => {
    const event: Event = {
      id: 1,
      name: "Test Festival",
      location: "London",
      date: "2026-01-01",
      theme: "Music",
      participants: []
    };

    manager.addEvent(event);

    const events = manager.getAllEvents();
    expect(events.length).toBe(1);
    expect(events[0].name).toBe("Test Festival");
  });

  test("should throw error when adding duplicate event ID", () => {
    const event: Event = {
      id: 1,
      name: "Duplicate Event",
      location: "Paris",
      date: "2026-02-02",
      theme: "Art",
      participants: []
    };

    manager.addEvent(event);

    // Expect error when adding same ID again
    expect(() => manager.addEvent(event)).toThrow("Event with this ID already exists");
  });

  test("should remove an existing event", () => {
    const event: Event = {
      id: 2,
      name: "Conference",
      location: "Berlin",
      date: "2026-03-03",
      theme: "Technology",
      participants: []
    };

    manager.addEvent(event);
    manager.removeEvent(2);

    const events = manager.getAllEvents();
    expect(events.length).toBe(0);
  });
});

