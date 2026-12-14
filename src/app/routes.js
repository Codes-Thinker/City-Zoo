export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  events: "/events",
  contact: "/contact",
  login: "/login",
  signup: "/signup",
  admin: {
    root: "/admin",
    animals: "/admin/animals",
    animalNew: "/admin/animals/new",
    events: "/admin/events",
    eventNew: "/admin/events/new",
    bookings: "/admin/bookings",
    messages: "/admin/messages",
    users: "/admin/users",
    settings: "/admin/settings",
  },
};

export const animalEdit = (id) => `/admin/animals/${id}/edit`;
export const eventEdit = (id) => `/admin/events/${id}/edit`;
export const bookingDetail = (id) => `/admin/bookings/${id}`;