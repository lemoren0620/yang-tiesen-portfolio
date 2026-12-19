import React, { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, AudioLines, Box, Check, Copy,
  ScanLine, Shapes, X, ZoomIn,
} from 'lucide-react';
import { c4dGroups, experience, interfaceProjects, media, profile, projects, stats, strengths } from './content.js';
import { usePortfolioMotion } from './motion.js';
import GradualBlur from './GradualBlur.jsx';
import BorderGlow from './BorderGlow.jsx';

const GlowCursor = lazy(() => import('./GlowCursor.jsx'));
const CursorGrid = lazy(() => import('./CursorGrid.jsx'));
const SideRays = lazy(() => import('./SideRays.jsx'));
const Iridescence = lazy(() => import('./Iridescence.jsx'));

const strengthIcons = [Shapes, ScanLine, Box, AudioLines];
const navItems = [
  ['top', '首页'],
  ['about', '关于'],
  ['work', '作品'],
  ['strengths', '能力'],
];

function Wordmark() {
  return <span className="wordmark" aria-hidden="true">YTS<span>.</span></span>;
}

function useNearViewport(ref, rootMargin = '400px', earliestTime = 0) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    let timer;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        const delay = Math.max(0, earliestTime - performance.now());
        if (delay > 0) timer = window.setTimeout(() => setReady(true), delay);
        else setReady(true);
      }
    }, { rootMargin });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref, rootMargin, earliestTime]);

  return ready;
}

function Hero() {
  const headerRef = useRef(null);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [currentSection, setCurrentSection] = useState('top');
  const raysReady = useNearViewport(heroRef, '0px', 1500);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const sections = [...navItems.map(([id]) => id), 'contact']
      .map((id) => document.getElementById(id));
    let current = 'top';
    let docked = false;
    let frame = null;
    let sectionPositions = [];
    let marker = 0;

    function updateNavigation() {
      frame = null;
      const scrollY = window.scrollY;
      const nextDocked = scrollY > 0;
      const active = sectionPositions.findLast((section) => section.top <= scrollY + marker)?.id ?? 'top';

      if (nextDocked !== docked) {
        docked = nextDocked;
        header.toggleAttribute('data-docked', docked);
      }
      if (active !== current) {
        current = active;
        setCurrentSection(active);
      }
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateNavigation);
    }

    function refreshSections() {
      const scrollY = window.scrollY;
      sectionPositions = sections.map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top + scrollY,
      }));
      scheduleUpdate();
    }

    function refreshMarker() {
      marker = header.getBoundingClientRect().bottom + 24;
      scheduleUpdate();
    }

    function onHeaderTransition(event) {
      if (event.target === header && event.propertyName === '--nav-progress') refreshMarker();
    }

    const initialTarget = document.getElementById(window.location.hash.slice(1));
    initialTarget?.scrollIntoView({ behavior: 'instant' });
    refreshSections();
    refreshMarker();
    if (frame !== null) window.cancelAnimationFrame(frame);
    updateNavigation();

    const sectionObserver = new ResizeObserver(refreshSections);
    sections.forEach((section) => sectionObserver.observe(section));
    const headerObserver = new ResizeObserver(refreshMarker);
    headerObserver.observe(header);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', refreshSections);
    header.addEventListener('transitionend', onHeaderTransition);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      sectionObserver.disconnect();
      headerObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', refreshSections);
      header.removeEventListener('transitionend', onHeaderTransition);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const bounds = video.getBoundingClientRect();
    const visibleHeight = Math.max(0, Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0));
    let visible = visibleHeight / bounds.height >= 0.15;

    function updatePlayback() {
      if (preference.matches || !visible || document.hidden) video.pause();
      else video.play().catch(() => {});
    }

    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.intersectionRatio >= 0.15);
      updatePlayback();
    }, { threshold: 0.15 });
    observer.observe(video);
    updatePlayback();
    preference.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <>
      <header className="site-header dark" ref={headerRef}>
        <a className="home-link" href="#top" aria-label="杨铁森作品集首页"><Wordmark /></a>
        <nav aria-label="网站导航" className="site-nav">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={currentSection === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-contact" href="#contact" aria-current={currentSection === 'contact' ? 'location' : undefined}>
            联系我 <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <GradualBlur
        className="navigation-blur"
        target="page"
        position="top"
        height="var(--navigation-blur-depth)"
        strength={3.25}
        layers={6}
        curve="linear"
        exponential
        tint="rgba(37, 14, 22, 0.42)"
        duration={0}
        zIndex={9}
      />

      <GradualBlur
        className="bottom-blur"
        target="page"
        position="bottom"
        height="var(--bottom-blur-depth)"
        strength={2.2}
        layers={5}
        curve="linear"
        exponential
        tint="rgba(37, 14, 22, 0.36)"
        autoHide
        duration={0}
        zIndex={9}
      />

      <section className="hero dark" id="top" ref={heroRef} aria-labelledby="hero-title">
        <div className="hero-visual" aria-hidden="true">
          <video
            className="hero-video" ref={videoRef} src={media('light-trails-fast.mp4')}
            poster={media('light-trails.webp')} loop muted playsInline preload="none" aria-hidden="true"
          />
          {raysReady && (
            <Suspense fallback={null}>
              <SideRays
                className="hero-side-rays"
                origin="top-right"
                rayColor1="#ffd29b"
                rayColor2="#ff7b45"
                blend={0.36}
                speed={0.85}
                intensity={2.15}
                spread={1.7}
                density={8}
                sharpness={0.68}
                falloff={1.9}
                glow={0.72}
                opacity={0.76}
                followMouse
                mouseInfluence={0.2}
                maxDevicePixelRatio={0.85}
              />
            </Suspense>
          )}
          <div className="hero-shade" />
        </div>
        <div className="hero-body wrap">
          <p className="hero-kicker"><span>{profile.name}</span> Yang Tiesen</p>
          <h1 id="hero-title" lang="en" aria-label="Visual Design & AI Creation.">
            <span className="motion-mask"><span data-opening-line>Visual Design</span></span>
            <span className="motion-mask"><span data-opening-line>&amp; AI Creation.</span></span>
          </h1>
          <p className="hero-role">视觉设计师 <span>/</span> AI 设计师</p>
        </div>
        <div className="opening-veil" aria-hidden="true">
          <div className="opening-panel opening-panel-top" />
          <div className="opening-panel opening-panel-bottom" />
          <div className="opening-seam" />
        </div>
      </section>
    </>
  );
}

