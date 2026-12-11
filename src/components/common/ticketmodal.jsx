import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { FaPaw, FaTimes, FaCheck } from "react-icons/fa";
import { TicketContext } from "./ticketcontext";

const initial = { name: "", email: "", tickets: "", date: "" };

const getToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

const validate = (values, today) => {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  const count = Number(values.tickets);
  if (!Number.isInteger(count) || count < 1 || count > 20)
    errors.tickets = "Enter a number from 1 to 20.";
  if (!values.date) errors.date = "Please choose a date.";
  else if (values.date < today)
    errors.date = "Please choose today or a future date.";
  return errors;
};

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const inputClass = (hasError) =>
  `h-11 w-full rounded-xl border bg-white px-3 text-base text-slate-800 shadow-[0_2px_6px_rgba(0,0,0,0.08)] outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-[#0b6a35] focus:ring-4 focus:ring-[#0b6a35]/15 sm:h-12 sm:px-4 ${
    hasError ? "border-red-400" : "border-slate-200"
  }`;

const Field = ({ id, label, error, className = "", children }) => (
  <div className={className}>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-semibold leading-5 text-[#0b5a29] sm:mb-2.5 sm:text-base sm:leading-6"
    >
      {label}
    </label>
    {children}
    {error && <p className="mt-1 text-xs text-red-600 sm:mt-1.5 sm:text-sm">{error}</p>}
  </div>
);

const TicketModal = ({ open, onClose }) => {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [booked, setBooked] = useState(null);
  const nameRef = useRef(null);
  const today = getToday();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setValues(initial);
    setErrors({});
    setBooked(null);
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (!canHover) return;
    const timer = setTimeout(() => {
      if (nameRef.current) nameRef.current.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate(values, today);
    setErrors(next);
    if (Object.keys(next).length === 0) setBooked(values);
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const count = booked ? Number(booked.tickets) : 0;
  const summary = booked
    ? [
        { label: "Name", value: booked.name.trim() },
        { label: "Email", value: booked.email.trim() },
        {
          label: "Tickets",
          value: `${count} ${count === 1 ? "ticket" : "tickets"}`,
        },
        { label: "Date", value: formatDate(booked.date) },
      ]
    : [];

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-md transition-all duration-300 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div
        onMouseDown={handleBackdrop}
        className="flex min-h-full items-center justify-center p-4"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-title"
          className={`relative w-full max-w-sm rounded-2xl bg-white p-3 shadow-2xl transition-all duration-300 sm:max-w-3xl sm:rounded-3xl ${
            open ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center text-base text-slate-500 transition-all duration-300 hover:rotate-90 hover:text-slate-900 sm:right-4 sm:top-4 sm:text-lg"
          >
            <FaTimes />
          </button>

          {booked ? (
            <div className="flex flex-col items-center px-1 pb-1 pt-4 text-center sm:px-3 sm:pb-3 sm:pt-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2b7a5a] text-2xl text-white sm:h-16 sm:w-16 sm:text-3xl">
                <FaCheck />
              </span>
              <h2
                id="ticket-title"
                className="mt-3 text-xl font-bold text-[#0b6a35] sm:mt-4 sm:text-3xl"
              >
                Booking confirmed!
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:mt-2">
                Thank you for booking with City Zoo. Here are your booking
                details.
              </p>

              <ul className="mt-4 w-full max-w-md divide-y divide-green-100 rounded-2xl bg-[#f0fdf4] px-4 text-left sm:mt-6 sm:px-5">
                {summary.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-2.5 text-sm sm:py-3 sm:text-base"
                  >
                    <span className="font-semibold text-[#0b5a29]">
                      {row.label}
                    </span>
                    <span className="break-all text-right text-slate-700">
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={onClose}
                className="mt-5 h-12 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#006838] from-40% to-[#02574a] text-base font-bold text-white shadow-[0_10px_20px_rgba(0,104,56,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:mt-8 sm:h-[52px] sm:rounded-2xl sm:text-lg"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2b7a5a] text-lg text-white sm:h-14 sm:w-14 sm:text-2xl">
                  <FaPaw />
                </span>
                <h2
                  id="ticket-title"
                  className="mt-2 text-xl font-bold leading-7 text-[#0b6a35] sm:mt-3 sm:text-3xl sm:leading-9"
                >
                  Book Your Tickets
                </h2>
                <p className="mt-1 px-4 text-xs leading-4 text-slate-600 sm:mt-2 sm:px-0 sm:text-sm sm:leading-5">
                  Experience a day full of adventure and wildlife at City Zoo
                </p>
              </div>

              <form
                noValidate
                onSubmit={handleSubmit}
                className="mt-3 flex flex-col gap-3.5 sm:mt-2 sm:gap-6"
              >
                <Field id="ticket-name" label="Full Name" error={errors.name}>
                  <input
                    ref={nameRef}
                    id="ticket-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.name)}
                    className={inputClass(errors.name)}
                  />
                </Field>

                <Field
                  id="ticket-email"
                  label="Email Address"
                  error={errors.email}
                >
                  <input
                    id="ticket-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    aria-invalid={Boolean(errors.email)}
                    className={inputClass(errors.email)}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-3.5 min-[380px]:grid-cols-2 min-[380px]:gap-3 sm:gap-4">
                  <Field
                    id="ticket-count"
                    label="Tickets"
                    error={errors.tickets}
                    className="min-w-0"
                  >
                    <input
                      id="ticket-count"
                      type="number"
                      name="tickets"
                      inputMode="numeric"
                      min="1"
                      max="20"
                      step="1"
                      value={values.tickets}
                      onChange={handleChange}
                      placeholder="e.g. 2"
                      aria-invalid={Boolean(errors.tickets)}
                      className={`${inputClass(
                        errors.tickets
                      )} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
                    />
                  </Field>

                  <Field
                    id="ticket-date"
                    label="Date"
                    error={errors.date}
                    className="min-w-0"
                  >
                    <input
                      id="ticket-date"
                      type="date"
                      name="date"
                      min={today}
                      value={values.date}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.date)}
                      className={inputClass(errors.date)}
                    />
                  </Field>
                </div>

                <button
                  type="submit"
                  className="mt-1 h-12 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#006838] from-40% to-[#02574a] text-base font-bold text-white shadow-[0_10px_20px_rgba(0,104,56,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:mt-4 sm:h-[52px] sm:rounded-2xl sm:text-lg"
                >
                  Confirm Purchase
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const TicketProvider = ({ children }) => {
  const [open, setOpen] = useState(false);

  const openTickets = useCallback(() => setOpen(true), []);
  const closeTickets = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openTickets }), [openTickets]);

  return (
    <TicketContext.Provider value={value}>
      {children}
      <TicketModal open={open} onClose={closeTickets} />
    </TicketContext.Provider>
  );
};

export default TicketProvider;