import { ScreenCardProps } from "@/types/flow";

export function ScreenCard({ screen, feedbackCount, onClick }: ScreenCardProps) {
  return (
    <div
      onClick={onClick}
      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer bg-white"
    >
      <h3 className="font-semibold text-gray-900">{screen.name}</h3>
      <p className="text-sm text-gray-600 mt-1">{screen.description}</p>
      {feedbackCount > 0 && (
        <p className="text-xs text-indigo-600 font-medium mt-2">
          {feedbackCount} feedback item{feedbackCount !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}
