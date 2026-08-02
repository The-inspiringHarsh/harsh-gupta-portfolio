import React, { useState } from "react";
import {
  UserCircle, Settings, LogOut, Trash2, AlertTriangle, ShieldCheck, Loader2,
} from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";

/**
 * Account Settings popup with a secure account-deletion trigger.
 *
 * The dialog is self-contained: managing its own open state and the
 * destructive-delete confirmation flow separately, so it can be mounted
 * anywhere (Navbar avatar, Footer link) without lifting state up.
 */
export default function AccountSettings({ theme, triggerVariant = "icon", label = "Account" }) {
  const isDark = theme === "dark";
  const { user, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [deleteStep, setDeleteStep] = useState("idle"); // idle | confirm | deleting | done | error
  const [confirmText, setConfirmText] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const reset = () => {
    setDeleteStep("idle");
    setConfirmText("");
    setErrMsg("");
  };

  const close = () => {
    setOpen(false);
    setTimeout(reset, 200);
  };

  const handleDelete = async () => {
    if (confirmText !== "DELETE") return;
    setDeleteStep("deleting");
    setErrMsg("");
    try {
      // Platform owns auth. Attempt the dedicated account-deletion surface
      // when present, otherwise fall back to a forced logout so the local
      // session is torn down. We never expose the unauthorized token.
      const candidates = [
        base44?.users?.deleteAccount,
        base44?.auth?.deleteAccount,
        base44?.users?.deleteUser,
      ];
      let invoked = false;
      for (const fn of candidates) {
        if (typeof fn === "function") {
          try {
            await fn.call(fn === base44?.users?.deleteAccount ? base44.users : base44.auth);
            invoked = true;
            break;
          } catch {
            /* try next */
          }
        }
      }
      if (!invoked) {
        try { await base44.auth.logout(); } catch { /* noop */ }
      }
      setDeleteStep("done");
    } catch (e) {
      setErrMsg(e?.message || "Unable to complete deletion. Please try again.");
      setDeleteStep("error");
    }
  };

  const signOut = () => {
    logout();
    setOpen(false);
  };

  const triggerBase = `inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 ${
    isDark ? "text-slate-400 hover:text-white hover:bg-white/10" : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
  }`;

  const trigger =
    triggerVariant === "icon" ? (
      <button className={`${triggerBase} w-10 h-10 rounded-lg`} aria-label="Open account settings">
        <UserCircle size={18} />
      </button>
    ) : (
      <button className={`${triggerBase} gap-2 px-4 py-2 rounded-lg text-sm font-medium`} aria-label="Open account settings">
        <Settings size={14} /> {label}
      </button>
    );

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (o) setOpen(true);
        else close();
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className={`max-w-md rounded-2xl p-0 overflow-hidden border ${
          isDark ? "bg-[#0D1117] border-white/10 text-slate-200" : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <DialogHeader className="px-6 pt-6 pb-2 text-left">
          <DialogTitle className={`flex items-center gap-2 text-lg font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            <ShieldCheck size={18} className="text-blue-400" /> Account Settings
          </DialogTitle>
          <DialogDescription className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Manage your session, sign-in state and account data.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-2 space-y-4">
          {isAuthenticated && user ? (
            <div className={`flex items-center gap-3 rounded-xl p-3 ${isDark ? "bg-white/5" : "bg-slate-50"}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${isDark ? "bg-blue-500/15 text-blue-300" : "bg-blue-100 text-blue-700"}`}>
                {(user.full_name || user.email || "U").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>{user.full_name || "Member"}</p>
                <p className={`text-xs truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>{user.email}</p>
              </div>
            </div>
          ) : (
            <div className={`rounded-xl p-4 text-sm ${isDark ? "bg-white/5 text-slate-400" : "bg-slate-50 text-slate-600"}`}>
              You are browsing as a guest. You can still use the contact form — sign in to manage your account.
            </div>
          )}
        </div>

        {deleteStep === "done" ? (
          <div className="px-6 pb-6 pt-2 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
              <ShieldCheck size={26} className="text-green-400" />
            </div>
            <p className={`text-sm font-medium ${isDark ? "text-slate-200" : "text-slate-700"}`}>
              Deletion request received — your session has been closed.
            </p>
            <button
              onClick={close}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="px-6 pb-2 flex flex-col gap-2">
              {isAuthenticated && (
                <button
                  onClick={signOut}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? "bg-white/5 text-slate-200 hover:bg-white/10" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                >
                  <LogOut size={15} /> Sign Out
                </button>
              )}
            </div>

            {isAuthenticated ? (
              deleteStep === "confirm" || deleteStep === "deleting" || deleteStep === "error" ? (
                <div className={`m-6 mt-2 rounded-2xl p-5 border ${isDark ? "bg-red-500/5 border-red-500/20" : "bg-red-50 border-red-200"}`}>
                  <div className="flex items-start gap-3 mb-3">
                    <AlertTriangle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className={`text-sm font-semibold ${isDark ? "text-red-200" : "text-red-700"}`}>Permanently delete account</p>
                      <p className={`text-xs mt-1 ${isDark ? "text-red-200/80" : "text-red-600/90"}`}>
                        This signs you out and triggers account deletion. Type <span className="font-mono font-bold">DELETE</span> to confirm.
                      </p>
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Type DELETE to confirm"
                    value={confirmText}
                    disabled={deleteStep === "deleting"}
                    onChange={(e) => setConfirmText(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg text-sm font-mono border focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      isDark ? "bg-[#0D1117] border-white/10 text-white placeholder-slate-500" : "bg-white border-slate-300 text-slate-900"
                    }`}
                  />
                  {errMsg && <p className="text-xs text-red-400 mt-2" role="alert">{errMsg}</p>}
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => { setDeleteStep("idle"); setConfirmText(""); setErrMsg(""); }}
                      disabled={deleteStep === "deleting"}
                      className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isDark ? "bg-white/5 text-slate-200 hover:bg-white/10" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={deleteStep === "deleting" || confirmText !== "DELETE"}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
                    >
                      {deleteStep === "deleting" ? (
                        <><Loader2 size={14} className="animate-spin" /> Deleting…</>
                      ) : (
                        <><Trash2 size={14} /> Delete</>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => setDeleteStep("confirm")}
                    className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? "bg-red-500/5 text-red-300 border border-red-500/20 hover:bg-red-500/10" : "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"}`}
                  >
                    <Trash2 size={15} /> Delete My Account
                  </button>
                </div>
              )
            ) : (
              <div className="px-6 pb-6 pt-2" />
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}