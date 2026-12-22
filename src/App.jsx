import { useEffect, useState } from 'react';
import { projects } from './constants';
import { copy, products, deliveryProjects, experience, skillGroups, education, certifications } from './profile';
import { LanguageContext } from './locale';
import Contact from './components/Contact';
import './portfolio.css';

export default function App() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'fr'; }
    catch { return 'fr'; }
  });
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'fr' ? 'Youssef Titazaim — Développeur Full Stack & Mobile' : 'Youssef Titazaim — Full-Stack & Mobile Developer';
    try { localStorage.setItem('portfolio-language', language); } catch { /* Storage can be disabled. */ }
  }, [language]);

  useEffect(() => {
    const closeMenu = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeMenu);
    return () => window.removeEventListener('keydown', closeMenu);
  }, []);

  return (
    <LanguageContext.Provider value={language}>
      <div className="portfolio" id="top">
        <a className="skip" href="#main">{t.skip}</a>
        <header className="header wrap">
          <a className="brand" href="#top" aria-label={t.home}>
            <img src="/favicon-yt.svg" width="44" height="44" alt="YT" />
            <small>YOUSSEF<br />TITAZAIM</small>
          </a>
          <button className="menu" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? t.close : t.menu} {open ? '×' : '☰'}</button>
          <nav id="navigation" className={open ? 'open' : ''} aria-label={language === 'fr' ? 'Navigation principale' : 'Main navigation'}>
            {t.nav.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
          </nav>
          <div className="language-switch" role="group" aria-label="Langue / Language">
            {['fr', 'en'].map(locale => <button key={locale} lang={locale} aria-pressed={language === locale} onClick={() => setLanguage(locale)}>{locale.toUpperCase()}</button>)}
          </div>
        </header>

        <main id="main">
          <section className="hero wrap">
            <div>
              <p className="eyebrow">● {t.role}</p>
              <h1>{t.title}<br />{t.titleMiddle}<br /><em>{t.titleEnd}</em></h1>
              <p className="intro">{t.intro}</p>
              <div className="actions"><a className="primary" href="#projects">{t.view}</a><a href="#contact">{t.contact}</a></div>
              <p className="hero-note">{t.years}<span>React · React Native · Node.js</span></p>
            </div>
            <div className="portrait-panel">
              <p className="portrait-location"><span aria-hidden="true">↗</span> Marrakech, {language === 'fr' ? 'Maroc' : 'Morocco'}</p>
              <div className="portrait-orbit" aria-hidden="true" />
              <img className="portrait" src="/youssef.png" width="471" height="529" alt="Youssef Titazaim" fetchPriority="high" />
              <div className="portrait-caption"><p><span className="availability-dot" />{t.availability}</p><span>{t.location}</span></div>
            </div>
          </section>

          <section id="about" className="wrap section about">
            <div><p className="eyebrow">{t.aboutLabel}</p><h2>{t.aboutTitle}<br /><span>{t.aboutSubtitle}</span></h2></div>
            <div><p>{t.about}</p><p>{t.approach}</p><div className="about-facts"><span>{t.years}</span><span>{t.availability}</span></div></div>
          </section>

          <section id="projects" className="wrap section">
            <div className="heading"><div><p className="eyebrow">{t.personalLabel}</p><h2>{t.personalTitle}<br /><span>{t.personalSubtitle}</span></h2></div><p>{t.personalIntro}</p></div>
            <div className="project-grid">
              {products.map((project, i) => {
                const info = project[language];
                return <article className="project" key={project.name} style={{ '--accent': project.accent }}>
                  <a className="project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={`${project.name} (${t.newTab})`}>
                    <img src={'/projects/' + project.image + '.webp'} alt={project.name} width="1080" height="750" loading="lazy" /><span aria-hidden="true">↗</span>
                  </a>
                  <div className="project-body"><p className="category">0{i + 1} / {info.category}</p><h3><a href={project.url} target="_blank" rel="noreferrer">{project.name}</a></h3><p>{info.description}</p><ul className="tags">{info.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><a className="project-link" href={project.url} target="_blank" rel="noreferrer">{t.visit}<span aria-hidden="true">↗</span></a></div>
                </article>;
              })}
            </div>

            <div className="client-projects"><div className="heading"><div><p className="eyebrow">{t.clientsLabel}</p><h2>{t.clientsTitle}</h2></div><p>{t.clientsIntro}</p></div>
              <div className="delivery-grid">{deliveryProjects.map((project, index) => {
                const info = project[language];
                return <article className="delivery-card" key={project.en.title}><div className="delivery-meta"><span>0{index + 1}</span><span>{info.duration}</span></div><h3>{info.title}</h3><p>{info.description}</p><ul className="tags">{project.stack.map(skill => <li key={skill}>{skill}</li>)}</ul></article>;
              })}</div>
            </div>
            <details className="experiments"><summary>{t.experiments}<span>{t.experimentNote}</span></summary><div className="experiment-grid">{projects.map(project => <article key={project.name}><h3>{project.name}</h3><ul className="tags">{project.tags.map((tag, i) => <li key={i}>{tag.name}</li>)}</ul><a href={project.source_code_link} target="_blank" rel="noreferrer">{t.source}</a></article>)}</div></details>
          </section>

          <section id="experience" className="wrap section"><div className="heading"><div><p className="eyebrow">{t.experienceLabel}</p><h2>{t.experienceTitle}<br /><span>{t.experienceSubtitle}</span></h2></div></div>
            <div className="experience-list">{experience.map(item => {
              const info = item[language];
              return <article key={item.en.title}><p className="experience-date">{info.date}</p><div><h3>{info.title}</h3><p className="experience-company">{info.company}</p><p>{info.description}</p></div></article>;
            })}</div>
          </section>

          <section id="skills" className="wrap section"><div className="heading"><div><p className="eyebrow">{t.skillsLabel}</p><h2>{t.skillsTitle}<br /><span>{t.skillsSubtitle}</span></h2></div></div><div className="skill-groups">{skillGroups.map(group => <article key={group.en}><h3>{group[language]}</h3><ul className="skills">{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div></section>

          <section id="education" className="wrap section"><p className="eyebrow">{t.educationLabel}</p><div className="heading"><h2>{t.educationTitle}<br /><span>{t.educationSubtitle}</span></h2></div><div className="education">{education.map(item => {
            const info = item[language];
            return <article key={item.date}><span>{item.date}</span><div><h3>{info.title}</h3><p>{info.school}</p>{info.description && <p className="education-description">{info.description}</p>}</div><span aria-hidden="true">↗</span></article>;
          })}</div>
            <div className="certifications"><h2>{t.certTitle}</h2><div className="certificate-grid">{certifications.map(cert => <article key={cert.title}><p>{cert.issuer}</p><h3>{cert.title}</h3>{cert.url && <a href={cert.url} target="_blank" rel="noreferrer">{t.certificate}</a>}</article>)}</div></div>
            <div className="languages-section"><h2>{t.languageTitle}</h2><div className="language-grid">{t.languages.map(([name, level]) => <article key={name}><h3>{name}</h3><p>{level}</p></article>)}</div></div>
          </section>
          <div className="contact-wrap"><Contact /></div>
        </main>
        <footer className="wrap footer"><a className="brand" href="#top" aria-label={t.top}><img src="/favicon-yt.svg" width="44" height="44" alt="YT" /></a><p>© {new Date().getFullYear()} Youssef Titazaim · {t.footerLocation}</p><a href="mailto:yousseftitazaim@gmail.com">yousseftitazaim@gmail.com</a><a href="#top">{t.top}</a></footer>
      </div>
    </LanguageContext.Provider>
  );
}
