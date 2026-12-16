'use client';

import { Check } from 'lucide-react';
import { useTx } from '@/i18n/client';
import { answerArray, answerString } from '@/lib/enquiry';
import type { Answers, Field } from '@/types/enquiry';

type Props = {
  field: Field;
  answers: Answers;
  invalid: boolean;
  onChange: (key: string, value: string | string[]) => void;
};

export function EnquiryField({ field: f, answers, invalid, onChange: set }: Props) {
  const tx = useTx();
  const L = (text: { en: string; tr: string }) => tx(text.en, text.tr);
  const str = (key: string) => answerString(answers, key);
  const arr = (key: string) => answerArray(answers, key);
  return (
    <fieldset className="eq__q" data-bad={invalid}>
      <legend>
        {L(f)}
        {f.required && <b aria-hidden="true"> *</b>}
      </legend>
      {f.kind === 'text' ? (
        <input
          className="eq__input"
          value={str(f.id)}
          onChange={(e) => set(f.id, e.target.value)}
          placeholder={f.phEn ? tx(f.phEn, f.phTr) : undefined}
          aria-label={L(f)}
        />
      ) : (
        <div className="eq__chips">
          {f.opts.map((op) => {
            const on = f.kind === 'multi' ? arr(f.id).includes(op.v) : str(f.id) === op.v;
            return (
              <button
                type="button"
                key={op.v}
                data-on={on}
                aria-pressed={on}
                onClick={() =>
                  f.kind === 'multi'
                    ? set(f.id, on ? arr(f.id).filter((x) => x !== op.v) : [...arr(f.id), op.v])
                    : set(f.id, op.v)
                }
              >
                {on && <Check size={14} />}
                {L(op)}
              </button>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}
