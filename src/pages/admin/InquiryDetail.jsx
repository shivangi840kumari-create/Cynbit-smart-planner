import React, { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { deleteInquiry, getInquiryById, updateInquiryStatus } from "../../services/api";
import { STATUSES, card, field, ghost, formatDate } from "../../components/admin/ui";

const FIELDS = [
  ["Full name", "fullName"], ["Email", "email"], ["Company", "companyName"],
  ["Industry", "industry"], ["Service", "serviceType"], ["Target audience", "targetAudience"],
  ["Timeline", "timeline"], ["Budget", "budget"],
  ["Project summary", "projectSummary"], ["Additional notes", "additionalNotes"],
];

export default function InquiryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleError, clearError } = useOutletContext();
  const [item, setItem] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    clearError();
    getInquiryById(id).then(setItem).catch(handleError);
  }, [id]);

  const run = async (action) => {
    setBusy(true);
    clearError();
    try {
      await action();
    } catch (err) {
      handleError(err);
    } finally {
      setBusy(false);
    }
  };

  const back = <Link to="/admin/dashboard" className="text-sm text-cynbit-800">← Back to dashboard</Link>;
  if (!item) return back;

  return (
    <>
      {back}
      <div className={`${card} p-6 sm:p-8 space-y-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-sm font-bold text-cynbit-800">{item.referenceId}</p>
            <h1 className="text-2xl font-bold">{item.projectName}</h1>
            <p className="text-xs text-slate-500">Submitted {formatDate(item.createdAt)}</p>
          </div>
          <select
            aria-label="Status"
            value={item.status}
            disabled={busy}
            onChange={(e) => run(async () => setItem(await updateInquiryStatus(id, e.target.value)))}
            className={field}
          >
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <dl className="grid sm:grid-cols-2 gap-4 text-sm">
          {FIELDS.map(([label, key]) => (
            <div key={key} className="min-w-0 break-words">
              <dt className="text-xs text-slate-500">{label}</dt>
              <dd className="whitespace-pre-wrap">{item[key] || "Not specified"}</dd>
            </div>
          ))}
          <div>
            <dt className="text-xs text-slate-500">Selected features</dt>
            <dd><ul className="list-disc pl-5">{item.selectedFeatures.map((f) => <li key={f}>{f}</li>)}</ul></dd>
          </div>
        </dl>

        <pre className="whitespace-pre-wrap break-words text-xs bg-slate-50 border border-slate-200 rounded-xl p-4">
          {item.generatedBrief}
        </pre>

        {confirming ? (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span>Delete this inquiry permanently?</span>
            <button type="button" disabled={busy} className={`${ghost} !text-rose-700`}
              onClick={() => run(async () => {
                await deleteInquiry(id);
                navigate("/admin/dashboard");
              })}>
              Yes, delete
            </button>
            <button type="button" className={ghost} onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        ) : (
          <button type="button" className={`${ghost} !text-rose-700`} onClick={() => setConfirming(true)}>
            Delete inquiry
          </button>
        )}
      </div>
    </>
  );
}
