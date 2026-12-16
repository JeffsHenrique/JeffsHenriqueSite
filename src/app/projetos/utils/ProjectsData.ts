import type { Project } from "../types/Project";

// assets
import { useIntlayer } from "react-intlayer";
import admeser1 from "../assets/admeser-1.png";
import admeser2 from "../assets/admeser-2.png";
import admeser3 from "../assets/admeser-3.png";
import agencyAutomationDashboard1 from "../assets/agency-automation-dashboard-1.jpg";
// import adultGame1 from "../assets/adult-game-1.png";
// import adultGame2 from "../assets/adult-game-2.png";
// import adultGame3 from "../assets/adult-game-3.png";
// import adultGame4 from "../assets/adult-game-4.png";
import coconut1 from "../assets/coconut-1.png";
import coconut2 from "../assets/coconut-2.png";
import coconut3 from "../assets/coconut-3.png";
import coconut4 from "../assets/coconut-4.png";
import coconut5 from "../assets/coconut-5.png";
import googleProcessesAutomation1 from "../assets/google-processes-automation-1.jpg";
import internalDocumentation1 from "../assets/internal-documentation-1.jpg";
import jamilleSubs10 from "../assets/jamillesubs-10.png";
import jamilleSubs7 from "../assets/jamillesubs-7.png";
import jamilleSubs8 from "../assets/jamillesubs-8.png";
import jamilleSubs9 from "../assets/jamillesubs-9.png";
import livein1 from "../assets/livein-1.png";
import livein2 from "../assets/livein-2.png";
import mtsSensores1 from "../assets/mts-sensores-1.png";
import mtsSensores2 from "../assets/mts-sensores-2.png";
import mtsSensores3 from "../assets/mts-sensores-3.png";
import mtsSensores4 from "../assets/mts-sensores-4.png";
import mtsSensores5 from "../assets/mts-sensores-5.png";
import mtsSensoresCliente1 from "../assets/mts-sensores-cliente-1.png";
import mtsSensoresOld1 from "../assets/mts-sensores-old-1.png";
import oftalmocenter1 from "../assets/oftalmocenter-1.png";
import oftalmocenter2 from "../assets/oftalmocenter-2.png";
import oftalmocenter3 from "../assets/oftalmocenter-3.png";
import oftalmocenter4 from "../assets/oftalmocenter-4.png";
import opticaImperial1 from "../assets/optica-imperial-1.png";
import opticaImperial2 from "../assets/optica-imperial-2.png";
import opticaImperial3 from "../assets/optica-imperial-3.png";
// import rickAndMorty1 from "../assets/rick-and-morty-project-1.png";
// import rickAndMorty2 from "../assets/rick-and-morty-project-2.jpg";
// import rickAndMorty3 from "../assets/rick-and-morty-project-3.png";
import silvana1 from "../assets/silvana-1.png";
import silvana2 from "../assets/silvana-2.png";
import silvana3 from "../assets/silvana-3.png";

