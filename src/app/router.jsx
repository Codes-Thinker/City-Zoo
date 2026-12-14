import { lazy } from "react";
import { Route } from "react-router-dom";
import RequireAuth from "./guards/requireauth";
import RequireRole from "./guards/requirerole";
import AdminLayout from "../components/admin/layout/adminlayout";

const Overview = lazy(() => import("../components/admin/pages/overview"));
const Animals = lazy(() => import("../components/admin/pages/animals"));
const AnimalForm = lazy(() => import("../components/admin/pages/animalform"));
const AdminEvents = lazy(() => import("../components/admin/pages/events"));
const EventForm = lazy(() => import("../components/admin/pages/eventform"));
const Bookings = lazy(() => import("../components/admin/pages/bookings"));
const BookingDetail = lazy(() =>
  import("../components/admin/pages/bookingdetail")
);
const Messages = lazy(() => import("../components/admin/pages/messages"));
const Users = lazy(() => import("../components/admin/pages/users"));
const Settings = lazy(() => import("../components/admin/pages/settings"));
const AdminNotFound = lazy(() =>
  import("../components/admin/pages/adminnotfound")
);

export const adminRoutes = (
  <Route element={<RequireAuth />}>
    <Route element={<RequireRole role="admin" />}>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route path="animals" element={<Animals />} />
        <Route path="animals/new" element={<AnimalForm />} />
        <Route path="animals/:id/edit" element={<AnimalForm />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="events/new" element={<EventForm />} />
        <Route path="events/:id/edit" element={<EventForm />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="bookings/:id" element={<BookingDetail />} />
        <Route path="messages" element={<Messages />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<AdminNotFound />} />
      </Route>
    </Route>
  </Route>
);