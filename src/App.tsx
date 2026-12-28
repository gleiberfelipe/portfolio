import { useEffect, useState } from "react";
import { archive, contact, featured, codeUrl, resumeUrl, skills, small, ui, type Lang, type Project } from "./data";
import { useOpenSite, viewUrl, Viewer } from "./Viewer";

const img = (file: string) => `./img/${file}`;

function savedLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // Sem acesso ao armazenamento: segue o idioma do navegador.
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

function Links({ project, lang }: { project: Project; lang: Lang }) {
  const code = codeUrl(project);
  if (!project.site && !code) return null;
  return (
    <p className="links">
      {project.site && (
        <a href={viewUrl(project.id)} aria-label={`${ui.site[lang]}: ${project.name}`}>
          {ui.site[lang]}
        </a>
      )}
      {code && (
        <a href={code} target="_blank" rel="noreferrer" aria-label={`${ui.code[lang]}: ${project.name}`}>
          {ui.code[lang]}
        </a>
      )}
    </p>
  );
}

function CopyEmail({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // O endereço está escrito ao lado do botão.
    }
  };
  return (
    <button type="button" className="button light" onClick={copy} aria-live="polite">
      {copied ? ui.copied[lang] : ui.copy[lang]}
    </button>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>(savedLang);
  const { site, close } = useOpenSite();

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = site ? `${site.name[lang]} | Gleiber Coelho` : ui.role[lang];
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Sem armazenamento, a escolha vale só para esta visita.
    }
  }, [lang, site]);

  return (
    <>
      <header className="top">
        <a className="brand" href="#inicio">Gleiber Coelho</a>
        <nav>
          <a href="#projetos">{ui.projects[lang]}</a>
          <a href="#sobre">{ui.about[lang]}</a>
          <a href="#contato">{ui.contact[lang]}</a>
        </nav>
        <div className="lang" role="group" aria-label={ui.langLabel[lang]}>
          {(["pt", "en"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-text">
            <h1>{ui.role[lang]}</h1>
            <p>{ui.intro[lang]}</p>
            <p className="actions">
              <a className="button" href="#projetos">{ui.seeProjects[lang]}</a>
              <a className="button line" href={resumeUrl[lang]}>{ui.resume[lang]}</a>
              <a className="button line" href="#contato">{ui.talk[lang]}</a>
            </p>
          </div>
          <div className="wall" aria-hidden="true">
            <img src={img("barbershop-home.webp")} alt="" width="1366" height="800" />
            <img src={img("wardscout.webp")} alt="" width="1366" height="800" />
            <img src={img("ecommerce.webp")} alt="" width="1366" height="726" />
          </div>
        </section>

        <section className="ward" id="wardscout">
          <div className="ward-head">
            <h2>{ui.wsTitle[lang]}</h2>
            <div>
              <p>{ui.wsText[lang]}</p>
              <p className="tech">Next.js, TypeScript, Tailwind CSS, Drizzle, PostgreSQL, Electron, Vercel</p>
              <p className="actions">
                <a className="button light" href={viewUrl("wardscout")}>{ui.site[lang]}</a>
              </p>
            </div>
          </div>
          <div className="ward-shots">
            <img src={img("wardscout.webp")} width="1366" height="800" loading="lazy" alt={lang === "pt" ? "Página inicial do WardScout" : "WardScout home page"} />
            <img src={img("wardscout-celular.webp")} width="780" height="1600" loading="lazy" alt={lang === "pt" ? "WardScout no celular" : "WardScout on a phone"} />
          </div>
          <dl className="points">
            {ui.wsPoints[lang].map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="note">{ui.wsNote[lang]}</p>
        </section>

        <section className="selected" id="projetos">
          <h2>{ui.selected[lang]}</h2>
          {featured.map((p) => (
            <article key={p.id} className={`project ${p.id}`}>
              {p.phones ? (
                <div className="shot phones">
                  {p.phones.map((f, i) => (
                    <img key={f} src={img(f)} alt={i === 0 ? p.imageAlt[lang] : ""} loading="lazy" />
                  ))}
                </div>
              ) : (
                <div className="shot">
                  <img src={img(p.image)} alt={p.imageAlt[lang]} loading="lazy" />
                </div>
              )}
              <div>
                <h3>{p.name} <span>{p.years}</span></h3>
                <p>{p.text[lang]}</p>
                <p className="tech">{p.tech.join(", ")}</p>
                <Links project={p} lang={lang} />
              </div>
            </article>
          ))}
        </section>

        <section className="archive">
          <h2>{ui.archive[lang]}</h2>
          <ul>
            {archive.map((p) => (
              <li key={p.id}>
                <img src={img(p.image)} alt={p.imageAlt[lang]} loading="lazy" />
                <h3>{p.name} <span>{p.years}</span></h3>
                <p>{p.text[lang]}</p>
                <p className="tech">{p.tech.join(", ")}</p>
                <Links project={p} lang={lang} />
              </li>
            ))}
          </ul>
          <p className="small">
            {ui.alsoSmall[lang]}{" "}
            {small.map((s) => (
              s.id
                ? <a key={s.url} href={viewUrl(s.id)}>{s.name[lang]}</a>
                : <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.name[lang]}</a>
            ))}
          </p>
        </section>

        <section className="about" id="sobre">
          <img src={img("gleiber.webp")} width="496" height="525" loading="lazy" alt="Gleiber Coelho" />
          <div>
            <h2>{ui.aboutTitle[lang]}</h2>
            {ui.aboutText[lang].map((t) => <p key={t}>{t}</p>)}
            <dl>
              {skills.map((s) => (
                <div key={s.title.pt}>
                  <dt>{s.title[lang]}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="contact" id="contato">
          <h2>{ui.contactTitle[lang]}</h2>
          <div>
            <p className="email"><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p className="actions">
              <CopyEmail lang={lang} />
              <a className="button line" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="button line" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="button line" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="button line" href={resumeUrl[lang]}>{ui.resume[lang]}</a>
            </p>
          </div>
        </section>
      </main>

      {site && <Viewer site={site} lang={lang} onClose={close} />}
    </>
  );
}
