export function StudySummary({
  problem,
  decision,
  basis,
}: {
  problem: string;
  decision: string;
  basis: string;
}) {
  return (
    <dl className="space-y-3 border-y py-6">
      {[
        ["문제", problem],
        ["결정", decision],
        ["근거", basis],
      ].map(([k, v]) => (
        <div key={k} className="grid gap-1 sm:grid-cols-[4rem_1fr]">
          <dt className="font-medium">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
