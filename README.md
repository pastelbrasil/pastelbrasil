# Pastelbrasil

Atua como um Arquiteto Front-end Sénior e UI/UX Designer especializado em websites de restauração modernos, rápidos e acessíveis.

Vamos construir a Etapa 1 do website oficial do restaurante brasileiro "Pastel Brasil", localizado em Valença do Minho, Portugal.

REGRAS OBRIGATÓRIAS DE IDIOMA E COPYWRITING:
- Todo o texto da interface, menus, botões, títulos e rodapé tem de estar escrito em Português de Portugal (pt-PT) natural e correto (ex.: "Ementa", "Contactos", "Reservar Mesa", "Política de Privacidade", "Encomendar", "Almoços de Grupo").
- Mantém os nomes próprios dos pratos brasileiros (Pastel de Feira, Coxinha, Picanha, Feijoada, Açaí).

IDENTIDADE VISUAL E DESIGN SYSTEM:
Baseia-te nas cores e personalidade das duas imagens anexadas (Logótipo "Pastel Brasil" e ilustração dos mascotes "Fezinho" e "Juquinhas"):
- Cor Primária (Verde Brasil vibrante): #009C3B (e variações mais escuras #007A2E para contraste WCAG AA)
- Cor Secundária (Amarelo Ouro): #F5C400 / #FFDF00
- Cor de Acento / Texto Forte (Azul Marinho do logótipo): #103A71
- Cor de Apoio Gastronómica (Dourado Pastel Crocante): #D97706
- Fundos: Branco quente #FAFAF8 para secções claras e Azul Escuro profundo #091E3A para rodapé e secções de destaque.
- Tipografia: Usa Google Fonts — "Outfit" ou "Plus Jakarta Sans" (bold/extrabold) para títulos modernos, "Inter" para corpo de texto legível, e "Pacifico" apenas como detalhe subtil em pequenos destaques decorativos.
- Estilo: Design limpo, moderno, apetitoso, cantos arredondados suaves (rounded-2xl), sombras elegantes e micro-animações fluidas (hover states). Mobile-first impecável.

GESTÃO DAS IMAGENS ANEXADAS:
- Guarda e utiliza a primeira imagem anexada como logótipo oficial da marca na barra de navegação e no rodapé.
- Guarda e utiliza a segunda imagem anexada (os mascotes Fezinho e Juquinhas) na secção de boas-vindas/storytelling da página inicial, apresentando-os como os anfitriões simpáticos do espaço (com enquadramento limpo que destaque os personagens).

ESTRUTURA DE ROTAS A CRIAR (Etapa 1):
Configura React Router com páginas base (placeholder limpo com título e indicação "Em desenvolvimento na próxima etapa" para as rotas secundárias que ainda vamos construir):
- `/` (Página Inicial completa — foco total desta etapa)
- `/ementa` (Placeholder estruturado)
- `/prato-do-dia` (Placeholder estruturado)
- `/galeria` (Placeholder estruturado)
- `/blog` (Placeholder estruturado)
- `/contactos` (Placeholder estruturado)
- `/privacidade`, `/cookies`, `/termos` (Páginas legais placeholder)

CONSTRUÇÃO DA PÁGINA INICIAL (`/`):
1. **Header / Barra de Navegação Fixa (Sticky):**
   - Logótipo do Pastel Brasil à esquerda + texto "Valença do Minho" discreto.
   - Links de navegação: Início, Ementa, Prato do Dia, Galeria, Blog, Contactos.
   - Botão CTA à direita em destaque (Verde/Amarelo ou WhatsApp): "Fazer Reserva / WhatsApp" (link para `https://wa.me/351914726574`).
   - Menu hamburger responsivo para telemóvel.

