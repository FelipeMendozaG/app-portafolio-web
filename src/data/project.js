import AppValidDocument from '../assets/validator_documento_electronicos.png';
import aplicationwindow from '../assets/aplicacion.png';
import aplicationdocument from '../assets/documentosvalidados.png';

import aplicationMovil2 from '../assets/aplicacion2.png';
import aplicationMovil3 from '../assets/aplicacion3.png';
import aplicationMovil4 from '../assets/aplicacion4.png';
import aplicationMovil5 from '../assets/aplicacion5.png';
import aplicationMovil6 from '../assets/aplicacion6.png';

import aplicationdniruc from '../assets/APLICACIONRUCDNI1.png';
import aplicationdniruc1 from '../assets/APLICACIONRUCDNI2.png';

import appseasonmovil from '../assets/appseasonmovil.png';
import ExportarPle from '../assets/exportarple.png';
import studyDashboard from '../assets/chepita-study/dashboard.png';
import studyCanva from '../assets/chepita-study/canva-editor.png';
import studyBmc from '../assets/chepita-study/bmc-editor.png';
import studyConceptMap from '../assets/chepita-study/concept-map-editor.png';
import studyPromptBuilder from '../assets/chepita-study/prompt-builder.png';
import renderEditor3d from '../assets/chepita-render/editor-3d.png';
import renderAiDrawer from '../assets/chepita-render/asistente-ia.png';
import renderAiConfig from '../assets/chepita-render/configuracion-ia.png';
import { faJsSquare, faNodeJs, faCss3, faReact, faJs } from '@fortawesome/free-brands-svg-icons';

