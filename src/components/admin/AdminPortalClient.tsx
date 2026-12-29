"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./AdminPortal.module.css";

type AppointmentStatus =
  | "pending_approval"
  | "called"
  | "confirmed"
  | "in_treatment"
  | "completed"
  | "cancelled";

interface AppointmentRecord {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime?: string;
  treatment: string;
  specialist: string;
  status: AppointmentStatus;
  salesNotes?: string;
  createdBy?: "website" | "admin";
  createdAt: string;
}

interface InquiryRecord {
  _id: string;
  fullName: string;
  phone: string;
  email: string;
  concern: string;
  message?: string;
  treatmentPage: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
}

interface ContactRecord {
  _id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
}

type MetaLeadPlatform = "facebook" | "instagram" | "meta";
type MetaLeadStatus = "new" | "contacted" | "booked" | "closed";

interface MetaLeadRecord {
  _id: string;
  leadgenId?: string;
  platform: MetaLeadPlatform;
  fullName: string;
  phone: string;
  email: string;
  concern?: string;
  campaignName?: string;
  adName?: string;
  formName?: string;
  salesNotes?: string;
  rawFields?: Record<string, string>;
  status: MetaLeadStatus;
  createdTime?: string;
  createdAt: string;
}

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  pending_approval: "Pending Approval",
  called: "Called / Follow-Up",
  confirmed: "Confirmed",
  in_treatment: "In Treatment",
  completed: "Completed",
  cancelled: "Cancelled",
};

const TIME_SLOTS = [
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:30 PM",
  "05:30 PM - 08:00 PM",
];

function formatDateIST(dateStr?: string): string {
  if (!dateStr) return "Not specified";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  const parsed = match
    ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
    : new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

function formatDateTimeIST(isoStr?: string): string {
  if (!isoStr) return "Not available";
  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) return isoStr;
  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(parsed);
  return `${formatted} IST`;
}

const TREATMENTS = [
  "skin-consultation",
  "hydra-facial",
  "chemical-peel",
  "acne-treatment",
  "anti-aging",
  "skin-rejuvenation",
  "laser-treatment",
  "hair-transplant",
  "other",
];

function badgeClass(status: AppointmentStatus) {
  switch (status) {
    case "pending_approval":
      return styles.badgePending;
    case "called":
      return styles.badgeCalled;
    case "confirmed":
      return styles.badgeConfirmed;
    case "in_treatment":
      return styles.badgeTreatment;
    case "completed":
      return styles.badgeCompleted;
    case "cancelled":
      return styles.badgeCancelled;
  }
}

function cleanWhatsappPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

