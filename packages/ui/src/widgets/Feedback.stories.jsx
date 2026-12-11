import { Button } from "./Button.jsx";
import { Card } from "./Card.jsx";
import { InfoPill, INFO_PILL_COLORS } from "./InfoPill.jsx";
import { Notice } from "./Notice.jsx";
import { StatusPill, STATES } from "./StatusPill.jsx";
import { Tag, TAG_TONES } from "./Tag.jsx";
import { Toast, ToastProvider, useToast } from "./Toast.jsx";

export default { title: "UI Components/Feedback", tags: ["autodocs"] };

export const Notices = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <Notice tone="info" title="Prebill closes Friday">Entries left open will roll to next month.</Notice>
      <Notice tone="success" title="All entries reviewed" />
      <Notice tone="warning" title="Two entries over the cap" />
      <Notice tone="error" title="Rate missing for one timekeeper" role="alert" />
    </div>
  ),
};

export const StatusPills = {
  render: () => <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{Object.keys(STATES).map((s) => <StatusPill key={s} state={s} />)}</div>,
};

// violet and pink are Tag category-1 and -2's hues, orange category-4's moved toward amber; in dark, iron (the one near-black) takes an Arctic edge
export const InfoPills = {
  render: () => <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{INFO_PILL_COLORS.map((c) => <InfoPill key={c} color={c}>{c}</InfoPill>)}</div>,
};

export const Tags = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{TAG_TONES.map((t) => <Tag key={t} tone={t}>{t.replace("-", " ")}</Tag>)}</div>
      {/* the two warning tags, for warnings only; non-urgent states use the tint above */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Tag tone="caution" solid>Due tomorrow</Tag><Tag tone="negative" solid>Overdue</Tag>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><Tag tone="info" solid>In progress</Tag></div>
    </div>
  ),
};

export const CardWithActions = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Card title="Five entries need a look" actions={<><Button>Confirm</Button><Button variant="secondary">Expand</Button></>}>
        Two of them are block-billed. Nothing changes until you act on an entry.
      </Card>
    </div>
  ),
};

export const ToastStatic = { name: "Toast", render: () => <div style={{ maxWidth: 420 }}><Toast message="Entry moved to review." actionLabel="Undo" /></div> };
export const ToastWarning = { name: "Toast, warning", render: () => <div style={{ maxWidth: 420 }}><Toast tone="warning" message="Two entries could not be moved." actionLabel="Retry" /></div> };

function Mover() {
  const { show } = useToast();
  return <Button onClick={() => show({ message: "Entry moved to review.", actionLabel: "Undo", onAction: () => show({ message: "Move undone." }) })}>Move to review</Button>;
}
export const ToastWithUndo = {
  parameters: { docs: { description: { story: "Click to raise a toast; it waits while hovered or focused, and Undo raises a second." } } },
  render: () => <ToastProvider><Mover /></ToastProvider>,
};
