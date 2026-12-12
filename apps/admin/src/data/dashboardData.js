import { Megaphone, Users, PlayCircle, Clock } from "lucide-react";

export const dashboardMetrics = [
  {
    id: "campaigns",
    title: "Campanhas ativas",
    value: "12",
    description: "+2 nesta semana",
    icon: Megaphone,
    tone: "blue",
  },
  {
    id: "advertisers",
    title: "Anunciantes",
    value: "28",
    description: "Cadastrados",
    icon: Users,
    tone: "teal",
  },
  {
    id: "plays",
    title: "Reproduções hoje",
    value: "1.842",
    description: "+12,8% vs. ontem",
    icon: PlayCircle,
    tone: "purple",
  },
  {
    id: "display-time",
    title: "Tempo de exibição",
    value: "18h 42m",
    description: "Somatório da rede",
    icon: Clock,
    tone: "amber",
  },
];

export const weeklyPlays = [
  { day: "Segunda-feira", plays: 820 },
  { day: "Terça-feira", plays: 960 },
  { day: "Quarta-feira", plays: 890 },
  { day: "Quinta-feira", plays: 1240 },
  { day: "Sexta-feira", plays: 1842 },
  { day: "Sábado", plays: 1580 },
  { day: "Domingo", plays: 1420 },
];

export const recentCampaigns = [
  {
    id: 1,
    name: "Promoção de verão",
    period: "10–31 dez 2026",
    deviceCount: 3,
    status: "active",
    statusLabel: "Ativa",
  },
  {
    id: 2,
    name: "Barbearia Central",
    period: "12–20 dez 2026",
    deviceCount: 2,
    status: "scheduled",
    statusLabel: "Agendada",
  },
  {
    id: 3,
    name: "Mercado do Bairro",
    period: "01–31 dez 2026",
    deviceCount: 5,
    status: "active",
    statusLabel: "Ativa",
  },
  {
    id: 4,
    name: "Studio Carol Santos",
    period: "15–30 dez 2026",
    deviceCount: 1,
    status: "paused",
    statusLabel: "Pausada",
  },
];

export const connectedDevices = [
  {
    id: 1,
    name: "Galaxy Tab A9+",
    location: "Veículo · unidade 01",
    lastSignal: "Agora",
    status: "online",
    statusLabel: "Online",
  },
  {
    id: 2,
    name: "Tablet reserva",
    location: "Base operacional",
    lastSignal: "Há 4 minutos",
    status: "offline",
    statusLabel: "Offline",
  },
  {
    id: 3,
    name: "Tablet teste",
    location: "Veículo · unidade 02",
    lastSignal: "Agora",
    status: "online",
    statusLabel: "Online",
  },
];
