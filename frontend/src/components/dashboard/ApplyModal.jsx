import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import MatchRing from '../common/MatchRing';
import { formatBudgetRange } from '../../utils/formatters';

export default function ApplyModal({ project, match, onClose, onSubmit }) {
  const [proposedBudget, setProposedBudget] = useState('');
  const [estimatedDays, setEstimatedDays] = useState('21');
  const [coverNote, setCoverNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (project) {
      const mid = Math.round((project.budgetMin + project.budgetMax) / 2);
      setProposedBudget(String(mid));
      setEstimatedDays('24');
      setCoverNote('');
      setError('');
    }
  }, [project]);

  if (!project) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numericBudget = Number(proposedBudget);
    const numericDays = Number(estimatedDays);

    if (!numericBudget || numericBudget <= 0) {
      setError('Please enter a valid proposed budget.');
      return;
    }
    if (!numericDays || numericDays <= 0) {
      setError('Please enter an estimated timeline in days.');
      return;
    }
    if (coverNote.trim().length < 20) {
      setError('Write a brief pitch (at least 20 characters) highlighting relevant experience.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onSubmit(project, {
        proposedBudget: numericBudget,
        estimatedDays: numericDays,
        coverNote: coverNote.trim(),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to submit proposal. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title="Submit Proposal"
      subtitle={`${project.title} · ${project.clientName}`}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Client Budget Range</div>
            <div className="text-base font-mono font-bold text-slate-900 dark:text-slate-50">
              {formatBudgetRange(project.budgetMin, project.budgetMax)}
            </div>
          </div>
          <MatchRing percentage={match?.percentage || 0} size={48} strokeWidth={4} showLabel />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              htmlFor="bid-budget"
            >
              Your Proposed Budget (USD)
            </label>
            <input
              id="bid-budget"
              type="number"
              min="50"
              value={proposedBudget}
              onChange={(e) => setProposedBudget(e.target.value)}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              htmlFor="bid-days"
            >
              Estimated Delivery (Days)
            </label>
            <input
              id="bid-days"
              type="number"
              min="1"
              max="180"
              value={estimatedDays}
              onChange={(e) => setEstimatedDays(e.target.value)}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm font-mono"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            htmlFor="bid-note"
          >
            Cover Note / Pitch
          </label>
          <textarea
            id="bid-note"
            rows={4}
            value={coverNote}
            onChange={(e) => setCoverNote(e.target.value)}
            placeholder="Share a quick summary of similar projects you've built and how you'd approach the first milestone..."
            className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
          />
          <div className="text-[11px] text-slate-500 dark:text-slate-400 text-right">
            {coverNote.trim().length} / 20 min characters
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <div className="pt-2 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            <Send className="w-4 h-4" />
            Send Proposal
          </Button>
        </div>
      </form>
    </Modal>
  );
}
