import { formatDateTime, truncateText } from "@/lib/format";
import type { MessageRecord } from "@/types/database";

export function MessageTable({ messages }: { messages: MessageRecord[] }) {
  return (
    <div className="overflow-hidden rounded border border-line bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Telegram ID</th>
              <th className="px-4 py-3 font-semibold">Username</th>
              <th className="px-4 py-3 font-semibold">User message</th>
              <th className="px-4 py-3 font-semibold">Bot response</th>
              <th className="px-4 py-3 font-semibold">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {messages.map((message) => (
              <tr key={message.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">
                  {message.telegram_user_id}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {message.username ? `@${message.username}` : "—"}
                </td>
                <td className="max-w-xs px-4 py-3 text-slate-700">
                  {truncateText(message.user_message)}
                </td>
                <td className="max-w-xs px-4 py-3 text-slate-700">
                  {truncateText(message.bot_response)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                  {formatDateTime(message.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
