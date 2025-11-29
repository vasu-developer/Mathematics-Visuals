import { topics } from "../data/topics";
import TopicCard from "../components/TopicCard";
import "../styles/new-home.css";

export default function Home() {
  return (
    <div className="home">
      <header>
        <h1>
          Mathematics <span>Visualized.</span>
        </h1>
        <p>
          Learn every topic through stunning visual intuition, animations and interaction.
        </p>
      </header>

      <section className="topics">
        <h2>Explore Topics</h2>

        <div className="topics-grid">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} title={topic.title} slug={topic.slug} />
          ))}
        </div>
      </section>
    </div>
  );
}
