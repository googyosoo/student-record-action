'use client';

import { useState } from 'react';

interface AnalysisItem {
  번호: string;
  이름: string;
  행동: string;
}

export default function Home() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisItem[] | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setStatusMsg('AI가 행동을 분석하고 기록하는 중입니다...');
    setResult(null);

    try {
      const response = await fetch('/api/record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setResult(data.data);
        setStatusMsg('✅ 성공적으로 기록되었습니다!');
        setText('');
      } else {
        setStatusMsg(`❌ 오류: ${data.message}`);
      }
    } catch (error) {
      console.error(error);
      setStatusMsg('❌ 서버와의 통신에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AI 학생 행동 기록 시스템
        </h1>
        <p className="text-gray-400">선생님이 입력한 내용을 AI가 분석하여 학생별로 자동 기록합니다.</p>
      </div>

      {/* Input Section */}
      <section className="glass p-6 rounded-2xl shadow-xl flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label htmlFor="student-behavior" className="text-sm font-medium text-gray-300">
            학생 행동 입력 (예: 1번 김철수가 수업에 적극적으로 참여함)
          </label>
          <textarea
            id="student-behavior"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-40 p-4 rounded-xl bg-black/50 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            placeholder="자유롭게 입력해 주세요..."
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all ${isLoading
                ? 'bg-gray-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 active:scale-[0.98] shadow-lg shadow-blue-500/20'
              }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                처리 중...
              </span>
            ) : '기록하기'}
          </button>
        </form>
      </section>

      {/* Status & Results Section */}
      <section className="flex flex-col gap-4">
        {statusMsg && (
          <div className={`p-4 rounded-xl text-center font-medium ${statusMsg.includes('✅') ? 'bg-green-500/10 text-green-400' : statusMsg.includes('❌') ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
            {statusMsg}
          </div>
        )}

        {result && (
          <div className="glass p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-semibold mb-4 text-blue-300">분석 결과</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-gray-700">
                  <tr>
                    <th className="py-3 px-4 text-sm font-medium text-gray-400">번호</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-400">이름</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-400">행동 기록 내용</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {result.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4">{item.번호}</td>
                      <td className="py-4 px-4 font-medium text-blue-400">{item.이름}</td>
                      <td className="py-4 px-4 text-gray-300 leading-relaxed font-light">{item.행동}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-auto pt-8 text-center text-gray-600 text-sm">
        © 2026 AI Student Record System. All rights reserved.
      </footer>
    </main>
  );
}
