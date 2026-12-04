import { writings, categories } from "../data/writings";
import { getCollectionStats } from "../utils/collectionStats";
import "./AboutSection.css";

const collectionWritings = writings.filter(
  (writing) =>
    writing.id !== "reflections-2-page-44" &&
    writing.id !== "page-44"
);

const stats = getCollectionStats(collectionWritings);

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="/images/author/author.jpg"
            alt="Portrait of the author"
          />
        </div>

        <div className="about-content">
          <p className="section-eyebrow">BEHIND THE WORDS</p>

          <h2>Alyssum Lumiel</h2>

          <p className="about-introduction">
            A wordsmith, musician, and creative soul navigating the
            intersections of words, sounds, and digital spaces.
          </p>

          <p>
            A personal collection of <b>poetry</b>, prose, and
            <i> reflections of the soul</i> — words written to preserve
            what time might otherwise forget.
          </p>

          <p>
            Every piece holds a fragment of a moment,{" "}
            <u>never meant to disappear.</u>
          </p>

          <pre className="about-verse">
{`In the last page,
I will leave a mark
Of the sentiment of my last breath.`}
          </pre>
        </div>

        <div className="about-extras">
          <section className="collection-overview">
            <h3>Collection Overview</h3>

            <table className="overview-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Works</th>
                </tr>
              </thead>

              <tbody>
                {categories
                  .filter((category) => category !== "All")
                  .map((category) => (
                    <tr key={category}>
                      <td>{category}</td>
                      <td>
                        {stats.categoryCounts[category] || 0}
                      </td>
                    </tr>
                  ))}

            <tr className="overview-total">
              <td colSpan="2">
                Total Collection: {stats.writingCount} writings
              </td>
            </tr>
              </tbody>
            </table>
          </section>

          <div className="collection-categories">
            <h3>Within the Archive</h3>

            <ul>
              <li>
                Literary Works
                <ul>
                  <li>Poetry</li>
                  <li>Prose</li>
                </ul>
              </li>

              <li>
                Featured Selections
                <ul>
                  <li>Page 44</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
