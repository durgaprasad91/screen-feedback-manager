export function Skeleton({ className = "", style = {} }) {
  return (
    <div
      className={`animate-pulse bg-gray-200 rounded ${className}`}
      style={style}
    />
  );
}

export function ListSkeleton({ count = 3, className = "" }) {
  return (
    <div className={className}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="mb-4">
          <Skeleton className="h-20 w-full mb-2" />
        </div>
      ))}
    </div>
  );
}
