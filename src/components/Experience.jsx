import { useLangProject } from '../app/store-zustand';
import experienceData from '../data/experience.json';
import { motion } from 'framer-motion';
import { BriefcaseIcon, AcademicCapIcon, BoltIcon, BuildingOffice2Icon, CalendarIcon } from '@heroicons/react/24/outline';

const Experience = () => {
    const [lang] = useLangProject(state => [state.lang]);
    const { title, subtitle, education_title, domains_title, jobs, education, domains } = experienceData[lang];

    return (
        <section id="experiencia" className="section-shell scroll-mt-20 border-t border-white/5 py-16">
            <div className="mb-12">
                <p className="eyebrow mb-3">03 / {lang === 'es' ? 'trayectoria & carrera' : 'experience & career'}</p>
                <h2 className="text-4xl font-semibold text-white sm:text-5xl">{title}</h2>
                <p className="mt-4 max-w-2xl text-lg text-slate-300 leading-relaxed">{subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.7fr]">
                {/* Columna de Experiencia Laboral (Timeline) */}
                <div className="space-y-6">
                    {jobs.map((job, index) => {
                        const isCurrent = job.badge === 'Actual' || job.badge === 'Current';
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className={`glass group relative rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:border-cyan/40 hover:bg-white/[0.06] ${
                                    isCurrent ? 'border-emerald/40 ring-1 ring-emerald/20' : ''
                                }`}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-xl font-bold text-white group-hover:text-cyan transition-colors">
                                                {job.role}
                                            </h3>
                                            {isCurrent && (
                                                <span className="inline-flex items-center gap-1 rounded-full border border-emerald/40 bg-emerald/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse"></span>
                                                    {job.badge}
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-1 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                                            <span className="flex items-center gap-1 text-slate-200">
                                                <BuildingOffice2Icon className="h-4 w-4 text-cyan" />
                                                {job.company}
                                            </span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1">
                                                <CalendarIcon className="h-4 w-4 text-slate-400" />
                                                {job.period}
                                            </span>
                                            <span>•</span>
                                            <span>{job.location}</span>
                                        </div>
                                    </div>
                                    {!isCurrent && job.badge && (
                                        <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                                            {job.badge}
                                        </span>
                                    )}
                                </div>

                                <p className="text-sm font-medium text-slate-300 mb-4">
                                    {job.summary}
                                </p>

                                <ul className="space-y-2 mb-5">
                                    {job.achievements.map((item, itemIdx) => (
                                        <li key={itemIdx} className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
                                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan"></span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
                                    {job.skills.map((skill, skillIdx) => (
                                        <span
                                            key={skillIdx}
                                            className="rounded-md border border-white/10 bg-ink/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Columna Lateral: Educación y Áreas de Dominio */}
                <div className="space-y-8">
                    {/* Tarjeta de Educación */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass rounded-2xl p-6 sm:p-7"
                    >
                        <div className="flex items-center gap-2.5 mb-5 text-white">
                            <AcademicCapIcon className="h-6 w-6 text-cyan" />
                            <h3 className="text-xl font-bold tracking-tight">{education_title}</h3>
                        </div>

                        <div className="space-y-5">
                            {education.map((edu, idx) => (
                                <div key={idx} className="relative border-l-2 border-cyan/40 pl-4 py-1">
                                    <h4 className="font-semibold text-white text-base leading-snug">
                                        {edu.title}
                                    </h4>
                                    <p className="mt-1 text-sm font-medium text-slate-300">
                                        {edu.institution}
                                    </p>
                                    <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                                        <span className="rounded bg-white/5 px-2 py-0.5 text-cyan border border-cyan/30">
                                            {edu.period}
                                        </span>
                                        <span>•</span>
                                        <span>{edu.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Dominio de Negocio & Especialización */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="glass rounded-2xl p-6 sm:p-7"
                    >
                        <div className="flex items-center gap-2.5 mb-5 text-white">
                            <BoltIcon className="h-6 w-6 text-emerald" />
                            <h3 className="text-xl font-bold tracking-tight">{domains_title}</h3>
                        </div>

                        <div className="space-y-4">
                            {domains.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-xl border border-white/5 bg-panel/60 p-4 transition-colors hover:border-cyan/30"
                                >
                                    <h4 className="font-mono text-sm font-semibold text-cyan">
                                        {item.title}
                                    </h4>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;

