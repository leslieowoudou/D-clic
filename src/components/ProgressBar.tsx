export function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? "Progression"}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}
