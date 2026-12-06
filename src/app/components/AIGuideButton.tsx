import { useState } from "react";
import { getAIGuide } from "@shared/lib/ai-guides";

/**
 * Nút nhỏ "Hướng dẫn AI" gắn cạnh mỗi khu vực chức năng. Bấm vào mới hiện
 * khối nội dung (không nhúng sẵn gây rối UI) — gồm mô tả ngắn cho giáo
 * viên đọc, và đoạn prompt riêng để copy-dán vào một AI bất kỳ. Toàn bộ
 * nội dung được gộp tại src/shared/lib/ai-guides.ts, dùng lại ở trang
 * Trung tâm hướng dẫn (/help).
 */
export default function AIGuideButton({ id }: { id: string }) {
  const guide = getAIGuide(id);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!guide) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(guide!.forAI);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy đoạn prompt dưới đây để dán cho AI:", guide!.forAI);
    }
  }

  return (
    <div className="inline-block align-middle">
      <button
        type="button"
        className="text-xs inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-brand-600 hover:bg-brand-100 transition-colors whitespace-nowrap"
        onClick={() => setOpen((v) => !v)}
      >
        ✨ Hướng dẫn AI{open ? " ▲" : " ▼"}
      </button>

      {open && (
        <div className="mt-2 card max-w-xl space-y-3 text-sm">
          <div>
            <p className="font-medium text-slate-900 mb-1">
              {guide.area} — AI có thể giúp gì?
            </p>
            <p className="text-slate-600 whitespace-pre-line">{guide.forTeacher}</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1 gap-2">
              <span className="text-xs font-medium text-slate-500">
                Đoạn prompt — dán vào ChatGPT/Claude/Gemini...
              </span>
              <button type="button" className="btn-secondary text-xs shrink-0" onClick={handleCopy}>
                {copied ? "Đã copy ✓" : "Copy prompt"}
              </button>
            </div>
            <pre className="bg-surface-100 border border-surface-200 rounded-md p-2 text-xs whitespace-pre-wrap max-h-56 overflow-y-auto">
              {guide.forAI}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
