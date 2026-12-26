import { useCallback, useEffect, useRef, useState } from "react";
import { ui, viewable, type Lang } from "./data";

type Site = (typeof viewable)[number];

declare const __BUILD__: string;
/** O navegador guarda cada página por alguns minutos; o número da publicação evita abrir uma versão antiga. */
const latest = (url: string) => (url.startsWith("./") ? `${url}?v=${__BUILD__}` : url);

const PREFIX = "#/site/";

export const viewUrl = (id: string) => PREFIX + id;

const fromHash = (): Site | undefined =>
  location.hash.startsWith(PREFIX) ? viewable.find((s) => s.id === location.hash.slice(PREFIX.length)) : undefined;

/** O site aberto mora no endereço: dá para compartilhar o link e voltar com o botão do celular. */
export function useOpenSite() {
  const [site, setSite] = useState(fromHash);

  useEffect(() => {
    const update = () => setSite(fromHash());
    // popstate também: ao voltar para um endereço sem "#", nem todo navegador avisa por hashchange.
    addEventListener("hashchange", update);
    addEventListener("popstate", update);
    return () => {
      removeEventListener("hashchange", update);
      removeEventListener("popstate", update);
    };
  }, []);

  const close = useCallback(() => {
    // history.back() poderia só voltar uma página dentro do site aberto.
    history.replaceState(null, "", location.pathname + location.search);
    setSite(undefined);
  }, []);

  return { site, close };
}

/** Mostra cada projeto isolado em um iframe, com a barra do portfólio por cima. */
export function Viewer({ site, lang, onClose }: { site: Site; lang: Lang; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState("");

  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={site.name[lang]}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="viewer-bar">
        <button type="button" onClick={onClose} aria-label={ui.back[lang]}>
          <span aria-hidden="true">←</span> <span className="wide">{ui.back[lang]}</span>
        </button>
        <select
          value={site.id}
          aria-label={ui.chooseSite[lang]}
          onChange={(e) => {
            location.hash = viewUrl(e.target.value);
          }}
        >
          {viewable.map((s) => (
            <option key={s.id} value={s.id}>{s.name[lang]}</option>
          ))}
        </select>
        <a href={latest(site.url)} target="_blank" rel="noreferrer" aria-label={ui.newTab[lang]}>
          <span className="wide">{ui.newTab[lang]}</span> <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="viewer-page">
        {loaded !== site.id && <p role="status">{ui.loading[lang]} {site.name[lang]}…</p>}
        <iframe key={site.id} src={latest(site.url)} title={site.name[lang]} allow="fullscreen; autoplay; clipboard-write" onLoad={() => setLoaded(site.id)} />
      </div>
    </dialog>
  );
}
