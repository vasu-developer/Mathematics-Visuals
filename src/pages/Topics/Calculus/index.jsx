import { topics } from "../../../data/topics";
import ChapterCard from "../../../components/ChapterCard";
import "../../../styles/layout.css";

const calc = topics[0]; // only calculus for now

export default function Calculus() {
  return (
    <div className="page">
      <h1>Calculus</h1>

      {calc.chapters.map(c => (
        <ChapterCard
          key={c.slug}
          title={c.title}
          url={`/calculus/${c.slug}`}
        />
      ))}
    </div>
  );
}
