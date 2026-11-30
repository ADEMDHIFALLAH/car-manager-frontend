export default function AlertBadge({ status }) {
  if (!status) return null;

  return (
    <span className={`badge badge-${status.level}`}>
      {status.text}
      {status.remaining > 0 && ` (${status.remaining} km)`}
    </span>
  );
}