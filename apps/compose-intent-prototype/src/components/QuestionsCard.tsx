import { useState } from "react";

type Props = {
  onSubmit?: (choice: "approve" | "changes", note: string) => void;
};

export function QuestionsCard({ onSubmit }: Props) {
  const [choice, setChoice] = useState<"approve" | "changes" | null>(null);
  const [note, setNote] = useState("");

  return (
    <section className="tw-questions" aria-labelledby="questions-heading">
      <header className="tw-questions__head">
        <h2 id="questions-heading">Questions for you</h2>
        <span className="tw-questions__badge">1</span>
      </header>

      <div className="tw-questions__body">
        <p>
          <strong>Lead DRAFT of Practices Discovery</strong> for Designer's Library — decisions I am about to commit:
        </p>
        <ul className="tw-questions__list">
          <li>
            <strong>Way of working:</strong> trunk-based, short-lived branches, PR to main.
          </li>
          <li>
            <strong>Walking skeleton:</strong> one searchable prototype entry end-to-end before breadth.
          </li>
          <li>
            <strong>Testing posture:</strong> minimal for workshop; axe on catalog UI when built.
          </li>
          <li>
            <strong>Discovered rules:</strong> UI must use <code>twl-</code> components; a11y baseline on every surface.
          </li>
        </ul>
        <p className="tw-questions__prompt">Does this all look correct before I generate the artifacts?</p>

        <div className="tw-questions__choices" role="radiogroup" aria-label="Answer">
          <label className={`tw-choice${choice === "approve" ? " tw-choice--on" : ""}`}>
            <input
              type="radio"
              name="gate-answer"
              checked={choice === "approve"}
              onChange={() => setChoice("approve")}
            />
            Looks correct
          </label>
          <label className={`tw-choice${choice === "changes" ? " tw-choice--on" : ""}`}>
            <input
              type="radio"
              name="gate-answer"
              checked={choice === "changes"}
              onChange={() => setChoice("changes")}
            />
            Request changes
          </label>
        </div>

        <button
          type="button"
          className="tw-btn tw-btn--teal"
          disabled={!choice}
          onClick={() => choice && onSubmit?.(choice, note)}
        >
          Submit Answer
        </button>

        <label className="tw-field tw-questions__note">
          <span className="tw-label">Add a note to the agent (optional)</span>
          <textarea
            className="tw-input tw-input--area"
            rows={2}
            placeholder="Redirect the agent if it is heading the wrong way…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}