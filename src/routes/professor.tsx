import { createFileRoute } from '@tanstack/react-router';
import { TeacherPanel } from '@/components/teacher-panel';

export const Route = createFileRoute('/professor')({
  head: () => ({
    meta: [
      { title: 'Painel do professor — Física no João Loyola' },
      { name: 'description', content: 'Acompanhe o progresso e a presença dos alunos e gerencie as questões de Física no João Loyola.' },
      { property: 'og:title', content: 'Painel do professor — Física no João Loyola' },
      { property: 'og:description', content: 'Progresso dos alunos, presença online e gerenciamento de questões em um painel exclusivo do professor.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: TeacherPanel,
});
