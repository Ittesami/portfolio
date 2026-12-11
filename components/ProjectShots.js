import Image from "next/image";

// Screenshot sizes as saved in public/projects/<slug>/; next/image serves smaller copies.
const SIZE = { phone: { width: 600, height: 1298 }, desktop: { width: 1440, height: 900 } };

function Frame({ shot, sizes, priority = false }) {
  const device = shot.device === "phone" ? "phone" : "desktop";
  return (
    <span className={`shot-frame ${device}`}>
      {device === "desktop" && (
        <span className="shot-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
      <Image src={shot.src} alt={shot.alt ?? ""} {...SIZE[device]} sizes={sizes} priority={priority} />
    </span>
  );
}

// Every screenshot of a project: browser windows in a grid, phones in a row that scrolls
// sideways on small screens. Each one opens full size in a new tab.
export default function ProjectShots({ shots, name }) {
  if (!shots?.length) return null;
  const desktop = shots.filter((s) => s.device !== "phone");
  const phone = shots.filter((s) => s.device === "phone");
  const item = (s, sizes, i) => (
    <figure key={s.src} className="shot">
      <a href={s.src} target="_blank" rel="noreferrer" aria-label={`${s.alt ?? "Screenshot"} (opens full size)`}>
        <Frame shot={s} sizes={sizes} priority={i === 0} />
      </a>
      {s.alt && <figcaption>{s.alt}</figcaption>}
    </figure>
  );
  return (
    <section className="tile c4 shots-tile" aria-label={`Screenshots of ${name}`}>
      <p className="label">Screens</p>
      {desktop.length > 0 && <div className="shots-desktop">{desktop.map((s, i) => item(s, "(max-width: 620px) 100vw, 560px", i))}</div>}
      {phone.length > 0 && <div className="shots-phone">{phone.map((s, i) => item(s, "220px", desktop.length ? i + 1 : i))}</div>}
    </section>
  );
}

// A small look at a project inside its card: up to three phones, or one browser window.
export function ShotPeek({ shots }) {
  if (!shots?.length) return null;
  const first = shots[0];
  const list = first.device === "phone" ? shots.filter((s) => s.device === "phone").slice(0, 3) : [first];
  return (
    <span className={`shot-peek ${first.device === "phone" ? "phones" : "browser"}`} aria-hidden="true">
      {list.map((s) => (
        <Frame key={s.src} shot={{ ...s, alt: "" }} sizes={first.device === "phone" ? "240px" : "(max-width: 620px) 100vw, 520px"} />
      ))}
    </span>
  );
}
