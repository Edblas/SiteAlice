import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { categories, categoryName, dateLabel } from "@/lib/library";
import { publicationSchema, slugFor } from "@/lib/publication-schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import type { Database } from "@/integrations/supabase/types";
type Publication = Database["public"]["Tables"]["publications"]["Row"];
export function AuthorDesk() {
  const queryClient = useQueryClient();
  const [items, setItems] = useState<Publication[]>([]);
  const [editing, setEditing] = useState<Publication | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("poemas");
  const [cover, setCover] = useState<File | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Publication | null>(null);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(0);
  async function load() {
    setLoading(true);
    const {
      data,
      error,
      count: total,
    } = await supabase
      .from("publications")
      .select("*", { count: "exact" })
      .order("published_at", { ascending: false })
      .order("id", { ascending: false })
      .range(page * 20, page * 20 + 19);
    if (error) setMessage("Não foi possível abrir os textos. Tente novamente.");
    else {
      setItems(data ?? []);
      setCount(total ?? 0);
    }
    setLoading(false);
  }
  useEffect(() => {
    void load();
  }, [page]);
  async function open(p: Publication | null) {
    setEditing(p);
    setCategory(p?.category ?? "poemas");
    setCover(null);
    setCoverUrl(null);
    setMessage("");
    if (p?.cover_path) {
      const r = await supabase.storage.from("literary-covers").createSignedUrl(p.cover_path, 3600);
      setCoverUrl(r.data?.signedUrl ?? null);
    }
  }
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    let uploaded: string | null = null;
    try {
      const form = new FormData(e.currentTarget);
      const title = String(form.get("title") ?? "");
      const date = new Date(String(form.get("date") ?? ""));
      if (Number.isNaN(date.getTime())) throw new Error("Escolha uma data válida.");
      const parsed = publicationSchema.safeParse({
        title,
        category,
        content: String(form.get("content") ?? ""),
        excerpt: String(form.get("excerpt") ?? ""),
        published_at: date.toISOString(),
        status: form.get("status"),
        cover_path: editing?.cover_path ?? null,
      });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Confira os campos.");
      const id = editing?.id ?? crypto.randomUUID();
      let path = parsed.data.cover_path;
      if (cover) {
        if (
          cover.size > 5 * 1024 * 1024 ||
          !["image/jpeg", "image/png", "image/webp"].includes(cover.type)
        )
          throw new Error("Use uma imagem JPG, PNG ou WebP de até 5 MB.");
        path = `${id}/${crypto.randomUUID()}.${cover.type === "image/jpeg" ? "jpg" : cover.type === "image/png" ? "png" : "webp"}`;
        const r = await supabase.storage.from("literary-covers").upload(path, cover);
        if (r.error) throw new Error("Não foi possível enviar a capa.");
        uploaded = path;
      }
      const values = { ...parsed.data, cover_path: path, is_demo: false };
      const result = editing
        ? await supabase.from("publications").update(values).eq("id", id).select("id").single()
        : await supabase
            .from("publications")
            .insert({ ...values, id, slug: slugFor(title, id) })
            .select("id")
            .single();
      if (result.error)
        throw new Error("Não foi possível salvar. Seu texto permanece no formulário.");
      if (editing?.cover_path && editing.cover_path !== path)
        await supabase.storage.from("literary-covers").remove([editing.cover_path]);
      await queryClient.invalidateQueries({ queryKey: ["publications"] });
      await queryClient.invalidateQueries({ queryKey: ["publication"] });
      setEditing(undefined);
      await load();
      setMessage(
        values.status === "draft"
          ? "Rascunho salvo."
          : "Texto salvo. Ele ficará visível a partir da data escolhida.",
      );
    } catch (err) {
      if (uploaded) await supabase.storage.from("literary-covers").remove([uploaded]);
      setMessage(err instanceof Error ? err.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (!deleting) return;
    setBusy(true);
    const result = await supabase
      .from("publications")
      .delete()
      .eq("id", deleting.id)
      .select("id")
      .single();
    if (result.error) setMessage("Não foi possível excluir o texto.");
    else {
      if (deleting.cover_path)
        await supabase.storage.from("literary-covers").remove([deleting.cover_path]);
      await queryClient.invalidateQueries({ queryKey: ["publications"] });
      await queryClient.invalidateQueries({ queryKey: ["publication"] });
      setMessage("Texto excluído.");
      await load();
    }
    setBusy(false);
    setDeleting(null);
  }
  return (
    <main className="desk-page section-wrap">
      <div className="desk-heading">
        <div>
          <span className="eyebrow">ÁREA DA AUTORA</span>
          <h1>
            Sua <em>escrivaninha.</em>
          </h1>
        </div>
        <button onClick={() => void supabase.auth.signOut()} className="text-link">
          Sair ↗
        </button>
      </div>
      {message && (
        <p role="status" className="form-message">
          {message}
        </p>
      )}
      {editing !== undefined ? (
        <form className="editor-form" onSubmit={save} key={editing?.id ?? "new"}>
          <h2>{editing ? "Cuidar de um texto" : "Uma nova página"}</h2>
          <label>
            Título
            <input name="title" defaultValue={editing?.title ?? ""} required maxLength={200} />
          </label>
          <div className="editor-row">
            <div>
              <label id="category-label">Categoria</label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger aria-labelledby="category-label">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <label>
              Data de publicação
              <input
                type="datetime-local"
                name="date"
                required
                defaultValue={new Date(
                  new Date(editing?.published_at ?? Date.now()).getTime() -
                    new Date().getTimezoneOffset() * 60000,
                )
                  .toISOString()
                  .slice(0, 16)}
              />
            </label>
          </div>
          <label>
            Trecho de apresentação
            <textarea
              name="excerpt"
              rows={3}
              maxLength={600}
              defaultValue={editing?.excerpt ?? ""}
            />
          </label>
          <label>
            Texto completo
            <textarea
              name="content"
              rows={16}
              required
              maxLength={100000}
              defaultValue={editing?.content ?? ""}
            />
          </label>
          <small>As quebras de linha serão preservadas na leitura.</small>
          <label>
            Imagem de capa · JPG, PNG ou WebP, até 5 MB
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setCover(e.target.files?.[0] ?? null)}
            />
          </label>
          {coverUrl && <img className="editor-cover" src={coverUrl} alt="Capa atual" />}
          <fieldset>
            <legend>Visibilidade</legend>
            <label className="radio-label">
              <input
                type="radio"
                name="status"
                value="draft"
                defaultChecked={!editing || editing.status === "draft"}
              />{" "}
              Salvar como rascunho
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="status"
                value="published"
                defaultChecked={editing?.status === "published"}
              />{" "}
              Publicar na data escolhida
            </label>
          </fieldset>
          <div className="editor-actions">
            <button className="outline-button" disabled={busy}>
              {busy ? "Salvando…" : "Salvar texto ↗"}
            </button>
            <button
              type="button"
              className="text-link"
              disabled={busy}
              onClick={() => {
                if (window.confirm("Sair da edição? Alterações não salvas serão perdidas."))
                  setEditing(undefined);
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <>
          <button className="outline-button" onClick={() => void open(null)}>
            Escrever novo texto <span>＋</span>
          </button>
          {loading ? (
            <p role="status">Abrindo os textos…</p>
          ) : items.length ? (
            <div className="desk-list">
              {items.map((p) => (
                <article key={p.id}>
                  <div>
                    <span className="eyebrow">
                      {categoryName(p.category)} ·{" "}
                      {p.status === "draft"
                        ? "RASCUNHO"
                        : new Date(p.published_at) > new Date()
                          ? "AGENDADO"
                          : "PUBLICADO"}
                      {p.is_demo ? " · DEMONSTRAÇÃO" : ""}
                    </span>
                    <h2>{p.title}</h2>
                    <small>{dateLabel(p.published_at)}</small>
                  </div>
                  <div className="desk-actions">
                    <button onClick={() => void open(p)}>Editar</button>
                    <button onClick={() => setDeleting(p)}>Excluir</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-state">Sua próxima história começa aqui.</p>
          )}
          <div className="pagination">
            {page > 0 && <button onClick={() => setPage(page - 1)}>← Anterior</button>}
            {count > (page + 1) * 20 && (
              <button onClick={() => setPage(page + 1)}>Próxima →</button>
            )}
          </div>
        </>
      )}
      <AlertDialog
        open={!!deleting}
        onOpenChange={(o) => {
          if (!o && !busy) setDeleting(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir este texto?</AlertDialogTitle>
            <AlertDialogDescription>
              “{deleting?.title}” será removido permanentemente do acervo. Esta ação não pode ser
              desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={busy}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              disabled={busy}
              onClick={(e) => {
                e.preventDefault();
                void remove();
              }}
            >
              Excluir texto
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
