import { createFileRoute } from "@tanstack/react-router";
import { OnlineGame } from '@/components/online-game';

// The game is a standalone static build (public/jogo.html + public/assets + public/pb).
// The preview shows it full screen; the Netlify ZIP serves it directly as index.html.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Física no João Loyola — com Paintball do Loyola" },
      { name: "description", content: "Jogo 3D do Colégio João Loyola com aulas de física, laboratório e o novo modo Paintball do Loyola." },
      { property: "og:title", content: "Física no João Loyola — com Paintball do Loyola" },
      { property: "og:description", content: "Jogo 3D do Colégio João Loyola com aulas de física, laboratório e o novo modo Paintball do Loyola." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <OnlineGame />;
}
