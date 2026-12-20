import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ArrowRight, ArrowDown, Code2, Layers3, Globe2, Braces, MessageCircle, Instagram, Facebook, Menu, X, Pause, Play, Check } from 'lucide-react';
import fizaLogo from '../assets/fiza-logo.png.asset.json';
import heroMotion from '../assets/hero-motion-loop.mp4.asset.json';
import heroMotionPoster from '../assets/hero-motion-poster.jpg.asset.json';
import motionStudy from '../assets/fiza-motion-study.mp4.asset.json';
import motionStudyPoster from '../assets/fiza-motion-poster.jpg.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Fiza Khalid — Full Stack Developer | Portfolio' },
    { name: 'description', content: 'Explore Fiza Khalid’s full-stack development portfolio: thoughtful interfaces, clean code, and digital experiences built with care.' },
    { property: 'og:title', content: 'Fiza Khalid — Full Stack Developer | Portfolio' },
    { property: 'og:description', content: 'Thoughtful interfaces, clean code, and beautiful digital experiences by Fiza Khalid.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Portfolio,
});

const whatsapp = 'https://wa.me/923475611832?text=Hi%20Fiza!%20I%20would%20like%20to%20discuss%20a%20website%20project.';
const instagram = 'https://www.instagram.com/fiza_webstudio?avpt=MWtrNWt4ZmNiYWk2cQ==';
const facebook = 'https://www.facebook.com/share/1J7np2XanK/';
const languages: [string, string, string, string][] = [
  ['HTML5', 'HTML', 'Structure & semantics', 'coral'], ['CSS3', 'CSS', 'Style & animation', 'blue'],
  ['JavaScript', 'JS', 'Interactive experiences', 'yellow'], ['TypeScript', 'TS', 'Type-safe applications', 'blue'],
  ['Python', 'Py', 'Automation & APIs', 'blue'], ['PHP', 'php', 'Server-side development', 'purple'],
  ['Java', 'Java', 'Application development', 'coral'], ['C++', 'C++', 'Performance & logic', 'blue'],
  ['C#', 'C#', 'Application architecture', 'purple'], ['SQL', 'SQL', 'Data & queries', 'teal'],
  ['Go', 'Go', 'Efficient services', 'teal'], ['Ruby', 'Rb', 'Elegant web development', 'coral'],
];

