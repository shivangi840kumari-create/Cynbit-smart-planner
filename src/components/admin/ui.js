export const STATUSES = ["New", "Reviewed", "In Progress", "Completed", "Rejected"];
export const card = "bg-white rounded-2xl border border-slate-200/90 shadow-card";
export const field =
  "rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-cynbit-600 focus:ring-2 focus:ring-cynbit-100";
export const button =
  "px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-cynbit-800 hover:bg-cynbit-900 disabled:opacity-60";
export const ghost =
  "px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40";
export const alert = "text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3";
export const formatDate = (d) =>
  new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
