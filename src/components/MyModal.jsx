import { useEffect, useState, useCallback, useMemo } from 'react';
import { useStateModal, useLangProject } from '../app/store-zustand';
import ProjectList from '../data/project';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Thumbs } from 'swiper/modules';
import { faGithubSquare } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faXmark,
    faExpand,
    faArrowLeft,
    faArrowRight,
    faChevronLeft,
    faChevronRight,
    faCircleCheck,
    faArrowUpRightFromSquare,
    faPlay
} from '@fortawesome/free-solid-svg-icons';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { motion, AnimatePresence } from 'framer-motion';

const MyModal = () => {
    const [projectSelected, modal_project, setModalProject, setProjectSelected] = useStateModal(state => [
        state.projectSelected,
        state.modal_project,
        state.setModalProject,
        state.setProjectSelected
    ]);
    const [lang] = useLangProject(state => [state.lang]);

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [activeSlide, setActiveSlide] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const projects = useMemo(() => ProjectList[lang] || ProjectList.es || [], [lang]);

    const currentIndex = useMemo(() => {
        if (!projectSelected || projects.length === 0) return 0;
        const idx = projects.findIndex(
            (p) => p.title === projectSelected.title || p.image === projectSelected.image
        );
        return idx >= 0 ? idx : 0;
    }, [projectSelected, projects]);

    const activeProject = projects[currentIndex] || projectSelected;
    const gallery = activeProject?.galery?.length ? activeProject.galery : activeProject?.image ? [activeProject.image] : [];

    const handleSelectProject = useCallback((nextIndex) => {
        if (!projects.length) return;
        const wrapped = (nextIndex + projects.length) % projects.length;
        setThumbsSwiper(null);
        setActiveSlide(0);
        setProjectSelected(projects[wrapped]);
    }, [projects, setProjectSelected]);

    const handleCloseModal = useCallback(() => {
        setLightboxOpen(false);
        setModalProject(false);
    }, [setModalProject]);

    useEffect(() => {
        setThumbsSwiper(null);
        setActiveSlide(0);
        setLightboxOpen(false);
    }, [activeProject?.title]);

    useEffect(() => {
        if (!modal_project) return;

        document.body.style.overflow = 'hidden';
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (lightboxOpen) {
                    setLightboxOpen(false);
                } else {
                    handleCloseModal();
                }
                return;
            }

            if (lightboxOpen) {
                if (e.key === 'ArrowLeft' && gallery.length > 1) {
                    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
                } else if (e.key === 'ArrowRight' && gallery.length > 1) {
                    setActiveSlide((prev) => (prev + 1) % gallery.length);
                }
                return;
            }

            if (e.key === 'ArrowLeft' && projects.length > 1) {
                handleSelectProject(currentIndex - 1);
            } else if (e.key === 'ArrowRight' && projects.length > 1) {
                handleSelectProject(currentIndex + 1);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [modal_project, lightboxOpen, gallery.length, projects.length, currentIndex, handleSelectProject, handleCloseModal]);

    const projectNumber = String(currentIndex + 1).padStart(2, '0');
    const totalProjects = String(projects.length).padStart(2, '0');
    const slideNumber = String(activeSlide + 1).padStart(2, '0');
    const totalSlides = String(gallery.length || 1).padStart(2, '0');

    return (
        <>
            <AnimatePresence>
                {modal_project && activeProject && (
                    <motion.div
                        key="project-modal-backdrop"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-project-title"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-ink/85 p-3 sm:p-6 backdrop-blur-md"
                        onClick={handleCloseModal}
                    >
                        <motion.div
                            key="project-modal-panel"
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 16, scale: 0.97 }}
                            transition={{ duration: 0.24, ease: 'easeOut' }}
                            className="glass relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-panel shadow-card"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* Barra superior sticky */}
                            <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-panel/90 px-5 py-3.5 backdrop-blur-xl sm:px-8">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <span className="eyebrow">
                                        {projectNumber} / {lang === 'es' ? 'caso de estudio' : 'case study'}
                                    </span>
                                    {activeProject.category && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald">
                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                                            {activeProject.category}
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="hidden font-mono text-xs text-slate-400 sm:inline">
                                        {projectNumber} / {totalProjects}
                                    </span>
                                    <button
                                        type="button"
                                        aria-label={lang === 'es' ? 'Cerrar modal de detalles' : 'Close details modal'}
                                        onClick={handleCloseModal}
                                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                    >
                                        <FontAwesomeIcon icon={faXmark} className="text-base" />
                                    </button>
                                </div>
                            </header>

                            {/* Cuerpo desplazable */}
                            <div className="flex-1 overflow-y-auto">
                                <div className="grid grid-cols-1 lg:grid-cols-12">
                                    {/* Panel izquierdo (7 cols): Galería con object-contain + Miniaturas + Stack */}
                                    <div className="border-b border-white/10 p-5 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
                                        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink/90">
                                            <Swiper
                                                key={`${activeProject.title}-main`}
                                                modules={[Pagination, Navigation, Thumbs]}
                                                pagination={{ clickable: true }}
                                                navigation
                                                thumbs={{
                                                    swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null
                                                }}
                                                onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
                                                className="mySwiper"
                                            >
                                                {gallery.map((item, index) => (
                                                    <SwiperSlide key={index}>
                                                        <button
                                                            type="button"
                                                            onClick={() => setLightboxOpen(true)}
                                                            aria-label={
                                                                lang === 'es'
                                                                    ? `Ampliar captura ${index + 1}`
                                                                    : `Expand screenshot ${index + 1}`
                                                            }
                                                            className="group relative flex h-64 w-full cursor-zoom-in items-center justify-center bg-ink/95 p-2 sm:h-80 lg:h-[380px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan"
                                                        >
                                                            <img
                                                                src={item}
                                                                alt={`${activeProject.title} ${lang === 'es' ? 'captura' : 'screenshot'} ${index + 1}`}
                                                                className="max-h-full max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                                                            />
                                                        </button>
                                                    </SwiperSlide>
                                                ))}
                                            </Swiper>

                                            {/* Contador de captura y botón Lightbox */}
                                            <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-white/10 bg-ink/80 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                                                {slideNumber} / {totalSlides}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setLightboxOpen(true)}
                                                aria-label={lang === 'es' ? 'Ampliar imagen' : 'Zoom image'}
                                                title={lang === 'es' ? 'Ampliar captura' : 'Expand screenshot'}
                                                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-ink/80 text-slate-300 backdrop-blur-md transition hover:border-cyan/40 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                            >
                                                <FontAwesomeIcon icon={faExpand} className="text-xs" />
                                            </button>
                                        </div>

                                        {/* Tira de miniaturas */}
                                        {gallery.length > 1 && (
                                            <div className="mt-3">
                                                <Swiper
                                                    key={`${activeProject.title}-thumbs`}
                                                    onSwiper={setThumbsSwiper}
                                                    modules={[Thumbs]}
                                                    watchSlidesProgress
                                                    spaceBetween={10}
                                                    slidesPerView={4}
                                                    breakpoints={{
                                                        640: { slidesPerView: 5 }
                                                    }}
                                                    className="thumbs-swiper"
                                                >
                                                    {gallery.map((item, index) => (
                                                        <SwiperSlide key={index}>
                                                            <button
                                                                type="button"
                                                                aria-label={`${lang === 'es' ? 'Ver captura' : 'View screenshot'} ${index + 1}`}
                                                                className={`relative aspect-video w-full overflow-hidden rounded-xl border bg-ink/80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                                                                    activeSlide === index
                                                                        ? 'border-cyan shadow-glow'
                                                                        : 'border-white/10 opacity-60 hover:opacity-100'
                                                                }`}
                                                            >
                                                                <img
                                                                    src={item}
                                                                    alt=""
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            </button>
                                                        </SwiperSlide>
                                                    ))}
                                                </Swiper>
                                            </div>
                                        )}

                                        {/* Stack Tecnológico */}
                                        <div className="mt-6 border-t border-white/10 pt-5">
                                            <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
                                                {lang === 'es' ? 'Stack tecnológico' : 'Technology stack'}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-3">
                                                {activeProject.icons?.map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xl text-cyan transition hover:border-cyan/40 hover:bg-cyan/10"
                                                    >
                                                        <FontAwesomeIcon icon={item} />
                                                    </div>
                                                ))}
                                                {activeProject.skills?.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-slate-300"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Panel derecho (5 cols): Título, Resumen, Highlights y CTAs */}
                                    <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5">
                                        <div>
                                            <h2 id="modal-project-title" className="mb-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
                                                {activeProject.title}
                                            </h2>
                                            <p className="text-sm leading-7 text-slate-300">
                                                {activeProject.descriptionModal || activeProject.description}
                                            </p>

                                            {activeProject.highlights?.length > 0 && (
                                                <div className="mt-6 border-t border-white/10 pt-5">
                                                    <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
                                                        {lang === 'es' ? 'Arquitectura y puntos clave' : 'Architecture & key highlights'}
                                                    </h3>
                                                    <ul className="space-y-2.5">
                                                        {activeProject.highlights.map((item, idx) => (
                                                            <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                                                                <FontAwesomeIcon icon={faCircleCheck} className="mt-1 shrink-0 text-xs text-emerald" />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        {/* Enlaces y CTA */}
                                        <div className="mt-8 border-t border-white/10 pt-5">
                                            <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
                                                {lang === 'es' ? 'Recursos y código' : 'Resources & source'}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-3">
                                                {activeProject.demo_url && (
                                                    <a
                                                        href={activeProject.demo_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-xl bg-cyan px-4 py-2.5 font-mono text-xs font-semibold text-ink transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                                    >
                                                        <span>{lang === 'es' ? 'Ver Demo en vivo' : 'Live Demo'}</span>
                                                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs" />
                                                    </a>
                                                )}

                                                {activeProject.github && (
                                                    <a
                                                        href={activeProject.github}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-2.5 rounded-xl border border-cyan/30 bg-cyan/10 px-4 py-2.5 font-mono text-xs font-semibold text-cyan transition hover:bg-cyan hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                                    >
                                                        <FontAwesomeIcon icon={faGithubSquare} className="text-base" />
                                                        <span>{lang === 'es' ? 'Ver en GitHub' : 'View on GitHub'} →</span>
                                                    </a>
                                                )}

                                                {activeProject.video_url && (
                                                    <a
                                                        href={activeProject.video_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition hover:border-cyan/40 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                                    >
                                                        <FontAwesomeIcon icon={faPlay} className="text-[11px]" />
                                                        <span>{lang === 'es' ? 'Ver Video' : 'Watch Video'}</span>
                                                    </a>
                                                )}

                                                {!activeProject.github && !activeProject.demo_url && !activeProject.video_url && (
                                                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 font-mono text-xs text-slate-400">
                                                        🔒 {lang === 'es' ? 'Repositorio privado / Corporativo' : 'Private repository / Corporate'}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Footer sticky: Navegación Anterior / Siguiente proyecto */}
                            {projects.length > 1 && (
                                <footer className="sticky bottom-0 z-20 flex items-center justify-between gap-4 border-t border-white/10 bg-panel/95 px-5 py-3 backdrop-blur-xl sm:px-8">
                                    <button
                                        type="button"
                                        onClick={() => handleSelectProject(currentIndex - 1)}
                                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-slate-300 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                    >
                                        <FontAwesomeIcon icon={faArrowLeft} className="text-xs text-cyan" />
                                        <span>{lang === 'es' ? 'Anterior' : 'Previous'}</span>
                                    </button>

                                    <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
                                        {lang === 'es' ? 'Usa ← / → para cambiar de proyecto · Esc para cerrar' : 'Use ← / → to switch projects · Esc to close'}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => handleSelectProject(currentIndex + 1)}
                                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-slate-300 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                    >
                                        <span>{lang === 'es' ? 'Siguiente' : 'Next'}</span>
                                        <FontAwesomeIcon icon={faArrowRight} className="text-xs text-cyan" />
                                    </button>
                                </footer>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Lightbox para inspección ampliada */}
            <AnimatePresence>
                {modal_project && lightboxOpen && gallery[activeSlide] && (
                    <motion.div
                        key="project-lightbox"
                        role="dialog"
                        aria-modal="true"
                        aria-label={lang === 'es' ? 'Vista ampliada de captura' : 'Expanded screenshot view'}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-lg"
                        onClick={() => setLightboxOpen(false)}
                    >
                        <div
                            className="relative flex max-h-[92vh] max-w-[94vw] flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="mb-3 flex w-full items-center justify-between gap-4">
                                <span className="font-mono text-xs text-slate-300">
                                    {activeProject?.title} · <span className="text-cyan">{slideNumber} / {totalSlides}</span>
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setLightboxOpen(false)}
                                    aria-label={lang === 'es' ? 'Cerrar vista ampliada' : 'Close expanded view'}
                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-panel/90 text-slate-200 transition hover:border-cyan/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                                >
                                    <FontAwesomeIcon icon={faXmark} />
                                </button>
                            </div>

                            <div className="relative flex items-center justify-center">
                                {gallery.length > 1 && (
                                    <button
                                        type="button"
                                        aria-label={lang === 'es' ? 'Captura anterior' : 'Previous screenshot'}
                                        onClick={() => setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)}
                                        className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-panel/85 text-white backdrop-blur-md transition hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan sm:-left-14"
                                    >
                                        <FontAwesomeIcon icon={faChevronLeft} />
                                    </button>
                                )}

                                <img
                                    src={gallery[activeSlide]}
                                    alt={`${activeProject?.title} ${slideNumber}`}
                                    className="max-h-[82vh] max-w-[88vw] rounded-2xl border border-white/10 bg-panel object-contain shadow-card"
                                />

                                {gallery.length > 1 && (
                                    <button
                                        type="button"
                                        aria-label={lang === 'es' ? 'Siguiente captura' : 'Next screenshot'}
                                        onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                                        className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-panel/85 text-white backdrop-blur-md transition hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan sm:-right-14"
                                    >
                                        <FontAwesomeIcon icon={faChevronRight} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default MyModal;
