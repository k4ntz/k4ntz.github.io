import { useState } from 'react';
import educations from '@/content/data/education.json';
import ExpandToggle from '@/components/expandToggle';

export default function Education({ initialVisibleCount = null }) {
  const [expanded, setExpanded] = useState(false);
  const visible = educations.filter((edu) => edu.show_on_website !== false);
  const canCollapse = initialVisibleCount !== null && visible.length > initialVisibleCount;
  const displayed = canCollapse && !expanded ? visible.slice(0, initialVisibleCount) : visible;

  return (
    <section>
      <div className="editorial-section-head">
        <h2 id="education">Education</h2>
        <span className="editorial-section-index">Academic Degrees</span>
      </div>

      <div className="swiss-timeline">
        {displayed.map((education, idx) => {
          const dateStr = education.end
            ? `${education.start} – ${education.end}`
            : education.start;
          return (
            <article className="tl-item" key={`${education.university}-${idx}`}>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-header">
                <div className="tl-title-group">
                  <h3 className="tl-role">{education.university}</h3>
                  {education.degree && (
                    <span className="editorial-pill editorial-pill-venue">
                      {education.degree}
                    </span>
                  )}
                </div>
                {dateStr && <span className="tl-date">{dateStr}</span>}
              </div>

              {education.major && (
                <div className="tl-subtitle">{education.major}</div>
              )}

              {(education.gpa || education.description) && (
                <ul className="tl-bullets">
                  {education.gpa && (
                    <li>
                      <strong>GPA:</strong> {education.gpa}
                    </li>
                  )}
                  {education.description && <li>{education.description}</li>}
                </ul>
              )}
            </article>
          );
        })}
      </div>

      {canCollapse && (
        <ExpandToggle
          expanded={expanded}
          onToggle={() => setExpanded((v) => !v)}
          remainingCount={visible.length - initialVisibleCount}
          label="Education"
        />
      )}
    </section>
  );
}
