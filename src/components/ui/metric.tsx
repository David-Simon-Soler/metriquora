type MetricTone = "danger" | "neutral" | "success" | "warning";

type MetricProps = {
  description: string;
  id: string;
  label: string;
  tone?: MetricTone;
  unit?: string;
  value: string;
};

export function Metric({
  description,
  id,
  label,
  tone = "neutral",
  unit,
  value,
}: MetricProps) {
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;

  return (
    <output
      className="metric"
      aria-describedby={descriptionId}
      aria-labelledby={labelId}
      data-tone={tone}
      id={id}
    >
      <span className="metric__label" id={labelId}>
        {label}
      </span>
      <span className="metric__number">
        <span className="metric__value">{value}</span>
        {unit ? <span className="metric__unit">{unit}</span> : null}
      </span>
      <span className="metric__description" id={descriptionId}>
        {description}
      </span>
    </output>
  );
}
