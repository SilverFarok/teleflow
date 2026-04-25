import { AlertTriangle } from "lucide-react";

export function ErrorPanel({ message }: { message: string }) {
  return (
    <div className="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <div className="flex items-start gap-2">
        <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" />
        <p>{message}</p>
      </div>
    </div>
  );
}
