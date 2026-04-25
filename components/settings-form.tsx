import { Save } from "lucide-react";
import { saveSettingsAction } from "@/app/settings/actions";
import type { SettingsRecord } from "@/types/database";

export function SettingsForm({ settings }: { settings: SettingsRecord }) {
  return (
    <form action={saveSettingsAction} className="rounded border border-line bg-white p-5 shadow-soft">
      <div className="space-y-5">
        <label className="block">
          <span className="text-sm font-medium text-ink">System prompt</span>
          <textarea
            name="system_prompt"
            rows={6}
            defaultValue={settings.system_prompt}
            className="mt-2 w-full rounded border border-line px-3 py-2 text-sm text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-slate-200"
            required
          />
        </label>

        <label className="flex items-center gap-3 rounded border border-line px-3 py-3">
          <input
            type="checkbox"
            name="auto_reply_enabled"
            defaultChecked={settings.auto_reply_enabled}
            className="h-4 w-4 rounded border-slate-300"
          />
          <span>
            <span className="block text-sm font-medium text-ink">Auto reply enabled</span>
            <span className="block text-xs text-slate-500">When disabled, messages are saved but no reply is sent.</span>
          </span>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink">Fallback message</span>
          <textarea
            name="fallback_message"
            rows={3}
            defaultValue={settings.fallback_message}
            className="mt-2 w-full rounded border border-line px-3 py-2 text-sm text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-slate-200"
            required
          />
        </label>

        <label className="block max-w-xs">
          <span className="text-sm font-medium text-ink">Max response length</span>
          <input
            type="number"
            name="max_response_length"
            min={100}
            max={4000}
            defaultValue={settings.max_response_length}
            className="mt-2 w-full rounded border border-line px-3 py-2 text-sm text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-slate-200"
            required
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          <Save className="h-4 w-4" />
          Save settings
        </button>
      </div>
    </form>
  );
}
