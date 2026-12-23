import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/library";
export const Route = createFileRoute("/reset-password")({
  head: () => ({
    ...pageHead("Nova senha", "Redefina a senha da área da autora."),
    meta: [
      ...pageHead("Nova senha", "Redefina a senha da área da autora.").meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Reset,
});
function Reset() {
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    if (recovery) void supabase.auth.getSession().then((r) => setReady(!!r.data.session));
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("confirm"))) {
      setMessage("As senhas precisam ser iguais.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(
      error
        ? "Não foi possível alterar a senha. Solicite um novo link."
        : "Sua senha foi atualizada.",
    );
    setDone(!error);
    setBusy(false);
  }
  return (
    <main className="auth-page">
      <div className="eyebrow">ÁREA DA AUTORA</div>
      <h1>
        Um novo <em>começo.</em>
      </h1>
      {ready && !done ? (
        <form onSubmit={submit}>
          <label>
            Nova senha
            <input
              type="password"
              name="password"
              minLength={8}
              maxLength={128}
              required
              autoComplete="new-password"
            />
          </label>
          <label>
            Confirmar nova senha
            <input
              type="password"
              name="confirm"
              minLength={8}
              maxLength={128}
              required
              autoComplete="new-password"
            />
          </label>
          <button className="outline-button" disabled={busy}>
            {busy ? "Salvando…" : "Salvar nova senha"}
          </button>
        </form>
      ) : (
        <p>
          {done
            ? "Entre na sua escrivaninha com a nova senha."
            : "Abra esta página pelo link de recuperação recebido por e-mail."}
        </p>
      )}
      {message && <p role="status">{message}</p>}
      <Link to="/admin" className="text-link">
        Voltar à área da autora ↗
      </Link>
    </main>
  );
}
