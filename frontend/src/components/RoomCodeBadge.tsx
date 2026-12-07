import { useCopyCode, type CopyState } from "./useCopyCode";

interface RoomCodeBadgeProps {
  code: string;
}

const SHARE_HINT = "Share this code with friends to join";
const FAILED_HINT = "Copy failed; select the code manually.";

const BUTTON_LABELS: Record<CopyState, string> = { idle: "Copy", copied: "Copied", error: "Copy" };
const HINTS: Record<CopyState, string> = { idle: SHARE_HINT, copied: SHARE_HINT, error: FAILED_HINT };

export function RoomCodeBadge({ code }: RoomCodeBadgeProps) {
  const { copyState, copy } = useCopyCode(code);

  return (
    <div className="room-code-badge">
      <span className="room-code-badge__label">Room Code</span>
      <div className="room-code-badge__row">
        <span className="room-code-badge__code">{code}</span>
        <button className="button button--secondary room-code-badge__copy" type="button" onClick={copy}>
          {BUTTON_LABELS[copyState]}
        </button>
      </div>
      <span className="room-code-badge__hint" role="status">
        {HINTS[copyState]}
      </span>
    </div>
  );
}
