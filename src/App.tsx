import { useState } from 'react'
import { InquiryForm } from './components/InquiryForm'
import { InquiryHistory } from './components/InquiryHistory'
import { LayoutGrid, ClipboardList, TrendingUp } from 'lucide-react'

type Tab = 'input' | 'history'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('input')

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-kb-yellow p-2 rounded-lg">
                <TrendingUp className="text-kb-grey w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-black text-kb-grey tracking-tight">KB금융그룹</h1>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Customer Intelligence System</p>
              </div>
            </div>
            
            <nav className="hidden sm:flex gap-1 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('input')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  activeTab === 'input'
                    ? 'bg-white text-kb-grey shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                문의 입력
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  activeTab === 'history'
                    ? 'bg-white text-kb-grey shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                문의 내역
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'input' ? (
          <div className="space-y-6">
            <div className="text-center space-y-2 mb-10">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                고객 문의 <span className="text-kb-yellow underline decoration-4 underline-offset-4">자동 분류</span> 시스템
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                AI가 고객의 문의를 분석하여 카테고리 분류, 긴급도 판별, 응대 스크립트까지 제안해 드립니다.
              </p>
            </div>
            <InquiryForm />
          </div>
        ) : (
          <InquiryHistory />
        )}
      </main>

      {/* Footer */}
      <footer className="py-10 text-center border-t border-gray-200 bg-white">
        <p className="text-gray-400 text-xs font-medium">
          © 2026 KB Financial Group. Powered by Gemini 3 Flash AI.
        </p>
      </footer>

      {/* Mobile Navigation */}
      <div className="sm:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-kb-grey text-white px-6 py-4 rounded-2xl shadow-2xl flex gap-8 z-50 items-center border border-white/10 backdrop-blur-md">
        <button 
          onClick={() => setActiveTab('input')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'input' ? 'text-kb-yellow' : 'text-gray-400'}`}
        >
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-bold">입력</span>
        </button>
        <div className="w-[1px] h-6 bg-white/20" />
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-kb-yellow' : 'text-gray-400'}`}
        >
          <ClipboardList className="w-6 h-6" />
          <span className="text-[10px] font-bold">내역</span>
        </button>
      </div>
    </div>
  )
}

export default App
