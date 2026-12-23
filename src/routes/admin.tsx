import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/library";
import { AuthorDesk } from "@/components/author-desk";
export const Route = createFileRoute("/admin")({
  head: () => ({
    ...pageHead("Área da autora", "Acesso reservado à autora do acervo."),
    meta: [
      ...pageHead("Área da autora", "Acesso reservado à autora do acervo.").meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Admin,
});
function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    async function check(s: Session | null) {
      if (!active) return;
      setSession(s);
      setAllowed(false);
      if (s) {
        const { data, error } = await supabase.rpc("has_role", {
          _user_id: s.user.id,
          _role: "admin",
        });
        if (active) {
          setAllowed(!error && data === true);
          if (error) setMessage("Não foi possível verificar o acesso. Tente novamente.");
        }
      }
      if (active) setLoading(false);
    }
    void supabase.auth.getSession().then((r) => check(r.data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => {
      setTimeout(() => void check(s), 0);
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    try {
      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + "/reset-password",
        });
        if (error) throw error;
        setMessage(
          "Se houver uma conta para este e-mail, você receberá um link para redefinir a senha.",
        );
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/admin" },
        });
        if (error) throw error;
        setMessage(
          "Confira seu e-mail e confirme a conta. Somente o e-mail autorizado terá acesso ao painel.",
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch {
      setMessage(
        mode === "login"
          ? "Não foi possível entrar. Confira seu e-mail e sua senha."
          : "Não foi possível concluir. Verifique os dados e tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (loading)
    return (
      <main className="auth-page">
        <p role="status">Abrindo a escrivaninha…</p>
      </main>
    );
  if (session && !allowed)
    return (
      <main className="auth-page">
        <div className="eyebrow">ACESSO RESERVADO</div>
        <h1>
          Esta escrivaninha
          <br />é da <em>autora.</em>
        </h1>
        <p>Esta conta não está autorizada a gerenciar o acervo.</p>
        {message && <p role="status">{message}</p>}
        <button className="outline-button" onClick={() => void supabase.auth.signOut()}>
          Sair da conta
        </button>
      </main>
    );
  if (session && allowed) return <AuthorDesk />;
  return (
    <main className="auth-page">
      <div className="eyebrow">UM ESPAÇO RESERVADO</div>
      <h1>
        A <em>escrivaninha.</em>
      </h1>
      <p>
        {mode === "signup"
          ? "Crie a conta da autora com o e-mail autorizado."
          : mode === "reset"
            ? "Um novo começo para sua senha."
            : "Entre para cuidar das suas palavras."}
      </p>
      <form onSubmit={submit}>
        <label>
          E-mail
          <input type="email" name="email" required maxLength={254} autoComplete="email" />
        </label>
        {mode !== "reset" && (
          <label>
            Senha
            <input
              name="password"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
            />
          </label>
        )}
        <button disabled={busy} className="outline-button">
          {busy
            ? "Aguarde…"
            : mode === "signup"
              ? "Criar minha conta"
              : mode === "reset"
                ? "Enviar link de recuperação"
                : "Entrar"}
        </button>
      </form>
      {message && (
        <p role="status" className="form-message">
          {message}
        </p>
      )}
      <div className="auth-links">
        <button
          onClick={() => {
            setMode(mode === "signup" ? "login" : "signup");
            setMessage("");
          }}
        >
          {mode === "signup" ? "Já tenho uma conta" : "Primeiro acesso"}
        </button>
        <button
          onClick={() => {
            setMode(mode === "reset" ? "login" : "reset");
            setMessage("");
          }}
        >
          {mode === "reset" ? "Voltar para entrar" : "Esqueci minha senha"}
        </button>
      </div>
    </main>
  );
}
