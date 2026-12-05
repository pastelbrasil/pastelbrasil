import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUp, Eye, EyeOff, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import type { PratoDoDia } from "@/data/pratosDoDia";
import {
  copiarExemplos,
  DIAS_SEMANA,
  formatarPreco,
  getPratoPorDia,
  nomeDoDia,
  novoId,
  usePratosDoDia,
} from "@/lib/pratoDoDia";

const TITLE = "Gestão do Prato do Dia — Pastel Brasil";
const DESCRIPTION = "Área de gestão das postagens de prato do dia do Pastel Brasil.";

export const Route = createFileRoute("/admin/pratos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: AdminPratosPage,
});

interface FormState {
  nome: string;
  descricao: string;
  preco: string;
  imagem: string;
  dias: number[];
  ativo: boolean;
}

const FORM_VAZIO: FormState = {
  nome: "",
  descricao: "",
  preco: "",
  imagem: "",
  dias: [],
  ativo: true,
};

const CAMPO =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

function AdminPratosPage() {
  const { pratos, hoje, carregado, atualizar } = usePratosDoDia();
  const [form, setForm] = useState<FormState>(FORM_VAZIO);
  const [editandoId, setEditandoId] = useState<string | null>(null);

  function alternarDia(dia: number) {
    setForm((f) => ({
      ...f,
      dias: f.dias.includes(dia) ? f.dias.filter((d) => d !== dia) : [...f.dias, dia],
    }));
  }

  function limpar() {
    setForm(FORM_VAZIO);
    setEditandoId(null);
  }

  function editar(prato: PratoDoDia) {
    setEditandoId(prato.id);
    setForm({
      nome: prato.nome,
      descricao: prato.descricao,
      preco: String(prato.preco).replace(".", ","),
      imagem: prato.imagem ?? "",
      dias: [...prato.dias],
      ativo: prato.ativo,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function guardar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nome = form.nome.trim();
    if (nome === "") {
      toast.error("Indique o nome do prato.");
      return;
    }
    const precoTexto = form.preco.replace(",", ".").trim();
    const preco = Number(precoTexto);
    if (precoTexto === "" || !Number.isFinite(preco) || preco < 0) {
      toast.error("Indique um preço válido (ex.: 12,50).");
      return;
    }
    if (form.dias.length === 0) {
      toast.error("Escolha pelo menos um dia da semana.");
      return;
    }
    const imagem = form.imagem.trim();
    const dados = {
      nome,
      descricao: form.descricao.trim(),
      preco,
      imagem: imagem === "" ? undefined : imagem,
      dias: [...form.dias].sort((a, b) => a - b),
      ativo: form.ativo,
    };
    if (editandoId) {
      atualizar(pratos.map((p) => (p.id === editandoId ? { ...p, ...dados } : p)));
      toast.success(`"${nome}" atualizado.`);
    } else {
      atualizar([...pratos, { id: novoId(), ...dados }]);
      toast.success(`"${nome}" publicado.`);
    }
    limpar();
  }

  function alternarAtivo(id: string) {
    atualizar(pratos.map((p) => (p.id === id ? { ...p, ativo: !p.ativo } : p)));
  }

  function remover(prato: PratoDoDia) {
    if (!window.confirm(`Remover a postagem "${prato.nome}"?`)) {
      return;
    }
    atualizar(pratos.filter((p) => p.id !== prato.id));
    if (editandoId === prato.id) {
      limpar();
    }
    toast.success(`"${prato.nome}" removido.`);
  }

  function subir(indice: number) {
    if (indice <= 0) {
      return;
    }
    const proximos = [...pratos];
    const anterior = proximos[indice - 1];
    proximos[indice - 1] = proximos[indice];
    proximos[indice] = anterior;
    atualizar(proximos);
  }

  function restaurar() {
    if (!window.confirm("Substituir todas as postagens pelos exemplos iniciais?")) {
      return;
    }
    atualizar(copiarExemplos());
    limpar();
    toast.success("Exemplos restaurados.");
  }

  return (
    <div className="container-site py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-script text-lg text-crisp">Área de gestão</p>
          <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Prato do Dia</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Crie cada prato uma única vez e escolha em que dias da semana ele aparece. O site mostra
            automaticamente o prato do dia atual (ex.: Feijoada toda quarta-feira; na quinta aparece
            o prato já publicado para quinta).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/prato-do-dia"
            className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-navy hover:text-primary"
          >
            Ver no site
          </Link>
          <button
            type="button"
            onClick={restaurar}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Restaurar exemplos
          </button>
        </div>
      </div>

      <section aria-labelledby="semana-admin" className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-soft">
        <h2 id="semana-admin" className="text-lg font-bold text-navy">
          Resumo da semana
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {DIAS_SEMANA.map((dia) => {
            const prato = getPratoPorDia(pratos, dia.valor);
            const total = pratos.filter((p) => p.ativo && p.dias.includes(dia.valor)).length;
            const eHoje = hoje === dia.valor;
            return (
              <li
                key={dia.valor}
                className={`rounded-xl border p-3 text-sm ${eHoje ? "border-brand bg-accent" : "border-border bg-background"}`}
              >
                <p className="font-bold text-navy">
                  {dia.nome}
                  {eHoje ? " (hoje)" : ""}
                </p>
                <p className="mt-1 text-muted-foreground">{prato ? prato.nome : "Sem prato"}</p>
                {total > 1 ? (
                  <p className="mt-1 text-xs font-semibold text-crisp">
                    {total} pratos ativos: aparece o primeiro da lista.
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section aria-labelledby="form-titulo" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h2 id="form-titulo" className="text-lg font-bold text-navy">
            {editandoId ? "Editar prato" : "Novo prato do dia"}
          </h2>
          <form onSubmit={guardar} className="mt-4 space-y-4">
            <div>
              <label htmlFor="prato-nome" className="text-sm font-semibold text-foreground">
                Nome do prato
              </label>
              <input
                id="prato-nome"
                className={`mt-1 ${CAMPO}`}
                value={form.nome}
                onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                placeholder="Ex.: Feijoada"
              />
            </div>
            <div>
              <label htmlFor="prato-descricao" className="text-sm font-semibold text-foreground">
                Descrição
              </label>
              <textarea
                id="prato-descricao"
                rows={3}
                className={`mt-1 ${CAMPO}`}
                value={form.descricao}
                onChange={(e) => setForm((f) => ({ ...f, descricao: e.target.value }))}
                placeholder="Acompanhamentos, porção, etc."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prato-preco" className="text-sm font-semibold text-foreground">
                  Preço (€)
                </label>
                <input
                  id="prato-preco"
                  inputMode="decimal"
                  className={`mt-1 ${CAMPO}`}
                  value={form.preco}
                  onChange={(e) => setForm((f) => ({ ...f, preco: e.target.value }))}
                  placeholder="12,50"
                />
              </div>
              <div>
                <label htmlFor="prato-imagem" className="text-sm font-semibold text-foreground">
                  Imagem (URL, opcional)
                </label>
                <input
                  id="prato-imagem"
                  type="url"
                  className={`mt-1 ${CAMPO}`}
                  value={form.imagem}
                  onChange={(e) => setForm((f) => ({ ...f, imagem: e.target.value }))}
                  placeholder="https://..."
                />
              </div>
            </div>
            <fieldset>
              <legend className="text-sm font-semibold text-foreground">
                Dias da semana em que este prato aparece
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {DIAS_SEMANA.map((dia) => {
                  const selecionado = form.dias.includes(dia.valor);
                  return (
                    <button
                      key={dia.valor}
                      type="button"
                      aria-pressed={selecionado}
                      title={dia.nome}
                      onClick={() => alternarDia(dia.valor)}
                      className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${selecionado ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:text-foreground"}`}
                    >
                      {dia.curto}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={form.ativo}
                onChange={(e) => setForm((f) => ({ ...f, ativo: e.target.checked }))}
              />
              Ativo (visível no site)
            </label>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="submit"
                disabled={!carregado}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              >
                <Plus className="size-4" aria-hidden="true" />
                {editandoId ? "Guardar alterações" : "Publicar prato"}
              </button>
              {editandoId ? (
                <button
                  type="button"
                  onClick={limpar}
                  className="rounded-full border border-border bg-background px-5 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
                >
                  Cancelar
                </button>
              ) : null}
            </div>
          </form>
        </section>

        <section aria-labelledby="lista-titulo">
          <h2 id="lista-titulo" className="text-lg font-bold text-navy">
            Postagens ({pratos.length})
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Se dois pratos ativos estiverem no mesmo dia, aparece o que estiver mais acima.
          </p>
          {pratos.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Ainda não há pratos. Crie o primeiro no formulário.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {pratos.map((prato, indice) => (
                <li
                  key={prato.id}
                  className={`flex flex-wrap items-start justify-between gap-3 rounded-xl border bg-card p-4 shadow-soft ${editandoId === prato.id ? "border-brand" : "border-border"} ${prato.ativo ? "" : "opacity-60"}`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-navy">
                      {prato.nome}{" "}
                      <span className="text-sm font-semibold text-primary">
                        {formatarPreco(prato.preco)}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {prato.dias.length > 0
                        ? DIAS_SEMANA.filter((d) => prato.dias.includes(d.valor))
                            .map((d) => nomeDoDia(d.valor))
                            .join(", ")
                        : "Sem dias definidos"}
                      {prato.ativo ? "" : " · Inativo"}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => subir(indice)}
                      disabled={indice === 0}
                      aria-label={`Subir ${prato.nome} na prioridade`}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
                    >
                      <ArrowUp className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => alternarAtivo(prato.id)}
                      aria-label={prato.ativo ? `Desativar ${prato.nome}` : `Ativar ${prato.nome}`}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      {prato.ativo ? (
                        <Eye className="size-4" aria-hidden="true" />
                      ) : (
                        <EyeOff className="size-4" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => editar(prato)}
                      aria-label={`Editar ${prato.nome}`}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => remover(prato)}
                      aria-label={`Remover ${prato.nome}`}
                      className="rounded-lg p-2 text-destructive hover:bg-muted"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
