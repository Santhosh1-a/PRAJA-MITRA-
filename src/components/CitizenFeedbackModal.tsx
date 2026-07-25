import React, { useState } from 'react';
import { Complaint } from '../types';
import { Star, X, Check, ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react';

interface CitizenFeedbackModalProps {
  complaint: Complaint;
  onClose: () => void;
  onSubmitFeedback: (complaintId: string, feedbackData: any) => void;
}

export const CitizenFeedbackModal: React.FC<CitizenFeedbackModalProps> = ({
  complaint,
  onClose,
  onSubmitFeedback,
}) => {
  const [rating, setRating] = useState<number>(5);
  const [officerRating, setOfficerRating] = useState<number>(5);
  const [satisfied, setSatisfied] = useState<boolean>(true);
  const [comment, setComment] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitFeedback(complaint.id, {
      rating,
      officerRating,
      satisfied,
      comment,
      submittedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full border border-slate-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 space-y-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
            Resolution Feedback & Officer Rating
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Rate Grievance Resolution
          </h2>
          <p className="text-xs text-slate-500">
            Complaint ID: <strong className="text-[#0056B3]">{complaint.id}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Satisfied / Not Satisfied Toggle */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Are you satisfied with the resolution?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSatisfied(true)}
                className={`py-3 rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
                  satisfied
                    ? 'bg-[#28A745] text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Satisfied</span>
              </button>

              <button
                type="button"
                onClick={() => setSatisfied(false)}
                className={`py-3 rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
                  !satisfied
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
                <span>Not Satisfied</span>
              </button>
            </div>
          </div>

          {/* Overall Resolution 5-Star Rating */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Overall Resolution Quality (5-Star Rating)
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1.5 transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-amber-600 ml-2">{rating} / 5 Stars</span>
            </div>
          </div>

          {/* Assigned Officer Rating */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Assigned Officer Rating ({complaint.assignedOfficer?.name || 'Nodal Officer'})
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setOfficerRating(star)}
                  className="p-1.5 transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= officerRating
                        ? 'text-[#0056B3] fill-[#0056B3]'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-[#0056B3] ml-2">{officerRating} / 5</span>
            </div>
          </div>

          {/* Comment Box */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Citizen Remarks & Comment Box
            </label>
            <textarea
              rows={3}
              placeholder="Share your experience or feedback regarding officer responsiveness and ground resolution..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-3 rounded-2xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-[#0056B3]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#28A745] hover:bg-emerald-600 text-white font-extrabold text-xs rounded-2xl shadow-lg transition-all"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};
