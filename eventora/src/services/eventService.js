import events from "../data/Event_Data.json";

let eventList = [...events]; // temporary in-memory copy

export const getAllEvents = () => {
  return eventList;
};

export const addEvent = (newEvent) => {
  const id = eventList.length + 1;
  const eventToAdd = { id, ...newEvent };
  eventList.push(eventToAdd);
  return eventToAdd;
};
