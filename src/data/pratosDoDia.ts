import { DISH_IMAGES } from "@/data/heroSlides";

/**
 * Postagem reutilizável de prato do dia.
 * O admin cria o prato uma vez e associa-o a um ou mais dias da semana.
 * O site mostra automaticamente o prato ativo do dia atual.
 */
export interface PratoDoDia {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem?: string;
  /** Dias da semana: 0 = domingo, 1 = segunda-feira ... 6 = sábado. */
  dias: number[];
  ativo: boolean;
}

/** Postagens de exemplo usadas enquanto o admin não guardar as suas. */
export const PRATOS_INICIAIS: ReadonlyArray<PratoDoDia> = [
  {
    id: "feijoada",
    nome: "Feijoada",
    descricao:
      "Feijoada tradicional brasileira: feijão preto cozido lentamente com carnes, servida com arroz branco, couve refogada, farofa e laranja.",
    preco: 12.5,
    imagem: DISH_IMAGES.feijoada,
    dias: [3],
    ativo: true,
  },
  {
    id: "strogonoff-de-frango",
    nome: "Strogonoff de Frango",
    descricao:
      "Frango cremoso com natas e cogumelos, servido com arroz branco e batata palha estaladiça.",
    preco: 9.5,
    imagem: DISH_IMAGES.strogonoffDeFrango,
    dias: [1],
    ativo: true,
  },
  {
    id: "bife-acebolado",
    nome: "Bife Acebolado",
    descricao:
      "Bife grelhado com cebola salteada, arroz, feijão, salada e batata frita. O prato feito à moda brasileira.",
    preco: 10,
    imagem: DISH_IMAGES.bifeAcebolado,
    dias: [2],
    ativo: true,
  },
  {
    id: "escondidinho-de-carne-seca",
    nome: "Escondidinho de Carne Seca",
    descricao:
      "Carne seca desfiada coberta com puré de mandioca e queijo gratinado no forno.",
    preco: 11,
    imagem: DISH_IMAGES.escondidinho,
    dias: [4],
    ativo: true,
  },
  {
    id: "moqueca-de-peixe",
    nome: "Moqueca de Peixe",
    descricao:
      "Peixe cozinhado em leite de coco, azeite de dendê, pimentos e coentros, com arroz e pirão.",
    preco: 13.5,
    imagem: DISH_IMAGES.moqueca,
    dias: [5],
    ativo: true,
  },
  {
    id: "churrasco-no-prato",
    nome: "Churrasco no Prato",
    descricao:
      "Porção de arroz, feijão tropeiro, vinagrete, linguiça calabresa cortada e uma porção de carne assada cortada. Acompanha 1 refrigerante lata + café.",
    preco: 10,
    imagem: DISH_IMAGES.churrascoNoPrato,
    dias: [6],
    ativo: true,
  },
];
