import { TICKET_TYPES } from "./bookingsservice";

export const dateKey = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const sumTickets = (list) => list.reduce((sum, item) => sum + item.tickets, 0);
const sumAmount = (list) => list.reduce((sum, item) => sum + item.amount, 0);

export const percentChange = (now, before) =>
  before === 0 ? null : ((now - before) / before) * 100;

export const computeOverview = (bookings, year, today = new Date()) => {
  const live = bookings.filter((item) => item.status !== "cancelled");

  const todayKey = dateKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayKey = dateKey(yesterday);

  const todayList = live.filter((item) => item.date === todayKey);
  const yesterdayList = live.filter((item) => item.date === yesterdayKey);

  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const key = dateKey(date);
    return {
      date,
      isToday: key === todayKey,
      tickets: sumTickets(live.filter((item) => item.date === key)),
    };
  });

  const months = Array.from({ length: 12 }, (_, month) => ({
    month,
    tickets: 0,
  }));
  live.forEach((item) => {
    const [itemYear, itemMonth] = item.date.split("-").map(Number);
    if (itemYear === year) months[itemMonth - 1].tickets += item.tickets;
  });

  const split = TICKET_TYPES.map((type) => ({
    type,
    value: sumAmount(live.filter((item) => item.type === type)),
  }));

  const years = [
    ...new Set(bookings.map((item) => Number(item.date.slice(0, 4)))),
  ].sort((a, b) => a - b);

  return {
    ticketsBooked: sumTickets(live),
    todayVisitors: sumTickets(todayList),
    yesterdayVisitors: sumTickets(yesterdayList),
    todayRevenue: sumAmount(todayList),
    yesterdayRevenue: sumAmount(yesterdayList),
    week,
    months,
    split,
    splitTotal: split.reduce((sum, item) => sum + item.value, 0),
    years,
    latest: bookings.slice(0, 6),
  };
};