export const useProjectsService = () => {
	const { projects: projectsIntl } = useIntlayer("projects")

	const getProjects = (): Promise<Project[]> => {
		const projects: Project[] = [
			// {
			// 	title: "Pokedex",
			// 	projectLevel: 1,
			// 	images: [pokedex1.src, pokedex2.src, pokedex3.src, pokedexGif1.src],
			// 	imageAlt: `${currentLang === "us-en" ? `Sequence of pictures of my Pokedex project` : "Sequência de fotos do meu projeto Pokedex"}`,
			// 	description: {
			// 		projectDetails: `${currentLang === "us-en" ? `This project was made following a youtube video. It was really special because I did it with little knowledge in JavaScript.` : "Esse projeto foi feito seguindo um vídeo do youtube. Foi muito especial, pois o realizei apenas com um breve conhecimento em JavaScript."}`,
			// 		techsUsed: `JavaScript, HTML ${currentLang === "us-en" ? `and` : "e"} CSS`,
			// 	},
			// 	externalLinks: {
			// 		projectLink: "https://jeffshenrique.github.io/pokedex/",
			// 		ref: {
			// 			name: "Como criar uma Pokedex com HTML, CSS e JavaScript | Projeto Completo",
			// 			link: "https://www.youtube.com/watch?v=SjtdH3dWLa8",
			// 		},
			// 	},
			// },
			// {
			// 	title: "Memory Cow Game",
			// 	projectLevel: 1,
			// 	images: [memoryCow1.src, memoryCow2.src],
			// 	imageAlt: `${currentLang === "us-en" ? `Sequence of pictures of my Memory Cow Game project` : "Sequência de fotos do meu projeto Jogo da Memória de Vaca"}`,
			// 	description: {
			// 		projectDetails: `${currentLang === "us-en" ? `This project was made from my React with TypeScript classes, taught by Bonieky. I changed the icons to give it my own aesthetic ^^` : "Esse projeto foi feito a partir das aulas de React com TypeScript do professor Bonieky. Alterei os ícones para deixá-los do meu jeito ^^"}`,
			// 		techsUsed: `TypeScript, HTML ${currentLang === "us-en" ? `and` : "e"} CSS`,
			// 	},
			// 	externalLinks: {
			// 		projectLink: "https://memory-cow-game.vercel.app/",
			// 		ref: {
			// 			name: "B7Web",
			// 			link: "https://lp.b7web.com.br/",
			// 		},
			// 	},
			// },
			{
				title: projectsIntl.jamille_subs.title,
				projectLevel: 4,
				images: [
					jamilleSubs10.src,
					jamilleSubs9.src,
					jamilleSubs7.src,
					jamilleSubs8.src,
				],
				imageAlt: projectsIntl.jamille_subs.image_alt,
				description: {
					summary: projectsIntl.jamille_subs.description.summary,
					projectDetails: projectsIntl.jamille_subs.description.project_details,
					techsUsed: projectsIntl.jamille_subs.description.techs_used,
				},
			},
			// {
			// 	title: "Mira - Website Portfolio",
			// 	projectLevel: 2,
			// 	images: [miraPortfolio2.src, miraPortfolio1.src, miraPortfolio3.src],
			// 	imageAlt: `${currentLang === "us-en" ? `Sequence of pictures of Mira's portfolio website` : "Sequência de fotos do site portfolio da Editora de Vídeos Mira Agda"}`,
			// 	description: {
			// 		projectDetails: `${currentLang === "us-en" ? `This site was developed to be an online portfolio of the professional, Mira Agda, skilled in post-production and VFX of audiovisual works. Considering her interests and ideas, we sketch how the site would look like and which ideas were essential to be in her site, such as an option for the user to choose the language: Portuguese or English.` : "Esse site foi criado com a finalidade de ser um portfolio online para a profissional Mira Agda, especializada em pós-produção de obras audiovisuais. Alinhando com os interesses dela, desenhamos o site como ficaria e quais ideias eram essenciais, como a opção do site português e inglês."}`,
			// 		techsUsed: `Next.js, React com TypeScript, Material UI ${currentLang === "us-en" ? `and` : "e"} TailwindCss`,
			// 	},
			// 	externalLinks: {
			// 		projectLink: "https://miracampos.vercel.app/",
			// 	},
			// },
			{
				title: projectsIntl.dashboard_mts.title,
				projectLevel: 3,
				images: [
					mtsSensores1.src,
					mtsSensores2.src,
					mtsSensores3.src,
					mtsSensores4.src,
					mtsSensores5.src,
					mtsSensoresCliente1.src,
					mtsSensoresOld1.src,
				],
				imageAlt: projectsIntl.dashboard_mts.image_alt,
				description: {
					summary: projectsIntl.dashboard_mts.description.summary,
					projectDetails: projectsIntl.dashboard_mts.description.project_details,
					techsUsed: projectsIntl.dashboard_mts.description.techs_used,
				},
				externalLinks: {
					videos: [
						"https://youtu.be/kL7pxFOT8CQ",
						"https://youtu.be/28XaJXH_HjQ",
					],
				},
			},
			{
				title: projectsIntl.agency_automation_dashboard.title,
				projectLevel: 5,
				images: [agencyAutomationDashboard1.src],
				imageAlt: projectsIntl.agency_automation_dashboard.image_alt,
				description: {
					summary: projectsIntl.agency_automation_dashboard.description.summary,
					projectDetails:
						projectsIntl.agency_automation_dashboard.description.project_details,
					techsUsed:
						projectsIntl.agency_automation_dashboard.description.techs_used,
				},
			},
			{
				title: projectsIntl.google_processes_automation.title,
				projectLevel: 4,
				images: [googleProcessesAutomation1.src],
				imageAlt: projectsIntl.google_processes_automation.image_alt,
				description: {
					summary: projectsIntl.google_processes_automation.description.summary,
					projectDetails:
						projectsIntl.google_processes_automation.description.project_details,
					techsUsed:
						projectsIntl.google_processes_automation.description.techs_used,
				},
			},
			{
				title: projectsIntl.internal_documentation.title,
				projectLevel: 4,
				images: [internalDocumentation1.src],
				imageAlt: projectsIntl.internal_documentation.image_alt,
				description: {
					summary: projectsIntl.internal_documentation.description.summary,
					projectDetails:
						projectsIntl.internal_documentation.description.project_details,
					techsUsed:
						projectsIntl.internal_documentation.description.techs_used,
				},
			},
			{
				title: projectsIntl.admeser.title,
				projectLevel: 3,
				images: [admeser1.src, admeser2.src, admeser3.src],
				imageAlt: projectsIntl.admeser.image_alt,
				description: {
					summary: projectsIntl.admeser.description.summary,
					projectDetails: projectsIntl.admeser.description.project_details,
					techsUsed: projectsIntl.admeser.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://admeser.com.br",
				},
			},
			{
				title: projectsIntl.coconut_tree.title,
				projectLevel: 3,
				images: [
					coconut1.src,
					coconut2.src,
					coconut3.src,
					coconut4.src,
					coconut5.src,
				],
				imageAlt: projectsIntl.coconut_tree.image_alt,
				description: {
					summary: projectsIntl.coconut_tree.description.summary,
					projectDetails:
						projectsIntl.coconut_tree.description.project_details,
					techsUsed: projectsIntl.coconut_tree.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://coconuttreebrasil.com.br",
				},
			},
			{
				title: projectsIntl.oftalmocenter.title,
				projectLevel: 3,
				images: [
					oftalmocenter1.src,
					oftalmocenter2.src,
					oftalmocenter3.src,
					oftalmocenter4.src,
				],
				imageAlt: projectsIntl.oftalmocenter.image_alt,
				description: {
					summary: projectsIntl.oftalmocenter.description.summary,
					projectDetails:
						projectsIntl.oftalmocenter.description.project_details,
					techsUsed: projectsIntl.oftalmocenter.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://oftalmocenter.med.br",
				},
			},
			{
				title: projectsIntl.live_in_studios.title,
				projectLevel: 2,
				images: [livein2.src, livein1.src],
				imageAlt: projectsIntl.live_in_studios.image_alt,
				description: {
					summary: projectsIntl.live_in_studios.description.summary,
					projectDetails:
						projectsIntl.live_in_studios.description.project_details,
					techsUsed: projectsIntl.live_in_studios.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://liveinstudios.com.br",
				},
			},
			{
				title: projectsIntl.optica_imperial.title,
				projectLevel: 2,
				images: [opticaImperial1.src, opticaImperial2.src, opticaImperial3.src],
				imageAlt: projectsIntl.optica_imperial.image_alt,
				description: {
					summary: projectsIntl.optica_imperial.description.summary,
					projectDetails:
						projectsIntl.optica_imperial.description.project_details,
					techsUsed: projectsIntl.optica_imperial.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://opticaimperial.com.br",
				},
			},
			{
				title: projectsIntl.silvana_santos.title,
				projectLevel: 2,
				images: [silvana1.src, silvana2.src, silvana3.src],
				imageAlt: projectsIntl.silvana_santos.image_alt,
				description: {
					summary: projectsIntl.silvana_santos.description.summary,
					projectDetails:
						projectsIntl.silvana_santos.description.project_details,
					techsUsed: projectsIntl.silvana_santos.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://silvanasantosmassoterapia.com.br",
				},
			},
			/*
			{
				title: projectsIntl.adult_game.title,
				projectLevel: 2,
				images: [
					adultGame1.src,
					adultGame2.src,
					adultGame3.src,
					adultGame4.src,
				],
				imageAlt: projectsIntl.adult_game.image_alt,
				description: {
					summary: projectsIntl.adult_game.description.summary,
					projectDetails: projectsIntl.adult_game.description.project_details,
					techsUsed: projectsIntl.adult_game.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://adult-game.vercel.app/",
				},
			},
			{
				title: projectsIntl.rick_and_morty.title,
				projectLevel: 2,
				images: [
					rickAndMorty1.src,
					rickAndMorty3.src,
					rickAndMorty2.src,
				],
				imageAlt: projectsIntl.rick_and_morty.image_alt,
				description: {
					summary: projectsIntl.rick_and_morty.description.summary,
					projectDetails: projectsIntl.rick_and_morty.description.project_details,
					techsUsed: projectsIntl.rick_and_morty.description.techs_used,
				},
				externalLinks: {
					projectLink: "https://rick-and-morty-terminal-game.vercel.app/",
				},
			},
			*/
		];

		return Promise.resolve(projects);
	}

	return { getProjects }
}