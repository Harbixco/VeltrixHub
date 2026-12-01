import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  getPersonalizedDemoUrl,
  generatePitchContent,
  buildWhatsAppPitchUrl,
  buildWhatsAppFollowUpUrl,
  buildWhatsApp3DayFollowUpUrl,
  buildWhatsAppBreakupUrl,
  buildWhatsAppCrossTouchUrl,
  buildWhatsAppHotLeadUrl,
  getFollowUpElapsedInfo,
  cleanEmail,
  formatNigerianWhatsApp,
  NIGERIAN_STATES,
  DEAL_STAGES,
  OBJECTION_PLAYBOOK,
  formatObjectionReply,
} from "../../api/_outreachCore.js";
import { FaWhatsapp } from "react-icons/fa";
import {
  Mail,
  Send,
  Server,
  CheckCircle2,
  Clock,
  Users,
  ExternalLink,
  Copy,
  Check,
  Eye,
  Plus,
  Search,
  ShieldCheck,
  Terminal,
  Download,
  MapPin,
  ChevronDown,
  ChevronUp,
  X,
  RefreshCw,
  MousePointerClick,
  Flame,
  Play,
  Loader2,
  AlertCircle,
  RotateCw,
  Phone,
  Inbox,
  Square,
  LogOut,
  Menu,
  BarChart3,
  LayoutDashboard,
  Briefcase,
  TrendingUp,
} from "lucide-react";

// Fallback seed leads matching leads_veltrixhub.csv
const INITIAL_LEADS = [
  {
    id: 1,
    business_name: "Apex Painting Services",
    contact_name: "Mr. Adebayo",
    email: "adebayo@apexpaint.ng",
    niche: "painting",
    city: "Lagos",
    demo_url: "https://veltrixhub.ng/painting",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 2,
    business_name: "Sparkle Cleaning Pro",
    contact_name: "Mrs. Fatima",
    email: "fatima@sparklepro.ng",
    niche: "cleaning",
    city: "Abuja",
    demo_url: "https://veltrixhub.ng/cleaning",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 3,
    business_name: "Crown Auto Specialists",
    contact_name: "Mr. Tunde",
    email: "tunde@crownauto.ng",
    niche: "auto-repair",
    city: "Lagos",
    demo_url: "https://veltrixhub.ng/auto-repair",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 4,
    business_name: "Solid Rock Construction",
    contact_name: "Engr. Kola",
    email: "kola@solidrockconst.ng",
    niche: "contractor",
    city: "Ibadan",
    demo_url: "https://veltrixhub.ng/contractor",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 5,
    business_name: "Pearl Smiles Dental",
    contact_name: "Dr. Funke",
    email: "funke@pearlsmiles.ng",
    niche: "dental-care",
    city: "Abuja",
    demo_url: "https://veltrixhub.ng/dental-care",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 6,
    business_name: "Heritage Legal Partners",
    contact_name: "Barr. Nnamdi",
    email: "nnamdi@heritagelegal.ng",
    niche: "personal-injury",
    city: "Lagos",
    demo_url: "https://veltrixhub.ng/personal-injury",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 7,
    business_name: "Volt Electrical Solutions",
    contact_name: "Engr. Uche",
    email: "uche@voltelectrical.ng",
    niche: "electrical",
    city: "Port Harcourt",
    demo_url: "https://veltrixhub.ng/electrical",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 8,
    business_name: "Shield Pest Control",
    contact_name: "Mr. Hassan",
    email: "hassan@shieldpest.ng",
    niche: "pest-control",
    city: "Abuja",
    demo_url: "https://veltrixhub.ng/pest-control",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 9,
    business_name: "Zarah Luxury Boutique",
    contact_name: "Zarah",
    email: "zarah@zarahboutique.ng",
    niche: "fashion",
    city: "Lagos",
    demo_url: "https://veltrixhub.ng/fashion",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 10,
    business_name: "Aroma Royale Parfums",
    contact_name: "Aisha",
    email: "aisha@aromaroyale.ng",
    niche: "perfumes",
    city: "Abuja",
    demo_url: "https://veltrixhub.ng/perfumes",
    status: "pending",
    sent_at: "",
    sent_by: ""
  },
  {
    id: 11,
    business_name: "TechNexus Gadgets",
    contact_name: "Mr. Dayo",
    email: "dayo@technexus.ng",
    niche: "tech-gadgets",
    city: "Lagos",
    demo_url: "https://veltrixhub.ng/tech-gadgets",
    status: "pending",
    sent_at: "",
    sent_by: ""
  }
];

const SENDERS = [
  {
    id: "kayode",
    name: "Kayode | Veltrix Hub",
    email: "kayode@veltrixhub.ng",
    daily_limit: 25,
    status: "Ready",
    role: "Senior Sales Partner"
  },
  {
    id: "christopher",
    name: "Christopher | Veltrix Hub",
    email: "christopher@veltrixhub.ng",
    daily_limit: 25,
    status: "Ready",
    role: "Client Outreach Strategist"
  },
  {
    id: "william",
    name: "William | Veltrix Hub",
    email: "william@veltrixhub.ng",
    daily_limit: 25,
    status: "Ready",
    role: "Agency Director"
  }
];

export const getDemoUrl = (lead) => getPersonalizedDemoUrl(lead);

