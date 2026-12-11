type Props = {
  value: number; // 0–100
  barClass?: string;
  label?: string;
};

function ProgressBar({ value, barClass = "bg-blue-600", label }: Props) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700"
    >
      <div className={`h-2 rounded-full transition-all ${barClass}`} style={{ width: `${value}%` }} />
    </div>
  );
}

export default ProgressBar;