function TechLogo({ kind = 'react' }: { kind?: string }) {
  if (kind === 'react') return <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="7" fill="currentColor" />{[0, 60, 120].map(a => <ellipse key={a} cx="50" cy="50" rx="42" ry="16" fill="none" stroke="currentColor" strokeWidth="4" transform={`rotate(${a} 50 50)`} />)}</svg>;
  if (kind === 'html') return <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M17 10h66l-6 70-27 9-27-9z" fill="currentColor"/><path d="M32 29h38l-1 10H43l1 10h24l-3 22-15 5-15-5-1-12h10l1 5 5 2 6-2 1-6H34z" fill="var(--card)"/></svg>;
  return <span>{kind}</span>;
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moving, setMoving] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [motionVideoReady, setMotionVideoReady] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const motionVideoRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    setHydrated(true);
    setMoving(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        if (entry.target.id === 'motion') setMotionVideoReady(true);
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!hydrated) return;

    const heroVideo = heroVideoRef.current;
    if (heroVideo) {
      if (moving) void heroVideo.play().catch(() => undefined);
      else heroVideo.pause();
    }

    const studyVideo = motionVideoRef.current;
    if (studyVideo) {
      if (moving && motionVideoReady) void studyVideo.play().catch(() => undefined);
      else studyVideo.pause();
    }
  }, [moving, motionVideoReady, hydrated]);
  const navLinks = ['Home', 'About', 'Skills', 'Motion', 'Projects', 'Contact'];
  return (
    <div className={`portfolio ${moving ? 'motion-on' : 'motion-off'}`}>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Fiza Khalid home"><img src={fizaLogo.url} alt="" width="42" height="42" /><span>Fiza<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">{navLinks.map((name, i) => <a key={name} className={i === 0 ? 'active' : ''} href={`#${name.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>
        <a className="button header-cta" href={whatsapp} target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={17} /></a>
        <button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <main>
        <section className="hero hero-video section-shell" id="home">
          <video ref={heroVideoRef} className="hero-video-bg" autoPlay={moving} muted loop playsInline preload="auto" poster={heroMotionPoster.url} aria-hidden="true" tabIndex={-1}>
            <source src={heroMotion.url} type="video/mp4" />
          </video>
          <div className="hero-video-overlay" aria-hidden="true" />
          <div className="hero-copy">
            <div className="availability"><span /> Available for freelance projects</div>
            <p className="hello">A little creativity. A lot of code.</p>
            <h1>Hi, I’m <span className="name">Fiza Khalid<span className="name-spark">✳</span></span></h1>
            <div className="role"><span className="role-line" /> Full Stack Developer</div>
            <p className="hero-description">I turn ideas into beautiful, functional digital experiences. From the first pixel to the final line of code — I bring it all together.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={19} /></a><a className="button outline" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Let’s connect</a></div>
            <div className="hero-socials"><span>Find me on</span><a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a><a href={facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18}/></a><span className="social-divider"/><span className="mini-note">Made with passion <span>♡</span></span></div>
          </div>
          <div className="hero-art" aria-label="Fiza Khalid pink developer logo">
            <div className="hero-logo-orbit orbit-a" aria-hidden="true" />
            <div className="hero-logo-orbit orbit-b" aria-hidden="true" />
            <div className="hero-logo-card">
              <div className="code-orb" aria-hidden="true">
                <div className="code-orb-grid" />
                <div className="code-orb-core"><img src={fizaLogo.url} alt="" width="64" height="64" /></div>
                <span className="code-orb-satellite">&lt;/&gt;</span>
                <span className="code-orb-label">DESIGN × CODE</span>
              </div>
              <div className="hero-logo-caption"><span>DESIGN × CODE</span><strong>Fiza Khalid</strong></div>
            </div>
            <div className="hero-float-tag tag-top"><Code2 size={15} /> Built with imagination</div>
            <div className="hero-float-tag tag-bottom"><span /> Full Stack Developer</div>
          </div>
          {hydrated && <button className="animation-control hero-motion-control" onClick={() => setMoving(!moving)} aria-label={moving ? 'Pause animations' : 'Play animations'}>{moving ? <Pause size={13}/> : <Play size={13}/>} {moving ? 'Pause motion' : 'Play motion'}</button>}
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
        </section>
        <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0,1,2].map(n => <div className="ticker-set" key={n}><span>CREATIVE THINKING</span><span className="ticker-star">✳</span><span>CLEAN CODE</span><span className="ticker-star">✳</span><span>BEAUTIFUL EXPERIENCES</span><span className="ticker-star">✳</span><span>FULL STACK DEVELOPMENT</span><span className="ticker-star">✳</span></div>)}</div></div>
        <section className="about section-shell reveal" id="about">
          <div><p className="eyebrow"><span>01 /</span> A LITTLE ABOUT ME</p><h2>Thoughtful design.<br/>Powerful <em>development.</em></h2></div>
          <div className="about-copy"><p>I’m Fiza, a full stack developer with a creative mind and a love for building things that feel as good as they work.</p><p>I connect thoughtful interfaces with reliable functionality, creating websites and applications that make your ideas shine.</p><div className="about-values"><span><Check size={15}/> Detail-oriented</span><span><Check size={15}/> Built with care</span><span><Check size={15}/> Always learning</span></div><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Have an idea? Let’s bring it to life <ArrowUpRight size={18}/></a></div>
        </section>
        <section className="motion-showcase section-shell reveal" id="motion">
          <div className="motion-copy">
            <p className="eyebrow"><span>02 /</span> A LITTLE MOTION</p>
            <h2>Small moments.<br/>A little <em>magic.</em></h2>
            <p>A short, expressive motion study presented in a dimensional frame.</p>
            <span className="motion-caption"><span /> Original motion clip not included</span>
          </div>
          <figure className="motion-video-stage">
            <div className="motion-video-frame motion-study-art">
              <video ref={motionVideoRef} className="motion-study-video" autoPlay={moving && motionVideoReady} muted loop playsInline preload="none" poster={motionStudyPoster.url} aria-hidden="true" tabIndex={-1}>
                {motionVideoReady && <source src={motionStudy.url} type="video/mp4" />}
              </video>
              <div className="motion-video-shade" aria-hidden="true" />
              <div className="motion-study-grid" aria-hidden="true" />
              <div className="motion-study-orbit motion-study-orbit-one" aria-hidden="true" />
              <div className="motion-study-orbit motion-study-orbit-two" aria-hidden="true" />
              <div className="motion-study-logo" aria-hidden="true"><img src={fizaLogo.url} alt="" width="64" height="64" /></div>
              <div className="motion-study-chip" aria-hidden="true"><span /> 3D motion study</div>
              <span className="motion-study-note">FIZA KHALID / 01</span>
            </div>
            <figcaption>Motion study <span>Muted · 4 sec loop</span></figcaption>
            {hydrated && <button className="animation-control motion-preview-control" onClick={() => setMoving(!moving)} aria-label={moving ? 'Pause animations' : 'Play animations'}>{moving ? <Pause size={13}/> : <Play size={13}/>} {moving ? 'Pause motion' : 'Play motion'}</button>}
          </figure>
        </section>
        <section className="skills-section" id="skills"><div className="section-shell"><div className="section-heading reveal"><div><p className="eyebrow"><span>02 /</span> MY CREATIVE TOOLKIT</p><h2>The languages behind<br/>the <em>magic.</em></h2></div><p>From beautiful interfaces to powerful applications.<br/>A versatile toolkit for every layer of the web.</p></div><div className="skills-grid">{languages.map(([name, mark, desc, tone], i) => <div className="skill-card reveal" key={name} style={{ '--delay': `${i % 4 * 60}ms` } as CSSProperties}><div className={`skill-icon ${tone}`}><span>{mark}</span></div><div><h3>{name}</h3><p>{desc}</p></div><ArrowUpRight className="skill-arrow" size={16}/></div>)}</div><div className="frameworks reveal"><span>AND THE TOOLS THAT CONNECT IT ALL</span><div><span><TechLogo/> React</span><span><Globe2 size={20}/> Next.js</span><span><Braces size={20}/> Node.js</span><span><Layers3 size={20}/> Git & GitHub</span></div></div></div></section>
        <section className="projects section-shell" id="projects"><div className="section-heading reveal"><div><p className="eyebrow"><span>03 /</span> IDEAS IN ACTION</p><h2>A glimpse of what<br/>we can <em>create.</em></h2></div><p>Sample project concepts, not client work.<br/>Your next idea could be here.</p></div><div className="project-grid"><article className="project-card reveal"><div className="project-preview shop-preview"><div className="mock-shop"><div className="mock-nav">petal & co.<span>SHOP &nbsp; ABOUT &nbsp; ♡</span></div><div className="mock-shop-content"><span>EVERYDAY, BEAUTIFULLY.</span><h3>A little bloom.<br/>A little joy.</h3><div className="mock-button">Discover the collection ↗</div><div className="flower flower-one">✿</div><div className="flower flower-two">✿</div></div></div><span className="concept-badge">CONCEPT 01</span></div><div className="project-info"><div><span>E-COMMERCE / DESIGN & DEVELOPMENT</span><h3>Petal & Co.</h3></div><a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Discuss an e-commerce website"><ArrowUpRight/></a></div><p>A thoughtful shopping experience for a modern lifestyle brand.</p></article><article className="project-card reveal"><div className="project-preview dashboard-preview"><div className="mock-dashboard"><aside><div className="dash-logo">↗</div><span>▦</span><span>◴</span><span>▤</span><span>⚙</span></aside><div className="dash-content"><div className="dash-header">Workspace overview <span>●</span></div><p>Welcome back. Let’s make progress.</p><div className="dash-stats"><div>Revenue<strong>$24,580</strong><small>↗ 12.8%</small></div><div>Projects<strong>24</strong><small>↗ 8.2%</small></div></div><div className="chart"><span>Activity overview</span><div className="bars">{[35,55,42,72,60,85,65,94,75,100].map((h,i) => <i key={i} style={{height:`${h}%`}}/>)}</div></div></div></div><span className="concept-badge">CONCEPT 02</span></div><div className="project-info"><div><span>WEB APPLICATION / FULL STACK</span><h3>Flowspace Dashboard</h3></div><a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Discuss a dashboard application"><ArrowUpRight/></a></div><p>A clear, intuitive workspace that makes complex data feel simple.</p></article></div></section>
        <section className="services section-shell reveal"><p className="eyebrow"><span>04 /</span> WHAT I CAN HELP WITH</p><div className="services-grid">{[{icon:Code2,title:'Frontend development',text:'Beautiful interfaces that look great on every screen.'},{icon:Layers3,title:'Backend development',text:'The reliable foundation behind your digital experience.'},{icon:Globe2,title:'Full stack solutions',text:'Your complete idea, thoughtfully built from start to finish.'}].map(({icon:Icon,title,text}) => <div key={title}><Icon size={25}/><h3>{title}</h3><p>{text}</p></div>)}</div></section>
        <section className="contact section-shell reveal" id="contact"><div className="contact-card"><span className="contact-spark">✳</span><p className="eyebrow">GREAT THINGS START WITH A CONVERSATION</p><h2>Have an idea?<br/>Let’s make it <em>happen.</em></h2><p>A website, an application, or something entirely new.<br/>I’d love to hear what you have in mind.</p><a className="button primary" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19}/> Say hello on WhatsApp <ArrowUpRight size={18}/></a><span className="contact-number">0347 5611832</span><div className="contact-socials"><a href={instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={13}/></a><a href={facebook} target="_blank" rel="noreferrer"><Facebook size={17}/> Facebook <ArrowUpRight size={13}/></a></div></div></section>
      </main>
      <footer className="section-shell"><a className="footer-brand" href="#home">Fiza<span>.</span></a><p>© {new Date().getFullYear()} Fiza Khalid. Crafted with care & a little pink.</p><a href="#home">Back to top <ArrowRight size={15} className="top-arrow"/></a></footer>
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Fiza on WhatsApp"><MessageCircle size={25}/><span>Let’s chat</span></a>
    </div>
  );
}
