import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Send, Mail, User, MessageSquare, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { OPENING_HOURS, SITE, WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

const TITLE = "Contactos — Pastel Brasil, Valença do Minho";
const DESCRIPTION =
  "Contactos, morada, horário e formulário de contacto do restaurante Pastel Brasil em Valença do Minho. Fale connosco para reservas ou encomendas.";

export const Route = createFileRoute("/contactos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

interface ContactFormState {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
}

const INITIAL_FORM: ContactFormState = {
  nome: "",
  email: "",
  telefone: "",
  assunto: "Reserva",
  mensagem: "",
};

function Page() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [enviando, setEnviando] = useState(false);
  const [enviadoComSucesso, setEnviadoComSucesso] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.nome.trim() || !form.email.trim() || !form.mensagem.trim()) {
      toast.error("Por favor preencha os campos obrigatórios (Nome, E-mail e Mensagem).");
      return;
    }

    setEnviando(true);
    setTimeout(() => {
      setEnviando(false);
      setEnviadoComSucesso(true);
      toast.success("Mensagem enviada com sucesso! Entraremos em contacto brevemente.");
      setForm(INITIAL_FORM);
      setTimeout(() => setEnviadoComSucesso(false), 6000);
    }, 800);
  }

  return (
    <div className="py-12 sm:py-20">
      <div className="container-site">
        {/* Cabeçalho da página de contactos */}
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
          <p className="font-script text-xl text-crisp">Fale connosco</p>
          <h1 className="mt-2 text-4xl font-extrabold text-navy sm:text-5xl">
            Contactos & Reservas
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Envie-nos a sua mensagem, faça a sua reserva ou encomenda, ou consulte a nossa morada e horário em Valença do Minho.
          </p>
        </div>

        <section aria-labelledby="contactos-conteudo">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] items-start">
            {/* Formulário de Contacto */}
            <div className="rounded-3xl border border-border bg-card p-7 shadow-lift sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <MessageSquare className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="contactos-conteudo" className="text-2xl font-extrabold text-navy">
                    Envie-nos uma Mensagem
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Responderemos com a maior brevidade possível.
                  </p>
                </div>
              </div>

              {enviadoComSucesso && (
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <p className="text-sm font-medium">
                    A sua mensagem foi enviada com sucesso. Obrigado pelo contacto!
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="nome" className="block text-sm font-semibold text-navy mb-1.5">
                    Nome Completo <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id="nome"
                      type="text"
                      placeholder="Ex: Maria Silva"
                      className="pl-10 h-11"
                      value={form.nome}
                      onChange={(e) => setForm({ ...form, nome: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-navy mb-1.5">
                      E-mail <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="exemplo@email.com"
                        className="pl-10 h-11"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="telefone" className="block text-sm font-semibold text-navy mb-1.5">
                      Telefone / Telemóvel
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                      <Input
                        id="telefone"
                        type="tel"
                        placeholder="+351 912 345 678"
                        className="pl-10 h-11"
                        value={form.telefone}
                        onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="assunto" className="block text-sm font-semibold text-navy mb-1.5">
                    Assunto / Motivo
                  </label>
                  <select
                    id="assunto"
                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base shadow-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring text-foreground md:text-sm"
                    value={form.assunto}
                    onChange={(e) => setForm({ ...form, assunto: e.target.value })}
                  >
                    <option value="Reserva">Reserva de Mesa</option>
                    <option value="Encomenda / Takeaway">Encomenda / Takeaway</option>
                    <option value="Almoço de Grupo">Almoço de Grupo / Evento</option>
                    <option value="Dúvida Geral">Dúvida ou Informação Geral</option>
                    <option value="Sugestão / Elogio">Sugestão ou Elogio</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-semibold text-navy mb-1.5">
                    Mensagem <span className="text-destructive">*</span>
                  </label>
                  <Textarea
                    id="mensagem"
                    placeholder="Escreva aqui a sua mensagem, data pretendida para reserva ou detalhes do pedido..."
                    className="min-h-[130px] resize-y"
                    value={form.mensagem}
                    onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                    required
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="brand" size="xl" className="w-full sm:w-auto" disabled={enviando}>
                    <Send className="size-4" />
                    {enviando ? "A enviar mensagem..." : "Enviar Mensagem"}
                  </Button>
                </div>
              </form>
            </div>

            {/* Informações de Contacto & Horário */}
            <div className="space-y-8">
              {/* Morada & WhatsApp */}
              <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-extrabold text-navy">Onde Estamos</h3>
                </div>

                <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                  <p className="font-medium text-navy text-base">
                    {SITE.name} — {SITE.town}
                  </p>
                  <address className="not-italic leading-relaxed">
                    {SITE.addressLines.join(", ")}
                  </address>
                </div>

                <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row gap-3">
                  <Button asChild variant="brand" size="default">
                    <a
                      href={whatsappUrl(WHATSAPP_MESSAGES.reservation)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon />
                      WhatsApp Direto
                    </a>
                  </Button>
                  <Button asChild variant="navyOutline" size="default">
                    <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                      Ver no Google Maps
                    </a>
                  </Button>
                </div>
              </div>

              {/* Horário */}
              <div className="rounded-3xl border border-border bg-navy-deep p-7 text-navy-foreground shadow-soft sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-gold text-navy">
                    <Clock className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-extrabold">Horário de Funcionamento</h3>
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-gold">
                  {OPENING_HOURS.openDaysLabel}
                </p>
                <dl className="mt-2 divide-y divide-navy-foreground/15">
                  {OPENING_HOURS.slots.map((slot) => (
                    <div key={slot.label} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-base font-medium text-navy-foreground/80">{slot.label}</dt>
                      <dd className="font-display text-lg font-bold text-gold">{slot.time}</dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-base font-medium text-navy-foreground/80">
                      {OPENING_HOURS.closedDayLabel}
                    </dt>
                    <dd className="font-display text-lg font-bold text-navy-foreground/70">
                      {OPENING_HOURS.closedLabel}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
