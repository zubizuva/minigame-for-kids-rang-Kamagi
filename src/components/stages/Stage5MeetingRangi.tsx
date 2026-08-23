import React, { useState } from 'react';
import { RangiCharacter } from '../RangiCharacter';
import { FlowerBed, PlaygroundSet } from '../SceneryGraphics';
import { ArrowRight, CheckCircle2, Heart, Sparkles, HelpCircle, Footprints } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface Stage5Props {
  onNext: () => void;
}

export const Stage5MeetingRangi: React.FC<Stage5Props> = ({ onNext }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const handleSelect = (optionId: number) => {
    setSelectedOption(optionId);
    if (optionId === 2) {
      // Correct: 조금 떨어져서 바라본다
      setIsCorrect(true);
      setFeedbackMessage(null);
      soundManager.playMeow();
      setTimeout(() => {
        soundManager.playCorrect();
      }, 250);
      soundManager.speak("랑이가 놀라지 않도록 조금 떨어져서 바라봐요.");
    } else {
      // Option 1: 랑이를 쫓아간다
      setIsCorrect(false);
      soundManager.playHint();
      setFeedbackMessage("쫓아가면 조그만 랑이가 깜짝 놀라 도망칠 수 있어요! 랑이가 편안하게 있으려면 어떻게 할까요?");
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
      {/* Question Header Banner */}
      <div className="w-full bg-white/80 rounded-3xl p-4 sm:p-5 border-4 border-[#E2DCC8] shadow-sm mb-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#E53E3E] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="child-font text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A4238]">
              놀이터에서 랑이를 만났어요. 어떻게 하면 좋을까요?
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium mt-0.5">
              동네에서 만난 고양이를 배려하는 좋은 방법을 골라보아요!
            </p>
          </div>
        </div>

        {isCorrect ? (
          <div className="bg-[#E6FFFA] border-2 border-[#38B2AC] text-[#234E52] px-4 py-2 rounded-2xl child-font text-2xl font-bold flex items-center gap-2 shrink-0 animate-bounce">
            <CheckCircle2 className="w-6 h-6 text-[#319795]" />
            <span>정답이에요!</span>
          </div>
        ) : (
          <div className="bg-[#F7FAFC] border-2 border-[#CBD5E0] text-[#718096] px-4 py-2 rounded-2xl child-font text-xl font-bold shrink-0 flex items-center gap-1.5">
            <HelpCircle className="w-5 h-5 text-[#FF9F1C]" />
            <span>2가지 선택지 중 하나를 클릭하세요</span>
          </div>
        )}
      </div>

      {/* Visual Scene Canvas */}
      <div className="w-full bg-[#BEE3F8] rounded-[32px] border-4 border-[#4A4238] shadow-xl relative overflow-hidden h-[240px] sm:h-[280px] select-none p-4 flex items-end justify-between">
        {/* Playground background */}
        <div className="absolute bottom-4 left-6 z-5 opacity-70 pointer-events-none">
          <PlaygroundSet size={220} />
        </div>

        {/* Children on Left observing */}
        <div className="relative z-10 flex flex-col items-center ml-2 sm:ml-8">
          <div className="bg-white/95 text-[#4A4238] child-font text-lg px-3.5 py-1 rounded-full mb-1 shadow-sm border border-[#CBD5E0] flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 text-[#E53E3E] fill-[#E53E3E]" />
            <span>“안녕 랑이야! 조용히 지켜볼게~”</span>
          </div>
          {/* Standing Child figure */}
          <svg viewBox="0 0 100 130" className="w-24 h-28 drop-shadow-sm select-none" fill="none">
            <circle cx="50" cy="30" r="18" fill="#FDE68A" />
            <path d="M32 25 Q50 10 68 25 Z" fill="#78350F" />
            <circle cx="45" cy="30" r="2.5" fill="#1F2937" />
            <circle cx="55" cy="30" r="2.5" fill="#1F2937" />
            <path d="M46 38 Q50 42 54 38" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" fill="none" />
            <ellipse cx="40" cy="34" rx="3" ry="2" fill="#FDA4AF" />
            <ellipse cx="60" cy="34" rx="3" ry="2" fill="#FDA4AF" />
            {/* Body waving */}
            <path d="M35 48 L65 48 L70 85 L30 85 Z" fill="#4FD1C5" rx="4" />
            {/* Hand wave */}
            <path d="M65 52 L82 35" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
            {/* Legs */}
            <line x1="42" y1="85" x2="42" y2="115" stroke="#2D3748" strokeWidth="5" strokeLinecap="round" />
            <line x1="58" y1="85" x2="58" y2="115" stroke="#2D3748" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Distance Indicator Arrow / Line */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-12">
          <div className="bg-[#38A169] text-white child-font text-xl px-4 py-1 rounded-full shadow-sm flex items-center gap-1.5 animate-pulse border-2 border-white">
            <span>✨ 조금 떨어진 안전한 거리 ✨</span>
          </div>
          <div className="w-full border-t-2 border-dashed border-[#38A169] mt-2" />
        </div>

        {/* Rangi on Right feeling peaceful */}
        <div className="relative z-20 flex flex-col items-center mr-4 sm:mr-10">
          {isCorrect ? (
            <div className="flex flex-col items-center animate-in zoom-in-95 duration-500">
              <div className="bg-white px-4 py-1 rounded-full shadow-md border-2 border-[#E53E3E] mb-1 flex items-center gap-1 child-font text-xl font-bold text-[#E53E3E] animate-bounce">
                <Heart className="w-4 h-4 text-[#E53E3E] fill-[#E53E3E]" />
                <span>골골송~ 마음이 편안해요!</span>
              </div>
              <RangiCharacter pose="happy" size={150} />
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="bg-white/90 text-[#4A4238] child-font text-lg px-3 py-1 rounded-full mb-1 border border-[#CBD5E0]">
                쫑긋 쫑긋
              </div>
              <RangiCharacter pose="sitting" size={130} />
            </div>
          )}
        </div>

        {/* Flower Bed on Bottom */}
        <div className="absolute bottom-0 right-0 w-2/5 z-15 pointer-events-none">
          <FlowerBed />
        </div>
      </div>

      {/* Feedback bubble if wrong */}
      {feedbackMessage && !isCorrect && (
        <div className="w-full mt-3 bg-white/95 border-4 border-[#4A4238] text-[#4A4238] p-4 rounded-[32px] text-center child-font text-2xl shadow-md animate-in fade-in duration-200">
          🐾 {feedbackMessage}
        </div>
      )}

      {/* 2 Choice Cards with Geometric Balance styling */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4">
        {/* Choice 1: Chasing Rangi */}
        <button
          id="btn-stage5-choice-1"
          onClick={() => handleSelect(1)}
          className={`p-5 sm:p-6 rounded-[28px] border-4 text-left transition-all transform active:scale-95 cursor-pointer shadow-md flex items-center gap-4 ${
            selectedOption === 1 && !isCorrect
              ? 'bg-[#FFF5F5] border-[#E53E3E] ring-4 ring-[#FED7D7]'
              : 'bg-white hover:bg-[#F7FAFC] border-[#CBD5E0] hover:border-[#A0AEC0]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#FF9F1C] text-white flex items-center justify-center child-font text-2xl font-bold shrink-0 border-2 border-white shadow-sm">
            <Footprints className="w-6 h-6" />
          </div>
          <div>
            <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#4A4238] mb-0.5">
              1. 랑이를 쫓아간다.
            </h3>
            <p className="text-xs sm:text-sm text-[#718096] font-medium">
              큰 소리를 내며 랑이 뒤를 빠르게 따라가요.
            </p>
          </div>
        </button>

        {/* Choice 2: Watching gently from distance (Correct) */}
        <button
          id="btn-stage5-choice-2"
          onClick={() => handleSelect(2)}
          className={`p-5 sm:p-6 rounded-[28px] border-4 text-left transition-all transform active:scale-95 cursor-pointer shadow-md flex items-center gap-4 ${
            isCorrect
              ? 'bg-[#E6FFFA] border-[#319795] ring-4 ring-[#B2F5EA]'
              : 'bg-white hover:bg-[#F0FFF4] border-[#CBD5E0] hover:border-[#38A169]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#E53E3E] text-white flex items-center justify-center child-font text-2xl font-bold shrink-0 border-2 border-white shadow-sm">
            <Heart className="w-6 h-6 fill-white" />
          </div>
          <div>
            <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#234E52] mb-0.5 flex items-center gap-2">
              <span>2. 조금 떨어져서 바라본다.</span>
              {isCorrect && <CheckCircle2 className="w-6 h-6 text-[#319795] shrink-0" />}
            </h3>
            <p className="text-xs sm:text-sm text-[#2C7A7B] font-medium">
              랑이가 놀라지 않게 조용히 눈으로 바라봐 주어요.
            </p>
          </div>
        </button>
      </div>

      {/* Correct Result & Next Button */}
      {isCorrect && (
        <div className="w-full mt-5 bg-white/90 border-4 border-[#E2DCC8] rounded-[32px] p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 bg-[#E53E3E] text-white rounded-2xl flex items-center justify-center child-font text-3xl font-bold shrink-0 shadow-md border-2 border-white">
              💖
            </div>
            <div>
              <p className="child-font text-3xl sm:text-4xl font-bold text-[#4A4238]">
                “랑이가 놀라지 않도록 조금 떨어져서 바라봐요.”
              </p>
              <p className="text-xs sm:text-sm text-[#718096] font-medium mt-1">
                동네에 사는 작은 동물 친구들을 아끼고 지켜주는 멋진 탐험대원이 되었어요!
              </p>
            </div>
          </div>

          <button
            id="btn-stage5-next"
            onClick={() => {
              soundManager.playFanfare();
              onNext();
            }}
            className="w-full sm:w-auto bg-[#FF6321] text-white px-10 py-3.5 rounded-3xl child-font text-3xl font-bold border-b-8 border-[#C05621] hover:translate-y-1 hover:border-b-4 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg active:translate-y-2 shrink-0"
          >
            <span>탐험 완료 축하받기 ▶</span>
            <Sparkles className="w-7 h-7 text-[#FEFCBF]" />
          </button>
        </div>
      )}
    </div>
  );
};
