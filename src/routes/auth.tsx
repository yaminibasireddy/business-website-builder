import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/auth")({
  component: OwnerSignIn,
  head: () => ({ meta: [{ title: "Owner sign-in | Lotus PG" }, { name: "description", content: "Approved Lotus PG owner access for room availability and property photos." }, { property: "og:title", content: "Owner sign-in | Lotus PG" }, { property: "og:description", content: "Secure property management for approved Lotus PG owners." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
});
function OwnerSignIn() {
  const navigate = Route.useNavigate();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => { if (data.user) void navigate({ to: "/owner", replace: true }); });
  }, [navigate]);
  async function social(provider: "google" | "lovable") {
    setBusy(true); setNotice("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) { setNotice("Sign-in could not be completed. Please try again."); return; }
      if (result.redirected) return;
      await router.invalidate();
      await navigate({ to: "/owner" });
    } finally { setBusy(false); }
  }
  return <main className="owner-auth-page"><div className="owner-auth-card"><Link to="/" search={{ filter: "all", gallery: "Rooms", commute: "IT Parks", match: "" }} className="wordmark">Lotus PG<span>A place to feel at home</span></Link><h1>Welcome back, owner.</h1><p>Update beds. Add photos. Keep your next residents informed.</p><div className="owner-social"><Button variant="outline" className="google-sign-in" disabled={busy} onClick={() => { void social("google"); }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button><Button variant="outline" disabled={busy} onClick={() => { void social("lovable"); }}><LovableMark className="size-4.5" />Continue with Lovable</Button></div><span className="auth-divider">or use your email</span><form className="booking-fields" onSubmit={async (event) => {
    event.preventDefault(); setBusy(true); setNotice("");
    try {
      const result = signup ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } }) : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) { setNotice(signup ? "Account creation could not be completed. Use a valid email and a strong password, or try social sign-in." : "Sign-in failed. Check your email, password and email confirmation."); return; }
      if (!result.data.session) { setNotice("Check your email to confirm your account, then return to sign in. Only approved owners receive management access."); return; }
      await navigate({ to: "/owner" });
    } finally { setBusy(false); }
  }}><label>Email address<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><label>Password<input required type="password" minLength={8} autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} /></label><button className="btn btn-primary" disabled={busy}>{busy ? "Please wait…" : signup ? "Create account" : "Sign in"}</button></form><p role="status" className="auth-notice">{notice}</p><button className="auth-switch" onClick={() => { setSignup(!signup); setNotice(""); }}>{signup ? "Already registered? Sign in" : "New owner? Create an account"}</button><p className="owner-access-note">Signing in does not grant owner permissions. Only the approved, verified owner email can manage properties.</p><Link to="/" search={{ filter: "all", gallery: "Rooms", commute: "IT Parks", match: "" }} className="auth-back">← Back to the website</Link></div></main>;
}