export default function OutreachDashboard() {
  const { user, logout } = useAuth();
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNiche, setSelectedNiche] = useState("all");
  const [activeTab, setActiveTab] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatsappLeads, setWhatsappLeads] = useState([]);
  const [isLoadingWhatsapp, setIsLoadingWhatsapp] = useState(false);
  const [previewLead, setPreviewLead] = useState(null);
  const [copiedCmd, setCopiedCmd] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showManualCommands, setShowManualCommands] = useState(false);
  const [followUpChannelFilter, setFollowUpChannelFilter] = useState("all");
  const [followUpStageFilter, setFollowUpStageFilter] = useState("due");
  const [sendingFollowUpId, setSendingFollowUpId] = useState("");
  const [sendingBreakupId, setSendingBreakupId] = useState("");
  const [selectedPlaybookLeadKey, setSelectedPlaybookLeadKey] = useState("");
  const [selectedObjectionId, setSelectedObjectionId] = useState(OBJECTION_PLAYBOOK[0]?.id || "price_high");
  const [copiedPlaybookId, setCopiedPlaybookId] = useState("");
  const [savingDealKey, setSavingDealKey] = useState("");
  const [promoteLeadKey, setPromoteLeadKey] = useState("");

  // Tracking metrics
  const [trackingSummary, setTrackingSummary] = useState({
    unique_opened: 0,
    total_opens: 0,
    unique_clicked: 0,
    total_clicks: 0,
    total_tracked_leads: 0,
  });
  const [trackingRecords, setTrackingRecords] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Lead Extraction State
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractCount, setExtractCount] = useState(10);
  const [extractNiche, setExtractNiche] = useState("all");
  const [extractState, setExtractState] = useState("all");
  const [activeRotationState, setActiveRotationState] = useState({
    currentState: "Lagos",
    currentCity: "Lagos",
    stateIndex: 0,
    totalStates: NIGERIAN_STATES.length,
    completedStates: [],
  });
  const [extractStatus, setExtractStatus] = useState("");
  const [extractAlert, setExtractAlert] = useState(null);
  const extractStopRef = useRef(false);

  // Outreach Dispatch State
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchRunning, setDispatchRunning] = useState(false);
  const [dispatchLogs, setDispatchLogs] = useState([]);
  const [dispatchAlert, setDispatchAlert] = useState(null);
  const [dispatchProgress, setDispatchProgress] = useState({
    sent: 0,
    total: 0,
    pending: 0,
    percent: 0,
    followUpDue: 0,
    currentStep: "",
    currentSender: "",
    currentRecipient: "",
    statusDetail: "Engine Standby: 3 Zoho Mailboxes Ready",
    isDelaying: false,
    delaySeconds: 0,
    isCompleted: false,
  });
  const logTerminalRef = useRef(null);
  const dispatchStopRef = useRef(false);

  // Inbound Responses State
  const [responses, setResponses] = useState([]);
  const [responsesNotice, setResponsesNotice] = useState("");
  const [showLogReplyModal, setShowLogReplyModal] = useState(false);
  const [newReplyNote, setNewReplyNote] = useState({
    email: "",
    business_name: "",
    message: "",
    channel: "Email",
  });

  const [newLead, setNewLead] = useState({
    business_name: "",
    contact_name: "",
    email: "",
    niche: "painting",
    city: "Lagos",
    demo_url: "https://veltrixhub.ng/painting"
  });

  // Base API URL helper
  const getApiUrl = (path) => {
    return path;
  };

  // 1. Fetch live leads from MongoDB / CSV
  const fetchLeads = async () => {
    setIsLoadingLeads(true);
    try {
      const res = await fetch(getApiUrl("/api/extract?get_leads=true"));
      if (res.ok) {
        const rawText = await res.text();
        try {
          const data = JSON.parse(rawText);
          if (data.success && Array.isArray(data.leads)) {
            if (data.leads.length > 0) {
              const sanitized = data.leads.map((l) => ({
                ...l,
                demo_url: getDemoUrl(l),
              }));
              setLeads(sanitized);
            }
            if (data.cursor) {
              setActiveRotationState((prev) => ({ ...prev, ...data.cursor }));
            }
          }
        } catch (jsonErr) {
          console.warn("Notice parsing live leads:", jsonErr.message);
        }
      }
    } catch (err) {
      console.warn("Notice loading saved leads:", err);
    } finally {
      setIsLoadingLeads(false);
    }
  };

  // 1B. Fetch WhatsApp No-Website Leads
  const fetchWhatsappLeads = async () => {
    setIsLoadingWhatsapp(true);
    try {
      const res = await fetch(getApiUrl("/api/extract?get_whatsapp_leads=true"));
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.leads)) {
          setWhatsappLeads(data.leads);
        }
      }
    } catch (err) {
      console.warn("Notice loading WhatsApp leads:", err);
    } finally {
      setIsLoadingWhatsapp(false);
    }
  };

  const handleMarkWhatsappStatus = async (lead, nextStatus) => {
    const mode =
      nextStatus === "whatsapp_breakup_sent"
        ? "mark_whatsapp_breakup_sent"
        : nextStatus === "whatsapp_followup_sent"
          ? "mark_whatsapp_followup_sent"
          : nextStatus === "whatsapp_sent"
            ? "mark_whatsapp_sent"
            : "mark_whatsapp_ready";
    const nowIso = new Date().toISOString();
    setWhatsappLeads((prev) =>
      prev.map((item) =>
        item.whatsapp_digits === lead.whatsapp_digits
          ? {
              ...item,
              status: nextStatus,
              whatsapp_sent_at: nextStatus === "whatsapp_sent" ? nowIso : nextStatus === "whatsapp_ready" ? "" : item.whatsapp_sent_at,
              whatsapp_followup_sent_at: nextStatus === "whatsapp_followup_sent" ? nowIso : nextStatus === "whatsapp_ready" ? "" : item.whatsapp_followup_sent_at,
              whatsapp_breakup_sent_at: nextStatus === "whatsapp_breakup_sent" ? nowIso : nextStatus === "whatsapp_ready" ? "" : item.whatsapp_breakup_sent_at,
              updatedAt: nowIso,
            }
          : item
      )
    );
    try {
      await fetch(getApiUrl("/api/dispatch"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, whatsapp_digits: lead.whatsapp_digits }),
      });
    } catch (err) {
      console.warn("Notice updating WhatsApp status:", err);
    }
  };

  const handleSingleEmailFollowUp = async (lead) => {
    if (!lead?.email || sendingFollowUpId) return;
    setSendingFollowUpId(lead.email);
    setDispatchAlert(null);
    try {
      const res = await fetch(getApiUrl("/api/dispatch"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "followup",
          targetEmail: lead.email,
          batchSize: 1,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDispatchAlert({
          type: "success",
          message: `3-day follow-up email dispatched to ${lead.business_name} (${lead.email}).`,
        });
        await fetchLeads();
        await fetchDispatchStatus();
      } else {
        setDispatchAlert({
          type: "error",
          message: data.error || `Failed to follow up ${lead.email}.`,
        });
      }
    } catch (err) {
      setDispatchAlert({
        type: "error",
        message: `Error sending follow-up: ${err.message}`,
      });
    } finally {
      setSendingFollowUpId("");
    }
  };

  const handleSingleEmailBreakup = async (lead) => {
    if (!lead?.email || sendingBreakupId) return;
    setSendingBreakupId(lead.email);
    setDispatchAlert(null);
    try {
      const res = await fetch(getApiUrl("/api/dispatch"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "breakup",
          targetEmail: lead.email,
          batchSize: 1,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDispatchAlert({
          type: "success",
          message: `Day 7+ closing nudge email dispatched to ${lead.business_name} (${lead.email}).`,
        });
        await fetchLeads();
        await fetchDispatchStatus();
      } else {
        setDispatchAlert({
          type: "error",
          message: data.error || `Failed to send closing nudge to ${lead.email}.`,
        });
      }
    } catch (err) {
      setDispatchAlert({
        type: "error",
        message: `Error sending closing nudge: ${err.message}`,
      });
    } finally {
      setSendingBreakupId("");
    }
  };

  const handleUpdateDealStage = async (lead, nextStage, nextValue, nextNotes) => {
    if (!lead) return;
    const key = lead.email || lead.whatsapp_digits || lead.id;
    const resolvedValue =
      typeof nextValue === "number" && !Number.isNaN(nextValue)
        ? nextValue
        : Number(lead.deal_value || 0);
    const resolvedNotes = typeof nextNotes === "string" ? nextNotes : lead.deal_notes || "";
    const nowIso = new Date().toISOString();
    setSavingDealKey(key);

    if (lead.email) {
      setLeads((prev) =>
        prev.map((item) =>
          item.email === lead.email
            ? {
                ...item,
                deal_stage: nextStage,
                deal_value: resolvedValue,
                deal_notes: resolvedNotes,
                deal_updated_at: nowIso,
              }
            : item
        )
      );
    }
    if (lead.whatsapp_digits) {
      setWhatsappLeads((prev) =>
        prev.map((item) =>
          item.whatsapp_digits === lead.whatsapp_digits
            ? {
                ...item,
                deal_stage: nextStage,
                deal_value: resolvedValue,
                deal_notes: resolvedNotes,
                deal_updated_at: nowIso,
              }
            : item
        )
      );
    }

    try {
      await fetch(getApiUrl("/api/dispatch"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "update_deal_stage",
          email: lead.email || "",
          whatsapp_digits: lead.whatsapp_digits || "",
          deal_stage: nextStage,
          deal_value: resolvedValue,
          deal_notes: resolvedNotes,
        }),
      });
    } catch (err) {
      console.warn("Notice updating deal stage:", err);
    } finally {
      setSavingDealKey("");
    }
  };

  // 2. Fetch email open & click tracking metrics
  const fetchTracking = async () => {
    setIsRefreshing(true);
    try {
      const endpoint = getApiUrl("/api/track?stats=true");
      const res = await fetch(endpoint);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setTrackingSummary(data.summary || {});
          setTrackingRecords(data.records || []);
        }
      }
    } catch (err) {
      console.warn("Tracking API fetch notice:", err);
    } finally {
      setIsRefreshing(false);
    }
  };

  // 3. Fetch dispatch process status & logs
  const fetchDispatchStatus = async () => {
    try {
      const res = await fetch(getApiUrl("/api/dispatch?status=true"));
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setDispatchRunning(Boolean(data.isRunning));
          if (data.progress) {
            setDispatchProgress((prev) => ({
              ...prev,
              ...data.progress,
              isCompleted: Boolean(data.isCompleted),
            }));
          }
          if (Array.isArray(data.lastLogs) && data.lastLogs.length > 0) {
            setDispatchLogs(data.lastLogs);
          }
          if (data.isRunning) {
            fetchLeads();
          }
        }
      }
    } catch (err) {
      console.warn("Dispatch status notice:", err);
    }
  };

  // 4. Fetch Inbound Responses
  const fetchResponses = async () => {
    try {
      const res = await fetch(getApiUrl("/api/responses"));
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setResponses(data.replies || []);
          if (data.notice) setResponsesNotice(data.notice);
        }
      }
    } catch (err) {
      console.warn("Notice loading inbound responses:", err);
    }
  };

  const handleLogResponse = async (e) => {
    e?.preventDefault();
    if (!newReplyNote.email) return;
    try {
      const res = await fetch(getApiUrl("/api/responses"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReplyNote),
      });
      if (res.ok) {
        setShowLogReplyModal(false);
        setNewReplyNote({ email: "", business_name: "", message: "", channel: "Email" });
        await fetchResponses();
        await fetchLeads();
      }
    } catch (err) {
      console.warn("Notice recording reply:", err);
    }
  };

  // Auto-scroll log terminal on update
  useEffect(() => {
    if (logTerminalRef.current) {
      logTerminalRef.current.scrollTop = logTerminalRef.current.scrollHeight;
    }
  }, [dispatchLogs]);

  // Initial load
  useEffect(() => {
    fetchLeads();
    fetchWhatsappLeads();
    fetchTracking();
    fetchDispatchStatus();
    fetchResponses();

    const trackInterval = setInterval(() => {
      fetchTracking();
      fetchResponses();
    }, 15000);
    return () => clearInterval(trackInterval);
  }, []);

  // Automated 2:00 PM Daily Pitching Batch Trigger (Active Tab Auto-Runner)
  const autoTriggered2pmRef = useRef(false);
  useEffect(() => {
    const check2pmSchedule = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();

      // Trigger daily at 2:00 PM (14:00 - 14:05 window)
      if (hours === 14 && minutes <= 5 && !autoTriggered2pmRef.current) {
        if (!dispatchRunning && !isDispatching && (dispatchProgress?.sentToday || 0) < 75) {
          autoTriggered2pmRef.current = true;
          setDispatchAlert({
            type: "success",
            message: "Automated 2:00 PM schedule reached: launching daily 75 pitching batch.",
          });
          handleStartDispatch("send");
        }
      }

      // Reset trigger lock outside 2:00 PM
      if (hours !== 14) {
        autoTriggered2pmRef.current = false;
      }
    };

    const scheduleInterval = setInterval(check2pmSchedule, 30000);
    check2pmSchedule();
    return () => clearInterval(scheduleInterval);
  }, [dispatchRunning, isDispatching, dispatchProgress]);

  // Dispatch polling when active
  useEffect(() => {
    let dispatchInterval = null;
    if (dispatchRunning) {
      dispatchInterval = setInterval(fetchDispatchStatus, 2500);
    }
    return () => {
      if (dispatchInterval) clearInterval(dispatchInterval);
    };
  }, [dispatchRunning]);

  // Handle Batched Nigerian Lead Extraction (prevents Vercel serverless timeouts & rotates across all 37 states)
  const runBatchedExtraction = async (requestedTotal, isDailyAuto = false) => {
    if (isExtracting) return;
    setIsExtracting(true);
    setExtractAlert(null);
    extractStopRef.current = false;

    const targetRegionLabel =
      extractState === "all"
        ? `Auto-Rotating Nigerian States (starting at ${activeRotationState.currentState})`
        : `${extractState} State, Nigeria`;
    setExtractStatus(`Connecting to Google Places API for ${targetRegionLabel}...`);

    let totalAdded = 0;
    let zeroHitBatches = 0;
    let latestState = activeRotationState.currentState;
    const maxBatches = isDailyAuto ? 18 : Math.max(Math.ceil(requestedTotal / 5) + 2, 3);

    try {
      for (let b = 0; b < maxBatches; b++) {
        if (extractStopRef.current || totalAdded >= requestedTotal) break;

        const batchTarget = Math.min(5, requestedTotal - totalAdded);
        setExtractStatus(
          `Batch ${b + 1}: Prospecting ${latestState} State, Nigeria (${totalAdded}/${requestedTotal} verified leads found)...`
        );

        const payload = {
          mode: isDailyAuto ? "daily" : "manual",
          count: batchTarget,
          niche: extractNiche === "all" ? null : extractNiche,
          state: extractState === "all" ? null : extractState,
        };

        const res = await fetch(getApiUrl("/api/extract"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const rawText = await res.text();
        let data;
        try {
          data = JSON.parse(rawText);
        } catch {
          throw new Error(
            res.status === 504 || res.status === 502
              ? `Gateway timeout (${res.status}) while crawling. Partial leads (${totalAdded}) were saved.`
              : `Server returned non-JSON response (${res.status}): ${rawText.slice(0, 100)}`
          );
        }

        if (!data.success) {
          throw new Error(data.error || "Failed to extract leads.");
        }

        const batchAdded = Number(data.added_count || 0);
        totalAdded += batchAdded;
        if (data.currentState) {
          latestState = data.currentState;
          setActiveRotationState({
            currentState: data.currentState,
            currentCity: data.currentCity || data.currentState,
            stateIndex: data.stateIndex || 0,
            totalStates: data.totalStates || NIGERIAN_STATES.length,
            completedStates: data.completedStates || [],
          });
        }

        if (batchAdded > 0) {
          zeroHitBatches = 0;
          await fetchLeads();
        } else {
          zeroHitBatches++;
        }

        if (zeroHitBatches >= 4) {
          break;
        }
      }

      await fetchLeads();
      setExtractAlert({
        type: "success",
        message: extractStopRef.current
          ? `Extraction paused. Saved ${totalAdded} verified Nigerian businesses (Active state: ${latestState}).`
          : `Successfully extracted ${totalAdded} verified Nigerian businesses. Active state cursor: ${latestState}.`,
      });
    } catch (err) {
      setExtractAlert({
        type: "error",
        message: `Extraction encountered an error: ${err.message}`,
      });
    } finally {
      setIsExtracting(false);
      setExtractStatus("");
    }
  };

  const handleExtractLeads = () => runBatchedExtraction(extractCount, false);
  const handleRunDailyProspecting = () => runBatchedExtraction(75, true);
  const handleStopExtraction = () => {
    extractStopRef.current = true;
    setExtractStatus("Stopping extraction after current batch...");
  };

  // Stop Active Pitch Dispatch Engine
  const handleStopDispatch = async () => {
    dispatchStopRef.current = true;
    setDispatchRunning(false);
    setIsDispatching(false);
    try {
      await fetch(getApiUrl("/api/dispatch"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "stop" }),
      });
      setDispatchAlert({
        type: "success",
        message: "Outreach dispatch paused successfully.",
      });
      await fetchDispatchStatus();
      await fetchLeads();
    } catch (err) {
      console.warn("Notice stopping dispatch:", err);
    }
  };

  // Handle Outreach Pitch Dispatch with Continuous Streaming
  const handleStartDispatch = async (mode = "send") => {
    if (isDispatching || dispatchRunning) return;
    setIsDispatching(true);
    setDispatchAlert(null);
    dispatchStopRef.current = false;

    // Mode 1: Dry Run (Simulation)
    if (mode === "dry-run") {
      try {
        const res = await fetch(getApiUrl("/api/dispatch"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "dry-run" }),
        });
        const data = await res.json();
        if (data.success) {
          setDispatchAlert({
            type: "success",
            message: `Simulation complete: ${data.previews?.length || 3} sample emails generated with live tracking links.`,
          });
          if (Array.isArray(data.previews)) {
            const formatted = data.previews.map(
              (p, i) =>
                `[SAMPLE ${i + 1}] To: ${p.recipient}\nSubject: ${p.subject}\nPixel: ${p.trackingPixel}`
            );
            setDispatchLogs((prev) => [...prev, ...formatted]);
          }
          await fetchDispatchStatus();
        } else {
          setDispatchAlert({
            type: "error",
            message: data.error || "Simulation encountered an error.",
          });
        }
      } catch (err) {
        setDispatchAlert({
          type: "error",
          message: `Simulation error: ${err.message}`,
        });
      } finally {
        setIsDispatching(false);
      }
      return;
    }

    // Mode 2: Live Send & Follow-ups Continuous Engine
    setDispatchRunning(true);
    setIsDispatching(false);

    try {
      let isRunning = true;
      let totalDispatched = 0;

      while (isRunning && !dispatchStopRef.current) {
        const res = await fetch(getApiUrl("/api/dispatch"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            batchSize: 3,
            niche: selectedNiche === "all" ? null : selectedNiche,
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Server returned ${res.status}`);
        }

        const data = await res.json();
        if (data.success) {
          const batchCount = data.dispatched?.length || 0;
          totalDispatched += batchCount;

          if (data.progress) {
            setDispatchProgress((prev) => ({
              ...prev,
              ...data.progress,
              isCompleted: Boolean(data.isCompleted),
            }));
          }

          await fetchDispatchStatus();
          await fetchLeads();

          if (data.isDailyLimitReached) {
            setDispatchAlert({
              type: "success",
              message:
                "Daily safety limit of 75 emails reached for today across all 3 Zoho mailboxes.",
            });
            isRunning = false;
            break;
          }

          if (data.isCompleted || !data.isRunning) {
            setDispatchAlert({
              type: "success",
              message: `Dispatch finished! Successfully delivered ${totalDispatched} pitches across rotating mailboxes.`,
            });
            isRunning = false;
            break;
          }

          // Delay 2 seconds between batch calls to maintain clean human rhythm
          await new Promise((r) => setTimeout(r, 2000));
        } else {
          throw new Error(data.error || "Failed to process dispatch batch.");
        }
      }
    } catch (err) {
      setDispatchAlert({
        type: "error",
        message: `Dispatch error: ${err.message}`,
      });
    } finally {
      setDispatchRunning(false);
      setIsDispatching(false);
      await fetchDispatchStatus();
      await fetchLeads();
    }
  };

  const emailNiches = [
    "all",
    ...Array.from(new Set(leads.map((l) => l.niche).filter(Boolean))),
  ];

  const waNiches = [
    "all",
    ...Array.from(new Set(whatsappLeads.map((l) => l.niche).filter(Boolean))),
  ];

  const niches = activeTab === "whatsapp" ? waNiches : emailNiches;

  const getTrackingForLead = (email) => {
    if (!email || !trackingRecords.length) return null;
    return trackingRecords.find(
      (r) => r.email && r.email.toLowerCase() === email.toLowerCase()
    );
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      (lead.business_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.contact_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.city || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.email || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNiche = selectedNiche === "all" || lead.niche === selectedNiche;
    return matchesSearch && matchesNiche;
  });

  const filteredWhatsappLeads = whatsappLeads.filter((lead) => {
    const matchesSearch =
      (lead.business_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.city || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.whatsapp_number || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNiche = selectedNiche === "all" || lead.niche === selectedNiche;
    return matchesSearch && matchesNiche;
  });

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(""), 2000);
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    if (!newLead.business_name || !newLead.email) return;
    try {
      const res = await fetch(getApiUrl("/api/extract"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "add_lead", ...newLead }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setExtractAlert({
          type: "error",
          message: data.error || "Failed to save lead.",
        });
        return;
      }
      setExtractAlert({
        type: "success",
        message: data.message || `Saved ${newLead.business_name} to MongoDB.`,
      });
      await fetchLeads();
      setShowAddModal(false);
      setNewLead({
        business_name: "",
        contact_name: "",
        email: "",
        niche: "painting",
        city: "Lagos",
        demo_url: "https://veltrixhub.ng/painting",
      });
    } catch (err) {
      setExtractAlert({
        type: "error",
        message: `Error saving lead: ${err.message}`,
      });
    }
  };

  const handleDownloadCSV = () => {
    if (activeTab === "whatsapp") {
      const header = "business_name,niche,city,whatsapp_number,wa_link,wa_demo_link,demo_url,audit_status,status,address\n";
      const rows = filteredWhatsappLeads
        .map((l) =>
          `"${(l.business_name || "").replace(/"/g, '""')}","${l.niche || ""}","${l.city || ""}","${l.whatsapp_number || ""}","${buildWhatsAppPitchUrl(l).replace(/"/g, '""')}","${buildWhatsAppFollowUpUrl(l).replace(/"/g, '""')}","${l.demo_url || ""}","${(l.audit_status || "").replace(/"/g, '""')}","${l.status || ""}","${(l.address || "").replace(/"/g, '""')}"`
        )
        .join("\n");
      const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "whatsapp_no_website_leads.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    const header = "business_name,contact_name,email,niche,city,demo_url,status,sent_at,sent_by\n";
    const rows = leads
      .map(
        (l) =>
          `"${(l.business_name || "").replace(/"/g, '""')}","${(l.contact_name || "").replace(/"/g, '""')}","${l.email}","${l.niche}","${l.city}","${l.demo_url}","${l.status}","${l.sent_at || ""}","${l.sent_by || ""}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "leads_veltrixhub.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sentCount = leads.filter((l) => l.status === "sent").length;
  const openRate =
    sentCount > 0
      ? ((trackingSummary.unique_opened / sentCount) * 100).toFixed(1)
      : trackingSummary.unique_opened > 0
      ? "100.0"
      : "0.0";

  const clickRate =
    sentCount > 0
      ? ((trackingSummary.unique_clicked / sentCount) * 100).toFixed(1)
      : trackingSummary.unique_clicked > 0
      ? "100.0"
      : "0.0";

  const emailPendingCount = leads.filter((l) => (l.status || "pending") === "pending").length;
  const waReadyCount = whatsappLeads.filter((l) => l.status === "whatsapp_ready" || !l.status).length;
  const waSentCount = whatsappLeads.filter((l) => ["whatsapp_sent", "whatsapp_followup_sent", "whatsapp_breakup_sent"].includes(l.status)).length;
  const totalDatabaseLeads = leads.length + whatsappLeads.length;

  // 3-Day Follow-Up + Day 7+ Closing Nudge Datasets (Email + WhatsApp)
  const emailFollowUpRows = leads
    .filter((l) => ["sent", "followup_sent", "breakup_sent", "replied"].includes(l.status) && cleanEmail(l.email))
    .map((l) => {
      const ts = l.first_sent_at || l.sent_at || "";
      const elapsed = getFollowUpElapsedInfo(ts, 3);
      const breakupElapsed = getFollowUpElapsedInfo(l.followup_sent_at || ts, l.followup_sent_at ? 4 : 7);
      return {
        ...l,
        channel: "email",
        sentTimestamp: ts,
        daysAgo: elapsed.daysAgo,
        timestampMs: elapsed.timestampMs,
        isDue: l.status === "sent" && elapsed.isDue,
        isFollowedUp: ["followup_sent", "breakup_sent", "replied"].includes(l.status),
        isBreakupDue: l.status === "followup_sent" && breakupElapsed.isDue,
        isBreakupSent: l.status === "breakup_sent",
      };
    });

  const waFollowUpRows = whatsappLeads
    .filter((l) => ["whatsapp_sent", "whatsapp_followup_sent", "whatsapp_breakup_sent"].includes(l.status))
    .map((l) => {
      const ts = l.whatsapp_sent_at || l.updatedAt || "";
      const elapsed = getFollowUpElapsedInfo(ts, 3);
      const breakupElapsed = getFollowUpElapsedInfo(l.whatsapp_followup_sent_at || ts, l.whatsapp_followup_sent_at ? 4 : 7);
      return {
        ...l,
        channel: "whatsapp",
        sentTimestamp: ts,
        daysAgo: elapsed.daysAgo,
        timestampMs: elapsed.timestampMs,
        isDue: l.status === "whatsapp_sent" && elapsed.isDue,
        isFollowedUp: ["whatsapp_followup_sent", "whatsapp_breakup_sent"].includes(l.status),
        isBreakupDue: l.status === "whatsapp_followup_sent" && breakupElapsed.isDue,
        isBreakupSent: l.status === "whatsapp_breakup_sent",
      };
    });

  const dueEmailFollowUps = emailFollowUpRows.filter((r) => r.isDue);
  const dueWaFollowUps = waFollowUpRows.filter((r) => r.isDue);
  const dueEmailBreakups = emailFollowUpRows.filter((r) => r.isBreakupDue);
  const dueWaBreakups = waFollowUpRows.filter((r) => r.isBreakupDue);
  const totalFollowUpDueCount = dueEmailFollowUps.length + dueWaFollowUps.length;
  const totalBreakupDueCount = dueEmailBreakups.length + dueWaBreakups.length;
  const totalFollowedUpCount =
    emailFollowUpRows.filter((r) => r.isFollowedUp).length +
    waFollowUpRows.filter((r) => r.isFollowedUp).length;

  const filteredFollowUpRows = [...waFollowUpRows, ...emailFollowUpRows]
    .filter((row) => {
      if (followUpChannelFilter !== "all" && row.channel !== followUpChannelFilter) return false;
      if (followUpStageFilter === "due" && !row.isDue) return false;
      if (followUpStageFilter === "breakup" && !row.isBreakupDue) return false;
      if (followUpStageFilter === "upcoming" && (row.isDue || row.isFollowedUp)) return false;
      if (followUpStageFilter === "followed" && !row.isFollowedUp) return false;
      const q = searchTerm.toLowerCase();
      if (q) {
        const hit =
          (row.business_name || "").toLowerCase().includes(q) ||
          (row.email || "").toLowerCase().includes(q) ||
          (row.whatsapp_number || "").toLowerCase().includes(q) ||
          (row.city || "").toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    })
    .sort((a, b) => b.daysAgo - a.daysAgo);

  // High-Intent Hot Leads (clicked demo or opened pitch 2+ times)
  const hotLeads = (() => {
    const emailMap = new Map();
    for (const l of leads) {
      const cleaned = cleanEmail(l.email);
      if (cleaned) emailMap.set(cleaned, l);
    }
    return trackingRecords
      .filter((rec) => Number(rec.click_count || 0) > 0 || Number(rec.open_count || 0) >= 2)
      .map((rec) => {
        const cleaned = cleanEmail(rec.email);
        const lead = emailMap.get(cleaned) || {};
        return {
          ...lead,
          email: cleaned || rec.email,
          business_name: lead.business_name || rec.business_name || cleaned || "Prospect",
          city: lead.city || rec.city || "Nigeria",
          niche: lead.niche || rec.niche || "service",
          open_count: Number(rec.open_count || 0),
          click_count: Number(rec.click_count || 0),
          last_event_at: rec.last_event_at || "",
        };
      })
      .sort((a, b) => b.click_count - a.click_count || b.open_count - a.open_count);
  })();

  // Revenue Pipeline Datasets (Email + WhatsApp Deals)
  const pipelineLeads = (() => {
    const map = new Map();
    const register = (item, channel) => {
      const stage = item.deal_stage || (item.status === "replied" ? "replied" : "");
      if (!stage) return;
      const key = `${channel}:${item.email || item.whatsapp_digits || item.id}`;
      map.set(key, {
        ...item,
        pipelineKey: key,
        channel,
        deal_stage: stage,
        deal_value: Number(item.deal_value || 0),
        deal_notes: item.deal_notes || "",
      });
    };
    leads.forEach((l) => register(l, "email"));
    whatsappLeads.forEach((l) => register(l, "whatsapp"));
    return Array.from(map.values()).sort((a, b) => {
      const timeA = new Date(a.deal_updated_at || a.updatedAt || 0).getTime();
      const timeB = new Date(b.deal_updated_at || b.updatedAt || 0).getTime();
      return timeB - timeA;
    });
  })();

  const pipelineMetrics = pipelineLeads.reduce(
    (acc, item) => {
      const val = Number(item.deal_value || 0);
      if (item.deal_stage === "won") {
        acc.wonValue += val;
        acc.wonCount += 1;
      } else if (item.deal_stage !== "lost") {
        acc.activeValue += val;
        acc.activeDealsCount += 1;
      }
      return acc;
    },
    { activeValue: 0, wonValue: 0, activeDealsCount: 0, wonCount: 0 }
  );

  const promotableProspects = (() => {
    const inPipelineEmails = new Set(pipelineLeads.map((p) => cleanEmail(p.email)).filter(Boolean));
    const inPipelineWa = new Set(pipelineLeads.map((p) => p.whatsapp_digits).filter(Boolean));
    const list = [];
    for (const h of hotLeads) {
      if (!inPipelineEmails.has(cleanEmail(h.email))) {
        list.push({ key: `email:${h.email}`, label: `${h.business_name} (Hot Email • ${h.city})`, lead: h });
      }
    }
    for (const w of whatsappLeads) {
      if (["whatsapp_sent", "whatsapp_followup_sent"].includes(w.status) && !inPipelineWa.has(w.whatsapp_digits)) {
        list.push({ key: `wa:${w.whatsapp_digits}`, label: `${w.business_name} (WhatsApp • ${w.city})`, lead: w });
      }
    }
    for (const l of leads) {
      if (["sent", "followup_sent", "breakup_sent"].includes(l.status) && !inPipelineEmails.has(cleanEmail(l.email))) {
        if (!list.some((x) => x.key === `email:${l.email}`)) {
          list.push({ key: `email:${l.email}`, label: `${l.business_name} (Email • ${l.city})`, lead: l });
        }
      }
    }
    return list.slice(0, 60);
  })();

  const activePlaybookLead =
    pipelineLeads.find((p) => p.pipelineKey === selectedPlaybookLeadKey)?.lead ||
    pipelineLeads.find((p) => p.pipelineKey === selectedPlaybookLeadKey) ||
    pipelineLeads[0] ||
    hotLeads[0] ||
    whatsappLeads[0] ||
    leads[0] ||
    { business_name: "Your Business", city: "Lagos", niche: "painting" };

  const activeObjection =
    OBJECTION_PLAYBOOK.find((o) => o.id === selectedObjectionId) || OBJECTION_PLAYBOOK[0];

  const industryBreakdown = (() => {
    const counts = new Map();
    for (const l of leads) {
      const key = (l.niche || "other").toLowerCase();
      const entry = counts.get(key) || { niche: key, emailCount: 0, waCount: 0 };
      entry.emailCount += 1;
      counts.set(key, entry);
    }
    for (const l of whatsappLeads) {
      const key = (l.niche || "other").toLowerCase();
      const entry = counts.get(key) || { niche: key, emailCount: 0, waCount: 0 };
      entry.waCount += 1;
      counts.set(key, entry);
    }
    return Array.from(counts.values())
      .map((item) => ({ ...item, total: item.emailCount + item.waCount }))
      .sort((a, b) => b.total - a.total);
  })();

  const dashboardTabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "emails", label: "Emails", count: emailPendingCount, icon: Mail },
    { id: "whatsapp", label: "WhatsApp", count: waReadyCount, icon: FaWhatsapp },
    { id: "followups", label: "Follow-Ups", count: totalFollowUpDueCount + totalBreakupDueCount, icon: Clock },
    { id: "pipeline", label: "Pipeline", count: pipelineMetrics.activeDealsCount, icon: Briefcase },
    { id: "analytics", label: "Analytics", count: trackingSummary.unique_opened + responses.length, icon: BarChart3 },
    { id: "mailboxes", label: "Mailboxes", count: SENDERS.length, icon: Server },
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMenuOpen(false);
    setSearchTerm("");
    setSelectedNiche("all");
  };

  return (
    <div className="min-h-screen bg-[#070D18] text-slate-100 font-sans pb-24">
      {/* Sticky Top Header with Hamburger Navigation */}
      <header className="border-b border-slate-800/80 bg-[#070D18]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/70 transition text-xs font-semibold"
              aria-label="Toggle outreach tabs menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Tabs</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700/60 transition"
            >
              &larr; Veltrix Hub
            </Link>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="hidden sm:inline text-xs font-semibold text-white">
              {dashboardTabs.find((t) => t.id === activeTab)?.label || "Overview"}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                if (activeTab === "overview") {
                  fetchLeads();
                  fetchWhatsappLeads();
                  fetchTracking();
                  fetchResponses();
                } else if (activeTab === "emails") {
                  fetchLeads();
                  fetchDispatchStatus();
                } else if (activeTab === "whatsapp") {
                  fetchWhatsappLeads();
                } else if (activeTab === "followups") {
                  fetchLeads();
                  fetchWhatsappLeads();
                  fetchDispatchStatus();
                } else if (activeTab === "pipeline") {
                  fetchLeads();
                  fetchWhatsappLeads();
                  fetchTracking();
                  fetchResponses();
                } else if (activeTab === "analytics") {
                  fetchTracking();
                  fetchResponses();
                }
              }}
              disabled={isRefreshing || isLoadingLeads || isLoadingWhatsapp}
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800/90 hover:bg-slate-700 px-2.5 py-1.5 rounded-md border border-slate-700 transition"
              title="Refresh active tab data"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  isRefreshing || isLoadingLeads || isLoadingWhatsapp ? "animate-spin text-blue-400" : ""
                }`}
              />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800/70 px-2.5 py-1 rounded-md border border-slate-700/70">
              {user?.username || "agbajeabiodunkay"}
            </span>

            <button
              onClick={logout}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-400 bg-slate-800/80 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-md border border-slate-700/80 transition"
              title="Sign Out"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Hamburger Collapsible Tab Drawer */}
        {menuOpen && (
          <nav className="border-t border-slate-800 bg-[#0A1221] px-4 sm:px-6 lg:px-8 py-3 space-y-1.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2 max-w-7xl mx-auto">
              {dashboardTabs.map((tab) => {
                const IconComp = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition ${
                      isActive
                        ? tab.id === "whatsapp"
                          ? "bg-emerald-950/60 border-emerald-600/60 text-white"
                          : "bg-blue-950/60 border-blue-600/60 text-white"
                        : "bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <IconComp
                        className={`w-4 h-4 ${
                          tab.id === "whatsapp"
                            ? "text-emerald-400"
                            : isActive
                            ? "text-blue-400"
                            : "text-slate-400"
                        }`}
                      />
                      <span>{tab.label}</span>
                    </span>
                    {typeof tab.count === "number" && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-950 text-[11px] font-mono text-slate-300 border border-slate-800">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Outreach Overview
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                High-level database summary and niche distribution across target industries. Open the Tabs menu to manage a specific channel.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Total Prospect Records
                </span>
                <div className="text-2xl font-bold text-white mt-2">{totalDatabaseLeads}</div>
                <p className="text-xs text-slate-400 mt-1">Qualified businesses across all outreach channels</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Focus Industries Active
                </span>
                <div className="text-2xl font-bold text-white mt-2">{industryBreakdown.length}</div>
                <p className="text-xs text-slate-400 mt-1">Service and retail verticals indexed</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Automated Schedule
                </span>
                <div className="text-2xl font-bold text-white mt-2">07:00 / 14:00 WAT</div>
                <p className="text-xs text-slate-400 mt-1">Daily lead extraction and batch window</p>
              </div>
            </div>

            {totalFollowUpDueCount > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-amber-950/40 border border-amber-600/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-amber-200">
                      3-Day Follow-Up Reminder: {totalFollowUpDueCount} Contacted Prospects Due
                    </h3>
                    <p className="text-xs text-amber-300/80 mt-0.5">
                      {dueWaFollowUps.length} on WhatsApp and {dueEmailFollowUps.length} on Email were pitched 3+ days ago with no follow-up yet.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleSelectTab("followups")}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow-md shadow-amber-600/30 whitespace-nowrap active:scale-95"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Open Follow-Ups ({totalFollowUpDueCount})</span>
                </button>
              </div>
            )}

            {hotLeads.length > 0 && (
              <div className="bg-slate-900/70 border border-rose-500/30 rounded-xl overflow-hidden shadow-lg">
                <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-rose-950/30 to-slate-900/60">
                  <div className="flex items-center gap-2.5">
                    <Flame className="w-5 h-5 text-rose-400 shrink-0" />
                    <div>
                      <h2 className="text-base font-bold text-white">
                        Hot Leads (Act Now) — {hotLeads.length} Showing Strong Buying Intent
                      </h2>
                      <p className="text-xs text-slate-400">
                        Prospects who clicked your custom demo link or opened your pitch multiple times. Reach out while you are top of mind.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSelectTab("pipeline")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition self-start sm:self-auto"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                    Open Sales Pipeline
                  </button>
                </div>
                <div className="divide-y divide-slate-800/70">
                  {hotLeads.slice(0, 6).map((hl) => {
                    const waHotHref = formatNigerianWhatsApp(hl.phone) ? buildWhatsAppHotLeadUrl(hl) : "";
                    return (
                      <div key={hl.email} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-slate-800/30 transition">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-sm text-white">{hl.business_name}</span>
                            {hl.click_count > 0 && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                <MousePointerClick className="w-3 h-3" />
                                Clicked Demo ({hl.click_count}x)
                              </span>
                            )}
                            {hl.open_count > 0 && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                <Eye className="w-3 h-3" />
                                Opened ({hl.open_count}x)
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-3">
                            <span>{hl.city}</span>
                            <span className="capitalize">{(hl.niche || "service").replace("-", " ")}</span>
                            <span className="font-mono text-slate-300">{hl.email}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {waHotHref && (
                            <a
                              href={waHotHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                            >
                              <FaWhatsapp className="w-3.5 h-3.5" />
                              WhatsApp Now
                            </a>
                          )}
                          {hl.status === "sent" && (
                            <button
                              onClick={() => handleSingleEmailFollowUp(hl)}
                              disabled={Boolean(sendingFollowUpId)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition disabled:opacity-50"
                            >
                              <Send className="w-3 h-3" />
                              Send Follow-Up
                            </button>
                          )}
                          {!hl.deal_stage && (
                            <button
                              onClick={() => handleUpdateDealStage(hl, "replied", 150000)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
                            >
                              <Briefcase className="w-3 h-3 text-blue-400" />
                              Move to Pipeline
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Industry Breakdown Matrix */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800">
                <h2 className="text-lg font-bold text-white">Industry Coverage Breakdown</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Side-by-side distribution of leads per focus industry.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950/70 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Industry / Niche</th>
                      <th className="py-3 px-4 font-semibold">Email Contacts</th>
                      <th className="py-3 px-4 font-semibold">WhatsApp No-Website</th>
                      <th className="py-3 px-4 font-semibold text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {industryBreakdown.map((row) => (
                      <tr key={row.niche} className="hover:bg-slate-800/30 transition">
                        <td className="py-3 px-4 font-medium text-white capitalize">
                          {row.niche.replace("-", " ")}
                        </td>
                        <td className="py-3 px-4 font-mono text-blue-300">{row.emailCount}</td>
                        <td className="py-3 px-4 font-mono text-emerald-300">{row.waCount}</td>
                        <td className="py-3 px-4 font-mono font-bold text-white text-right">{row.total}</td>
                      </tr>
                    ))}
                    {industryBreakdown.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-xs text-slate-500">
                          No industry records loaded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EMAIL OUTREACH */}
        {activeTab === "emails" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Email Outreach
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Extract audited leads, dispatch email pitches, and manage your email prospect pipeline.
              </p>
            </div>

        {/* SECTION 1: LEAD EXTRACTION */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Lead Extraction
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  <MapPin className="w-3 h-3" />
                  Active State: {activeRotationState.currentState} ({(activeRotationState.stateIndex || 0) + 1}/{activeRotationState.totalStates || NIGERIAN_STATES.length})
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Queries Google Places across all 36 Nigerian states and FCT Abuja, audits websites for mobile/WhatsApp gaps, verifies email MX records, and automatically rotates to the next Nigerian state when a region is exhausted.
              </p>
            </div>

            {/* Extraction Action Controls */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              {/* Batch Size Selector */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase font-semibold text-slate-400 px-1 mb-1">
                  Batch Size
                </label>
                <select
                  value={extractCount}
                  onChange={(e) => setExtractCount(Number(e.target.value))}
                  disabled={isExtracting}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value={5}>5 Verified Leads (Fastest)</option>
                  <option value={10}>10 Verified Leads (Recommended)</option>
                  <option value={15}>15 Verified Leads</option>
                  <option value={25}>25 Verified Leads</option>
                  <option value={50}>50 Verified Leads</option>
                  <option value={75}>75 Verified Leads (Full Daily Target)</option>
                </select>
              </div>

              {/* Target State Selector */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase font-semibold text-slate-400 px-1 mb-1">
                  Nigerian State
                </label>
                <select
                  value={extractState}
                  onChange={(e) => setExtractState(e.target.value)}
                  disabled={isExtracting}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="all">Auto-Rotate All 37 States</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s.state} value={s.state}>
                      {s.state} ({s.city})
                    </option>
                  ))}
                </select>
              </div>

              {/* Target Niche Selector */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase font-semibold text-slate-400 px-1 mb-1">
                  Target Industry
                </label>
                <select
                  value={extractNiche}
                  onChange={(e) => setExtractNiche(e.target.value)}
                  disabled={isExtracting}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer capitalize"
                >
                  <option value="all">All 11 Focus Industries</option>
                  <option value="contractor">Building Contractors</option>
                  <option value="painting">Painting Companies</option>
                  <option value="cleaning">Cleaning Services</option>
                  <option value="auto-repair">Auto Repair</option>
                  <option value="dental-care">Dental Clinics</option>
                  <option value="personal-injury">Legal Practitioners</option>
                  <option value="electrical">Solar & Electrical</option>
                  <option value="pest-control">Pest Control</option>
                  <option value="fashion">Fashion & Boutique</option>
                  <option value="tech-gadgets">Tech & Phones</option>
                  <option value="perfumes">Luxury Perfumes</option>
                </select>
              </div>

              {/* Extraction Primary CTA */}
              <div className="flex flex-wrap items-center gap-2 sm:self-end">
                <button
                  onClick={handleExtractLeads}
                  disabled={isExtracting}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition shadow-lg ${
                    isExtracting
                      ? "bg-blue-600/60 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-500 shadow-blue-600/30 active:scale-95"
                  }`}
                >
                  {isExtracting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Extracting Leads...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 text-blue-200" />
                      <span>Extract Fresh Leads</span>
                    </>
                  )}
                </button>

                {isExtracting ? (
                  <button
                    onClick={handleStopExtraction}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-rose-200 bg-rose-950/80 hover:bg-rose-900 border border-rose-600/60 transition shadow-lg active:scale-95"
                  >
                    <Square className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
                    <span>Stop Extraction</span>
                  </button>
                ) : (
                  <button
                    onClick={handleRunDailyProspecting}
                    disabled={isDispatching || dispatchRunning}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold border transition shadow-lg ${
                      dispatchRunning
                        ? "bg-slate-800/40 border-slate-700 text-slate-500 cursor-not-allowed"
                        : "bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border-emerald-600/50 active:scale-95"
                    }`}
                    title="Prospects up to 75 verified Nigerian businesses rotating across Nigerian states"
                  >
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>Run 7:00 AM Daily Prospecting (75 Leads)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Active Extraction Progress Banner */}
          {isExtracting && (
            <div className="mt-5 p-4 rounded-xl bg-blue-950/40 border border-blue-800/60 flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-blue-400 animate-spin shrink-0" />
              <div className="text-xs text-blue-200">
                <p className="font-semibold text-white">{extractStatus || "Running extraction engine..."}</p>
                <p className="text-blue-300/80 mt-0.5">
                  Filtering out duplicates against MongoDB and saving verified Nigerian prospects.
                </p>
              </div>
            </div>
          )}

          {/* Extraction Alert Notification */}
          {extractAlert && (
            <div
              className={`mt-5 p-4 rounded-xl border flex items-center justify-between text-xs ${
                extractAlert.type === "success"
                  ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-200"
                  : "bg-rose-950/40 border-rose-800/60 text-rose-200"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {extractAlert.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <span>{extractAlert.message}</span>
              </div>
              <button
                onClick={() => setExtractAlert(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* SECTION 2: PITCH DISPATCHER & LOG CONSOLE */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800/80">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Pitch Dispatcher
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Rotates outbound pitches automatically on the 7:00 AM and 2:00 PM schedule with delivery rate limiting.
              </p>
            </div>

            {/* Dispatch Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Follow-up Button */}
              {dueEmailFollowUps.length > 0 && (
                <button
                  onClick={() => handleStartDispatch("followup")}
                  disabled={isDispatching || dispatchRunning}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold text-amber-200 bg-amber-950/60 hover:bg-amber-900/80 border border-amber-600/60 transition shadow-lg active:scale-95 animate-pulse"
                  title="Dispatch 3-day follow-up pitches to prospects who have not yet replied"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Send 3-Day Follow-Ups ({dueEmailFollowUps.length})</span>
                </button>
              )}

              {/* Simulation (Dry-Run) Button */}
              <button
                onClick={() => handleStartDispatch("dry-run")}
                disabled={isDispatching || dispatchRunning}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition ${
                  dispatchRunning || isDispatching
                    ? "bg-slate-800/40 border-slate-700/40 text-slate-500 cursor-not-allowed"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 active:scale-95"
                }`}
                title="Verify email generation without sending real emails"
              >
                <Play className="w-3.5 h-3.5 text-blue-400" />
                <span>Simulate Run (Dry-Run)</span>
              </button>

              {/* Stop Dispatch Button (Visible when Running) */}
              {dispatchRunning && (
                <button
                  onClick={handleStopDispatch}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold text-rose-200 bg-rose-950/80 hover:bg-rose-900 border border-rose-600/60 transition shadow-lg active:scale-95"
                  title="Pause current dispatch loop safely"
                >
                  <Square className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
                  <span>Stop Dispatch</span>
                </button>
              )}

              {/* Live Send Button */}
              <button
                onClick={() => handleStartDispatch("send")}
                disabled={isDispatching || dispatchRunning}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold text-white transition shadow-lg ${
                  dispatchRunning
                    ? "bg-emerald-600 border border-emerald-400/50 shadow-emerald-600/40 cursor-not-allowed"
                    : isDispatching
                    ? "bg-emerald-700/80 cursor-wait"
                    : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30 active:scale-95"
                }`}
              >
                {dispatchRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Dispatch Engine Active ({dispatchProgress.sentToday || 0} / 75 Sent)</span>
                  </>
                ) : isDispatching ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Launching Engine...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-emerald-200 fill-emerald-200" />
                    <span>Start 75 Daily Pitching Batch</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Prominent Live Alert directly under buttons for Instant Mobile Visibility */}
          {dispatchAlert && (
            <div
              className={`mt-4 p-3.5 rounded-xl border flex items-center justify-between text-xs transition shadow-lg ${
                dispatchAlert.type === "success"
                  ? "bg-emerald-950/80 border-emerald-600/70 text-emerald-200"
                  : "bg-rose-950/80 border-rose-600/70 text-rose-200"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {dispatchAlert.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <span className="font-medium">{dispatchAlert.message}</span>
              </div>
              <button
                onClick={() => setDispatchAlert(null)}
                className="text-slate-400 hover:text-white p-1 ml-2 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 3-DAY FOLLOW-UP REMINDER BANNER */}
          {dueEmailFollowUps.length > 0 && (
            <div className="mt-6 p-4 rounded-xl bg-amber-950/40 border border-amber-600/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-amber-200">
                    {dueEmailFollowUps.length} Email Prospects Due for 3-Day Follow-Up
                  </h3>
                  <p className="text-xs text-amber-300/80 mt-0.5">
                    These businesses were pitched over 3 days ago and have not replied yet. 3-day gentle reminder ready.
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleStartDispatch("followup")}
                disabled={isDispatching || dispatchRunning}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow-md shadow-amber-600/30 whitespace-nowrap active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch Follow-Ups Now ({dueEmailFollowUps.length})</span>
              </button>
            </div>
          )}

          {/* REAL-TIME BATCH DISPATCH PROGRESS BAR */}
          <div className="mt-6 p-5 rounded-xl bg-slate-950/80 border border-slate-800 shadow-inner">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-3 h-3 rounded-full ${
                    dispatchRunning
                      ? "bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/50"
                      : dispatchProgress.isCompleted
                      ? "bg-blue-400"
                      : "bg-slate-500"
                  }`}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Batch Dispatch Progress
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        dispatchRunning
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse"
                          : dispatchProgress.isCompleted
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                          : "bg-slate-800 border-slate-700 text-slate-400"
                      }`}
                    >
                      {dispatchRunning
                        ? "Active: Rotating Across Senders"
                        : dispatchProgress.isCompleted
                        ? "Completed"
                        : "Ready on Standby"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {dispatchProgress.statusDetail || "Ready to dispatch outreach queue"}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-lg font-black text-white font-mono">
                  {dispatchProgress.percent || (dispatchProgress.total > 0 ? Math.round((dispatchProgress.sent / dispatchProgress.total) * 100) : 0)}%
                </span>
                <span className="text-xs text-slate-400 ml-1.5 font-medium">
                  ({dispatchProgress.sent || 0} of {dispatchProgress.total || leads.length} sent)
                </span>
              </div>
            </div>

            {/* Visual Animated Progress Track */}
            <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800 relative">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out relative ${
                  dispatchRunning
                    ? "bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 shadow-md shadow-emerald-500/30"
                    : dispatchProgress.isCompleted
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500"
                    : "bg-slate-700"
                }`}
                style={{
                  width: `${Math.max(
                    dispatchProgress.percent || (dispatchProgress.total > 0 ? Math.round((dispatchProgress.sent / dispatchProgress.total) * 100) : 0),
                    dispatchRunning ? 5 : 0
                  )}%`,
                }}
              >
                {dispatchRunning && (
                  <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
                )}
              </div>
            </div>

            {/* 4 Detail Metrics Under Progress Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-slate-800/80 text-[11px]">
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/50">
                <span className="text-slate-500 block uppercase text-[9px] font-semibold">Dispatched</span>
                <span className="font-bold text-emerald-400 font-mono text-xs">
                  {dispatchProgress.sent || 0} Delivered
                </span>
              </div>
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/50">
                <span className="text-slate-500 block uppercase text-[9px] font-semibold">Pending Queue</span>
                <span className="font-bold text-amber-400 font-mono text-xs">
                  {dispatchProgress.pending || Math.max(0, (dispatchProgress.total || leads.length) - (dispatchProgress.sent || 0))} Remaining
                </span>
              </div>
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/50">
                <span className="text-slate-500 block uppercase text-[9px] font-semibold">Current Sender</span>
                <span className="font-bold text-slate-200 truncate block text-xs">
                  {dispatchProgress.currentSender || "3 Senders Ready"}
                </span>
              </div>
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800/50">
                <span className="text-slate-500 block uppercase text-[9px] font-semibold">Deliverability Pace</span>
                <span className="font-bold text-blue-400 text-xs">
                  {dispatchProgress.isDelaying ? `${dispatchProgress.delaySeconds}s Human Delay` : "120s - 300s Safe Interval"}
                </span>
              </div>
            </div>
          </div>

          {/* Engine Terminal Controls */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-slate-400">
              Live Console Output
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={fetchDispatchStatus}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white bg-slate-950 px-2.5 py-1 rounded border border-slate-800 transition"
              >
                <RotateCw className="w-3 h-3" />
                Refresh Logs
              </button>
              {dispatchLogs.length > 0 && (
                <button
                  onClick={() => setDispatchLogs([])}
                  className="text-[11px] text-slate-500 hover:text-slate-300 px-2 py-1 transition"
                >
                  Clear View
                </button>
              )}
            </div>
          </div>

          {/* Live Monospace Terminal Log Viewer */}
          <div className="mt-3 bg-black/90 rounded-xl border border-slate-800 overflow-hidden shadow-inner">
            <div className="px-4 py-2 bg-slate-950 border-b border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                outreach.log &bull; Live Execution Tail
              </span>
              <span>Zoho SMTP Engine</span>
            </div>

            <div
              ref={logTerminalRef}
              className="p-4 max-h-56 overflow-y-auto font-mono text-xs text-slate-300 space-y-1 select-text"
            >
              {dispatchLogs.length > 0 ? (
                dispatchLogs.map((line, idx) => {
                  const isErr = line.includes("ERROR") || line.includes("FAIL");
                  const isSuccess = line.includes("SUCCESS") || line.includes("Sent pitch") || line.includes("DISPATCH FINISHED");
                  const isHeader = line.includes("===");

                  return (
                    <div
                      key={idx}
                      className={`${
                        isErr
                          ? "text-rose-400 font-bold"
                          : isSuccess
                          ? "text-emerald-400"
                          : isHeader
                          ? "text-amber-400 font-semibold"
                          : "text-slate-300"
                      }`}
                    >
                      {line}
                    </div>
                  );
                })
              ) : (
                <div className="text-slate-500 italic py-3 text-center">
                  Terminal standby. Click "Start 75 Daily Pitching Batch" or "Simulate Run" to launch the outreach sequence.
                </div>
              )}
            </div>
          </div>

          {/* Dispatch Alert Notification */}
          {dispatchAlert && (
            <div
              className={`mt-4 p-3.5 rounded-xl border flex items-center justify-between text-xs ${
                dispatchAlert.type === "success"
                  ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-200"
                  : "bg-rose-950/40 border-rose-800/60 text-rose-200"
              }`}
            >
              <div className="flex items-center gap-2">
                {dispatchAlert.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <span>{dispatchAlert.message}</span>
              </div>
              <button
                onClick={() => setDispatchAlert(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
          </div>
        )}

        {/* TAB 4: ANALYTICS & REPLIES */}
        {activeTab === "analytics" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Engagement Analytics &amp; Replies
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Email open rates, demo link visits, and logged prospect replies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Unique Opens</span>
                  <Eye className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-white">
                  {trackingSummary.unique_opened}{" "}
                  <span className="text-sm font-normal text-slate-400">({openRate}%)</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Unique recipients who opened</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Total Opens</span>
                  <Eye className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-white">{trackingSummary.total_opens}</div>
                <p className="text-xs text-slate-400 mt-1">Cumulative email opens recorded</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Demo Visits</span>
                  <MousePointerClick className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-white">
                  {trackingSummary.unique_clicked}{" "}
                  <span className="text-sm font-normal text-slate-400">({clickRate}%)</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{trackingSummary.total_clicks} total link clicks</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Inbound Replies</span>
                  <Inbox className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-white">{responses.length}</div>
                <p className="text-xs text-slate-400 mt-1">Routed to kayode@veltrixhub.ng</p>
              </div>
            </div>

        {/* SECTION 2.5: PROSPECT INBOUND REPLIES */}
        <div className="bg-slate-900/90 border border-blue-900/40 rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Prospect Inbound Replies
              </h2>
              <p className="text-xs text-slate-300">
                All replies automatically route to <span className="text-blue-300 font-mono">kayode@veltrixhub.ng</span>.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={fetchResponses}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Inbound</span>
              </button>
              <button
                onClick={() => setShowLogReplyModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-md shadow-blue-600/30"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Reply / Note</span>
              </button>
            </div>
          </div>

          {responses.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {responses.map((rep) => (
                <div
                  key={rep.id}
                  className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-blue-700/60 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white truncate">{rep.business_name}</span>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {rep.channel || "Email"}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-400 truncate">{rep.email}</p>
                  <p className="text-xs text-slate-300 line-clamp-3 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80 italic">
                    "{rep.message}"
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="text-slate-500">
                      {new Date(rep.received_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 p-6 rounded-xl bg-slate-950/40 border border-slate-800/60 text-center space-y-2">
              <Inbox className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-xs font-semibold text-slate-300">No unread prospect replies currently logged</p>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                {responsesNotice || "Prospect replies routed to kayode@veltrixhub.ng appear here when logged."}
              </p>
            </div>
          )}
        </div>

        {/* LOG INBOUND REPLY MODAL */}
        {showLogReplyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-base font-bold text-white">Log Prospect Inbound Response</h3>
                <button
                  onClick={() => setShowLogReplyModal(false)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleLogResponse} className="space-y-3.5">
                <div>
                  <label className="text-[11px] uppercase font-semibold text-slate-400 block mb-1">
                    Prospect Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. director@company.ng"
                    value={newReplyNote.email}
                    onChange={(e) => setNewReplyNote({ ...newReplyNote, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase font-semibold text-slate-400 block mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Construction LTD"
                    value={newReplyNote.business_name}
                    onChange={(e) => setNewReplyNote({ ...newReplyNote, business_name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase font-semibold text-slate-400 block mb-1">
                    Channel
                  </label>
                  <select
                    value={newReplyNote.channel}
                    onChange={(e) => setNewReplyNote({ ...newReplyNote, channel: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Email">Email Reply</option>
                    <option value="WhatsApp">WhatsApp Message</option>
                    <option value="Phone Call">Phone Call</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] uppercase font-semibold text-slate-400 block mb-1">
                    Message / Conversation Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Summary of prospect response, questions, or agreed call time..."
                    value={newReplyNote.message}
                    onChange={(e) => setNewReplyNote({ ...newReplyNote, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowLogReplyModal(false)}
                    className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-md shadow-blue-600/30"
                  >
                    Save & Mark Replied
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SECTION 3: LIVE ENGAGEMENT ACTIVITY FEED */}
        {trackingRecords.length > 0 ? (
          <div className="bg-slate-900/80 border border-emerald-900/30 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Live Prospect Engagement Stream</h3>
              </div>
              <span className="text-xs text-slate-400">Showing last {trackingRecords.length} activities</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {trackingRecords.slice(0, 6).map((rec, i) => (
                <div
                  key={i}
                  className="bg-slate-950/70 border border-slate-800 rounded-lg p-3.5 flex items-start justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-white truncate max-w-[200px]">{rec.business_name}</p>
                    <p className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]">{rec.email}</p>
                    <div className="flex items-center gap-2 pt-1">
                      {rec.open_count > 0 && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          <Eye className="w-3 h-3" />
                          Opened {rec.open_count}x
                        </span>
                      )}
                      {rec.click_count > 0 && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                          <MousePointerClick className="w-3 h-3" />
                          Clicked Demo
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {rec.last_opened_at ? new Date(rec.last_opened_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-center space-y-1.5">
            <p className="text-xs font-semibold text-slate-300">No open or demo-click events recorded yet</p>
            <p className="text-[11px] text-slate-500">
              Email opens and demo visits appear here as recipients interact with sent messages.
            </p>
          </div>
        )}
          </div>
        )}

        {/* TAB 3B: 3-DAY FOLLOW-UP REMINDERS (EMAIL & WHATSAPP) */}
        {activeTab === "followups" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
                  <Clock className="w-7 h-7 text-amber-400" />
                  <span>3-Day Follow-Up Reminders</span>
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                  Tracks prospects messaged on WhatsApp or Email 3+ days ago so none of your warm leads slip through the cracks.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {dueEmailFollowUps.length > 0 && (
                  <button
                    onClick={() => handleStartDispatch("followup")}
                    disabled={isDispatching || dispatchRunning}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow-lg shadow-amber-600/25 whitespace-nowrap active:scale-95"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Dispatch 3-Day Follow-Ups ({dueEmailFollowUps.length})</span>
                  </button>
                )}
                {dueEmailBreakups.length > 0 && (
                  <button
                    onClick={() => handleStartDispatch("breakup")}
                    disabled={isDispatching || dispatchRunning}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/25 whitespace-nowrap active:scale-95"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Dispatch Day 7+ Final Nudges ({dueEmailBreakups.length})</span>
                  </button>
                )}
              </div>
            </div>

            {dispatchAlert && (
              <div
                className={`p-3.5 rounded-xl border flex items-center justify-between text-xs shadow-lg ${
                  dispatchAlert.type === "success"
                    ? "bg-emerald-950/80 border-emerald-600/70 text-emerald-200"
                    : "bg-rose-950/80 border-rose-600/70 text-rose-200"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {dispatchAlert.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span className="font-medium">{dispatchAlert.message}</span>
                </div>
                <button
                  onClick={() => setDispatchAlert(null)}
                  className="text-slate-400 hover:text-white p-1 ml-2 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/80 border border-amber-600/40 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Due Now (3+ Days)
                </span>
                <div className="text-2xl font-bold text-white mt-2">{totalFollowUpDueCount}</div>
                <p className="text-xs text-slate-400 mt-1">Ready for follow-up across all channels</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  WhatsApp Due
                </span>
                <div className="text-2xl font-bold text-emerald-300 mt-2">{dueWaFollowUps.length}</div>
                <p className="text-xs text-slate-400 mt-1">Pitched 3+ days ago on WhatsApp</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Email Due
                </span>
                <div className="text-2xl font-bold text-blue-300 mt-2">{dueEmailFollowUps.length}</div>
                <p className="text-xs text-slate-400 mt-1">Pitched 3+ days ago via Zoho SMTP</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Day 7+ Nudge Due
                </span>
                <div className="text-2xl font-bold text-indigo-300 mt-2">{totalBreakupDueCount}</div>
                <p className="text-xs text-slate-400 mt-1">
                  {totalFollowedUpCount} followed up • ready for closing loop
                </p>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <div className="p-5 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Follow-Up Reminder Queue ({filteredFollowUpRows.length})
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Filter by channel or reminder stage to send quick 3-day follow-ups on WhatsApp or Email.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={followUpChannelFilter}
                    onChange={(e) => setFollowUpChannelFilter(e.target.value)}
                    className="py-1.5 px-3 bg-slate-950 border border-slate-800 rounded-lg text-xs font-semibold text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="all">All Channels</option>
                    <option value="whatsapp">WhatsApp Only</option>
                    <option value="email">Email Only</option>
                  </select>

                  <select
                    value={followUpStageFilter}
                    onChange={(e) => setFollowUpStageFilter(e.target.value)}
                    className="py-1.5 px-3 bg-slate-950 border border-slate-800 rounded-lg text-xs font-semibold text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="due">3-Day Follow-Up Due ({totalFollowUpDueCount})</option>
                    <option value="breakup">Day 7+ Final Nudge Due ({totalBreakupDueCount})</option>
                    <option value="upcoming">Upcoming (&lt; 3 Days)</option>
                    <option value="followed">Followed Up / Closing Loop</option>
                    <option value="all">All Contacted</option>
                  </select>

                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search business, contact, city..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-60"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950/70 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Business &amp; Contact</th>
                      <th className="py-3 px-4 font-semibold">Channel</th>
                      <th className="py-3 px-4 font-semibold">Location &amp; Niche</th>
                      <th className="py-3 px-4 font-semibold">Initial Pitch Age</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredFollowUpRows.map((row, idx) => {
                      const isWa = row.channel === "whatsapp";
                      const waDemoHref = isWa ? buildWhatsAppFollowUpUrl(row) : "";
                      const wa3DayHref = isWa ? buildWhatsApp3DayFollowUpUrl(row) : "";
                      const waBreakupHref = isWa ? buildWhatsAppBreakupUrl(row) : "";
                      const waCrossTouchHref = !isWa && formatNigerianWhatsApp(row.phone) ? buildWhatsAppCrossTouchUrl(row) : "";
                      const isSendingThis = !isWa && sendingFollowUpId === row.email;
                      const isSendingBreakupThis = !isWa && sendingBreakupId === row.email;

                      return (
                        <tr key={`${row.channel}-${row.id || row.email || row.whatsapp_digits || idx}`} className="hover:bg-slate-800/40 transition">
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-white">{row.business_name}</div>
                            <div className="text-xs font-mono text-slate-400 mt-0.5 flex items-center gap-2">
                              {isWa ? (
                                <span className="text-emerald-400">{row.whatsapp_number}</span>
                              ) : (
                                <span>{row.email}</span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {isWa ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                                <FaWhatsapp className="w-3.5 h-3.5" />
                                WhatsApp
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20">
                                <Mail className="w-3.5 h-3.5" />
                                Email
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="text-xs text-slate-200">{row.city}</div>
                            <div className="text-[11px] text-slate-400 capitalize">{(row.niche || "service").replace("-", " ")}</div>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="text-xs font-semibold text-white">
                              {row.sentTimestamp ? `${row.daysAgo} day${row.daysAgo === 1 ? "" : "s"} ago` : "Sent"}
                            </div>
                            {row.sentTimestamp && (
                              <div className="text-[11px] text-slate-400 font-mono">
                                {new Date(row.timestampMs).toLocaleDateString()}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {row.isBreakupSent ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                <CheckCircle2 className="w-3 h-3 text-slate-400" />
                                Final Nudge Sent
                              </span>
                            ) : row.isBreakupDue ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                                <Clock className="w-3 h-3" />
                                Day 7+ Nudge Due
                              </span>
                            ) : row.isFollowedUp ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                                <CheckCircle2 className="w-3 h-3" />
                                Followed Up
                              </span>
                            ) : row.isDue ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                <Clock className="w-3 h-3" />
                                Due Now
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                Waiting ({Math.max(0, 3 - row.daysAgo)}d left)
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                            {isWa ? (
                              <>
                                <a
                                  href={waDemoHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold border bg-blue-600 hover:bg-blue-500 border-blue-500 text-white transition"
                                >
                                  <Send className="w-3 h-3" />
                                  Send Demo Link
                                </a>
                                {!row.isFollowedUp && (
                                  <a
                                    href={wa3DayHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleMarkWhatsappStatus(row, "whatsapp_followup_sent")}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white transition"
                                  >
                                    <Clock className="w-3 h-3" />
                                    Follow Up
                                  </a>
                                )}
                                {row.isFollowedUp && !row.isBreakupSent && (
                                  <a
                                    href={waBreakupHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleMarkWhatsappStatus(row, "whatsapp_breakup_sent")}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition"
                                  >
                                    <Send className="w-3 h-3" />
                                    Final Nudge
                                  </a>
                                )}
                              </>
                            ) : (
                              <>
                                {!row.isFollowedUp && (
                                  <button
                                    onClick={() => handleSingleEmailFollowUp(row)}
                                    disabled={Boolean(sendingFollowUpId) || Boolean(sendingBreakupId)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white transition disabled:opacity-50"
                                  >
                                    {isSendingThis ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                                    <span>{isSendingThis ? "Sending..." : "Send Follow-Up"}</span>
                                  </button>
                                )}
                                {row.status === "followup_sent" && (
                                  <button
                                    onClick={() => handleSingleEmailBreakup(row)}
                                    disabled={Boolean(sendingBreakupId) || Boolean(sendingFollowUpId)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition disabled:opacity-50"
                                  >
                                    {isSendingBreakupThis ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                                    <span>{isSendingBreakupThis ? "Sending..." : "Final Nudge"}</span>
                                  </button>
                                )}
                                {waCrossTouchHref && (
                                  <a
                                    href={waCrossTouchHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition"
                                    title="Double-tap via WhatsApp"
                                  >
                                    <FaWhatsapp className="w-3.5 h-3.5" />
                                    Double-Tap
                                  </a>
                                )}
                                <button
                                  onClick={() => setPreviewLead(row)}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  Preview
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {filteredFollowUpRows.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-xs text-slate-500">
                          No contacted prospects match this filter yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4B: REVENUE PIPELINE & CLOSING PLAYBOOK */}
        {activeTab === "pipeline" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
                  <Briefcase className="w-7 h-7 text-emerald-400" />
                  <span>Sales Pipeline &amp; Closing Playbook</span>
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                  Track warm negotiations in Naira, close deals faster, and handle Nigerian buyer objections in one click.
                </p>
              </div>
              {promotableProspects.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={promoteLeadKey}
                    onChange={(e) => setPromoteLeadKey(e.target.value)}
                    className="py-2 px-3 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-emerald-500 max-w-xs"
                  >
                    <option value="">Select warm prospect to add...</option>
                    {promotableProspects.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      const chosen = promotableProspects.find((p) => p.key === promoteLeadKey);
                      if (!chosen) return;
                      handleUpdateDealStage(chosen.lead, "replied", 150000);
                      setPromoteLeadKey("");
                    }}
                    disabled={!promoteLeadKey}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Pipeline
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/80 border border-blue-500/30 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Active Pipeline Value
                </span>
                <div className="text-2xl font-bold text-white mt-2">
                  &#8358;{pipelineMetrics.activeValue.toLocaleString("en-NG")}
                </div>
                <p className="text-xs text-slate-400 mt-1">{pipelineMetrics.activeDealsCount} active deals in progress</p>
              </div>
              <div className="bg-slate-900/80 border border-emerald-500/40 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Closed Won Revenue
                </span>
                <div className="text-2xl font-bold text-emerald-300 mt-2">
                  &#8358;{pipelineMetrics.wonValue.toLocaleString("en-NG")}
                </div>
                <p className="text-xs text-slate-400 mt-1">{pipelineMetrics.wonCount} paid client conversions</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                  Hot Intent Leads
                </span>
                <div className="text-2xl font-bold text-white mt-2">{hotLeads.length}</div>
                <p className="text-xs text-slate-400 mt-1">Clicked demo or opened 2+ times</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Pending Follow-Ups &amp; Nudges
                </span>
                <div className="text-2xl font-bold text-white mt-2">{totalFollowUpDueCount + totalBreakupDueCount}</div>
                <p className="text-xs text-slate-400 mt-1">Ready for instant WhatsApp or Email touch</p>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Active Deal Tracker ({pipelineLeads.length})</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Update deal stage and Naira project value live — changes persist automatically to MongoDB.
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950/70 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Business &amp; Location</th>
                      <th className="py-3 px-4 font-semibold">Channel</th>
                      <th className="py-3 px-4 font-semibold">Deal Stage</th>
                      <th className="py-3 px-4 font-semibold">Value (NGN)</th>
                      <th className="py-3 px-4 font-semibold text-right">Quick Close Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {pipelineLeads.map((deal) => {
                      const waPhone = formatNigerianWhatsApp(deal.whatsapp_digits || deal.whatsapp_number || deal.phone);
                      const waDirectUrl = waPhone?.waDigits
                        ? `https://wa.me/${waPhone.waDigits}?text=${encodeURIComponent(
                            `Hello ${deal.business_name}, following up on your ${getPersonalizedDemoUrl(deal)} preview website. Ready to get this live for your ${deal.city || ""} team whenever you are!`
                          )}`
                        : "";
                      return (
                        <tr key={deal.pipelineKey} className="hover:bg-slate-800/40 transition">
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-white">{deal.business_name}</div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              {deal.city} • <span className="capitalize">{(deal.niche || "service").replace("-", " ")}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            {deal.channel === "whatsapp" ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                                <FaWhatsapp className="w-3 h-3" />
                                WhatsApp
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20">
                                <Mail className="w-3 h-3" />
                                Email
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={deal.deal_stage || "replied"}
                              onChange={(e) => handleUpdateDealStage(deal, e.target.value, deal.deal_value, deal.deal_notes)}
                              className="py-1.5 px-2.5 bg-slate-950 border border-slate-700 rounded-lg text-xs font-semibold text-white focus:outline-none focus:border-blue-500"
                            >
                              {DEAL_STAGES.map((st) => (
                                <option key={st.id} value={st.id}>
                                  {st.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs text-slate-400">&#8358;</span>
                              <input
                                type="number"
                                step="10000"
                                min="0"
                                defaultValue={deal.deal_value || 150000}
                                onBlur={(e) => {
                                  const nextVal = Number(e.target.value || 0);
                                  if (nextVal !== deal.deal_value) {
                                    handleUpdateDealStage(deal, deal.deal_stage, nextVal, deal.deal_notes);
                                  }
                                }}
                                className="w-28 py-1 px-2 bg-slate-950 border border-slate-800 rounded text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-500"
                              />
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                            {waDirectUrl && (
                              <a
                                href={waDirectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                              >
                                <FaWhatsapp className="w-3.5 h-3.5" />
                                WhatsApp
                              </a>
                            )}
                            <button
                              onClick={() => setSelectedPlaybookLeadKey(deal.pipelineKey)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
                            >
                              <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                              Use Playbook
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {pipelineLeads.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-xs text-slate-500">
                          No deals in your pipeline yet. Use &ldquo;Move to Pipeline&rdquo; on any Hot Lead or the selector above to start tracking revenue.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 1-Click Nigerian Objection & Closing Playbook */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white">1-Click Nigerian Objection &amp; Closing Playbook</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Pick a common prospect objection and send a calm, confident response personalized with their business name and custom demo link.
                  </p>
                </div>
                <select
                  value={selectedPlaybookLeadKey}
                  onChange={(e) => setSelectedPlaybookLeadKey(e.target.value)}
                  className="py-2 px-3 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-blue-500 max-w-xs"
                >
                  <option value="">
                    Active Prospect: {activePlaybookLead.business_name} ({activePlaybookLead.city || "Nigeria"})
                  </option>
                  {pipelineLeads.map((p) => (
                    <option key={p.pipelineKey} value={p.pipelineKey}>
                      {p.business_name} ({p.city || "Nigeria"})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  {OBJECTION_PLAYBOOK.map((item) => {
                    const active = activeObjection?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedObjectionId(item.id)}
                        className={`w-full text-left p-3 rounded-lg border transition ${
                          active
                            ? "bg-blue-950/60 border-blue-500/60 text-white"
                            : "bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/60"
                        }`}
                      >
                        <div className="text-xs font-bold">{item.label}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{item.prospectSays}</div>
                      </button>
                    );
                  })}
                </div>

                {activeObjection && (() => {
                  const formattedReply = formatObjectionReply(activeObjection.reply, activePlaybookLead);
                  const playbookWaInfo = formatNigerianWhatsApp(
                    activePlaybookLead.whatsapp_digits || activePlaybookLead.whatsapp_number || activePlaybookLead.phone
                  );
                  const playbookWaUrl = playbookWaInfo?.waDigits
                    ? `https://wa.me/${playbookWaInfo.waDigits}?text=${encodeURIComponent(formattedReply)}`
                    : "";
                  return (
                    <div className="lg:col-span-2 bg-slate-950/70 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                              Scenario: {activeObjection.label}
                            </span>
                            <p className="text-xs text-slate-400 mt-0.5 italic">{activeObjection.prospectSays}</p>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                            Personalized for: {activePlaybookLead.business_name}
                          </span>
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed bg-slate-900/70 border border-slate-800/80 rounded-lg p-4">
                          {formattedReply}
                        </pre>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(formattedReply);
                            setCopiedPlaybookId(activeObjection.id);
                            setTimeout(() => setCopiedPlaybookId(""), 2000);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition"
                        >
                          {copiedPlaybookId === activeObjection.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              Copied Reply
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Script
                            </>
                          )}
                        </button>
                        {playbookWaUrl && (
                          <a
                            href={playbookWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                          >
                            <FaWhatsapp className="w-4 h-4" />
                            Send Directly on WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SENDER MAILBOXES */}
        {activeTab === "mailboxes" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Sender Mailboxes
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                SMTP configuration, daily sending quotas, and manual CLI runner commands.
              </p>
            </div>

        {/* SECTION 4: 3 SENDER MAILBOXES */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Authenticated Zoho Sender Mailboxes</h2>
              <p className="text-sm text-slate-400">
                Rotating pool configured for clean domain reputation and inbox placement.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-md border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
              SPF, DKIM, DMARC Verified
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SENDERS.map((sender) => (
              <div
                key={sender.id}
                className="bg-slate-900/70 border border-slate-800/90 rounded-xl p-5 hover:border-slate-700 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white text-base">{sender.name}</h3>
                    <p className="text-xs text-blue-400 font-mono mt-0.5">{sender.email}</p>
                    <p className="text-xs text-slate-400 mt-1">{sender.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {sender.status}
                  </span>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Daily Allocation:</span>
                  <span className="font-semibold text-slate-200">{sender.daily_limit} emails / day</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                  <span>SMTP Host:</span>
                  <span className="font-mono text-slate-300">smtp.zoho.com:465</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Manual CLI Reference */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
          <button
            onClick={() => setShowManualCommands(!showManualCommands)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition"
          >
            {showManualCommands ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{showManualCommands ? "Hide CLI Commands Reference" : "Show Manual CLI Commands Reference"}</span>
          </button>

          {showManualCommands && (
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center justify-between bg-black/60 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono">
                <span className="text-emerald-400 truncate mr-2">python send_outreach.py --dry-run</span>
                <button
                  onClick={() => handleCopy("python send_outreach.py --dry-run", "dry-run")}
                  className="text-slate-400 hover:text-white p-1"
                >
                  {copiedCmd === "dry-run" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="flex items-center justify-between bg-black/60 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono">
                <span className="text-blue-300 truncate mr-2">python send_outreach.py --send</span>
                <button
                  onClick={() => handleCopy("python send_outreach.py --send", "send")}
                  className="text-slate-400 hover:text-white p-1"
                >
                  {copiedCmd === "send" ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          )}
        </div>
          </div>
        )}

        {/* SECTION 5: PROSPECT DATABASE TABLE (EMAILS OR WHATSAPP) */}
        {(activeTab === "emails" || activeTab === "whatsapp") && (
          <div className="space-y-6">
            {activeTab === "whatsapp" && (
              <>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
                    <FaWhatsapp className="w-7 h-7 text-emerald-400" />
                    <span>WhatsApp Outreach</span>
                  </h1>
                  <p className="mt-1 text-sm text-slate-400">
                    Two-step WhatsApp outreach for verified Nigerian businesses with no website listed.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                    <div className="flex items-center justify-between text-slate-400 mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider">Ready to Pitch</span>
                      <FaWhatsapp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="text-2xl font-bold text-emerald-300">{waReadyCount}</div>
                    <p className="text-xs text-slate-400 mt-1">Businesses without a website</p>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                    <div className="flex items-center justify-between text-slate-400 mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider">WhatsApp Sent</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="text-2xl font-bold text-white">{waSentCount}</div>
                    <p className="text-xs text-slate-400 mt-1">Pitched via WhatsApp queue</p>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                    <div className="flex items-center justify-between text-slate-400 mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider">Showing Results</span>
                      <Users className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="text-2xl font-bold text-white">{filteredWhatsappLeads.length}</div>
                    <p className="text-xs text-slate-400 mt-1">Of {whatsappLeads.length} verified mobile numbers</p>
                  </div>
                </div>
              </>
            )}

        <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
          {/* Controls Bar */}
          <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  {activeTab === "whatsapp" && <FaWhatsapp className="w-5 h-5 text-emerald-400" />}
                  <span>
                    {activeTab === "whatsapp"
                      ? `No-Website WhatsApp Contacts (${filteredWhatsappLeads.length})`
                      : `Email Prospects Pipeline (${filteredLeads.length})`}
                  </span>
                </h3>
                {(activeTab === "whatsapp" ? isLoadingWhatsapp : isLoadingLeads) && (
                  <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {activeTab === "whatsapp"
                  ? "No-website SMEs — Step 1 opens a link-free intro ('Pitch on WhatsApp'); Step 2 sends the preview URL ('Send Demo Link') once they reply."
                  : "Targeted Nigerian businesses matched with dedicated industry demo websites."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Tab-specific CSV Export */}
              <button
                onClick={handleDownloadCSV}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>

              {activeTab === "emails" && (
                <button
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Lead
                </button>
              )}

              {/* Force Refresh Button */}
              <button
                onClick={() => {
                  if (activeTab === "whatsapp") {
                    fetchWhatsappLeads();
                  } else {
                    fetchLeads();
                  }
                }}
                disabled={activeTab === "whatsapp" ? isLoadingWhatsapp : isLoadingLeads}
                className="p-2 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg text-slate-400 hover:text-white transition"
                title={activeTab === "whatsapp" ? "Reload WhatsApp contacts" : "Reload email leads"}
              >
                <RotateCw
                  className={`w-4 h-4 ${
                    (activeTab === "whatsapp" ? isLoadingWhatsapp : isLoadingLeads)
                      ? "animate-spin text-blue-400"
                      : ""
                  }`}
                />
              </button>

              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder={activeTab === "whatsapp" ? "Search business, phone, city..." : "Search business, contact, city..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-64"
                />
              </div>

              {/* Niche Selector */}
              <select
                value={selectedNiche}
                onChange={(e) => setSelectedNiche(e.target.value)}
                className="py-1.5 px-3 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-blue-500 capitalize"
              >
                {niches.map((n) => (
                  <option key={n} value={n}>
                    {n === "all" ? "All Niches" : n.replace("-", " ")}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          {activeTab === "whatsapp" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-950/70 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Business &amp; WhatsApp Contact</th>
                    <th className="py-3 px-4 font-semibold">Location</th>
                    <th className="py-3 px-4 font-semibold">Niche</th>
                    <th className="py-3 px-4 font-semibold">Demo Website</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredWhatsappLeads.map((lead, index) => {
                    const isSent = lead.status === "whatsapp_sent" || lead.status === "whatsapp_followup_sent";
                    const isFollowedUp = lead.status === "whatsapp_followup_sent";
                    const waHref = buildWhatsAppPitchUrl(lead);
                    const waDemoHref = buildWhatsAppFollowUpUrl(lead);
                    const wa3DayHref = buildWhatsApp3DayFollowUpUrl(lead);

                    return (
                      <tr key={lead.id || lead.whatsapp_digits || index} className="hover:bg-slate-800/40 transition">
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-white">{lead.business_name}</div>
                          <div className="text-xs text-emerald-400 font-mono flex items-center gap-2 mt-0.5">
                            <FaWhatsapp className="w-3.5 h-3.5 shrink-0" />
                            <span>{lead.whatsapp_number}</span>
                            <button
                              onClick={() => handleCopy(lead.whatsapp_number, `wa-${lead.whatsapp_digits}`)}
                              className="text-slate-400 hover:text-white transition"
                              title="Copy phone number"
                            >
                              {copiedCmd === `wa-${lead.whatsapp_digits}` ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            {lead.city}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 capitalize whitespace-nowrap">
                            {(lead.niche || "fashion").replace("-", " ")}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <a
                            href={getDemoUrl(lead)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 hover:underline font-mono whitespace-nowrap"
                          >
                            {getDemoUrl(lead).replace("https://veltrixhub.ng", "")}
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {isFollowedUp ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 whitespace-nowrap">
                              <Clock className="w-3 h-3" />
                              Follow-Up Sent
                            </span>
                          ) : isSent ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 whitespace-nowrap">
                              <CheckCircle2 className="w-3 h-3" />
                              WhatsApp Sent
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 whitespace-nowrap">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              No Website Ready
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              if (!isSent) handleMarkWhatsappStatus(lead, "whatsapp_sent");
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                            title="Step 1: Send link-free permission opener"
                          >
                            <FaWhatsapp className="w-3.5 h-3.5" />
                            Pitch on WhatsApp
                          </a>
                          <a
                            href={waDemoHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold border transition ${
                              isSent
                                ? "bg-blue-600 hover:bg-blue-500 border-blue-500 text-white"
                                : "bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-blue-300"
                            }`}
                            title="Step 2: Send demo link after prospect replies"
                          >
                            <Send className="w-3 h-3" />
                            Send Demo Link
                          </a>
                          <a
                            href={wa3DayHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handleMarkWhatsappStatus(lead, "whatsapp_followup_sent")}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold border transition ${
                              isFollowedUp
                                ? "bg-indigo-600/80 hover:bg-indigo-500 border-indigo-500 text-white"
                                : "bg-amber-600 hover:bg-amber-500 border-amber-500 text-white"
                            }`}
                            title="Step 3: Send 3-day follow-up reminder on WhatsApp"
                          >
                            <Clock className="w-3 h-3" />
                            Follow Up
                          </a>
                          <button
                            onClick={() => handleMarkWhatsappStatus(lead, isSent ? "whatsapp_ready" : "whatsapp_sent")}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
                            title={isSent ? "Mark as Ready" : "Mark as Sent"}
                          >
                            {isSent ? "Reset" : "Mark Sent"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950/70 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4 font-semibold">Business & Contact</th>
                  <th className="py-3 px-4 font-semibold">Location</th>
                  <th className="py-3 px-4 font-semibold">Niche</th>
                  <th className="py-3 px-4 font-semibold">Live Demo Link</th>
                  <th className="py-3 px-4 font-semibold">Engagement Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredLeads.map((lead, index) => {
                  const tracking = getTrackingForLead(lead.email);
                  const isOpened = tracking && tracking.open_count > 0;
                  const isClicked = tracking && tracking.click_count > 0;

                  return (
                    <tr key={lead.id || lead.email || index} className="hover:bg-slate-800/40 transition">
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-white">{lead.business_name}</div>
                        <div className="text-xs text-slate-400">
                          {lead.contact_name} &bull;{" "}
                          <span className="font-mono text-slate-400">{lead.email}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {lead.city}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 capitalize">
                          {(lead.niche || "painting").replace("-", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <a
                          href={getDemoUrl(lead)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 hover:underline font-mono"
                        >
                          {getDemoUrl(lead).replace("https://veltrixhub.ng", "")}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="py-3.5 px-4">
                        {isClicked ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/40">
                            <MousePointerClick className="w-3 h-3 text-blue-400" />
                            Demo Viewed ({tracking.click_count}x)
                          </span>
                        ) : isOpened ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                            <Eye className="w-3 h-3 text-emerald-400" />
                            Opened ({tracking.open_count}x)
                          </span>
                        ) : lead.status === "replied" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                            <Inbox className="w-3 h-3 text-emerald-400" />
                            Replied
                          </span>
                        ) : lead.status === "breakup_sent" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                            <CheckCircle2 className="w-3 h-3 text-slate-400" />
                            Final Nudge Sent
                          </span>
                        ) : lead.status === "followup_sent" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                            <CheckCircle2 className="w-3 h-3 text-indigo-400" />
                            Follow-Up Sent
                          </span>
                        ) : lead.status === "sent" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                            <CheckCircle2 className="w-3 h-3 text-slate-400" />
                            Delivered
                          </span>
                        ) : lead.status === "invalid_domain" || lead.status === "invalid_format" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/30">
                            <AlertCircle className="w-3 h-3 text-rose-400" />
                            Invalid Domain
                          </span>
                        ) : lead.status === "failed" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/15 text-rose-300 border border-rose-500/30">
                            <AlertCircle className="w-3 h-3 text-rose-400" />
                            Failed
                          </span>
                        ) : lead.status === "skipped_enterprise" || lead.status === "skipped_duplicate" || lead.status === "skipped_foreign" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800/60 text-slate-400 border border-slate-700/60">
                            Skipped
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 capitalize">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                        {formatNigerianWhatsApp(lead.phone) && (
                          <a
                            href={buildWhatsAppCrossTouchUrl(lead)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                            title="WhatsApp Double-Tap using their Google Business number"
                          >
                            <FaWhatsapp className="w-3.5 h-3.5" />
                            Double-Tap
                          </a>
                        )}
                        <button
                          onClick={() => setPreviewLead(lead)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Preview Pitch
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          )}
        </div>
          </div>
        )}
      </div>

      {/* Modal: Preview Pitch */}
      {previewLead && (() => {
        const preview = generatePitchContent(previewLead, { name: "Kayode | Veltrix Hub" });
        const isUpgradeTrack = preview.pitchTrack === "outdated_website";
        return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs uppercase font-semibold text-blue-400 tracking-wider">
                    Outreach Pitch Preview
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                      isUpgradeTrack
                        ? "bg-amber-950/60 text-amber-300 border-amber-700/60"
                        : "bg-emerald-950/60 text-emerald-300 border-emerald-700/60"
                    }`}
                  >
                    {isUpgradeTrack ? "Track: Website Upgrade + WhatsApp" : "Track: Launch First Website"}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{previewLead.business_name}</h3>
              </div>
              <button
                onClick={() => setPreviewLead(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Metadata */}
            <div className="mt-5 space-y-2 text-xs text-slate-300 font-mono bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex">
                <span className="w-20 text-slate-500">From:</span>
                <span className="text-emerald-400">Kayode | Veltrix Hub &lt;kayode@veltrixhub.ng&gt;</span>
              </div>
              <div className="flex">
                <span className="w-20 text-slate-500">To:</span>
                <span className="text-slate-200">
                  {previewLead.contact_name} &lt;{previewLead.email}&gt;
                </span>
              </div>
              <div className="flex">
                <span className="w-20 text-slate-500">Subject:</span>
                <span className="text-white font-semibold">{preview.subject}</span>
              </div>
              {previewLead.website_url && (
                <div className="flex">
                  <span className="w-20 text-slate-500">Site:</span>
                  <span className="text-slate-300 truncate">{previewLead.website_url}</span>
                </div>
              )}
              {previewLead.audit_status && (
                <div className="flex">
                  <span className="w-20 text-slate-500">Audit:</span>
                  <span className="text-amber-300">{previewLead.audit_status}</span>
                </div>
              )}
              <div className="flex">
                <span className="w-20 text-slate-500">Tracker:</span>
                <span className="text-blue-400 truncate">
                  https://veltrixhub.ng/api/track?email={encodeURIComponent(previewLead.email)}&amp;action=open
                </span>
              </div>
            </div>

            {/* Email Body */}
            <div className="mt-6 p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-200 text-sm leading-relaxed space-y-4">
              {preview.plainText
                .split("\n\n")
                .filter((p) => p.trim() && !p.trim().startsWith("Interactive Demo:") && !p.trim().startsWith("Demo:"))
                .map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              <div className="p-3.5 rounded-lg bg-blue-950/30 border border-blue-800/40 text-blue-200">
                <p className="font-semibold mb-1">
                  {isUpgradeTrack
                    ? "Interactive Benchmark Upgrade Demo:"
                    : "Live Industry Demonstration Website:"}
                </p>
                <a
                  href={getDemoUrl(previewLead)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline font-mono text-xs inline-flex items-center gap-1"
                >
                  {getDemoUrl(previewLead)}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setPreviewLead(null)}
                className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
        );
      })()}

      {/* Modal: Add New Lead Manually */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add New Outreach Prospect</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddLead} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Skyline Logistics Ltd"
                  value={newLead.business_name}
                  onChange={(e) => setNewLead({ ...newLead, business_name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mr. Salami"
                    value={newLead.contact_name}
                    onChange={(e) => setNewLead({ ...newLead, contact_name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lagos"
                    value={newLead.city}
                    onChange={(e) => setNewLead({ ...newLead, city: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. info@skylinelogistics.ng"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Industry / Niche
                  </label>
                  <select
                    value={newLead.niche}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewLead({
                        ...newLead,
                        niche: val,
                        demo_url: `https://veltrixhub.ng/${val}`
                      });
                    }}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500 capitalize"
                  >
                    <option value="contractor">Contractor</option>
                    <option value="painting">Painting</option>
                    <option value="cleaning">Cleaning</option>
                    <option value="auto-repair">Auto Repair</option>
                    <option value="dental-care">Dental Care</option>
                    <option value="personal-injury">Legal</option>
                    <option value="electrical">Solar & Electrical</option>
                    <option value="pest-control">Pest Control</option>
                    <option value="fashion">Fashion & Boutique</option>
                    <option value="tech-gadgets">Tech Gadgets</option>
                    <option value="perfumes">Luxury Perfumes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Demo URL
                  </label>
                  <input
                    type="text"
                    value={newLead.demo_url}
                    onChange={(e) => setNewLead({ ...newLead, demo_url: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500 font-mono text-xs"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition"
                >
                  Add to Queue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
