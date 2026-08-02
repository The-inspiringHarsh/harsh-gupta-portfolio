import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCheck,
  Clock3,
  Inbox,
  Loader2,
  LockKeyhole,
  LogOut,
  Mail,
  RefreshCw,
  Reply,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { PERSONAL } from "@/data/portfolioData";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || PERSONAL.email).trim().toLowerCase();

const formatDate = (value) => {
  if (!value) return "Unknown date";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

function AdminShell({ children }) {
  return (
    <main className="min-h-screen bg-[#000319] text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-80" aria-hidden="true" />
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </main>
  );
}

function AdminHeader({ onRefresh, refreshing, onSignOut, signedIn }) {
  return (
    <header className="border-b border-white/10 bg-[#000319]/90 backdrop-blur-xl sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
          <ArrowLeft size={17} />
          <span className="hidden sm:inline">Back to portfolio</span>
        </Link>
        <div className="flex items-center gap-2 font-semibold">
          <ShieldCheck size={19} className="text-blue-400" />
          Admin Inbox
        </div>
        <div className="flex items-center gap-2">
          {signedIn && (
            <>
              <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                className="w-9 h-9 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 flex items-center justify-center disabled:opacity-50"
                aria-label="Refresh messages"
              >
                <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-sm text-slate-300 hover:text-white hover:bg-white/5"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function MissingConfiguration() {
  return (
    <AdminShell>
      <AdminHeader />
      <div className="max-w-xl mx-auto px-4 py-20">
        <div className="rounded-2xl border border-amber-500/20 bg-[#10132A] p-7 sm:p-9 shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center mb-5">
            <LockKeyhole size={22} />
          </div>
          <h1 className="text-2xl font-bold mb-3">Admin setup required</h1>
          <p className="text-sm leading-relaxed text-slate-400 mb-6">
            Add your Supabase project URL and publishable key to the Vercel environment variables before using the protected inbox.
          </p>
          <div className="rounded-xl bg-black/25 border border-white/5 p-4 font-mono text-xs text-slate-300 space-y-2 overflow-x-auto">
            <p>VITE_SUPABASE_URL</p>
            <p>VITE_SUPABASE_ANON_KEY</p>
            <p>VITE_ADMIN_EMAIL</p>
          </div>
          <p className="text-xs text-slate-500 mt-5">
            Full setup instructions are included in the project README and <code>supabase/schema.sql</code>.
          </p>
        </div>
      </div>
    </AdminShell>
  );
}

function LoginForm({ onSignIn, submitting, error }) {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");

  const submit = (event) => {
    event.preventDefault();
    onSignIn(email, password);
  };

  return (
    <AdminShell>
      <AdminHeader />
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-2xl border border-white/10 bg-[#10132A] p-7 sm:p-9 shadow-2xl shadow-blue-950/30">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-5">
            <ShieldCheck size={23} />
          </div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">Private access</p>
          <h1 className="text-2xl font-bold mb-2">Sign in as admin</h1>
          <p className="text-sm text-slate-400 mb-7">View, reply to, and manage messages sent through your portfolio.</p>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Email</label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={event => setEmail(event.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0D1117] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Password</label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={event => setPassword(event.target.value)}
                placeholder="Your Supabase admin password"
                className="w-full px-4 py-3 rounded-xl bg-[#0D1117] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold transition-colors"
            >
              {submitting ? <Loader2 size={17} className="animate-spin" /> : <LockKeyhole size={17} />}
              {submitting ? "Signing in..." : "Sign in securely"}
            </button>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [messageError, setMessageError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [actionId, setActionId] = useState(null);

  const signedInEmail = session?.user?.email?.toLowerCase();
  const isAdmin = Boolean(session && signedInEmail === ADMIN_EMAIL);

  useEffect(() => {
    if (!supabase) {
      setInitializing(false);
      return undefined;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) {
        setSession(data.session);
        setInitializing(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setInitializing(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadMessages = useCallback(async () => {
    if (!supabase || !isAdmin) return;
    setLoadingMessages(true);
    setMessageError("");
    const { data, error } = await supabase
      .from("contact_submissions")
      .select("id, full_name, email, organization, opportunity_type, message, is_read, created_at")
      .order("created_at", { ascending: false });

    if (error) setMessageError(error.message || "Could not load messages.");
    else setMessages(data || []);
    setLoadingMessages(false);
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) loadMessages();
  }, [isAdmin, loadMessages]);

  const signIn = async (email, password) => {
    setSigningIn(true);
    setAuthError("");
    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setAuthError("This email is not permitted to access the admin inbox.");
      setSigningIn(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setAuthError("Invalid email or password.");
    setSigningIn(false);
  };

  const signOut = async () => {
    await supabase?.auth.signOut();
    setMessages([]);
  };

  const toggleRead = async (item) => {
    setActionId(item.id);
    const { error } = await supabase
      .from("contact_submissions")
      .update({ is_read: !item.is_read })
      .eq("id", item.id);

    if (error) setMessageError(error.message || "Could not update this message.");
    else setMessages(current => current.map(message => message.id === item.id ? { ...message, is_read: !item.is_read } : message));
    setActionId(null);
  };

  const deleteMessage = async (item) => {
    const confirmed = window.confirm(`Delete the message from ${item.full_name}? This cannot be undone.`);
    if (!confirmed) return;
    setActionId(item.id);
    const { error } = await supabase.from("contact_submissions").delete().eq("id", item.id);
    if (error) setMessageError(error.message || "Could not delete this message.");
    else setMessages(current => current.filter(message => message.id !== item.id));
    setActionId(null);
  };

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();
    return messages.filter(item => {
      const statusMatches = filter === "all" || (filter === "unread" ? !item.is_read : item.is_read);
      const searchMatches = !query || [item.full_name, item.email, item.organization, item.opportunity_type, item.message]
        .some(value => value?.toLowerCase().includes(query));
      return statusMatches && searchMatches;
    });
  }, [filter, messages, search]);

  const unreadCount = messages.filter(item => !item.is_read).length;
  const opportunityCount = new Set(messages.map(item => item.opportunity_type).filter(Boolean)).size;

  if (!isSupabaseConfigured) return <MissingConfiguration />;

  if (initializing) {
    return (
      <AdminShell>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 size={28} className="text-blue-400 animate-spin" aria-label="Loading admin session" />
        </div>
      </AdminShell>
    );
  }

  if (!session) return <LoginForm onSignIn={signIn} submitting={signingIn} error={authError} />;

  if (!isAdmin) {
    return (
      <AdminShell>
        <AdminHeader onSignOut={signOut} signedIn />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <ShieldCheck size={42} className="text-red-400 mx-auto mb-5" />
          <h1 className="text-2xl font-bold mb-3">Access denied</h1>
          <p className="text-slate-400 mb-6">This account is not permitted to read portfolio messages.</p>
          <button onClick={signOut} className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium">Sign out</button>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <AdminHeader onRefresh={loadMessages} refreshing={loadingMessages} onSignOut={signOut} signedIn />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">Portfolio messages</p>
            <h1 className="text-3xl font-bold">Welcome back, Harsh</h1>
            <p className="text-sm text-slate-400 mt-2">Review opportunities and reply directly to visitors.</p>
          </div>
          <p className="text-xs text-slate-500">Signed in as {session.user.email}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "All messages", value: messages.length, icon: Inbox, color: "text-blue-400 bg-blue-500/10" },
            { label: "Unread", value: unreadCount, icon: Mail, color: "text-violet-300 bg-violet-500/10" },
            { label: "Opportunity types", value: opportunityCount, icon: CheckCheck, color: "text-green-300 bg-green-500/10" },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-[#10132A] p-5 flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}><Icon size={20} /></div>
                <div><p className="text-2xl font-bold">{stat.value}</p><p className="text-xs text-slate-500">{stat.label}</p></div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-[#10132A] p-4 mb-6 flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {["all", "unread", "read"].map(value => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${filter === value ? "bg-blue-600 text-white" : "bg-white/5 text-slate-400 hover:text-white"}`}
              >
                {value}
              </button>
            ))}
          </div>
          <label className="relative block w-full md:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <span className="sr-only">Search messages</span>
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search name, email or message"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D1117] border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>
        </div>

        {messageError && <p className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">{messageError}</p>}

        {loadingMessages && messages.length === 0 ? (
          <div className="py-20 flex justify-center"><Loader2 size={26} className="animate-spin text-blue-400" /></div>
        ) : filteredMessages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center">
            <Inbox size={34} className="mx-auto mb-4 text-slate-600" />
            <h2 className="font-semibold mb-2">No messages found</h2>
            <p className="text-sm text-slate-500">New contact form submissions will appear here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map(item => (
              <article key={item.id} className={`rounded-2xl border p-5 sm:p-6 transition-colors ${item.is_read ? "border-white/[0.06] bg-[#10132A]" : "border-blue-500/20 bg-blue-500/[0.06]"}`}>
                <div className="flex flex-col lg:flex-row lg:items-start gap-5 justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <h2 className="font-bold text-lg">{item.full_name}</h2>
                      {!item.is_read && <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-[11px] font-semibold">Unread</span>}
                      {item.opportunity_type && <span className="px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 text-[11px]">{item.opportunity_type}</span>}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mb-4">
                      <a href={`mailto:${item.email}`} className="text-blue-400 hover:underline">{item.email}</a>
                      {item.organization && <span>{item.organization}</span>}
                      <span className="flex items-center gap-1"><Clock3 size={12} /> {formatDate(item.created_at)}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 whitespace-pre-wrap break-words">{item.message}</p>
                  </div>
                  <div className="flex lg:flex-col gap-2 flex-wrap flex-shrink-0">
                    <a
                      href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.opportunity_type || "Your portfolio message"}`)}`}
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium"
                    >
                      <Reply size={14} /> Reply
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleRead(item)}
                      disabled={actionId === item.id}
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 text-sm disabled:opacity-50"
                    >
                      <CheckCheck size={14} /> {item.is_read ? "Mark unread" : "Mark read"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMessage(item)}
                      disabled={actionId === item.id}
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-red-500/15 text-red-300 hover:bg-red-500/10 text-sm disabled:opacity-50"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
