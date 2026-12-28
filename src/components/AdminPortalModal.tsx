import { useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { Download, Loader2, LogOut, RefreshCw, ShieldCheck, Trash2, X } from 'lucide-react';
import {
  REGISTRATION_STATUSES,
  SITE_CONFIG,
  type InquiryType,
  type ProgramOption,
  type RegistrationStatus,
  type StudentLevel,
} from '../config/site';
import { ADMIN_EMAIL, auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { FIELD_LIMITS, isValidStatusValue } from '../lib/validation';

interface RegistrationRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  school: string;
  studentLevel: StudentLevel;
  preferredProgram: ProgramOption;
  inquiryType: InquiryType;
  message: string;
  status: RegistrationStatus;
  adminNotes: string;
  referenceCode: string;
  createdAt?: Timestamp | null;
}

interface AdminPortalModalProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_LABELS: Record<RegistrationStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  enrolled: 'Enrolled',
  archived: 'Archived',
};

function formatDate(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Pending';
  return ts.toDate().toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export function AdminPortalModal({ open, onClose }: AdminPortalModalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<RegistrationStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const isAuthorizedAdmin =
    Boolean(user) &&
    user?.emailVerified === true &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const fetchRegistrations = async () => {
    if (!user) return;
    setLoading(true);
    setLoadError(null);
    const path = 'registrations';
    try {
      const q = query(
        collection(db, path),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const snap = await getDocs(q);
      const next: RegistrationRecord[] = snap.docs.map((d) => {
        const data = d.data() as Omit<RegistrationRecord, 'id'>;
        return {
          id: d.id,
          ...data,
        };
      });
      setRecords(next);
      if (next.length > 0 && !selectedId) {
        setSelectedId(next[0].id);
        setDraftStatus(next[0].status);
        setDraftNotes(next[0].adminNotes || '');
      }
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        setLoadError(
          'Access denied or unable to load registrations. Ensure you are signed in with an authorized administrator account.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && authReady && user && isAuthorizedAdmin) {
      void fetchRegistrations();
    }
  }, [open, authReady, user, isAuthorizedAdmin]);

  const handleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to complete Google sign-in.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setRecords([]);
    setSelectedId(null);
  };

  const selectedRecord = useMemo(
    () => records.find((r) => r.id === selectedId) ?? null,
    [records, selectedId]
  );

  const handleSelectRecord = (record: RegistrationRecord) => {
    setSelectedId(record.id);
    setDraftStatus(record.status);
    setDraftNotes(record.adminNotes || '');
    setSaveMessage(null);
    setConfirmDeleteId(null);
  };

  const handleSaveUpdate = async () => {
    if (!selectedRecord || !isValidStatusValue(draftStatus)) return;
    setSaving(true);
    setSaveMessage(null);
    const trimmedNotes = draftNotes.trim().slice(0, FIELD_LIMITS.adminNotes.max);
    const path = `registrations/${selectedRecord.id}`;

    try {
      await updateDoc(doc(db, 'registrations', selectedRecord.id), {
        status: draftStatus,
        adminNotes: trimmedNotes,
        updatedAt: serverTimestamp(),
      });
      setRecords((prev) =>
        prev.map((r) =>
          r.id === selectedRecord.id
            ? { ...r, status: draftStatus, adminNotes: trimmedNotes }
            : r
        )
      );
      setSaveMessage('Changes saved.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        setSaveMessage('Could not update this record.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRecord = async (recordId: string) => {
    const path = `registrations/${recordId}`;
    try {
      await deleteDoc(doc(db, 'registrations', recordId));
      setRecords((prev) => prev.filter((r) => r.id !== recordId));
      setConfirmDeleteId(null);
      if (selectedId === recordId) {
        setSelectedId(null);
      }
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        setSaveMessage('Could not delete this record.');
      }
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference',
      'Date',
      'Full Name',
      'Email',
      'Phone',
      'School',
      'Level',
      'Program',
      'Inquiry Type',
      'Status',
      'Message',
      'Admin Notes',
    ];
    const rows = filteredRecords.map((r) =>
      [
        r.referenceCode,
        formatDate(r.createdAt),
        r.fullName,
        r.email,
        r.phone,
        r.school,
        r.studentLevel,
        r.preferredProgram,
        r.inquiryType,
        STATUS_LABELS[r.status] || r.status,
        r.message,
        r.adminNotes,
      ]
        .map((cell) => escapeCsvCell(String(cell ?? '')))
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'mtech-club-lagos-registrations.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredRecords = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.school.toLowerCase().includes(q) ||
        r.preferredProgram.toLowerCase().includes(q) ||
        r.referenceCode.toLowerCase().includes(q)
      );
    });
  }, [records, searchTerm, statusFilter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
    >
      <div className="bg-[#050A14] border border-white/15 rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#0A1224]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#65E828]" aria-hidden="true" />
            <div>
              <h2 id="admin-modal-title" className="font-display font-bold text-white text-lg">
                {SITE_CONFIG.brandName} Administration
              </h2>
              <p className="text-xs text-slate-400">
                Protected registration records · Role-restricted access
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close administration portal"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!authReady ? (
            <div className="py-16 flex items-center justify-center text-slate-400 text-sm gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Checking authentication...</span>
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto py-12 text-center">
              <ShieldCheck className="w-10 h-10 text-[#65E828] mx-auto mb-4" aria-hidden="true" />
              <h3 className="font-display font-bold text-white text-2xl mb-2">
                Administrator Sign-In
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-7">
                Student registrations contain private contact details. Sign in with an authorized MTech Club Lagos administrator Google account to review submissions.
              </p>
              {authError && (
                <p className="text-xs text-rose-400 mb-4">{authError}</p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                disabled={signingIn}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-sm hover:bg-[#7BF244] disabled:opacity-60 transition-colors cursor-pointer min-h-[46px]"
              >
                {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Sign In with Google</span>
              </button>
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="max-w-md mx-auto py-12 text-center">
              <h3 className="font-display font-bold text-white text-xl mb-2">
                Account Not Authorized
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Signed in as <span className="text-white font-medium">{user.email}</span>. This account does not have administrator permissions to view student registrations.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-5 py-2.5 rounded-lg border border-white/15 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                Switch Account
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Toolbar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 flex-1">
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, email, school, reference..."
                    className="w-full sm:w-72 rounded-lg bg-[#0A1224] border border-white/15 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#65E828]"
                  />
                  <select
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as 'all' | RegistrationStatus)
                    }
                    className="rounded-lg bg-[#0A1224] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#65E828]"
                  >
                    <option value="all" className="bg-[#050A14]">All Statuses</option>
                    {REGISTRATION_STATUSES.map((st) => (
                      <option key={st} value={st} className="bg-[#050A14]">
                        {STATUS_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={fetchRegistrations}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredRecords.length === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#65E828] text-[#040B06] text-xs font-semibold hover:bg-[#7BF244] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {loadError && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {loadError}
                </div>
              )}

              {/* Split List + Detail Pane */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 border border-white/10 rounded-xl overflow-hidden bg-[#0A1224]">
                  {loading ? (
                    <div className="py-12 text-center text-sm text-slate-400">
                      Loading registrations...
                    </div>
                  ) : filteredRecords.length === 0 ? (
                    <div className="py-12 text-center text-sm text-slate-400 px-4">
                      No registration records match the current view.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-white/10 text-xs text-slate-400 bg-[#050A14]">
                          <tr>
                            <th className="py-3 px-4 font-medium">Applicant</th>
                            <th className="py-3 px-4 font-medium">Program</th>
                            <th className="py-3 px-4 font-medium">Status</th>
                            <th className="py-3 px-4 font-medium">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                          {filteredRecords.map((rec) => {
                            const active = rec.id === selectedId;
                            return (
                              <tr
                                key={rec.id}
                                onClick={() => handleSelectRecord(rec)}
                                className={`cursor-pointer transition-colors ${
                                  active ? 'bg-[#65E828]/10' : 'hover:bg-white/[0.04]'
                                }`}
                              >
                                <td className="py-3 px-4">
                                  <div className="font-medium text-white truncate max-w-[180px]">
                                    {rec.fullName}
                                  </div>
                                  <div className="text-xs text-slate-400 font-mono tabular-nums">
                                    {rec.referenceCode}
                                  </div>
                                </td>
                                <td className="py-3 px-4 text-xs text-slate-300 max-w-[190px] truncate">
                                  {rec.preferredProgram}
                                </td>
                                <td className="py-3 px-4 text-xs font-medium text-[#65E828]">
                                  {STATUS_LABELS[rec.status] || rec.status}
                                </td>
                                <td className="py-3 px-4 text-xs text-slate-400 whitespace-nowrap tabular-nums">
                                  {formatDate(rec.createdAt)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Detail Drawer */}
                <div className="lg:col-span-5 border border-white/10 rounded-xl bg-[#0A1224] p-5">
                  {selectedRecord ? (
                    <div className="space-y-4">
                      <div className="pb-4 border-b border-white/10">
                        <div className="font-mono text-xs text-[#65E828] tabular-nums mb-1">
                          {selectedRecord.referenceCode} · {selectedRecord.inquiryType}
                        </div>
                        <h3 className="font-display font-bold text-white text-xl">
                          {selectedRecord.fullName}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                          {selectedRecord.school} · {selectedRecord.studentLevel}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <div className="text-slate-500">Email</div>
                          <div className="text-slate-200 break-all">{selectedRecord.email}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Phone</div>
                          <div className="text-slate-200 font-mono tabular-nums">
                            {selectedRecord.phone}
                          </div>
                        </div>
                      </div>

                      <div className="text-xs">
                        <div className="text-slate-500 mb-1">Program</div>
                        <div className="text-slate-200">{selectedRecord.preferredProgram}</div>
                      </div>

                      <div className="text-xs">
                        <div className="text-slate-500 mb-1">Message</div>
                        <div className="text-slate-300 bg-[#050A14] border border-white/[0.08] rounded-lg p-3 leading-relaxed whitespace-pre-wrap">
                          {selectedRecord.message || 'No message provided.'}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 space-y-3">
                        <div>
                          <label htmlFor="admin-status" className="block text-xs text-slate-400 mb-1">
                            Review Status
                          </label>
                          <select
                            id="admin-status"
                            value={draftStatus}
                            onChange={(e) =>
                              setDraftStatus(e.target.value as RegistrationStatus)
                            }
                            className="w-full rounded-lg bg-[#050A14] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#65E828]"
                          >
                            {REGISTRATION_STATUSES.map((st) => (
                              <option key={st} value={st} className="bg-[#050A14]">
                                {STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="admin-notes" className="block text-xs text-slate-400 mb-1">
                            Internal Follow-up Notes
                          </label>
                          <textarea
                            id="admin-notes"
                            rows={3}
                            maxLength={FIELD_LIMITS.adminNotes.max}
                            value={draftNotes}
                            onChange={(e) => setDraftNotes(e.target.value)}
                            placeholder="Record call date, cohort assignment, or follow-up details..."
                            className="w-full rounded-lg bg-[#050A14] border border-white/15 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#65E828]"
                          />
                        </div>

                        {saveMessage && (
                          <p className="text-xs text-[#65E828]">{saveMessage}</p>
                        )}

                        <div className="flex items-center justify-between gap-3 pt-1">
                          <button
                            type="button"
                            onClick={handleSaveUpdate}
                            disabled={saving}
                            className="px-4 py-2 rounded-lg bg-[#65E828] text-[#040B06] text-xs font-semibold hover:bg-[#7BF244] disabled:opacity-60 transition-colors cursor-pointer"
                          >
                            {saving ? 'Saving...' : 'Save Changes'}
                          </button>

                          {confirmDeleteId === selectedRecord.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord(selectedRecord.id)}
                                className="px-3 py-1.5 rounded bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500 cursor-pointer"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-xs text-slate-400 hover:text-white cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(selectedRecord.id)}
                              className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center text-sm text-slate-400">
                      Select a registration record to review details.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
