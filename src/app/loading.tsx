export default function Loading() {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4"
      role="status"
      aria-label="Loading page content"
    >
      <div className="w-44 h-1 bg-[#F7F8FA] overflow-hidden rounded-full">
        <div className="h-full w-1/2 bg-[#E30613] animate-pulse" />
      </div>
      <p className="mt-4 text-xs font-medium tracking-wider uppercase text-[#626262]">
        Loading...
      </p>
    </div>
  );
}
