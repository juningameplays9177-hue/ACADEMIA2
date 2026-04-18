import type { ComponentType, SVGProps } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  CalendarClock,
  CreditCard,
  Dumbbell,
  FileBarChart2,
  LayoutDashboard,
  MessageSquareText,
  Percent,
  Settings,
  Shield,
  Sparkles,
  Trophy,
  UserCircle2,
  Users,
} from "lucide-react";

export type UserRole = "STUDENT" | "COACH" | "ADMIN" | "ULTRA_ADMIN";

export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  studentRestricted?: boolean;
};

export const APP_NAME = "FitPrime Systems";

export const roleLabels: Record<UserRole, string> = {
  STUDENT: "Aluno",
  COACH: "Professor",
  ADMIN: "Admin",
  ULTRA_ADMIN: "Ultra Admin",
};

export const sidebarItems: Record<UserRole, NavItem[]> = {
  STUDENT: [
    { label: "Dashboard", href: "/student", icon: LayoutDashboard, studentRestricted: true },
    { label: "Meus Treinos", href: "/student/workouts", icon: Dumbbell, studentRestricted: true },
    { label: "Alimentação", href: "/student/nutrition", icon: Sparkles, studentRestricted: true },
    { label: "Evolução Física", href: "/student/progress", icon: Activity, studentRestricted: true },
    { label: "Agenda", href: "/student/schedule", icon: CalendarClock, studentRestricted: true },
    { label: "Desafios", href: "/student/challenges", icon: Trophy, studentRestricted: true },
    { label: "Ranking", href: "/student/ranking", icon: BarChart3, studentRestricted: true },
    { label: "Pagamentos", href: "/student/payments", icon: CreditCard },
    { label: "Contratar Professor", href: "/student/hire-coach", icon: Users, studentRestricted: true },
    { label: "Perfil", href: "/student/profile", icon: UserCircle2 },
  ],
  COACH: [
    { label: "Dashboard", href: "/coach", icon: LayoutDashboard },
    { label: "Meus Alunos", href: "/coach/students", icon: Users },
    { label: "Criar Treino", href: "/coach/workouts", icon: Dumbbell },
    { label: "Biblioteca de Exercícios", href: "/coach/exercises", icon: Activity },
    { label: "Análise de Alunos", href: "/coach/analytics", icon: BarChart3 },
    { label: "Chat", href: "/coach/chat", icon: MessageSquareText },
    { label: "Ganhos", href: "/coach/earnings", icon: CreditCard },
    { label: "Perfil", href: "/coach/profile", icon: UserCircle2 },
  ],
  ADMIN: [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Alunos", href: "/admin/students", icon: Users },
    { label: "Professores", href: "/admin/coaches", icon: Users },
    { label: "Planos", href: "/admin/plans", icon: Sparkles },
    { label: "Pagamentos", href: "/admin/payments", icon: CreditCard },
    { label: "Relatórios", href: "/admin/reports", icon: FileBarChart2 },
    { label: "Cupons", href: "/admin/coupons", icon: Percent },
    { label: "Comunicação", href: "/admin/communication", icon: Bell },
    { label: "Configurações", href: "/admin/settings", icon: Settings },
  ],
  ULTRA_ADMIN: [
    { label: "Dashboard Global", href: "/ultra", icon: LayoutDashboard },
    { label: "Academias", href: "/ultra/tenants", icon: Shield },
    { label: "Usuários", href: "/ultra/users", icon: Users },
    { label: "Financeiro", href: "/ultra/finance", icon: CreditCard },
    { label: "Analytics", href: "/ultra/analytics", icon: BarChart3 },
    { label: "Logs", href: "/ultra/logs", icon: FileBarChart2 },
    { label: "Configurações Globais", href: "/ultra/settings", icon: Settings },
  ],
};
