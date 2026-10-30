import { useState, useEffect, useMemo } from 'react';
import { useLangProject } from '../app/store-zustand';
import defaultRepos from '../data/github-repos.json';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { 
    faStar, 
    faCodeFork, 
    faArrowUpRightFromSquare, 
    faMagnifyingGlass, 
    faCircleDot,
    faRotate
} from '@fortawesome/free-solid-svg-icons';

const LANGUAGE_COLORS = {
    TypeScript: '#3178c6',
    JavaScript: '#f7df1e',
    Python: '#3572A5',
    Dart: '#00B4AB',
    Java: '#b07219',
    Go: '#00ADD8',
    Vue: '#41b883',
    HTML: '#e34c26',
    CSS: '#563d7c'
};

const GitHubRepos = () => {
    const [lang] = useLangProject(state => [state.lang]);
    const [repos, setRepos] = useState(defaultRepos);
    const [isLoading, setIsLoading] = useState(false);
    const [isLiveSynced, setIsLiveSynced] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(6);

    // Conexión dinámica con GitHub API
    const fetchGitHubRepos = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('https://api.github.com/users/FelipeMendozaG/repos?per_page=100&sort=pushed');
            if (response.ok) {
                const liveData = await response.json();
                
                // Mapear y enriquecer los datos de GitHub con descripciones curadas si están vacías
                const curatedMap = new Map(defaultRepos.map(r => [r.name.toLowerCase(), r]));

                const merged = liveData.map(liveRepo => {
                    const local = curatedMap.get(liveRepo.name.toLowerCase());
                    return {
                        name: liveRepo.name,
                        description: local?.description || liveRepo.description || 'Repositorio público de código abierto.',
                        description_en: local?.description_en || liveRepo.description || 'Open source public repository.',
                        html_url: liveRepo.html_url,
                        language: liveRepo.language || local?.language || 'Code',
                        stargazers_count: liveRepo.stargazers_count,
                        forks_count: liveRepo.forks_count,
                        updated_at: liveRepo.updated_at,
                        pushed_at: liveRepo.pushed_at,
                        fork: liveRepo.fork,
                        topics: liveRepo.topics?.length ? liveRepo.topics : (local?.topics || [])
                    };
                });

                if (merged.length > 0) {
                    setRepos(merged);
                    setIsLiveSynced(true);
                }
            }
        } catch {
            // Si falla la red o hay rate limit, se preservan los repositorios locales sin interrumpir la UX
            setIsLiveSynced(false);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchGitHubRepos();
    }, []);

    // Idiomas disponibles para filtrar
    const languages = useMemo(() => {
        const set = new Set();
        repos.forEach(r => {
            if (r.language && r.language !== 'Code') {
                set.add(r.language);
            }
        });
        return ['ALL', ...Array.from(set)];
    }, [repos]);

    // Filtrar repositorios por idioma y búsqueda
    const filteredRepos = useMemo(() => {
        return repos.filter(repo => {
            const matchesLang = selectedLanguage === 'ALL' || repo.language === selectedLanguage;
            const searchLower = searchQuery.toLowerCase().trim();
            const desc = lang === 'es' ? repo.description : (repo.description_en || repo.description);
            const matchesSearch = !searchLower || 
                repo.name.toLowerCase().includes(searchLower) || 
                (desc && desc.toLowerCase().includes(searchLower)) ||
                (repo.language && repo.language.toLowerCase().includes(searchLower));
            return matchesLang && matchesSearch;
        });
    }, [repos, selectedLanguage, searchQuery, lang]);

    const displayedRepos = filteredRepos.slice(0, visibleCount);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString(lang === 'es' ? 'es-PE' : 'en-US', {
            year: 'numeric',
            month: 'short'
        });
    };

    return (
        <section id="repositorios-github" className="mt-20 scroll-mt-20 border-t border-white/5 pt-16">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                    <div className="flex items-center gap-2.5 mb-2">
                        <p className="eyebrow">&#47;&#47; github live feed</p>
                        <span className="flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse"></span>
                            {isLiveSynced 
                                ? (lang === 'es' ? 'Conectado a GitHub' : 'GitHub Live') 
                                : (lang === 'es' ? 'Datos sincronizados' : 'Synced data')}
                        </span>
                    </div>
                    <h3 className="text-3xl font-semibold text-white sm:text-4xl">
                        {lang === 'es' ? 'Repositorios públicos en GitHub' : 'Public GitHub repositories'}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 max-w-2xl">
                        {lang === 'es' 
                            ? 'Explora el código fuente de mis proyectos personales, herramientas de código abierto y contribuciones.' 
                            : 'Explore the source code of my personal projects, open-source tooling, and contributions.'}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={fetchGitHubRepos}
                        disabled={isLoading}
                        aria-label="Refrescar repositorios desde GitHub"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-cyan/40 hover:text-white"
                    >
                        <FontAwesomeIcon icon={faRotate} className={isLoading ? 'animate-spin text-cyan' : ''} />
                        <span>{lang === 'es' ? 'Actualizar' : 'Refresh'}</span>
                    </button>
                    <a
                        href="https://github.com/FelipeMendozaG?tab=repositories"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-medium text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan/50 hover:bg-white/[0.08] hover:text-white"
                    >
                        <FontAwesomeIcon icon={faGithub} className="text-sm text-cyan" />
                        <span>@FelipeMendozaG</span>
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[10px] text-slate-400" />
                    </a>
                </div>
            </div>

            {/* Filtros por lenguaje y barra de búsqueda */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Selector de lenguaje */}
                <div className="flex flex-wrap items-center gap-1.5">
                    {languages.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => {
                                setSelectedLanguage(item);
                                setVisibleCount(6);
                            }}
                            className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
                                selectedLanguage === item
                                    ? 'bg-cyan text-ink font-semibold shadow-glow'
                                    : 'border border-white/10 bg-white/[0.02] text-slate-400 hover:border-cyan/40 hover:text-white'
                            }`}
                        >
                            {item === 'ALL' ? (lang === 'es' ? 'Todos' : 'All') : item}
                        </button>
                    ))}
                </div>

                {/* Buscador */}
                <div className="relative min-w-[240px]">
                    <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setVisibleCount(6);
                        }}
                        placeholder={lang === 'es' ? 'Buscar repositorio...' : 'Search repository...'}
                        className="w-full rounded-xl border border-white/10 bg-panel/80 py-2 pl-9 pr-4 font-mono text-xs text-slate-200 placeholder-slate-500 backdrop-blur-md transition-colors focus:border-cyan/60 focus:outline-none focus:ring-1 focus:ring-cyan/60"
                    />
                </div>
            </div>

            {/* Grid de repositorios */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence>
                    {displayedRepos.map((repo, idx) => {
                        const langColor = LANGUAGE_COLORS[repo.language] || '#67E8F9';
                        const desc = lang === 'es' ? repo.description : (repo.description_en || repo.description);
                        return (
                            <motion.a
                                key={repo.name}
                                href={repo.html_url}
                                target="_blank"
                                rel="noreferrer"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: (idx % 6) * 0.05 }}
                                className="glass group relative flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:bg-white/[0.06] hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faGithub} className="text-base text-slate-400 group-hover:text-cyan transition-colors" />
                                            <h4 className="font-mono text-sm font-semibold text-white group-hover:text-cyan transition-colors break-all">
                                                {repo.name}
                                            </h4>
                                        </div>
                                        <div className="flex items-center gap-1.5 flex-shrink-0">
                                            {repo.fork && (
                                                <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400 border border-white/10">
                                                    fork
                                                </span>
                                            )}
                                            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs text-slate-500 opacity-60 group-hover:opacity-100 group-hover:text-cyan transition-all" />
                                        </div>
                                    </div>

                                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-400 mb-4">
                                        {desc}
                                    </p>
                                </div>

                                <div>
                                    {/* Topics / Tags si existen */}
                                    {repo.topics && repo.topics.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mb-3">
                                            {repo.topics.slice(0, 3).map((topic) => (
                                                <span
                                                    key={topic}
                                                    className="rounded bg-cyan/10 px-2 py-0.5 font-mono text-[10px] text-cyan"
                                                >
                                                    #{topic}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[11px] text-slate-400">
                                        <div className="flex items-center gap-1.5">
                                            <span 
                                                className="h-2.5 w-2.5 rounded-full inline-block" 
                                                style={{ backgroundColor: langColor }}
                                            />
                                            <span>{repo.language}</span>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {repo.stargazers_count > 0 && (
                                                <span className="flex items-center gap-1 text-slate-300">
                                                    <FontAwesomeIcon icon={faStar} className="text-amber-400 text-[10px]" />
                                                    {repo.stargazers_count}
                                                </span>
                                            )}
                                            {repo.forks_count > 0 && (
                                                <span className="flex items-center gap-1 text-slate-300">
                                                    <FontAwesomeIcon icon={faCodeFork} className="text-[10px]" />
                                                    {repo.forks_count}
                                                </span>
                                            )}
                                            <span className="text-[10px] text-slate-500">
                                                {formatDate(repo.pushed_at || repo.updated_at)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.a>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Estado vacío si no hay coincidencias con la búsqueda */}
            {filteredRepos.length === 0 && (
                <div className="glass rounded-2xl p-10 text-center text-slate-400">
                    <p className="font-mono text-sm">
                        {lang === 'es' 
                            ? 'No se encontraron repositorios con ese criterio de búsqueda.' 
                            : 'No repositories found matching your search.'}
                    </p>
                </div>
            )}

            {/* Paginación o control de carga */}
            {filteredRepos.length > visibleCount && (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setVisibleCount(prev => prev + 6)}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 font-mono text-xs font-semibold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan/50 hover:bg-white/[0.08] hover:text-white"
                    >
                        <span>{lang === 'es' ? 'Mostrar más repositorios' : 'Load more repositories'}</span>
                        <span className="text-cyan">({filteredRepos.length - visibleCount} {lang === 'es' ? 'restantes' : 'more'})</span>
                    </button>
                </div>
            )}
        </section>
    );
};

export default GitHubRepos;

