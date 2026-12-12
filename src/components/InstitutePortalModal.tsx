import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Award,
  CheckCircle2,
  ClipboardList,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { auth, authFetch, logOut, signInWithGoogle } from '../lib/firebase';
import {
  ACHIEVEMENT_CATEGORIES,
  INQUIRY_STATUS_OPTIONS,
} from '../lib/validation';
import type { PublicAchievement } from './ResultsSection';

interface AdminInquiry {
  id: number;
  studentName: string;
  schoolName: string;
  board: string;
  standard: string;
  contactNumber: string;
  message: string | null;
  serviceInterest: string;
  status: string;
  createdAt: string;
}

interface InstitutePortalModalProps {
  open: boolean;
  onClose: () => void;
  onAchievementsChanged: () => void;
}

export const InstitutePortalModal: React.FC<InstitutePortalModalProps> = ({
  open,
  onClose,
  onAchievementsChanged,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [verifiedAdmin, setVerifiedAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'inquiries' | 'gallery'>('inquiries');

  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [achievements, setAchievements] = useState<PublicAchievement[]>([]);
  const [dataLoading, setDataLoading] = useState(false);

  // Achievement upload form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(ACHIEVEMENT_CATEGORIES[0]);
  const [academicYear, setAcademicYear] = useState('2025–26');
  const [description, setDescription] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [savingAchievement, setSavingAchievement] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const loadAdminData = useCallback(async () => {
    setDataLoading(true);
    setPortalError(null);
    try {
      const meRes = await authFetch('/api/admin/me');
      if (!meRes.ok) {
        const err = (await meRes.json().catch(() => ({}))) as { error?: string };
        setVerifiedAdmin(false);
        setPortalError(
          err.error ??
            'This Google account is not authorized for the Mentor+ Faculty Portal.',
        );
        return;
      }

      setVerifiedAdmin(true);
      const [inqRes, achRes] = await Promise.all([
        authFetch('/api/admin/inquiries'),
        fetch('/api/achievements'),
      ]);

      if (inqRes.ok) {
        const inqData = (await inqRes.json()) as { inquiries?: AdminInquiry[] };
        setInquiries(inqData.inquiries ?? []);
      }
      if (achRes.ok) {
        const achData = (await achRes.json()) as {
          achievements?: PublicAchievement[];
        };
        setAchievements(achData.achievements ?? []);
      }
    } catch {
      setVerifiedAdmin(false);
      setPortalError('Unable to verify faculty session right now.');
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (open && currentUser) {
        void loadAdminData();
      } else if (!currentUser) {
        setVerifiedAdmin(false);
        setInquiries([]);
      }
    });
    return () => unsubscribe();
  }, [open, loadAdminData]);

  useEffect(() => {
    if (open && user) {
      void loadAdminData();
    }
  }, [open, user, loadAdminData]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthLoading(true);
    setPortalError(null);
    try {
      await signInWithGoogle();
    } catch {
      setPortalError('Google sign-in was cancelled or could not be completed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await logOut();
    setVerifiedAdmin(false);
    setInquiries([]);
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      const res = await authFetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status: newStatus } : row)),
        );
      }
    } catch {
      setPortalError('Could not update inquiry status.');
    }
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageDataUrl('');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPortalError('Please select a JPEG, PNG, or WebP image file.');
      return;
    }
    if (file.size > 1_500_000) {
      setPortalError('Please choose an image smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        setPortalError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAchievement(true);
    setPortalError(null);
    setSaveFeedback(null);
    try {
      const res = await authFetch('/api/admin/achievements', {
        method: 'POST',
        body: JSON.stringify({
          title,
          category,
          academicYear,
          description,
          imageDataUrl,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        achievement?: PublicAchievement;
        error?: string;
      };
      if (!res.ok || !data.achievement) {
        setPortalError(data.error ?? 'Could not publish achievement record.');
        return;
      }
      setAchievements((prev) => [data.achievement!, ...prev]);
      setTitle('');
      setDescription('');
      setImageDataUrl('');
      setSaveFeedback('Published to the official Results & Achievements Gallery.');
      onAchievementsChanged();
    } catch {
      setPortalError('Network error while saving achievement.');
    } finally {
      setSavingAchievement(false);
    }
  };

  const handleDeleteAchievement = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/achievements/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setAchievements((prev) => prev.filter((item) => item.id !== id));
        onAchievementsChanged();
      }
    } catch {
      setPortalError('Unable to remove achievement item.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="faculty-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#183153]/70 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#183153]/15 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#183153]/10 bg-[#F5F3ED] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4.5 w-4.5 text-[#2A8C82]" aria-hidden="true" />
            <h2
              id="faculty-portal-title"
              className="font-display text-lg font-bold text-[#183153]"
            >
              Mentor+ Private Faculty Portal
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#183153]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#183153] hover:bg-[#E6EDF5] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#183153] hover:bg-[#E6EDF5] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="mx-auto max-w-md py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E6EDF5] text-[#183153]">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#183153]">
                Authorized Institute Sign-In Required
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526171]">
                Student inquiries are strictly private. Sign in with the
                authorized Mentor+ administrator Google account to review demo
                requests or publish verified student achievements.
              </p>
              {portalError && (
                <p className="mt-4 rounded-md bg-red-50 p-3 text-xs font-medium text-red-800">
                  {portalError}
                </p>
              )}
              <button
                type="button"
                disabled={authLoading}
                onClick={handleSignIn}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-[#183153] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10233D] disabled:opacity-60 cursor-pointer"
              >
                {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Sign In with Google</span>
              </button>
            </div>
          ) : dataLoading ? (
            <div className="flex items-center justify-center py-16 text-sm text-[#526171]">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#2A8C82]" />
              <span>Verifying administrator credentials...</span>
            </div>
          ) : !verifiedAdmin ? (
            <div className="mx-auto max-w-md py-10 text-center">
              <p className="font-display text-lg font-bold text-[#183153]">
                Access Restricted
              </p>
              <p className="mt-2 text-sm text-red-700">
                {portalError ??
                  'Your signed-in account does not have institute administrator permissions.'}
              </p>
              <p className="mt-3 text-xs text-[#526171]">
                Signed in as: {user.email}
              </p>
            </div>
          ) : (
            <div>
              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#183153]/10 pb-4">
                <div className="flex items-center gap-1 rounded-lg bg-[#F5F3ED] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'inquiries'
                        ? 'bg-white text-[#183153] shadow-xs'
                        : 'text-[#526171] hover:text-[#183153]'
                    }`}
                  >
                    <ClipboardList className="h-4 w-4 text-[#2A8C82]" />
                    <span>Student Inquiries ({inquiries.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('gallery')}
                    className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'gallery'
                        ? 'bg-white text-[#183153] shadow-xs'
                        : 'text-[#526171] hover:text-[#183153]'
                    }`}
                  >
                    <Award className="h-4 w-4 text-[#2A8C82]" />
                    <span>Achievement Gallery ({achievements.length})</span>
                  </button>
                </div>

                <span className="text-xs text-[#526171]">
                  Administrator: {user.email}
                </span>
              </div>

              {portalError && (
                <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                  {portalError}
                </p>
              )}

              {activeTab === 'inquiries' ? (
                <div className="mt-6">
                  {inquiries.length === 0 ? (
                    <p className="rounded-lg border border-[#183153]/10 bg-[#F5F3ED]/60 p-8 text-center text-sm text-[#526171]">
                      No student inquiries recorded yet. Submissions from the website
                      will appear here immediately.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="rounded-lg border border-[#183153]/12 bg-[#F5F3ED]/35 p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <h3 className="font-display text-base font-bold text-[#183153]">
                                {inq.studentName}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#526171]">
                                {inq.standard} · {inq.board} · {inq.schoolName}
                              </p>
                              <p className="mt-1.5 text-xs font-semibold text-[#183153] tabular-nums">
                                +91 {inq.contactNumber} · {inq.serviceInterest}
                              </p>
                              {inq.message && (
                                <p className="mt-2 text-sm text-[#25313D]/85">
                                  {inq.message}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-col items-end gap-2">
                              <select
                                aria-label={`Update status for ${inq.studentName}`}
                                value={inq.status}
                                onChange={(e) =>
                                  handleStatusChange(inq.id, e.target.value)
                                }
                                className="rounded-md border border-[#183153]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#183153]"
                              >
                                {INQUIRY_STATUS_OPTIONS.map((status) => (
                                  <option key={status} value={status}>
                                    {status.replace('_', ' ')}
                                  </option>
                                ))}
                              </select>
                              <span className="text-[11px] text-[#526171] tabular-nums">
                                {new Date(inq.createdAt).toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <form
                    onSubmit={handleCreateAchievement}
                    className="space-y-4 rounded-lg border border-[#183153]/12 bg-[#F5F3ED]/50 p-5 lg:col-span-6"
                  >
                    <h3 className="font-display text-base font-bold text-[#183153]">
                      Publish Verified Achievement
                    </h3>

                    {saveFeedback && (
                      <div className="flex items-center gap-2 rounded-md bg-[#2A8C82]/12 px-3 py-2 text-xs font-semibold text-[#2A8C82]">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>{saveFeedback}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-[#183153]">
                        Title
                      </label>
                      <input
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Class 10 CBSE Board Toppers"
                        className="mt-1 w-full rounded-md border border-[#183153]/20 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#183153]">
                          Category
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="mt-1 w-full rounded-md border border-[#183153]/20 bg-white px-3 py-2 text-xs"
                        >
                          {ACHIEVEMENT_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#183153]">
                          Academic Year
                        </label>
                        <input
                          required
                          value={academicYear}
                          onChange={(e) => setAcademicYear(e.target.value)}
                          placeholder="2025–26"
                          className="mt-1 w-full rounded-md border border-[#183153]/20 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#183153]">
                        Authentic Description
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Share verified details about the result, certificate, or academic event..."
                        className="mt-1 w-full rounded-md border border-[#183153]/20 bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#183153]">
                        Photograph or Certificate (Optional, max 1.5 MB)
                      </label>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageFile}
                        className="mt-1 block w-full text-xs text-[#526171]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingAchievement}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#183153] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#10233D] disabled:opacity-60 cursor-pointer"
                    >
                      {savingAchievement ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Plus className="h-4 w-4 text-[#E5B94F]" />
                      )}
                      <span>Publish to Gallery</span>
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-6">
                    <h3 className="font-display text-base font-bold text-[#183153]">
                      Published Items
                    </h3>
                    {achievements.length === 0 ? (
                      <p className="rounded-lg border border-[#183153]/10 bg-[#F5F3ED]/40 p-6 text-sm text-[#526171]">
                        No achievement records published yet.
                      </p>
                    ) : (
                      achievements.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start justify-between gap-4 rounded-lg border border-[#183153]/10 bg-white p-4"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#2A8C82]">
                              {item.category} · {item.academicYear}
                            </p>
                            <p className="mt-1 font-display text-sm font-bold text-[#183153]">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs text-[#526171]">
                              {item.description}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteAchievement(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="rounded-md p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
