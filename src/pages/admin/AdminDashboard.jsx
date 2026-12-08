import React, { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { getDashboardStats, getInquiries, getRecentInquiries } from "../../services/api";
import { STATUSES, card, field, ghost, formatDate } from "../../components/admin/ui";

const STATS = [
  ["totalInquiries", "Total"],
  ["newInquiries", "New"],
  ["reviewedInquiries", "Reviewed"],
  ["inProgressInquiries", "In Progress"],
  ["completedInquiries", "Completed"],
  ["rejectedInquiries", "Rejected"],
];

export default function AdminDashboard() {
  const { handleError, clearError } = useOutletContext();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [list, setList] = useState(null);
  const [query, setQuery] = useState({ page: 1, search: "", status: "" });

  useEffect(() => {
    getDashboardStats().then(setStats).catch(handleError);
    getRecentInquiries().then(setRecent).catch(handleError);
  }, []);

  useEffect(() => {
    let stale = false;
    const timer = setTimeout(() => {
      getInquiries(query)
        .then((result) => {
          if (stale) return;
          clearError();
          setList(result);
        })
        .catch((err) => !stale && handleError(err));
    }, 300); // debounce typing
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {STATS.map(([key, label]) => (
          <div key={key} className={`${card} p-4`}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-2xl font-extrabold text-cynbit-800">{stats ? stats[key] : "–"}</p>
          </div>
        ))}
      </div>

      {recent.length > 0 && (
        <section className={`${card} p-4`}>
          <h2 className="text-sm font-bold mb-2">Latest submissions</h2>
          <div className="flex gap-2 overflow-x-auto">
            {recent.map((r) => (
              <Link key={r._id} to={`/admin/inquiries/${r._id}`} className={`${ghost} whitespace-nowrap`}>
                {r.referenceId} · {r.companyName}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          aria-label="Search inquiries"
          placeholder="Search name, email, company or reference ID"
          maxLength={100}
          value={query.search}
          onChange={(e) => setQuery({ ...query, page: 1, search: e.target.value })}
          className={`${field} flex-1`}
        />
        <select
          aria-label="Filter by status"
          value={query.status}
          onChange={(e) => setQuery({ ...query, page: 1, status: e.target.value })}
          className={field}
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              {["Reference", "Client", "Project", "Status", "Submitted"].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list?.data.map((row) => (
              <tr key={row._id}>
                <td className="px-4 py-3 font-mono whitespace-nowrap">
                  <Link to={`/admin/inquiries/${row._id}`} className="font-bold text-cynbit-800 underline">
                    {row.referenceId}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  {row.fullName}
                  <span className="block text-xs text-slate-500">{row.companyName} · {row.email}</span>
                </td>
                <td className="px-4 py-3">
                  {row.projectName}
                  <span className="block text-xs text-slate-500">{row.serviceType}</span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{row.status}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(row.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list?.data.length && (
          <p className="p-6 text-center text-sm text-slate-500">
            {list ? "No inquiries found." : "Loading..."}
          </p>
        )}
      </div>

      {list && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <button type="button" className={ghost} disabled={query.page <= 1}
            onClick={() => setQuery({ ...query, page: query.page - 1 })}>
            Previous
          </button>
          <span>Page {list.pagination.page} of {list.pagination.pages} ({list.pagination.total})</span>
          <button type="button" className={ghost} disabled={query.page >= list.pagination.pages}
            onClick={() => setQuery({ ...query, page: query.page + 1 })}>
            Next
          </button>
        </div>
      )}
    </>
  );
}
