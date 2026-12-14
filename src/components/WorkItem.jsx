export default function WorkItem({ item }) {
  return (
    <article className="work-item">
      <span className="idx">{item.idx}</span>
      <h3>{item.title}</h3>
      <p className="meta">{item.meta}</p>
      <p>{item.summary}</p>
      {item.links?.length ? (
        <ul className="links">
          {item.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      ) : null}
      <div className={`shots shots--${item.shotsLayout}`}>
        {item.shots.map((shot) => (
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading={item.eager ? undefined : "lazy"}
          />
        ))}
      </div>
    </article>
  );
}
