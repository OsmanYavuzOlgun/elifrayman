export type Topic =
  'smile-design' | 'dental-implants' | 'veneers' | 'preventive-care' | 'tourism' | 'other';
export type Opt = { v: string; en: string; tr: string };
export type Field =
  | {
      id: string;
      kind: 'single' | 'multi';
      en: string;
      tr: string;
      opts: Opt[];
      required?: boolean;
    }
  | {
      id: string;
      kind: 'text';
      en: string;
      tr: string;
      phEn?: string;
      phTr?: string;
      required?: boolean;
    };

export type Answers = Record<string, string | string[]>;
