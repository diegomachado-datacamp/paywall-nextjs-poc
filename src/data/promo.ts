import type { PromoPaywallData } from "./types";

export const promoPaywallData: Record<string, PromoPaywallData> = {
	en: {
		type: "promo",
		brand: "SkillForge",
		tabs: [
			{ id: "premium", label: "Premium" },
			{ id: "teams", label: "Teams" },
		],
		defaultTab: "premium",
		tabContent: {
			premium: {
				price: {
					originalPrice: 27.5,
					discountedPrice: 13.75,
					currency: "USD",
					billingCycle: "annually",
				},
				features: [
					{ id: "f1", text: "Unlimited SkillForge platform access" },
					{ id: "f2", text: "Trusted by 12 million global learners" },
					{
						id: "f3",
						text: "400+ courses: Design, Code, Marketing, and more",
					},
					{
						id: "f4",
						text: "Build real-world skills with 150+ projects",
					},
					{
						id: "f5",
						text: "Earn industry-recognized Certifications",
					},
				],
				ctaText: "Unlock Premium",
				secondaryLinkText: "View your dashboard",
			},
			teams: {
				price: {
					originalPrice: 25.0,
					discountedPrice: 12.5,
					currency: "USD",
					billingCycle: "annually",
				},
				features: [
					{ id: "t1", text: "Everything in Premium, plus:" },
					{
						id: "t2",
						text: "Centralized team billing and management",
					},
					{
						id: "t3",
						text: "Advanced analytics and reporting dashboard",
					},
					{
						id: "t4",
						text: "Custom learning paths for your organization",
					},
					{
						id: "t5",
						text: "Priority onboarding and dedicated support",
					},
				],
				ctaText: "Unlock Teams",
				secondaryLinkText: "Contact sales",
			},
		},
		promoBanner: {
			headline: "NEW YEAR\nNEW SKILLS",
			subheadline: "50%\nOFF",
		},
		countdown: {
			targetDate: "2026-03-31T23:59:59Z",
			label: "Ends in:",
		},
		footerText: "To access the full course, you need to upgrade.",
	},
	pt: {
		type: "promo",
		brand: "SkillForge",
		tabs: [
			{ id: "premium", label: "Premium" },
			{ id: "teams", label: "Equipes" },
		],
		defaultTab: "premium",
		tabContent: {
			premium: {
				price: {
					originalPrice: 27.5,
					discountedPrice: 13.75,
					currency: "USD",
					billingCycle: "annually",
				},
				features: [
					{
						id: "f1",
						text: "Acesso ilimitado \u00e0 plataforma SkillForge",
					},
					{
						id: "f2",
						text: "Utilizado por 12 milh\u00f5es de alunos no mundo",
					},
					{
						id: "f3",
						text: "400+ cursos: Design, C\u00f3digo, Marketing e mais",
					},
					{
						id: "f4",
						text: "Desenvolva habilidades reais com 150+ projetos",
					},
					{
						id: "f5",
						text: "Conquiste Certificados reconhecidos pelo mercado",
					},
				],
				ctaText: "Desbloquear Premium",
				secondaryLinkText: "Ver seu painel",
			},
			teams: {
				price: {
					originalPrice: 25.0,
					discountedPrice: 12.5,
					currency: "USD",
					billingCycle: "annually",
				},
				features: [
					{ id: "t1", text: "Tudo do Premium, mais:" },
					{
						id: "t2",
						text: "Cobran\u00e7a e gest\u00e3o centralizada da equipe",
					},
					{
						id: "t3",
						text: "Painel avan\u00e7ado de an\u00e1lises e relat\u00f3rios",
					},
					{
						id: "t4",
						text: "Trilhas de aprendizado personalizadas para sua organiza\u00e7\u00e3o",
					},
					{
						id: "t5",
						text: "Onboarding priorit\u00e1rio e suporte dedicado",
					},
				],
				ctaText: "Desbloquear Equipes",
				secondaryLinkText: "Fale com vendas",
			},
		},
		promoBanner: {
			headline: "ANO NOVO\nNOVAS HABILIDADES",
			subheadline: "50%\nOFF",
		},
		countdown: {
			targetDate: "2026-03-31T23:59:59Z",
			label: "Termina em:",
		},
		footerText:
			"Para acessar o curso completo, voc\u00ea precisa fazer upgrade.",
	},
};
