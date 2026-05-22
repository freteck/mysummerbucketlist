export default function DefaultButton({className}: {className?: string}) {
  return (
    <button className={`px-5 ${className}`}>
      Test Button
    </button>
  );
}