2. **Secção Hero (Acima da dobra):**
   - Layout em duas colunas no desktop (texto à esquerda, composição visual apetitosa à direita com card flutuante de avaliação 4.9★ e destaque visual do logótipo/ambiente).
   - Badge de localização: "📍 Av. Miguel Dantas 85 • Valença do Minho"
   - H1 impactante: "O Autêntico Sabor do Brasil em Valença do Minho"
   - Subtítulo persuasivo sobre pastéis artesanais fritos na hora, pratos tradicionais brasileiros (picanha, feijoada), açaí e ambiente familiar acolhedor.
   - Dois botões CTA: "Explorar a Ementa" (primário, navega para `/ementa`) e "Pedir pelo WhatsApp" (secundário).
   - Barra de confiança rápida abaixo dos botões: "Massa Caseira na Hora", "Estacionamento Fácil à Porta", "Almoços & Jantares de Grupo".

3. **Secção "O Que Oferecemos":**
   - Título H2: "Sabores que Aproximam Portugal e o Brasil"
   - Grelha de 4 cards modernos com ícones Lucide e design apetitoso:
     1. Pastéis Artesanais — Massa crocante feita na hora com recheios generosos.
     2. Pratos do Dia & Executivos — Picanha suculenta, feijoada tradicional e pratos caseiros diários.
     3. Salgados & Açaí — Coxinhas douradas, petiscos brasileiros e açaí cremoso.
     4. Eventos & Grupos — Almoços e jantares de grupo personalizados e serviço de Take-Away.

4. **Secção Storytelling "Conheça o Fezinho e a Juquinhas" (E-E-A-T Local):**
   - Secção em duas colunas usando a imagem dos mascotes Fezinho e Juquinhas.
   - Apresenta o atendimento próximo, familiar e simpático que caracteriza o Pastel Brasil na Av. Miguel Dantas (junto ao ALDI de Valença), ideal para famílias, viajantes entre Portugal e Espanha e jantares de amigos.
   - Inclui botão CTA para "Organizar Almoço de Grupo" (link WhatsApp com mensagem pré-preenchida em pt-PT).

5. **Secção Prévia "Prato do Dia & Destaques":**
   - Uma faixa de destaque em Azul Marinho (#103A71) com 3 cards elegantes mostrando exemplos do menu (ex.: Pastel de Carne com Queijo, Picanha à Brasileira, Açaí na Tigela) e um botão para ver a Ementa completa.

6. **Secção Localização Rápida & Horário:**
   - Cartão elegante com morada completa: "Av. Miguel Dantas 85, R/C, 4930-678 Valença, Portugal", telefone/WhatsApp "+351 914 726 574", indicação de estacionamento fácil mesmo em frente, e horários placeholder claramente organizados (Almoço: 12h00–15h00 | Jantar: 18h00–22h00).

7. **Rodapé (Footer) Completo e Preparado para Legislação Portuguesa:**
   - Coluna 1: Logótipo, breve descrição do restaurante e link para o Instagram `@pastel_brasill` (`https://www.instagram.com/pastel_brasill/`).
   - Coluna 2: Navegação Rápida.
   - Coluna 3: Contactos e Morada (Valença do Minho).
   - Coluna 4: Informações Legais Obrigatórias em Portugal — Links para Política de Privacidade (`/privacidade`), Política de Cookies (`/cookies`), Termos e Condições (`/termos`), link externo para o **Livro de Reclamações Eletrónico** (`https://www.livroreclamacoes.pt/`), e um botão discreto "Gerir Definições de Cookies".
   - Linha inferior com copyright `© 2026 Pastel Brasil — Valença do Minho. Todos os direitos reservados.`

IMPORTANTE: Mantém o código limpo, modularizado em componentes reutilizáveis (`Navbar.tsx`, `Footer.tsx`, `HeroSection.tsx`, etc.) e usa HTML semântico (`<header>`, `<main>`, `<section>`, `<footer>`). Ainda NÃO implementes o CMS do blog nem o banner de cookies nesta etapa.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://pastelbrasil.lovable.app

## Repositório Git

- Repositório: `pastelbrasil/pastelbrasil` (GitHub)
- Estado: ligado e sincronizado — os ficheiros deste projeto foram lidos diretamente deste repositório e esta secção foi adicionada por commit direto, confirmando a ligação.
- Para confirmar: abre o histórico de commits do repositório no GitHub e verifica o commit que adicionou esta secção.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/42895f9c-2bd8-4414-b2fa-30b5ebfe9bdb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
