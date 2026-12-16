'use client';

type Props = {
  value: string;
  label: string;
  invalid: boolean;
  options?: { type?: string; auto?: string; req?: boolean };
  onChange: (value: string) => void;
};

export function EnquiryTextField({ value, label, invalid, options = {}, onChange }: Props) {
  return (
    <label className="eq__field" data-bad={invalid}>
      <span>
        {label}
        {options.req && <b aria-hidden="true"> *</b>}
      </span>
      <input
        className="eq__input"
        type={options.type ?? 'text'}
        autoComplete={options.auto}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={options.req}
      />
    </label>
  );
}
