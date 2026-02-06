import type { FreeWeekPaywallData } from "./types";

export const freeWeekPaywallData: Record<string, FreeWeekPaywallData> = {
	en: {
		type: "free-week",
		brand: "SkillForge",
		bannerLines: ["FREE", "ACCESS WEEK"],
		dateRange: "Feb 10 \u2013 16",
		tagline: "Unlimited learning, zero cost",
		subtitle: "Access 500+ courses for free",
		ctaText: "Get Free Access",
	},
	pt: {
		type: "free-week",
		brand: "SkillForge",
		bannerLines: ["SEMANA", "DE ACESSO LIVRE"],
		dateRange: "10 \u2013 16 de Fev",
		tagline: "Aprendizado ilimitado, custo zero",
		subtitle: "Acesse 500+ cursos gratuitamente",
		ctaText: "Obter Acesso Gratuito",
	},
};
