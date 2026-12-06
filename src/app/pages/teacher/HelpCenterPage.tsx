import { useState } from "react";
import { Link } from "react-router-dom";
import { AI_GUIDES } from "@shared/lib/ai-guides";

/**
 * Trang tổng hợp toàn bộ "Hướng dẫn AI" của V7 ở một nơi — cho giáo viên
 * nào thích đọc hết một lượt, thay vì bấm từng nút rải rác trên các trang.
 * Nội dung lấy từ đúng nguồn dữ liệu dùng chung với nút "Hướng dẫn AI"
 * (src/shared/lib/ai-guides.ts) nên luôn đồng bộ.
 */
export default function HelpCenterPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000);
    } catch {
      window.prompt("Copy đoạn prompt dưới đây để dán cho AI:", text);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link to="/" className="text-sm text-brand-500 hover:underline">
        ← Về trang môn học
      </Link>

      <div className="mt-2 mb-6">
        <h1 className="text-xl font-semibold text-slate-900">Trung tâm hướng dẫn</h1>
        <p className="text-sm text-slate-500 mt-1">
          Tổng hợp toàn bộ hướng dẫn "✨ Hướng dẫn AI" của V7 ở một nơi — bạn cũng gặp đúng các
          nút này rải ở từng trang chức năng. Mỗi mục gồm giải thích ngắn và một đoạn prompt để
          copy-dán vào một AI bất kỳ (ChatGPT, Claude, Gemini...) — AI đó sẽ hiểu bối cảnh V7 và
          giúp bạn soạn nội dung, sau đó bạn tự dán kết quả vào đúng ô trên web. V7 không cần cài
          thêm dịch vụ AI nào, chi phí không đổi.
        </p>
      </div>

      <div className="space-y-4">
        {AI_GUIDES.map((g) => (
          <div key={g.id} className="card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-medium text-slate-900">{g.area}</h2>
              {g.path && (
                <Link to={g.path} className="text-sm text-brand-500 hover:underline whitespace-nowrap">
                  Mở trang này →
                </Link>
              )}
            </div>
            <p className="text-sm text-slate-600 whitespace-pre-line">{g.forTeacher}</p>
            <div>
              <div className="flex items-center justify-between mb-1 gap-2">
                <span className="text-xs font-medium text-slate-500">
                  Đoạn prompt — dán vào ChatGPT/Claude/Gemini...
                </span>
                <button
                  type="button"
                  className="btn-secondary text-xs shrink-0"
                  onClick={() => handleCopy(g.id, g.forAI)}
                >
                  {copiedId === g.id ? "Đã copy ✓" : "Copy prompt"}
                </button>
              </div>
              <pre className="bg-surface-100 border border-surface-200 rounded-md p-2 text-xs whitespace-pre-wrap max-h-56 overflow-y-auto">
                {g.forAI}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
