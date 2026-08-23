import React, { useState } from 'react';
import { RangiCharacter } from '../RangiCharacter';
import { HappyKidsGroup, FlowerBed, BrickWall } from '../SceneryGraphics';
import { ArrowRight, CheckCircle2, Sparkles, HelpCircle, ShieldCheck } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface Stage3Props {
  onNext: () => void;
}

export const Stage3RangiChoice: React.FC<Stage3Props> = ({ onNext }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const handleSelect = (optionId: number) => {
    setSelectedOption(optionId);
    if (optionId === 2) {
      // Correct: 조금 떨어진 곳으로 살금살금 이동한다
      setIsCorrect(true);
      setFeedbackMessage(null);
      soundManager.playMeow();
      setTimeout(() => {
        soundManager.playCorrect();
      }, 250);
      soundManager.speak("맞았어요! 랑이는 조심성이 많아서 안전한 곳으로 살금살금 이동해요.");
    } else {
      // Option 1: 아이들 한가운데로 달려간다
      setIsCorrect(false);
      soundManager.playHint();
      setFeedbackMessage("뛰어오는 친구들 사이로 달려가면 깜짝 놀랄 수 있어요! 랑이는 조심스럽게 어디로 갈까요?");
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
      {/* Question Header Card */}
      <div className="w-full bg-white/80 rounded-3xl p-4 sm:p-5 border-4 border-[#E2DCC8] shadow-sm mb-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#FF9F1C] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="child-font text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A4238]">
              아이들이 놀이터에서 뛰어오고 있어요. 랑이는 어떻게 할까요?
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium mt-0.5">
              아이들과 함께 그림을 보고 정답을 골라보아요!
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

      {/* Animation & Visual Scene Display */}
      <div className="w-full bg-[#BEE3F8] rounded-[32px] border-4 border-[#4A4238] shadow-xl relative overflow-hidden h-[240px] sm:h-[280px] select-none p-4 flex items-end justify-between">
        {/* Wall & Scenery */}
        <div className="absolute top-0 left-0 right-0 h-28 opacity-40">
          <BrickWall className="h-full" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#9ED468] border-t-8 border-[#86B952]" />

        {/* Kids Running on Left */}
        <div className="relative z-10 flex flex-col items-center">
          <span className="bg-[#3182CE] text-white child-font text-xl px-4 py-1 rounded-full mb-1 shadow-sm border-2 border-white">
            와아~! 달리기!
          </span>
          <HappyKidsGroup size={240} />
        </div>

        {/* Rangi Dynamic Pose on Right */}
        <div className="relative z-20 flex flex-col items-center mr-4 sm:mr-12">
          {isCorrect ? (
            <div className="flex flex-col items-center animate-in slide-in-from-left duration-700">
              <div className="bg-white px-4 py-1 rounded-full shadow-md border-2 border-[#4A4238] mb-1 flex items-center gap-1 child-font text-xl font-bold text-[#4A4238] animate-pulse">
                <Sparkles className="w-4 h-4 text-[#FF9F1C]" />
                <span>살금살금 안전한 곳으로!</span>
              </div>
              <RangiCharacter pose="sneaking" size={170} />
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="bg-white/90 text-[#4A4238] child-font text-lg px-3.5 py-1 rounded-full mb-1 border border-[#CBD5E0]">
                어떡하지?
              </div>
              <RangiCharacter pose="sitting" size={130} />
            </div>
          )}
        </div>

        {/* Flower Bed safe spot */}
        <div className="absolute bottom-0 right-0 w-1/3 z-15 pointer-events-none">
          <FlowerBed />
        </div>
      </div>

      {/* Gentle feedback bubble if wrong option selected */}
      {feedbackMessage && !isCorrect && (
        <div className="w-full mt-3 bg-white/95 border-4 border-[#4A4238] text-[#4A4238] p-4 rounded-[32px] text-center child-font text-2xl shadow-md animate-in fade-in duration-200">
          🐾 {feedbackMessage}
        </div>
      )}

      {/* 2 Choice Cards with Geometric Balance styling */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4">
        {/* Option 1 */}
        <button
          id="btn-stage3-option-1"
          onClick={() => handleSelect(1)}
          className={`p-5 sm:p-6 rounded-[28px] border-4 text-left transition-all transform active:scale-95 cursor-pointer shadow-md flex items-center gap-4 ${
            selectedOption === 1 && !isCorrect
              ? 'bg-[#FFF5F5] border-[#E53E3E] ring-4 ring-[#FED7D7]'
              : 'bg-white hover:bg-[#F7FAFC] border-[#CBD5E0] hover:border-[#A0AEC0]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#FF9F1C] text-white flex items-center justify-center child-font text-2xl font-bold shrink-0 border-2 border-white shadow-sm">
            1
          </div>
          <div>
            <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#4A4238] mb-0.5">
              아이들 한가운데로 달려간다.
            </h3>
            <p className="text-xs sm:text-sm text-[#718096] font-medium">
              신나게 뛰는 친구들 속으로 쌩 달려갈까요?
            </p>
          </div>
        </button>

        {/* Option 2 (Correct) */}
        <button
          id="btn-stage3-option-2"
          onClick={() => handleSelect(2)}
          className={`p-5 sm:p-6 rounded-[28px] border-4 text-left transition-all transform active:scale-95 cursor-pointer shadow-md flex items-center gap-4 ${
            isCorrect
              ? 'bg-[#E6FFFA] border-[#319795] ring-4 ring-[#B2F5EA]'
              : 'bg-white hover:bg-[#F0FFF4] border-[#CBD5E0] hover:border-[#38A169]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#38A169] text-white flex items-center justify-center child-font text-2xl font-bold shrink-0 border-2 border-white shadow-sm">
            2
          </div>
          <div>
            <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#234E52] mb-0.5 flex items-center gap-2">
              <span>조금 떨어진 곳으로 살금살금 이동한다.</span>
              {isCorrect && <CheckCircle2 className="w-6 h-6 text-[#319795] shrink-0" />}
            </h3>
            <p className="text-xs sm:text-sm text-[#2C7A7B] font-medium">
              놀라지 않게 화단 옆 안전한 곳으로 살금살금 걸어가요.
            </p>
          </div>
        </button>
      </div>

      {/* Correct Result Message & Next Button */}
      {isCorrect && (
        <div className="w-full mt-5 bg-white/90 border-4 border-[#E2DCC8] rounded-[32px] p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 bg-[#38A169] text-white rounded-2xl flex items-center justify-center child-font text-3xl font-bold shrink-0 shadow-md border-2 border-white">
              🐱
            </div>
            <div>
              <p className="child-font text-3xl sm:text-4xl font-bold text-[#4A4238]">
                “맞았어요! 랑이는 조심성이 많아서 안전한 곳으로 살금살금 이동해요.”
              </p>
              <p className="text-xs sm:text-sm text-[#718096] font-medium mt-1">
                작은 동물들은 갑자기 큰 소리가 나거나 사람이 달려오면 깜짝 놀라요.
              </p>
            </div>
          </div>

          <button
            id="btn-stage3-next"
            onClick={() => {
              soundManager.playPop();
              onNext();
            }}
            className="w-full sm:w-auto bg-[#FF6321] text-white px-10 py-3.5 rounded-3xl child-font text-3xl font-bold border-b-8 border-[#C05621] hover:translate-y-1 hover:border-b-4 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg active:translate-y-2 shrink-0"
          >
            <span>다음 단계 ▶</span>
            <ArrowRight className="w-7 h-7" />
          </button>
        </div>
      )}
    </div>
  );
};
