export default function ChapterCard({ title, url }) {
  return (
    <a className="chapter-card" href={url}>
      {title}
    </a>
  );
}
