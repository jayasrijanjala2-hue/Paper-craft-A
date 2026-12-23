import React, { useState } from 'react';

/**
 * Displays all stored questions in the SQLite bank with filters for subject, difficulty, and source.
 */
export default function QuestionBank({ questions, isLoading, onRefresh, subjectsData = [] }) {
  const [subjectFilter, setSubjectFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');

  const filteredQuestions = questions.filter((q) => {
    if (subjectFilter && q.subject !== subjectFilter) return false;
    if (difficultyFilter && q.difficulty !== difficultyFilter) return false;
    if (sourceFilter && q.source !== sourceFilter) return false;
    return true;
  });

  return (
    <section className="panel paper-panel" aria-labelledby="bank-heading">
      <div className="paper-header">
        <div>
          <span className="paper-eyebrow">SQLite Question Repository</span>
          <h2 id="bank-heading" className="paper-title">
            Question Bank ({filteredQuestions.length})
          </h2>
          <p className="paper-subtitle">
            Browse seeded database questions and approved AI-generated questions.
          </p>
        </div>

        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={onRefresh}
          disabled={isLoading}
        >
          {isLoading ? 'Refreshing...' : '↻ Refresh Bank'}
        </button>
      </div>

      <div className="bank-filters">
        <select
          className="form-control"
          aria-label="Filter by subject"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          <option value="">All Subjects</option>
          {subjectsData.map((s) => (
            <option key={s.subject} value={s.subject}>
              {s.subject} ({s.question_count})
            </option>
          ))}
        </select>

        <select
          className="form-control"
          aria-label="Filter by difficulty"
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
        >
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          className="form-control"
          aria-label="Filter by source"
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
        >
          <option value="">All Sources</option>
          <option value="database">Database</option>
          <option value="ai_generated">AI Generated</option>
        </select>
      </div>

      {isLoading ? (
        <div className="empty-state">
          <div className="spinner spinner--lg spinner--dark" aria-hidden="true" />
          <h3>Loading Question Bank...</h3>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="empty-state empty-state--compact">
          <h3>No questions match your filters</h3>
          <p>Try clearing one of the filters or approve AI-generated questions to save them here.</p>
        </div>
      ) : (
        <div className="questions-list">
          {filteredQuestions.map((q, idx) => {
            const isAI = q.source === 'ai_generated';
            const isPending = isAI && q.review_status === 'pending';
            return (
              <article
                key={q.id}
                className={`question-card ${isAI ? 'question-card--ai' : 'question-card--db'} ${
                  isPending ? 'question-card--pending' : ''
                }`}
              >
                <div className="question-card__header">
                  <div className="question-card__meta">
                    <span className="question-number">#{idx + 1}</span>
                    <span className="badge badge--unit">{q.subject}</span>
                    <span className="badge badge--unit">{q.unit}</span>
                    <span className="badge badge--marks">
                      {q.marks} {q.marks === 1 ? 'mark' : 'marks'}
                    </span>
                    <span className={`badge badge--diff-${q.difficulty.toLowerCase()}`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <div className="question-card__sources">
                    <span className={`badge ${isAI ? 'badge--ai' : 'badge--db'}`}>
                      {isAI ? 'AI Generated' : 'Database'}
                    </span>
                    <span className={`badge ${isPending ? 'badge--pending' : 'badge--approved'}`}>
                      {isPending ? 'Pending Review' : 'Approved'}
                    </span>
                  </div>
                </div>
                <p className="question-text">{q.question}</p>
                <div className="answer-box">
                  <span className="answer-box__label">Answer</span>
                  <p className="answer-box__text">{q.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