function SectionHeading({ id, label, title, heading: Heading = 'h2' }) {
  return (
    <div className="section-heading" data-motion-heading>
      <Heading id={id}>
        <span className="motion-mask" lang="en"><span data-heading-line>{label}</span></span>
        <span className="section-translation" data-heading-detail>{title}</span>
      </Heading>
    </div>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHeading id="about-title" label="PROFILE" title="关于我" />
        <div className="about-grid" data-motion-group>
          <figure className="portrait" data-motion-item>
            <div className="portrait-visual" data-motion-media>
              <img src={media('portrait-display.webp')} alt={`${profile.name}的个人照片`} width="720" height="959" loading="lazy" decoding="async" />
            </div>
            <figcaption><span>{profile.name}</span><span className="mono" lang="en">YANG TIESEN</span></figcaption>
          </figure>

          <div className="about-details" data-motion-item>
            <p className="intro-lead">用视觉讲故事，<br />用 AI 和三维把场景做出来。</p>
            <p className="intro-copy">我就读于广州松田职业学院数字媒体技术专业，专注文创 IP 与 AIGC 影像。擅长将岭南非遗元素转化为当代视觉表达，也能独立完成从脚本、分镜到短片制作的流程。</p>

            <ul className="timeline" aria-label="个人经历">
              {experience.map(([period, title, detail]) => (
                <li key={title}><span className="mono">{period}</span><strong>{title}</strong><span>{detail}</span></li>
              ))}
            </ul>

            <div className="profile-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={14} /></a>
              <a href={`tel:${profile.phone}`}>{profile.phone}<ArrowUpRight size={14} /></a>
              <span>{profile.city}</span>
            </div>
          </div>
        </div>

        <dl className="stats" data-motion-group>
          {stats.map(([value, label]) => (
            <div key={label} data-motion-item><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ProjectImage({ entry, fullSize = false }) {
  const [file, alt, thumbnail] = entry;
  const src = media(fullSize ? file : thumbnail ?? file);
  const [loaded, setLoaded] = useState(false);

  return (
    <span
      className="project-artwork" role="img" aria-label={alt}
      style={loaded ? { backgroundImage: `url("${src}")` } : undefined}
    >
      <img
        src={src} alt="" aria-hidden="true" draggable={false}
        loading={fullSize ? 'eager' : 'lazy'} decoding="async"
        fetchPriority={fullSize ? 'high' : undefined} onLoad={() => setLoaded(true)}
      />
    </span>
  );
}

function ImageZoomButton({ entry, onClick }) {
  const alt = entry[1];

  return (
    <button type="button" className="image-zoom" aria-label={`放大：${alt}`} aria-haspopup="dialog" onClick={onClick}>
      <ProjectImage entry={entry} />
      <span className="image-zoom-icon" aria-hidden="true"><ZoomIn size={15} /></span>
    </button>
  );
}

function ImageViewer({ preview, onClose, onStep }) {
  const dialogRef = useRef(null);
  const isOpen = preview !== null;
  const entry = preview?.entries[preview.index];

  useEffect(() => {
    if (isOpen && !dialogRef.current.open) dialogRef.current.showModal();
  }, [isOpen]);

  return (
    <dialog
      className="image-viewer" ref={dialogRef} aria-labelledby="image-viewer-title" onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (preview?.entries.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault();
          onStep(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      {entry && (
        <>
          <header className="image-viewer-bar">
            <h2 id="image-viewer-title" aria-live="polite">{entry[1]}</h2>
            <form method="dialog"><button className="round-control" aria-label="关闭放大图片" autoFocus><X size={20} /></button></form>
          </header>
          <div className="image-viewer-stage">
            <ProjectImage key={entry[0]} entry={entry} fullSize />
          </div>
          {preview.entries.length > 1 && (
            <footer className="image-viewer-bar">
              <div className="image-viewer-pages">
                <button type="button" className="round-control" aria-label="上一张" onClick={() => onStep(-1)}><ArrowLeft size={18} /></button>
                <span className="mono">{preview.index + 1} / {preview.entries.length}</span>
                <button type="button" className="round-control" aria-label="下一张" onClick={() => onStep(1)}><ArrowRight size={18} /></button>
              </div>
            </footer>
          )}
        </>
      )}
    </dialog>
  );
}

function ProjectDialog({ project, onClose, onPreview }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (project) dialogRef.current.showModal();
  }, [project]);

  return (
    <dialog
      className="project-dialog" ref={dialogRef} aria-labelledby="dialog-title"
      data-project={project?.id}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {project && (
        <article>
          <header className="dialog-bar">
            <span className="mono">{project.category}</span>
            <form method="dialog"><button className="round-control" aria-label="关闭项目详情" autoFocus><X size={20} /></button></form>
          </header>
          <div className="dialog-intro">
            <h2 id="dialog-title">{project.title}</h2>
            {(project.period || project.role) && (
              <p className="dialog-meta">
                {project.period} {project.period && project.role && <span />} {project.role}
              </p>
            )}
            <p>{project.description}</p>
            <ul className="deliverables" aria-label="项目产出">{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="dialog-gallery">
            {project.videos?.map((film) => (
              <figure className="dialog-film" key={film.file}>
                <video
                  src={media(film.file)} poster={film.poster ? media(film.poster) : project.cover && media(project.cover[2] ?? project.cover[0])}
                  width={film.width} height={film.height}
                  aria-label={film.label} controls controlsList="nodownload" playsInline preload="none"
                />
                <figcaption>{film.label}</figcaption>
              </figure>
            ))}
            {project.gallery?.map((entry, index) => (
              <figure key={entry[0]}>
                <ImageZoomButton entry={entry} onClick={() => onPreview(project.gallery, index)} />
                <figcaption>{entry[1]}</figcaption>
              </figure>
            ))}
          </div>
        </article>
      )}
    </dialog>
  );
}

function ProjectCard({ project, onOpen, onPreview, heading: Heading }) {
  const [activeFilm, setActiveFilm] = useState(0);
  const videoRef = useRef(null);
  const videoBoxRef = useRef(null);
  const videoReady = useNearViewport(videoBoxRef);
  const caption = (
    <div className="project-caption">
      <div><p>{project.category}</p><Heading>{project.title}</Heading></div>
      <span className="project-view" aria-hidden="true">
        <span className="project-view-label">点击查看</span>
        <span className="project-arrow"><ArrowUpRight size={22} strokeWidth={1.5} /></span>
      </span>
    </div>
  );
  const label = `查看项目详情：${project.title}`;

  function openCover() {
    const related = (project.gallery ?? []).filter(([file]) => file !== project.cover[0]);
    onPreview([project.cover, ...related], 0);
  }

  return (
    <article className={`project project-${project.id}`} data-motion-item>
      {project.coverPreviewCount ? (
        <div className="project-image heritage-preview" role="group" aria-label="粤小遗图片预览" data-motion-media>
          {project.gallery.slice(0, project.coverPreviewCount).map((entry, index) => (
            <ImageZoomButton key={entry[0]} entry={entry} onClick={() => onPreview(project.gallery, index)} />
          ))}
        </div>
      ) : project.cover ? (
        <div className="project-image project-cover" data-motion-media>
          <ImageZoomButton entry={project.cover} onClick={openCover} />
        </div>
      ) : (
        <>
          <div className="project-image project-video" ref={videoBoxRef} data-motion-media>
            {videoReady && (
              <video
                key={project.videos[activeFilm].file} ref={videoRef}
                src={media(project.videos[activeFilm].file)} aria-label={project.videos[activeFilm].label}
                poster={project.videos[activeFilm].poster && media(project.videos[activeFilm].poster)}
                controls controlsList="nodownload" playsInline preload="none"
              />
            )}
          </div>
          {project.videos.length > 1 && (
            <div className="project-video-options" role="group" aria-label="选择项目视频">
              {project.videos.map((film, index) => (
                <button key={film.file} type="button" aria-pressed={index === activeFilm} onClick={() => setActiveFilm(index)}>
                  {film.label}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      <button
        type="button" className="project-button" aria-label={label} aria-haspopup="dialog"
        onClick={() => {
          videoRef.current?.pause();
          onOpen();
        }}
      >
        {caption}
      </button>
    </article>
  );
}

function ProjectGrid({ items, onOpen, onPreview, heading = 'h3' }) {
  return (
    <div className="work-grid" data-motion-group>
      {items.map((project) => (
        <ProjectCard key={project.id} project={project} heading={heading} onOpen={() => onOpen(project)} onPreview={onPreview} />
      ))}
    </div>
  );
}

function Work() {
  const [activeProject, setActiveProject] = useState(null);
  const [preview, setPreview] = useState(null);

  function openPreview(entries, index) {
    setPreview({ entries, index });
  }

  function stepPreview(step) {
    setPreview((current) => {
      if (!current) return current;
      const count = current.entries.length;
      return { ...current, index: (current.index + step + count) % count };
    });
  }

  function preventMediaActions(event) {
    if (event.target instanceof Element && event.target.closest('img, video, .image-zoom, .image-viewer-stage, .project-video, .dialog-film')) {
      event.preventDefault();
    }
  }

  return (
    <section className="work section-pad" id="work" aria-labelledby="work-title" onContextMenu={preventMediaActions} onDragStart={preventMediaActions}>
      <div className="wrap">
        <SectionHeading id="work-title" label="SELECTED WORK" title="精选项目" />
        <ProjectGrid items={projects} onOpen={setActiveProject} onPreview={openPreview} />
        <section className="interface-work" aria-labelledby="interface-title">
          <SectionHeading id="interface-title" label="INTERFACE DESIGN" title="交互界面设计" heading="h3" />
          <ProjectGrid items={interfaceProjects} onOpen={setActiveProject} onPreview={openPreview} heading="h4" />
        </section>
        <section className="c4d-work" id="c4d" aria-labelledby="c4d-title">
          <SectionHeading id="c4d-title" label="CINEMA 4D" title="建模与渲染" heading="h3" />
          {c4dGroups.map((group) => (
            <section key={group.id} className="c4d-group" aria-labelledby={group.id}>
              <h4 id={group.id}>{group.title}</h4>
              <ProjectGrid items={group.projects} onOpen={setActiveProject} onPreview={openPreview} heading="h5" />
            </section>
          ))}
        </section>
      </div>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} onPreview={openPreview} />
      <ImageViewer preview={preview} onClose={() => setPreview(null)} onStep={stepPreview} />
    </section>
  );
}

function Strengths() {
  return (
    <section className="strengths section-pad" id="strengths" aria-labelledby="strengths-title">
      <div className="wrap">
        <SectionHeading id="strengths-title" label="CAPABILITIES" title="个人优势" />
        <div className="strength-grid" data-motion-group>
          {strengths.map(({ title, description, tools }, index) => {
            const Icon = strengthIcons[index];
            return (
              <BorderGlow
                as="article"
                className="strength-card"
                key={title}
                data-motion-item
                edgeSensitivity={30}
                glowColor="17 100 74"
                backgroundColor="var(--surface)"
                borderRadius={0}
                glowRadius={48}
                glowIntensity={0.95}
                coneSpread={25}
                colors={['#ff9b73', '#e85a69', '#ffd2ac']}
                fillOpacity={0.24}
              >
                <span className="strength-icon"><Icon size={26} strokeWidth={1.4} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="strength-tools mono">{tools}</p>
              </BorderGlow>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const gridEnabled = useFinePointerMotion();
  const footerRef = useRef(null);
  const gridReady = useNearViewport(footerRef);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('邮箱已复制');
    } catch {
      setCopyStatus('请选中邮箱地址手动复制');
    }
  }

  return (
    <footer className="contact dark" id="contact" ref={footerRef} aria-labelledby="contact-title">
      {gridEnabled && gridReady && (
        <Suspense fallback={null}>
          <CursorGrid
            className="contact-cursor-grid"
            cellSize={58}
            color="#ffc0a7"
            gridColor="#ffc0b1"
            highlight="area"
            gridStyle="lines"
            radius={150}
            holdTime={400}
            fadeDuration={800}
            maxOpacity={0.72}
            fillOpacity={0.06}
            gridOpacity={0.12}
            spotlight={0.6}
            clickPulse
            edgeFade={0.12}
            dpr={1}
          />
        </Suspense>
      )}
      <div className="wrap contact-inner">
        <p className="contact-label mono"><span /> CONTACT</p>
        <div className="contact-body" data-motion-heading>
          <h2 id="contact-title" lang="en" className="motion-mask">
            <span data-heading-line>Let’s talk<span className="contact-period">.</span></span>
          </h2>
          <p className="contact-invitation" data-heading-detail>有设计合作或工作机会，欢迎联系我。</p>
          <div className="contact-actions" data-heading-detail>
            <div className="email-group">
              <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={19} /></a>
              <button className="copy-button" type="button" onClick={copyEmail} aria-label="复制邮箱" title="复制邮箱">{copyStatus === '邮箱已复制' ? <Check size={18} /> : <Copy size={17} />}</button>
              <span className="copy-status" role="status">{copyStatus}</span>
            </div>
            <a className="phone-link" href={`tel:${profile.phone}`}>{profile.phone}<ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="contact-rail">
          <div><Wordmark /><span>{profile.name} <span className="contact-separator">/</span> {profile.city}</span></div>
          <a href="#top">返回顶部 <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

function useFinePointerMotion() {
  const [enabled, setEnabled] = useState(() => window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(preference.matches);
    preference.addEventListener('change', update);
    update();
    return () => preference.removeEventListener('change', update);
  }, []);

  return enabled;
}

function PortfolioCursor() {
  const enabled = useFinePointerMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setReady(false);
      return;
    }
    const activate = (event) => {
      if (event?.pointerType === 'touch') return;
      setReady(true);
      cleanup();
    };
    function cleanup() {
      window.removeEventListener('pointermove', activate);
      window.removeEventListener('pointerdown', activate);
    }
    window.addEventListener('pointermove', activate, { passive: true });
    window.addEventListener('pointerdown', activate, { passive: true });
    return cleanup;
  }, [enabled]);

  return enabled && ready && (
    <Suspense fallback={null}>
      <GlowCursor
        className="site-glow-cursor"
        color="#ff6902"
        intensity={1.3}
        trailWidth={3}
        linger={1.4}
        glow={1.2}
        clickBurst
        theme="dark"
        blendMode="normal"
        quality="medium"
        maxDevicePixelRatio={0.85}
        aria-hidden="true"
      />
    </Suspense>
  );
}

function PortfolioBackground() {
  const interactive = useFinePointerMotion();
  const backgroundRef = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer;
    const activate = () => {
      setReady(true);
      observer.disconnect();
      window.clearTimeout(timer);
    };
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.intersectionRatio >= 0.4)) activate();
    }, { threshold: 0.4 });
    observer.observe(backgroundRef.current);
    timer = window.setTimeout(activate, 2300);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={backgroundRef} className="portfolio-iridescence" aria-hidden="true">
      {ready && (
        <Suspense fallback={null}>
          <Iridescence
            className="portfolio-iridescence-effect"
            color="#572238"
            saturation={0.95}
            brightness={1.35}
            contrast={1.04}
            speed={0.36}
            scale={1.2}
            detail={6}
            warp={1}
            rotation={-17}
            mouseReact={interactive}
            amplitude={0.06}
            stir={0.24}
            sheen={0.18}
            clickSwirl={interactive}
            grain={0}
            fade={0}
            opacity={0.88}
            resolution={0.62}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  const pageRef = useRef(null);
  usePortfolioMotion(pageRef);

  return (
    <div ref={pageRef}>
      <a className="skip-link" href="#about">跳至内容</a>
      <Hero />
      <div className="portfolio-content">
        <PortfolioBackground />
        <main><About /><Work /><Strengths /></main>
        <Contact />
      </div>
      <PortfolioCursor />
    </div>
  );
}