export default {
    "es": [
        {
            "title": "Chepita Render — Modelador 3D Paramétrico con IA",
            "category": "3D & IA",
            "description": "Modelador 3D paramétrico web local-first con React 19, TypeScript, Three.js y Zustand, con cotas en escala real, gizmos interactivos, persistencia en IndexedDB y asistente IA con Google Gemini.",
            "descriptionModal": "Desarrollé Chepita Render (app-render-chepita), un modelador 3D paramétrico web local-first construido con React 19, TypeScript estricto, Vite, Zustand y Three.js encapsulado. Permite diseñar muebles y piezas a escala real (mm, cm, m) mediante primitivas paramétricas, objetos rápidos drag-and-drop, gizmos de mover/rotar/escalar, cotas dinámicas, materiales PBR y capas jerárquicas con Undo/Redo transaccional en IndexedDB. Integra además un Asistente IA conversacional con Google Gemini que genera planes validados y ejecutables de forma atómica y reversible.",
            "highlights": [
                "Motor Three.js encapsulado con escala real (mm, cm, m), gizmos y cotas dinámicas.",
                "Asistente IA con Google Gemini que valida planes y los ejecuta de forma atómica y reversible.",
                "Persistencia local-first en IndexedDB con historial Undo/Redo transaccional y respaldo JSON."
            ],
            "skills": [
                "Three.js",
                "React 19",
                "TypeScript",
                "Zustand",
                "Google Gemini AI",
                "IndexedDB"
            ],
            "github": "https://github.com/FelipeMendozaG/app-chepe-render",
            "video_url": "",
            "image": renderEditor3d,
            "galery": [
                renderEditor3d, renderAiDrawer, renderAiConfig
            ],
            "icons": [
                faReact, faJs, faCss3
            ]
        },
        {
            "title": "Chepita Study — Suite Visual y Constructor de Prompts",
            "category": "Web & Canvas",
            "description": "Aplicación web 100% frontend en Next.js 16, TypeScript, Konva y React Flow para crear mapas conceptuales, Business Model Canvas, láminas tipo Canva y prompts académicos con persistencia en IndexedDB.",
            "descriptionModal": "Desarrollé Chepita Study (app-study-chepita), una plataforma 100% frontend construida con Next.js 16 (App Router), React 19, TypeScript estricto y Tailwind CSS, con persistencia local en IndexedDB (Dexie.js) y soporte Docker. Incluye 6 espacios visuales (Mapas Conceptuales, Flujo, Ishikawa y Carriles sobre @xyflow/react; Business Model Canvas con @dnd-kit; y Editor Libre tipo Canva sobre Konva), además de un Constructor y Guía Interactiva de Prompts con medidor de calidad y exportación universal a PNG, JPG, PDF y HTML5 autocontenido.",
            "highlights": [
                "6 espacios visuales: mapas conceptuales, flujo, Ishikawa, carriles, BMC y editor libre Konva.",
                "Constructor interactivo de prompts en 7 bloques con medidor de calidad en vivo.",
                "Exportación local en PNG, JPG, PDF y HTML5 autocontenido con persistencia en IndexedDB."
            ],
            "skills": [
                "Next.js 16",
                "TypeScript",
                "React Flow",
                "Konva",
                "IndexedDB",
                "Tailwind CSS"
            ],
            "github": "https://github.com/FelipeMendozaG/app-chepita-tool-study",
            "video_url": "",
            "image": studyDashboard,
            "galery": [
                studyDashboard, studyCanva, studyBmc, studyConceptMap, studyPromptBuilder
            ],
            "icons": [
                faReact, faJs, faCss3
            ]
        },
        {
            "title": "Sistema Integral de Gestión de Cobranzas G2C",
            "category": "Full Stack & Mobile",
            "description": "API REST, panel administrativo web y app móvil en Flutter integrada con Niubiz, Izipay, Mercado Pago y facturación electrónica.",
            "descriptionModal": "Diseñé y desarrollé la arquitectura completa del sistema integral de cobranzas y entregas G2C. La plataforma incluye una API REST robusta en Node.js, un panel administrativo web para liquidaciones y supervisión de rutas, y una aplicación móvil desarrollada en Flutter para agentes en campo. Se implementó integración directa con pasarelas de pago líderes (Niubiz, Izipay y Mercado Pago), control de roles y validación de comprobantes electrónicos con SUNAT.",
            "highlights": [
                "Arquitectura unificada: API REST en Node.js, panel web administrativo y app móvil Flutter.",
                "Integración directa con pasarelas de pago Niubiz, Izipay y Mercado Pago.",
                "Liquidaciones, supervisión de rutas en campo y emisión/validación electrónica SUNAT."
            ],
            "skills": [
                "Flutter",
                "Node.js",
                "SQL Server",
                "Niubiz / Izipay",
                "Docker"
            ],
            "github": "",
            "video_url": "",
            "image": appseasonmovil,
            "galery": [
                appseasonmovil
            ],
            "icons": [
                faNodeJs, faJs
            ]
        },
        {
            "title": "Validador de documentos electrónicos SUNAT",
            "category": "Desktop & SUNAT",
            "description": "Aplicación de escritorio en Electron.js y React para validar comprobantes electrónicos y generar libros PLE compatibles con SUNAT.",
            "descriptionModal": "Desarrollé una aplicación utilizando Electron.js para validar documentos electrónicos, además de generar libros electrónicos compatibles con SUNAT. Esta aplicación se conecta de manera efectiva a la API de SUNAT para garantizar la autenticidad y validez de los documentos emitidos. Mi contribución abarca desde la concepción y el diseño de la aplicación hasta su implementación y pruebas, asegurando su funcionamiento óptimo y su capacidad para cumplir con los estándares exigidos por SUNAT.",
            "highlights": [
                "Validación masiva de comprobantes electrónicos conectada a la API oficial de SUNAT.",
                "Generación y exportación de Libros Electrónicos (PLE) listos para declaración contable.",
                "Aplicación de escritorio multiplataforma empaquetada con Electron.js y React."
            ],
            "skills": [
                "Electron",
                "Node.js",
                "React",
                "SUNAT API"
            ],
            "github": "https://github.com/FelipeMendozaG/validate-document",
            "video_url": "",
            "image": aplicationwindow,
            "galery": [
                aplicationwindow, AppValidDocument, aplicationdocument, ExportarPle
            ],
            "icons": [
                faJsSquare, faNodeJs, faCss3, faReact
            ]
        },
        {
            "title": "App Móvil de Transmisión de Partidos",
            "category": "Mobile & API",
            "description": "Aplicación móvil en React Native conectada a una API en Nest.js y base de datos MongoDB para partidos de la UEFA Champions League.",
            "descriptionModal": "He desarrollado una aplicación móvil personalizada para seguir los partidos de la UEFA Champions League. Esta aplicación, construida con React Native, se conecta a una API en Nest.js respaldada por MongoDB. Implementé un proceso de scraping para obtener la información de los partidos de fútbol. La aplicación proporciona una experiencia fluida y receptiva, ofreciendo información actualizada sobre partidos, equipos y resultados en tiempo real.",
            "highlights": [
                "App móvil en React Native con seguimiento de encuentros, equipos y marcadores en tiempo real.",
                "Backend modular en Nest.js respaldado por MongoDB para consultas rápidas.",
                "Pipeline automatizado de scraping para mantener actualizada la programación deportiva."
            ],
            "skills": [
                "React Native",
                "Nest.js",
                "MongoDB",
                "JavaScript"
            ],
            "github": "https://github.com/FelipeMendozaG/app-football-library",
            "video_url": "",
            "image": aplicationMovil3,
            "galery": [
                aplicationMovil2, aplicationMovil3, aplicationMovil4, aplicationMovil5, aplicationMovil6
            ],
            "icons": [
                faNodeJs, faReact, faJs
            ]
        },
        {
            "title": "API de Consulta RUC & DNI Perú",
            "category": "REST API",
            "description": "API REST para consulta y validación de identidad y razones sociales de personas y empresas peruanas.",
            "descriptionModal": "He desarrollado un servicio en Node.js y Express que ofrece servicios de validación de documentos de identidad, como DNI y RUC, para individuos y empresas registradas en el Perú. Esta aplicación proporciona una interfaz robusta y segura para verificar la autenticidad y validez de los documentos, permitiendo a los usuarios acceder rápidamente a información precisa y actualizada sobre personas y entidades comerciales.",
            "highlights": [
                "Microservicio ligero en Node.js y Express orientado a alta disponibilidad.",
                "Validación rápida de DNI y RUC para integración inmediata en sistemas ERP, CRM y checkout.",
                "Respuestas JSON estandarizadas y listas para consumo desde web o móvil."
            ],
            "skills": [
                "Node.js",
                "Express",
                "REST API",
                "RUC / DNI"
            ],
            "github": "https://github.com/FelipeMendozaG/api-node-ruc",
            "video_url": "",
            "image": aplicationdniruc,
            "galery": [
                aplicationdniruc1, aplicationdniruc
            ],
            "icons": [
                faNodeJs, faJs
            ]
        }
    ],
    "en": [
        {
            "title": "Chepita Render — Parametric 3D Modeler with AI",
            "category": "3D & AI",
            "description": "Local-first parametric 3D web modeler built with React 19, TypeScript, Three.js, and Zustand, featuring real-scale dimensions, interactive gizmos, IndexedDB persistence, and a Google Gemini AI assistant.",
            "descriptionModal": "Built Chepita Render (app-render-chepita), a local-first parametric 3D web modeler powered by React 19, strict TypeScript, Vite, Zustand, and encapsulated Three.js. It enables real-scale furniture and part design (mm, cm, m) via parametric primitives, drag-and-drop quick objects, move/rotate/scale gizmos, dynamic dimensions, PBR materials, and hierarchical layers with transactional Undo/Redo in IndexedDB. Also integrates a conversational Google Gemini AI Assistant that generates validated plans executed atomically and reversibly.",
            "highlights": [
                "Encapsulated Three.js engine with real-world scale (mm, cm, m), gizmos, and dynamic dimensions.",
                "Google Gemini AI assistant that validates plans and executes them atomically and reversibly.",
                "Local-first IndexedDB persistence with transactional Undo/Redo history and portable JSON backup."
            ],
            "skills": [
                "Three.js",
                "React 19",
                "TypeScript",
                "Zustand",
                "Google Gemini AI",
                "IndexedDB"
            ],
            "github": "https://github.com/FelipeMendozaG/app-chepe-render",
            "video_url": "",
            "image": renderEditor3d,
            "galery": [
                renderEditor3d, renderAiDrawer, renderAiConfig
            ],
            "icons": [
                faReact, faJs, faCss3
            ]
        },
        {
            "title": "Chepita Study — Visual Suite & Prompt Builder",
            "category": "Web & Canvas",
            "description": "100% frontend web app built with Next.js 16, TypeScript, Konva, and React Flow to create concept maps, Business Model Canvas, Canva-style designs, and academic prompts with IndexedDB persistence.",
            "descriptionModal": "Built Chepita Study (app-study-chepita), a 100% frontend platform powered by Next.js 16 (App Router), React 19, strict TypeScript, and Tailwind CSS, featuring local IndexedDB persistence (Dexie.js) and Docker support. It integrates 6 visual workspaces (Concept Maps, Flowcharts, Ishikawa, and Swimlanes on @xyflow/react; Business Model Canvas with @dnd-kit; and a Canva-style freeform editor on Konva), plus an Interactive Prompt Builder with a quality meter and universal export to PNG, JPG, PDF, and self-contained HTML5.",
            "highlights": [
                "6 visual workspaces: concept maps, flowcharts, Ishikawa, swimlanes, BMC, and freeform Konva editor.",
                "7-block interactive Prompt Builder with live quality scoring and actionable guidance.",
                "Local export to PNG, JPG, PDF, and self-contained HTML5 with IndexedDB persistence."
            ],
            "skills": [
                "Next.js 16",
                "TypeScript",
                "React Flow",
                "Konva",
                "IndexedDB",
                "Tailwind CSS"
            ],
            "github": "https://github.com/FelipeMendozaG/app-chepita-tool-study",
            "video_url": "",
            "image": studyDashboard,
            "galery": [
                studyDashboard, studyCanva, studyBmc, studyConceptMap, studyPromptBuilder
            ],
            "icons": [
                faReact, faJs, faCss3
            ]
        },
        {
            "title": "G2C Comprehensive Debt Collection System",
            "category": "Full Stack & Mobile",
            "description": "REST API, administrative web dashboard, and Flutter mobile app integrated with Niubiz, Izipay, Mercado Pago, and e-invoicing.",
            "descriptionModal": "Architected and engineered the end-to-end G2C debt collection and field delivery system. The solution comprises a high-throughput Node.js REST API, an administrative web portal for reconciliation and route tracking, and a cross-platform mobile app built with Flutter for field agents. Includes integrations with leading payment gateways (Niubiz, Izipay, and Mercado Pago) and automated tax invoicing compliant with SUNAT standards.",
            "highlights": [
                "Unified architecture: Node.js REST API, web admin portal, and Flutter field mobile app.",
                "Direct payment gateway integrations with Niubiz, Izipay, and Mercado Pago.",
                "Route tracking, cash reconciliation, and automated SUNAT e-invoicing validation."
            ],
            "skills": [
                "Flutter",
                "Node.js",
                "SQL Server",
                "Niubiz / Izipay",
                "Docker"
            ],
            "github": "",
            "video_url": "",
            "image": appseasonmovil,
            "galery": [
                appseasonmovil
            ],
            "icons": [
                faNodeJs, faJs
            ]
        },
        {
            "title": "SUNAT Electronic Documents Validator",
            "category": "Desktop & SUNAT",
            "description": "Desktop app in Electron.js & React for validating electronic tax documents and generating SUNAT-compatible PLE digital books.",
            "descriptionModal": "I developed an application using Electron.js to validate electronic documents, as well as to generate electronic books compatible with SUNAT. This application effectively connects to the SUNAT API to ensure the authenticity and validity of the issued documents. My contribution spans from the conception and design of the application to its implementation and testing, ensuring its optimal performance and compliance with SUNAT's strict standards.",
            "highlights": [
                "Batch electronic invoice validation connected directly to the official SUNAT API.",
                "Automated generation and export of SUNAT-compliant PLE digital accounting books.",
                "Cross-platform desktop application packaged with Electron.js and React."
            ],
            "skills": [
                "Electron",
                "Node.js",
                "React",
                "SUNAT API"
            ],
            "github": "https://github.com/FelipeMendozaG/validate-document",
            "video_url": "",
            "image": aplicationwindow,
            "galery": [
                aplicationwindow, AppValidDocument, aplicationdocument, ExportarPle
            ],
            "icons": [
                faJsSquare, faNodeJs, faCss3, faReact
            ]
        },
        {
            "title": "Football Match Streaming Mobile App",
            "category": "Mobile & API",
            "description": "Mobile app built with React Native connected to a Nest.js API and MongoDB database for UEFA Champions League fixtures.",
            "descriptionModal": "I developed a tailored mobile application to follow UEFA Champions League matches. Built with React Native, it interfaces with a Nest.js API backed by MongoDB. I implemented an automated web scraping pipeline to retrieve real-time fixture, team, and score updates with responsive UI and smooth animations.",
            "highlights": [
                "React Native mobile app tracking UEFA Champions League fixtures, squads, and live scores.",
                "Modular Nest.js backend backed by MongoDB for fast real-time queries.",
                "Automated scraping pipeline keeping match schedules and results continuously updated."
            ],
            "skills": [
                "React Native",
                "Nest.js",
                "MongoDB",
                "JavaScript"
            ],
            "github": "https://github.com/FelipeMendozaG/app-football-library",
            "video_url": "",
            "image": aplicationMovil3,
            "galery": [
                aplicationMovil2, aplicationMovil3, aplicationMovil4, aplicationMovil5, aplicationMovil6
            ],
            "icons": [
                faNodeJs, faReact, faJs
            ]
        },
        {
            "title": "Peru RUC & DNI Verification API",
            "category": "REST API",
            "description": "REST API service for fast querying and verification of Peruvian national identity cards (DNI) and corporate tax IDs (RUC).",
            "descriptionModal": "Developed a high-efficiency microservice using Node.js and Express that provides real-time verification for Peruvian identity documents (DNI and RUC) for individuals and registered businesses. Designed for easy plug-and-play integration into CRM, ERP, and checkout onboarding workflows.",
            "highlights": [
                "Lightweight Node.js and Express microservice built for low-latency lookups.",
                "Real-time DNI and RUC verification ready for ERP, CRM, and checkout onboarding.",
                "Clean, standardized JSON responses for seamless web and mobile integration."
            ],
            "skills": [
                "Node.js",
                "Express",
                "REST API",
                "RUC / DNI"
            ],
            "github": "https://github.com/FelipeMendozaG/api-node-ruc",
            "video_url": "",
            "image": aplicationdniruc,
            "galery": [
                aplicationdniruc1, aplicationdniruc
            ],
            "icons": [
                faNodeJs, faJs
            ]
        }
    ]
};
