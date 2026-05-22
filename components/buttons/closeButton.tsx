export default function CloseButton(props: {onClose?: () => void}) {
  return (
    <button className="h-full aspect-square bg-(--default-gray) w95-button p-0!" onClick={props.onClose}>
      X
    </button>
  );
}