export function AdminPortalClient({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);

  // Login + CAPTCHA state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // CRM data state
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [metaLeads, setMetaLeads] = useState<MetaLeadRecord[]>([]);
  const [loadingCrm, setLoadingCrm] = useState(false);
  const [crmError, setCrmError] = useState("");

  // UI filters
  const [activeTab, setActiveTab] = useState<
    "bookings" | "meta" | "inquiries" | "contacts"
  >("bookings");
  const [statusFilter, setStatusFilter] = useState<"all" | AppointmentStatus>(
    "all"
  );
  const [metaPlatformFilter, setMetaPlatformFilter] = useState<
    "all" | MetaLeadPlatform
  >("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Modals
  const [editingAppt, setEditingAppt] = useState<AppointmentRecord | null>(
    null
  );
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMetaLeadModal, setShowMetaLeadModal] = useState(false);
  const [convertingLeadId, setConvertingLeadId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [newMetaLead, setNewMetaLead] = useState({
    platform: "instagram" as MetaLeadPlatform,
    fullName: "",
    phone: "",
    email: "",
    concern: "",
    campaignName: "",
    adName: "",
    salesNotes: "",
  });

  // New booking form
  const [newBooking, setNewBooking] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "11:00 AM - 01:00 PM",
    treatment: "skin-consultation",
    specialist: "dr-priya-kaushik",
    status: "confirmed" as AppointmentStatus,
    salesNotes: "",
  });

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/captcha", { cache: "no-store" });
      const data = await res.json();
      setCaptchaQuestion(data.question || "");
      setCaptchaToken(data.token || "");
      setCaptchaAnswer("");
    } catch {
      setLoginError("Could not load security check.");
    }
  }, []);

  const loadCrmData = useCallback(async () => {
    setLoadingCrm(true);
    setCrmError("");
    try {
      const res = await fetch("/api/admin/crm", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to load CRM data");
      const data = await res.json();
      setAppointments(data.appointments || []);
      setInquiries(data.inquiries || []);
      setContacts(data.contacts || []);
      setMetaLeads(data.metaLeads || []);
    } catch {
      setCrmError("Could not load records. Please check database connection.");
    } finally {
      setLoadingCrm(false);
    }
  }, []);

  useEffect(() => {
    if (!authenticated) {
      loadCaptcha();
    } else {
      loadCrmData();
    }
  }, [authenticated, loadCaptcha, loadCrmData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          captchaAnswer,
          captchaToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Login failed");
        await loadCaptcha();
        return;
      }
      setAuthenticated(true);
      setPassword("");
      setCaptchaAnswer("");
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAppt) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/appointments/${editingAppt._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          preferredDate: editingAppt.preferredDate,
          preferredTime: editingAppt.preferredTime || "",
          treatment: editingAppt.treatment,
          specialist: editingAppt.specialist,
          status: editingAppt.status,
          salesNotes: editingAppt.salesNotes || "",
        }),
      });
      if (res.ok) {
        setEditingAppt(null);
        await loadCrmData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBooking),
      });
      if (res.ok) {
        if (convertingLeadId) {
          await fetch(`/api/admin/leads/meta/${convertingLeadId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: "booked" }),
          });
          setConvertingLeadId(null);
        }
        setShowCreateModal(false);
        setNewBooking({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          preferredDate: "",
          preferredTime: "11:00 AM - 01:00 PM",
          treatment: "skin-consultation",
          specialist: "dr-priya-kaushik",
          status: "confirmed",
          salesNotes: "",
        });
        await loadCrmData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCreateMetaLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/meta-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMetaLead),
      });
      if (res.ok) {
        setShowMetaLeadModal(false);
        setNewMetaLead({
          platform: "instagram",
          fullName: "",
          phone: "",
          email: "",
          concern: "",
          campaignName: "",
          adName: "",
          salesNotes: "",
        });
        setActiveTab("meta");
        await loadCrmData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleConvertMetaLead = (lead: MetaLeadRecord) => {
    const parts = lead.fullName.trim().split(/\s+/);
    const firstName = parts[0] || lead.fullName;
    const lastName = parts.slice(1).join(" ") || "-";
    const noteParts = [
      `Meta Lead (${lead.platform})`,
      lead.concern ? `Concern: ${lead.concern}` : "",
      lead.campaignName ? `Campaign: ${lead.campaignName}` : "",
      lead.salesNotes || "",
    ].filter(Boolean);

    setConvertingLeadId(lead._id);
    setNewBooking({
      firstName,
      lastName,
      phone: lead.phone || "",
      email: lead.email || "",
      preferredDate: "",
      preferredTime: "11:00 AM - 01:00 PM",
      treatment: "skin-consultation",
      specialist: "dr-priya-kaushik",
      status: "confirmed",
      salesNotes: noteParts.join(" | "),
    });
    setShowCreateModal(true);
  };

  const handleLeadStatus = async (
    type: "inquiry" | "contact" | "meta",
    id: string,
    status: "new" | "contacted" | "booked" | "closed"
  ) => {
    await fetch(`/api/admin/leads/${type}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await loadCrmData();
  };

  const stats = useMemo(() => {
    const pending = appointments.filter(
      (a) => a.status === "pending_approval"
    ).length;
    const called = appointments.filter((a) => a.status === "called").length;
    const confirmed = appointments.filter(
      (a) => a.status === "confirmed" || a.status === "in_treatment"
    ).length;
    const newMeta = metaLeads.filter((m) => m.status === "new").length;
    const leads =
      inquiries.filter((i) => i.status === "new").length +
      contacts.filter((c) => c.status === "new").length;
    return { pending, called, confirmed, newMeta, leads };
  }, [appointments, inquiries, contacts, metaLeads]);

  const filteredMetaLeads = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return metaLeads.filter((item) => {
      if (metaPlatformFilter !== "all" && item.platform !== metaPlatformFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.concern || "").toLowerCase().includes(q) ||
        (item.campaignName || "").toLowerCase().includes(q) ||
        (item.adName || "").toLowerCase().includes(q)
      );
    });
  }, [metaLeads, metaPlatformFilter, searchTerm]);

  const filteredAppointments = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return appointments.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        `${item.firstName} ${item.lastName}`.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.treatment.toLowerCase().includes(q)
      );
    });
  }, [appointments, statusFilter, searchTerm]);

  if (!authenticated) {
    return (
      <div className={styles.adminShell}>
        <div className={styles.loginWrap}>
          <form className={styles.loginCard} onSubmit={handleLogin}>
            <span className={styles.loginBadge}>Clinic Staff Only</span>
            <h1 className={styles.loginTitle}>DermaTrust Admin CRM</h1>
            <p className={styles.loginSub}>
              Sign in with your clinic password and security check to manage
              bookings and enquiries.
            </p>

            {loginError && <div className={styles.errorBox}>{loginError}</div>}

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="admin-user">
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                className={styles.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="admin-pass">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="admin-captcha">
                Security Check (CAPTCHA)
              </label>
              <div className={styles.captchaRow}>
                <div className={styles.captchaBox}>
                  {captchaQuestion || "Loading..."}
                </div>
                <button
                  type="button"
                  className={styles.refreshBtn}
                  onClick={loadCaptcha}
                >
                  New Puzzle
                </button>
              </div>
              <input
                id="admin-captcha"
                type="text"
                className={styles.input}
                placeholder="Type the answer"
                value={captchaAnswer}
                onChange={(e) => setCaptchaAnswer(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={loggingIn}
            >
              {loggingIn ? "Verifying..." : "Sign In to CRM"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminShell}>
      <div className={styles.crmContainer}>
        <div className={styles.topHeader}>
          <div>
            <h1>DermaTrust Clinic CRM</h1>
            <p>
              Manage booking approvals, sales follow-ups, date/time updates, and
              patient enquiries.
            </p>
          </div>
          <div className={styles.headerActions}>
            <button
              type="button"
              className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
              onClick={() => {
                setConvertingLeadId(null);
                setShowCreateModal(true);
              }}
            >
              + New Booking
            </button>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={() => setShowMetaLeadModal(true)}
            >
              + Add Meta Lead
            </button>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={loadCrmData}
            >
              {loadingCrm ? "Refreshing..." : "Refresh"}
            </button>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>

        {crmError && <div className={styles.errorBox}>{crmError}</div>}

        <div className={styles.statsGrid}>
          <div className={`${styles.statCard} ${styles.statCardHighlight}`}>
            <div className={styles.statLabel}>Pending Approval (Call Now)</div>
            <div className={styles.statValue}>{stats.pending}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Called / Follow-Up</div>
            <div className={styles.statValue}>{stats.called}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Confirmed &amp; In Treatment</div>
            <div className={styles.statValue}>{stats.confirmed}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Meta Leads (New)</div>
            <div className={styles.statValue}>{stats.newMeta}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Website Enquiries</div>
            <div className={styles.statValue}>{stats.leads}</div>
          </div>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.tabs}>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "bookings" ? styles.tabBtnActive : ""}`}
              onClick={() => setActiveTab("bookings")}
            >
              Bookings ({appointments.length})
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "meta" ? styles.tabBtnActive : ""}`}
              onClick={() => setActiveTab("meta")}
            >
              Meta Leads ({metaLeads.length})
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "inquiries" ? styles.tabBtnActive : ""}`}
              onClick={() => setActiveTab("inquiries")}
            >
              Treatment Enquiries ({inquiries.length})
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${activeTab === "contacts" ? styles.tabBtnActive : ""}`}
              onClick={() => setActiveTab("contacts")}
            >
              Contact Messages ({contacts.length})
            </button>
          </div>

          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search name, phone, treatment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {activeTab === "bookings" && (
          <>
            <div className={styles.filterPills}>
              {(
                [
                  ["all", "All"],
                  ["pending_approval", "Pending Approval"],
                  ["called", "Called"],
                  ["confirmed", "Confirmed"],
                  ["in_treatment", "In Treatment"],
                  ["completed", "Completed"],
                  ["cancelled", "Cancelled"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.pill} ${statusFilter === key ? styles.pillActive : ""}`}
                  onClick={() => setStatusFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.crmTable}>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Contact</th>
                    <th>Preferred Date &amp; Time</th>
                    <th>Treatment</th>
                    <th>Submitted (IST)</th>
                    <th>Status</th>
                    <th>Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((appt) => (
                    <tr key={appt._id}>
                      <td>
                        <div className={styles.cellPrimary}>
                          {appt.firstName} {appt.lastName}
                        </div>
                        <div className={styles.cellSub}>
                          {appt.createdBy === "admin" ? "Walk-in / Admin" : "Website"}
                        </div>
                      </td>
                      <td>
                        <div>{appt.phone}</div>
                        <div className={styles.cellSub}>{appt.email}</div>
                      </td>
                      <td>
                        <div className={styles.cellPrimary}>
                          {formatDateIST(appt.preferredDate)}
                        </div>
                        <div className={styles.cellSub}>
                          {appt.preferredTime || "To be confirmed on call"}
                        </div>
                      </td>
                      <td>{appt.treatment}</td>
                      <td>{formatDateTimeIST(appt.createdAt)}</td>
                      <td>
                        <span className={`${styles.badge} ${badgeClass(appt.status)}`}>
                          {STATUS_LABELS[appt.status] || appt.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.cellNote}>
                          {appt.salesNotes || "—"}
                        </div>
                      </td>
                      <td>
                        <div className={styles.tableActions}>
                          <a href={`tel:${appt.phone}`} className={styles.quickLink}>
                            Call
                          </a>
                          <a
                            href={`https://wa.me/${cleanWhatsappPhone(appt.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.quickLink}
                          >
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
                            style={{ padding: "6px 10px", fontSize: "12px" }}
                            onClick={() => setEditingAppt(appt)}
                          >
                            Edit / Approve
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <tr>
                      <td colSpan={8} className={styles.emptyCell}>
                        No bookings match the current filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "meta" && (
          <>
            <div className={styles.filterPills}>
              {(
                [
                  ["all", "All Platforms"],
                  ["instagram", "Instagram"],
                  ["facebook", "Facebook"],
                  ["meta", "Meta"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.pill} ${metaPlatformFilter === key ? styles.pillActive : ""}`}
                  onClick={() => setMetaPlatformFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.crmTable}>
                <thead>
                  <tr>
                    <th>Lead Name</th>
                    <th>Platform</th>
                    <th>Contact</th>
                    <th>Concern</th>
                    <th>Campaign / Ad</th>
                    <th>Received (IST)</th>
                    <th>Status</th>
                    <th>Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMetaLeads.map((lead) => (
                    <tr key={lead._id}>
                      <td>
                        <div className={styles.cellPrimary}>{lead.fullName}</div>
                      </td>
                      <td>
                        <span className={`${styles.badge} ${styles.badgeTreatment}`}>
                          {lead.platform.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div>{lead.phone || "Not provided"}</div>
                        {lead.email && (
                          <div className={styles.cellSub}>{lead.email}</div>
                        )}
                      </td>
                      <td>{lead.concern || "—"}</td>
                      <td>
                        <div>{lead.campaignName || "—"}</div>
                        {lead.adName && (
                          <div className={styles.cellSub}>{lead.adName}</div>
                        )}
                      </td>
                      <td>{formatDateTimeIST(lead.createdTime || lead.createdAt)}</td>
                      <td>
                        <span
                          className={`${styles.badge} ${
                            lead.status === "new"
                              ? styles.badgePending
                              : lead.status === "booked"
                                ? styles.badgeConfirmed
                                : styles.badgeCalled
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.cellNote}>
                          {lead.salesNotes || "—"}
                        </div>
                      </td>
                      <td>
                        <div className={styles.tableActions}>
                          {lead.phone && (
                            <>
                              <a href={`tel:${lead.phone}`} className={styles.quickLink}>
                                Call
                              </a>
                              <a
                                href={`https://wa.me/${cleanWhatsappPhone(lead.phone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.quickLink}
                              >
                                WhatsApp
                              </a>
                            </>
                          )}
                          <button
                            type="button"
                            className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
                            style={{ padding: "6px 10px", fontSize: "12px" }}
                            onClick={() => handleConvertMetaLead(lead)}
                          >
                            Book
                          </button>
                          <select
                            className={styles.tableSelect}
                            value={lead.status}
                            onChange={(e) =>
                              handleLeadStatus(
                                "meta",
                                lead._id,
                                e.target.value as MetaLeadStatus
                              )
                            }
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="booked">Booked</option>
                            <option value="closed">Closed</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredMetaLeads.length === 0 && (
                    <tr>
                      <td colSpan={9} className={styles.emptyCell}>
                        No Meta leads yet. Connect your Meta Lead Ads webhook to{" "}
                        <code>/api/meta/webhook</code> or click &ldquo;+ Add Meta
                        Lead&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "inquiries" && (
          <div className={styles.tableWrap}>
            <table className={styles.crmTable}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Concern</th>
                  <th>Source Page</th>
                  <th>Submitted (IST)</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td>
                      <div className={styles.cellPrimary}>{inq.fullName}</div>
                    </td>
                    <td>
                      <div>{inq.phone}</div>
                      <div className={styles.cellSub}>{inq.email}</div>
                    </td>
                    <td>{inq.concern}</td>
                    <td>{inq.treatmentPage}</td>
                    <td>{formatDateTimeIST(inq.createdAt)}</td>
                    <td>
                      <div className={styles.cellNote}>{inq.message || "—"}</div>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${styles.badgeCalled}`}>
                        {inq.status}
                      </span>
                    </td>
                    <td>
                      <div className={styles.tableActions}>
                        <a href={`tel:${inq.phone}`} className={styles.quickLink}>
                          Call
                        </a>
                        <a
                          href={`https://wa.me/${cleanWhatsappPhone(inq.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.quickLink}
                        >
                          WhatsApp
                        </a>
                        <select
                          className={styles.tableSelect}
                          value={inq.status}
                          onChange={(e) =>
                            handleLeadStatus(
                              "inquiry",
                              inq._id,
                              e.target.value as "new" | "contacted" | "closed"
                            )
                          }
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
                {inquiries.length === 0 && (
                  <tr>
                    <td colSpan={8} className={styles.emptyCell}>
                      No treatment enquiries yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "contacts" && (
          <div className={styles.tableWrap}>
            <table className={styles.crmTable}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Submitted (IST)</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((msg) => (
                  <tr key={msg._id}>
                    <td>
                      <div className={styles.cellPrimary}>
                        {msg.firstName} {msg.lastName}
                      </div>
                    </td>
                    <td>
                      <div>{msg.phone}</div>
                      <div className={styles.cellSub}>{msg.email}</div>
                    </td>
                    <td>{formatDateTimeIST(msg.createdAt)}</td>
                    <td>
                      <div className={styles.cellNote}>{msg.message}</div>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${styles.badgeCalled}`}>
                        {msg.status}
                      </span>
                    </td>
                    <td>
                      <div className={styles.tableActions}>
                        <a href={`tel:${msg.phone}`} className={styles.quickLink}>
                          Call
                        </a>
                        <a
                          href={`https://wa.me/${cleanWhatsappPhone(msg.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.quickLink}
                        >
                          WhatsApp
                        </a>
                        <select
                          className={styles.tableSelect}
                          value={msg.status}
                          onChange={(e) =>
                            handleLeadStatus(
                              "contact",
                              msg._id,
                              e.target.value as "new" | "contacted" | "closed"
                            )
                          }
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
                {contacts.length === 0 && (
                  <tr>
                    <td colSpan={6} className={styles.emptyCell}>
                      No contact messages yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editingAppt && (
        <div className={styles.modalBackdrop}>
          <form className={styles.modalCard} onSubmit={handleSaveEdit}>
            <div className={styles.modalHeader}>
              <h2>
                Update Booking — {editingAppt.firstName} {editingAppt.lastName}
              </h2>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setEditingAppt(null)}
              >
                ×
              </button>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Confirmed Date</label>
                <input
                  type="date"
                  className={styles.input}
                  value={editingAppt.preferredDate}
                  onChange={(e) =>
                    setEditingAppt({
                      ...editingAppt,
                      preferredDate: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Confirmed Time Slot</label>
                <select
                  className={styles.select}
                  value={editingAppt.preferredTime || ""}
                  onChange={(e) =>
                    setEditingAppt({
                      ...editingAppt,
                      preferredTime: e.target.value,
                    })
                  }
                >
                  <option value="">Not set yet</option>
                  {editingAppt.preferredTime &&
                    !TIME_SLOTS.includes(editingAppt.preferredTime) && (
                      <option value={editingAppt.preferredTime}>
                        {editingAppt.preferredTime}
                      </option>
                    )}
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Booking Status</label>
                <select
                  className={styles.select}
                  value={editingAppt.status}
                  onChange={(e) =>
                    setEditingAppt({
                      ...editingAppt,
                      status: e.target.value as AppointmentStatus,
                    })
                  }
                >
                  {Object.entries(STATUS_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Treatment</label>
                <select
                  className={styles.select}
                  value={editingAppt.treatment}
                  onChange={(e) =>
                    setEditingAppt({
                      ...editingAppt,
                      treatment: e.target.value,
                    })
                  }
                >
                  {TREATMENTS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Sales / Clinic Notes</label>
              <textarea
                className={styles.textarea}
                placeholder="Notes from call with patient..."
                value={editingAppt.salesNotes || ""}
                onChange={(e) =>
                  setEditingAppt({ ...editingAppt, salesNotes: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save & Update Booking"}
            </button>
          </form>
        </div>
      )}

      {showCreateModal && (
        <div className={styles.modalBackdrop}>
          <form className={styles.modalCard} onSubmit={handleCreateBooking}>
            <div className={styles.modalHeader}>
              <h2>Create New Booking</h2>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setShowCreateModal(false)}
              >
                ×
              </button>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>First Name</label>
                <input
                  type="text"
                  className={styles.input}
                  value={newBooking.firstName}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, firstName: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Last Name</label>
                <input
                  type="text"
                  className={styles.input}
                  value={newBooking.lastName}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, lastName: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Phone</label>
                <input
                  type="tel"
                  className={styles.input}
                  value={newBooking.phone}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, phone: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Email (Optional)</label>
                <input
                  type="email"
                  className={styles.input}
                  value={newBooking.email}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Date</label>
                <input
                  type="date"
                  className={styles.input}
                  value={newBooking.preferredDate}
                  onChange={(e) =>
                    setNewBooking({
                      ...newBooking,
                      preferredDate: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Time Slot</label>
                <select
                  className={styles.select}
                  value={newBooking.preferredTime}
                  onChange={(e) =>
                    setNewBooking({
                      ...newBooking,
                      preferredTime: e.target.value,
                    })
                  }
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Treatment</label>
                <select
                  className={styles.select}
                  value={newBooking.treatment}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, treatment: e.target.value })
                  }
                >
                  {TREATMENTS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Status</label>
                <select
                  className={styles.select}
                  value={newBooking.status}
                  onChange={(e) =>
                    setNewBooking({
                      ...newBooking,
                      status: e.target.value as AppointmentStatus,
                    })
                  }
                >
                  {Object.entries(STATUS_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Notes</label>
              <textarea
                className={styles.textarea}
                value={newBooking.salesNotes}
                onChange={(e) =>
                  setNewBooking({ ...newBooking, salesNotes: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={saving}
            >
              {saving ? "Creating..." : "Create Booking"}
            </button>
          </form>
        </div>
      )}

      {showMetaLeadModal && (
        <div className={styles.modalBackdrop}>
          <form className={styles.modalCard} onSubmit={handleCreateMetaLead}>
            <div className={styles.modalHeader}>
              <h2>Add Meta / Instagram / Facebook Lead</h2>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setShowMetaLeadModal(false)}
              >
                ×
              </button>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Platform</label>
                <select
                  className={styles.select}
                  value={newMetaLead.platform}
                  onChange={(e) =>
                    setNewMetaLead({
                      ...newMetaLead,
                      platform: e.target.value as MetaLeadPlatform,
                    })
                  }
                >
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="meta">Meta</option>
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  value={newMetaLead.fullName}
                  onChange={(e) =>
                    setNewMetaLead({ ...newMetaLead, fullName: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Phone</label>
                <input
                  type="tel"
                  className={styles.input}
                  value={newMetaLead.phone}
                  onChange={(e) =>
                    setNewMetaLead({ ...newMetaLead, phone: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Email (Optional)</label>
                <input
                  type="email"
                  className={styles.input}
                  value={newMetaLead.email}
                  onChange={(e) =>
                    setNewMetaLead({ ...newMetaLead, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Concern / Treatment</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="e.g. Acne, Laser, Hair Fall"
                  value={newMetaLead.concern}
                  onChange={(e) =>
                    setNewMetaLead({ ...newMetaLead, concern: e.target.value })
                  }
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Campaign Name</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Optional"
                  value={newMetaLead.campaignName}
                  onChange={(e) =>
                    setNewMetaLead({
                      ...newMetaLead,
                      campaignName: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Notes</label>
              <textarea
                className={styles.textarea}
                value={newMetaLead.salesNotes}
                onChange={(e) =>
                  setNewMetaLead({ ...newMetaLead, salesNotes: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Meta Lead"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
