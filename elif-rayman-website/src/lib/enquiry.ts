import { COMMON, DETAILS, T, TOPICS, TRAVEL, o } from '@/config/enquiry';
import { localeInfo, type Locale } from '@/i18n/config';
import type { Answers, Field, Opt, Topic } from '@/types/enquiry';

export function answerString(answers: Answers, key: string): string {
  const value = answers[key];
  return typeof value === 'string' ? value : '';
}

export function answerArray(answers: Answers, key: string): string[] {
  const value = answers[key];
  return Array.isArray(value) ? value : [];
}

export function enquiryTopic(value: string): Topic | '' {
  return TOPICS.find((topic) => topic.v === value)?.v ?? '';
}

export function detailFieldsFor(topic: Topic | '', travel: string): Field[] {
  return [...(topic ? DETAILS[topic] : []), ...COMMON, ...(travel === 'yes' ? TRAVEL : [])];
}

export function missingEnquiryFields(
  step: number,
  answers: Answers,
  detailFields: Field[],
): string[] {
  const str = (key: string) => answerString(answers, key);
  const topic = enquiryTopic(str('topic'));
  if (step === 0) return ['first', 'last', 'country'].filter((key) => !str(key).trim());
  if (step === 1)
    return !topic
      ? ['topic']
      : topic === 'other' && !str('otherTopic').trim()
        ? ['otherTopic']
        : [];
  if (step === 2)
    return detailFields
      .filter(
        (field) =>
          field.required &&
          (field.kind === 'multi'
            ? answerArray(answers, field.id).length === 0
            : !str(field.id).trim()),
      )
      .map((field) => field.id);
  if (step === 3) return answers.consent === 'yes' ? [] : ['consent'];
  return [];
}

export function enquiryLanguageOption(locale: Locale) {
  return locale === 'en' || locale === 'tr'
    ? null
    : o(
        locale,
        `${localeInfo[locale].english} (${localeInfo[locale].name})`,
        localeInfo[locale].english,
      );
}

/** Outbound messages remain in Turkish or English, independently of the UI translation. */
export function buildEnquiryMessage(a: Answers, locale: Locale): string {
  const M = locale === 'tr' ? T.tr : T.en;
  const LM = (text: { en: string; tr: string }) => (locale === 'tr' ? text.tr : text.en);
  const ownLang = enquiryLanguageOption(locale);
  const str = (key: string) => answerString(a, key);
  const arr = (key: string) => answerArray(a, key);
  const topic = enquiryTopic(str('topic'));
  const labelM = (f: Field, v: string) => {
    const op = 'opts' in f ? f.opts.find((x) => x.v === v) : undefined;
    return op ? LM(op) : v;
  };
  const valM = (f: Field) =>
    f.kind === 'multi'
      ? arr(f.id)
          .map((v) => labelM(f, v))
          .join(', ')
      : f.kind === 'single'
        ? labelM(f, str(f.id))
        : str(f.id).trim();
  const optLabelM = (list: Opt[], v: string) => {
    const x = list.find((y) => y.v === v);
    return x ? LM(x) : v;
  };

  const lines: string[] = [M.hello, ''];
  lines.push(`*${M.secPersonal}*`);
  lines.push(
    `• ${M.name}: ${[str('first'), str('last')]
      .map((s) => s.trim())
      .filter(Boolean)
      .join(' ')}`,
  );
  const loc = [str('city').trim(), str('country').trim()].filter(Boolean).join(', ');
  if (loc) lines.push(`• ${M.loc}: ${loc}`);
  if (str('phone').trim())
    lines.push(`• ${M.phone.replace(/ \(.*\)/, '')}: ${str('phone').trim()}`);
  if (str('email').trim())
    lines.push(`• ${M.email.replace(/ \(.*\)/, '')}: ${str('email').trim()}`);
  lines.push(`• ${M.lang}: ${optLabelM(ownLang ? [ownLang, ...M.langs] : M.langs, str('lang'))}`);
  lines.push(`• ${M.reply}: ${optLabelM(M.via, str('via'))}`);
  if (str('time').trim()) lines.push(`• ${M.bestTime}: ${str('time').trim()}`);
  if (topic) {
    lines.push('', `*${M.secTopic}*`);
    const tp = TOPICS.find((x) => x.v === topic)!;
    lines.push(`• ${topic === 'other' ? str('otherTopic').trim() : LM(tp)}`);
    const det = [...DETAILS[topic], ...COMMON].filter((f) => valM(f));
    if (det.length) {
      lines.push('', `*${M.secDetails}*`);
      det.forEach((f) => lines.push(`• ${LM(f)} ${valM(f)}`));
    }
    if (str('travel') === 'yes') {
      const tv = TRAVEL.filter((f) => valM(f));
      if (tv.length) {
        lines.push('', `*${M.secTravel}*`);
        tv.forEach((f) => lines.push(`• ${LM(f)} ${valM(f)}`));
      }
    }
  }
  if (str('heard')) lines.push(`• ${M.heardLbl}: ${optLabelM(M.heardOpts, str('heard'))}`);
  if (str('message').trim()) lines.push('', `*${M.secMsg}*`, str('message').trim());
  return lines.join('\n');
}
