import { useCallback, useEffect, useState } from "react";

import { PRATOS_INICIAIS, type PratoDoDia } from "@/data/pratosDoDia";

export const STORAGE_KEY = "pastel-brasil:pratos-do-dia";
const EVENTO_ATUALIZACAO = "pastel-brasil:pratos-atualizados";

/** Logo do Pastel Brasil usado quando a imagem do prato não carrega. */
export const LOGO_FALLBACK =
  "/__l5e/assets-v1/22a06654-b3a1-4d1d-b886-4ee58999149b/pastel-brasil-logo.webp";

export interface DiaSemana {
  readonly valor: number;
  readonly nome: string;
  readonly curto: string;
}

/** Dias da semana de segunda a domingo (valor segue Date.getDay: 0 = domingo). */
export const DIAS_SEMANA: ReadonlyArray<DiaSemana> = [
  { valor: 1, nome: "Segunda-feira", curto: "Seg" },
  { valor: 2, nome: "Terça-feira", curto: "Ter" },
  { valor: 3, nome: "Quarta-feira", curto: "Qua" },
  { valor: 4, nome: "Quinta-feira", curto: "Qui" },
  { valor: 5, nome: "Sexta-feira", curto: "Sex" },
  { valor: 6, nome: "Sábado", curto: "Sáb" },
  { valor: 0, nome: "Domingo", curto: "Dom" },
];

export function nomeDoDia(dia: number): string {
  return DIAS_SEMANA.find((d) => d.valor === dia)?.nome ?? "";
}

const INDICE_DIA: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** Dia da semana (0-6) no fuso de Portugal continental. */
export function getDiaLisboa(date: Date = new Date()): number {
  try {
    const nome = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Lisbon",
      weekday: "short",
    }).format(date);
    const dia = INDICE_DIA[nome];
    return typeof dia === "number" ? dia : date.getDay();
  } catch {
    return date.getDay();
  }
}

/** Primeiro prato ativo associado ao dia indicado. */
export function getPratoPorDia(
  pratos: ReadonlyArray<PratoDoDia>,
  dia: number,
): PratoDoDia | undefined {
  return pratos.find((p) => p.ativo && p.dias.includes(dia));
}

export function getPratoDeHoje(
  pratos: ReadonlyArray<PratoDoDia>,
  date: Date = new Date(),
): PratoDoDia | undefined {
  return getPratoPorDia(pratos, getDiaLisboa(date));
}

const formatadorPreco = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });

export function formatarPreco(valor: number): string {
  return formatadorPreco.format(valor);
}

function limparImagem(valor: unknown): string | undefined {
  if (typeof valor !== "string") {
    return undefined;
  }
  const texto = valor.trim();
  return texto === "" ? undefined : texto;
}

/**
 * Lista ordenada de imagens a tentar para um prato:
 * 1) imagem guardada; 2) imagem do exemplo com o mesmo id; 3) logo do Pastel Brasil.
 */
export function imagensDoPrato(prato: PratoDoDia): string[] {
  const lista: string[] = [];
  const propria = limparImagem(prato.imagem);
  if (propria) {
    lista.push(propria);
  }
  const exemplo = limparImagem(PRATOS_INICIAIS.find((p) => p.id === prato.id)?.imagem);
  if (exemplo && !lista.includes(exemplo)) {
    lista.push(exemplo);
  }
  lista.push(LOGO_FALLBACK);
  return lista;
}

export function copiarExemplos(): PratoDoDia[] {
  return PRATOS_INICIAIS.map((p) => ({ ...p, dias: [...p.dias] }));
}

function ePrato(valor: unknown): valor is PratoDoDia {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }
  const p = valor as Record<string, unknown>;
  return (
    typeof p.id === "string" &&
    typeof p.nome === "string" &&
    typeof p.descricao === "string" &&
    typeof p.preco === "number" &&
    typeof p.ativo === "boolean" &&
    Array.isArray(p.dias) &&
    p.dias.every((d: unknown) => typeof d === "number" && d >= 0 && d <= 6) &&
    (p.imagem === undefined || p.imagem === null || typeof p.imagem === "string")
  );
}

/** Lê as postagens guardadas pelo admin; sem dados guardados, devolve os exemplos. */
export function carregarPratos(): PratoDoDia[] {
  if (typeof window === "undefined") {
    return copiarExemplos();
  }
  try {
    const bruto = window.localStorage.getItem(STORAGE_KEY);
    if (bruto === null) {
      return copiarExemplos();
    }
    const dados: unknown = JSON.parse(bruto);
    if (!Array.isArray(dados)) {
      return copiarExemplos();
    }
    return dados.filter(ePrato).map((p) => ({ ...p, imagem: limparImagem(p.imagem) }));
  } catch {
    return copiarExemplos();
  }
}

export function salvarPratos(pratos: ReadonlyArray<PratoDoDia>): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pratos));
    window.dispatchEvent(new Event(EVENTO_ATUALIZACAO));
  } catch {
    // Armazenamento indisponível: mantém apenas o estado em memória.
  }
}

export function novoId(): string {
  return `prato-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Postagens de prato do dia + dia atual (Europe/Lisbon).
 * "hoje" é null até o componente montar no browser (evita diferenças no SSR).
 */
export function usePratosDoDia(): {
  pratos: PratoDoDia[];
  hoje: number | null;
  carregado: boolean;
  atualizar: (proximos: PratoDoDia[]) => void;
} {
  const [pratos, setPratos] = useState<PratoDoDia[]>(copiarExemplos);
  const [hoje, setHoje] = useState<number | null>(null);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const sincronizar = () => setPratos(carregarPratos());
    const atualizarDia = () => setHoje(getDiaLisboa());
    sincronizar();
    atualizarDia();
    setCarregado(true);
    const intervalo = window.setInterval(atualizarDia, 60000);
    window.addEventListener("storage", sincronizar);
    window.addEventListener(EVENTO_ATUALIZACAO, sincronizar);
    return () => {
      window.clearInterval(intervalo);
      window.removeEventListener("storage", sincronizar);
      window.removeEventListener(EVENTO_ATUALIZACAO, sincronizar);
    };
  }, []);

  const atualizar = useCallback((proximos: PratoDoDia[]) => {
    setPratos(proximos);
    salvarPratos(proximos);
  }, []);

  return { pratos, hoje, carregado, atualizar };
}
