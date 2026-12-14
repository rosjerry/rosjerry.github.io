import { formatUpdateDate } from "../lib/gists.js";

function UpdateCard({ update }) {
  return (
    <article className="update">
      <header className="update-head">
        {update.avatarUrl ? (
          <img src={update.avatarUrl} alt="" width="40" height="40" />
        ) : null}
        <div>
          <p className="update-by">@{update.login}</p>
          <p className="update-date">{formatUpdateDate(update.createdAt)}</p>
        </div>
      </header>
      <h3>{update.title}</h3>
      {update.body ? <p className="update-body">{update.body}</p> : null}
      <p className="update-link">
        <a href={update.url}>View gist</a>
      </p>
    </article>
  );
}

export default function Updates({ updates }) {
  if (!updates.length) return null;

  return (
    <section className="updates wrap" id="updates">
      <h2>Updates</h2>
      <div className="update-list">
        {updates.map((update) => (
          <UpdateCard key={update.id} update={update} />
        ))}
      </div>
    </section>
  );
}
