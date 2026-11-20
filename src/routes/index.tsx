import { createFileRoute } from "@tanstack/react-router";
import { OnlineGame } from '@/components/online-game';

// The game is a standalone static build (public/jogo.html + public/assets + public/pb).
// The preview shows it full screen; the Netlify ZIP serves it directly as index.html.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Física no João Loyola — Loyola Invertido e Paintball" },
      { name: "description", content: "Explore o Colégio João Loyola, a Escola Oculta e o Loyola Invertido, com aulas de física, lanchinhos, chat online e Paintball." },
      { property: "og:title", content: "Física no João Loyola — Loyola Invertido e Paintball" },
      { property: "og:description", content: "Explore o Colégio João Loyola, a Escola Oculta e o Loyola Invertido, com aulas de física, lanchinhos, chat online e Paintball." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <OnlineGame />;
}
