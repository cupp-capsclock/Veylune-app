export default function SpecList({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="border-t border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 border-b border-line py-4">
          <dt className="text-muted">{k}</dt><dd className="text-right font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
