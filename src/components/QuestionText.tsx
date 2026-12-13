import React from 'react';
import { parseQuestionTextSegments } from '../data/i18n';

interface QuestionTextProps {
  text: string;
  allowRedUnderline?: boolean;
  className?: string;
}

export const QuestionText: React.FC<QuestionTextProps> = ({
  text,
  allowRedUnderline = true,
  className = '',
}) => {
  const segments = parseQuestionTextSegments(text || '', allowRedUnderline);
  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'underline') {
          return (
            <span
              key={idx}
              className="border-b-2 border-red-600 pb-0.5 font-bold text-gray-900"
            >
              {seg.content}
            </span>
          );
        }
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      })}
    </span>
  );
};
