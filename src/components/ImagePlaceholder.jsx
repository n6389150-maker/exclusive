export default function ImagePlaceholder({ label = "IMAGE" }) {
  return (
    <div className="flex h-full w-full items-center justify-center border border-dashed border-zinc-700 bg-[#111111] text-xs tracking-wide text-zinc-400">
      [IMAGE_PLACEHOLDER: {label}]
    </div>
  );
}
