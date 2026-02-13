import { EventManager } from "./services/eventManager";
import { Event } from "./models/event";


// Create manager instance
const manager = new EventManager();

// Create sample events
const event1: Event = {
  id: 1,
  name: "Summer Festival",
  location: "Budapest",
  date: "2026-06-20",
  theme: "Music",
  participants: ["Anna", "John"]
};

const event2: Event = {
  id: 2,
  name: "Tech Conference",
  location: "London",
  date: "2026-09-10",
  theme: "Technology",
  participants: ["Alice", "Bob"]
};

// Add events
manager.addEvent(event1);
manager.addEvent(event2);

// Display all events
console.log("All events:");
console.log(manager.getAllEvents());

// Error handling demo
try {
  manager.removeEvent(999); // non-existing event
} catch (error) {
  console.log("Handled error:", (error as Error).message);
}


