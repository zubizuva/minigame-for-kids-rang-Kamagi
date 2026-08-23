import React from 'react';
import { Volume2, VolumeX, RotateCcw, HelpCircle, Sparkles, BookOpen } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface StageHeaderProps {
  stageNumber: string;
  stageTitle: string;
  stageSubtitle: string;
  teacherPrompt?: string;
  onRestart: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onReadNarration?: () => void;
}

export const StageHeader: React.FC<StageHeaderProps> = ({
  stageNumber,
  stageTitle,
  stageSubtitle,
  teacherPrompt,
  onRestart,
  soundEnabled,
  onToggleSound,
  onOpenGuide,
  onReadNarration,
}) => {
  // Extract number from "Stage 1", etc.
  const stageNumOnly = stageNumber.replace(/[^0-9]/g, '') || '1';

  return (
    <header className="w-full bg-[#FDFBF0]/95 backdrop-blur-sm border-b-4 border-[#E2DCC8] px-4 py-3 sm:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Stage Title & Subtitle with Geometric Balance Badge */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FF9F1C] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <span className="text-white font-bold text-xl sm:text-2xl child-font">{stageNumOnly}</span>
          </div>
          <div>
            <h1 className="child-font text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#4A4238] flex items-center gap-2">
              {stageTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[#718096] font-medium">
              {stageSubtitle}
            </p>
          </div>
        </div>

        {/* Right: Controls for Teacher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Read narration button */}
          {onReadNarration && (
            <button
              id="btn-read-narration"
              onClick={() => {
                soundManager.playPop();
                onReadNarration();
              }}
              title="음성으로 질문 들려주기"
              className="flex items-center gap-1.5 bg-[#F7FAFC] border-2 border-[#CBD5E0] px-3.5 py-1.5 rounded-2xl child-font text-lg hover:bg-white text-[#4A4238] transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#FF9F1C]" />
              <span className="hidden sm:inline">질문 읽기</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={() => {
              onToggleSound();
              soundManager.playPop();
            }}
            title={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            className="px-3 py-1.5 bg-[#F7FAFC] border-2 border-[#CBD5E0] hover:bg-white text-[#4A4238] rounded-2xl child-font text-lg transition-all flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-[#FF9F1C]" />
                <span className="hidden md:inline">소리 켜짐</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-stone-400" />
                <span className="hidden md:inline text-stone-500">소리 꺼짐</span>
              </>
            )}
          </button>

          {/* Teacher Guide Prompt modal button */}
          <button
            id="btn-teacher-guide"
            onClick={() => {
              soundManager.playPop();
              onOpenGuide();
            }}
            title="교사 발문 가이드"
            className="bg-[#4FD1C5] border-b-4 border-[#38B2AC] text-white px-4 py-1.5 rounded-2xl child-font text-xl hover:brightness-105 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer active:translate-y-0.5"
          >
            <HelpCircle className="w-5 h-5 text-white" />
            <span>도움말</span>
          </button>

          {/* Restart button */}
          <button
            id="btn-restart-game"
            onClick={() => {
              soundManager.playPop();
              onRestart();
            }}
            title="처음부터 다시하기"
            className="px-3.5 py-1.5 bg-[#F7FAFC] border-2 border-[#CBD5E0] hover:bg-white text-[#4A4238] rounded-2xl child-font text-lg transition-all flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
          >
            <RotateCcw className="w-4 h-4 text-[#718096]" />
            <span className="hidden sm:inline">처음부터</span>
          </button>
        </div>
      </div>

      {/* Teacher Guide Quick Banner */}
      {teacherPrompt && (
        <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-[#E2DCC8] flex items-center gap-2 text-xs sm:text-sm text-[#4A4238] bg-white/70 px-3.5 py-1.5 rounded-xl border border-[#CBD5E0]/60">
          <span className="font-bold text-[#FF6321] shrink-0">💡 발문 팁:</span>
          <span className="italic truncate">{teacherPrompt}</span>
        </div>
      )}
    </header>
  );
};
