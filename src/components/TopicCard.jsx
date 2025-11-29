import "../styles/card.css";

export default function TopicCard({ title, slug }) {
  return (
    <a className="topic-card" href={`/${slug}`}>
      <div className="emoji">📘</div>
      <div className="title">{title}</div>
    </a>
  );
}
