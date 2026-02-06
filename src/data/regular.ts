import type { RegularPaywallData } from "./types";

export const regularPaywallData: Record<string, RegularPaywallData> = {
	en: {
		type: "regular",
		brand: "SkillForge",
		heading: "Upgrade to Premium to continue",
		subtitle:
			"Get unlimited access to 400+ courses, 150+ projects, 25 certifications and much more!",
		feedbackLinkText: "Not ready to upgrade? Tell us why",
		backButtonText: "Go Back",
		ctaText: "Get Access",
	},
	pt: {
		type: "regular",
		brand: "SkillForge",
		heading: "Fa\u00e7a upgrade para o Premium para continuar",
		subtitle:
			"Tenha acesso ilimitado a 400+ cursos, 150+ projetos, 25 certificados e muito mais!",
		feedbackLinkText: "N\u00e3o est\u00e1 pronto para o upgrade? Diga-nos o porqu\u00ea",
		backButtonText: "Voltar",
		ctaText: "Obter Acesso",
	},
};
