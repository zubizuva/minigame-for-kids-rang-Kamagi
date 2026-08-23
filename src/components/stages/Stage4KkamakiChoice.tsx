import React, { useState } from 'react';
import { KkamakiCharacter } from '../KkamakiCharacter';
import { NeighborhoodTree, FlowerBed, PlaygroundSet } from '../SceneryGraphics';
import { ArrowRight, CheckCircle2, Trees, Flower2, CircleDashed, Sparkles, HelpCircle } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface Stage4Props {
  onNext: () => void;
}

export const Stage4KkamakiChoice: React.FC<Stage4Props> = ({ onNext }) => {
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const handleSelect = (spotKey: 'flowerbed' | 'branch' | 'ground') => {
    setSelectedSpot(spotKey);
    if (spotKey === 'branch') {
      setIsCorrect(true);
      setFeedbackMessage(null);
      soundManager.playCrow();
      setTimeout(() => {
        soundManager.playCorrect();
      }, 300);
      soundManager.speak("맞았어요! 까막이는 높은 곳에서 주변을 살펴봐요.");
    } else if (spotKey === 'flowerbed') {
      setIsCorrect(false);
      soundManager.playHint();
      setFeedbackMessage("화단은 땅에 있어서 동네 전체를 멀리 내려다보기 어려워요. 더 높은 곳은 어디일까요?");
    } else {
      setIsCorrect(false);
      soundManager.playHint();
      setFeedbackMessage("놀이터 바닥에서는 친구들의 발만 보여요! 하늘과 가까운 높은 곳을 골라볼까요?");
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
      {/* Question Header Card */}
      <div className="w-full bg-white/80 rounded-3xl p-4 sm:p-5 border-4 border-[#E2DCC8] shadow-sm mb-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#4A5568] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <Trees className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="child-font text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A4238]">
              까막이가 동네를 잘 살펴보고 싶어요. 어디로 가면 좋을까요?
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium mt-0.5">
              3가지 장소 중 가장 알맞은 곳을 클릭해 보세요!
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
            <HelpCircle className="w-5 h-5 text-[#4A5568]" />
            <span>장소 카드를 선택하세요</span>
          </div>
        )}
      </div>

      {/* Interactive Visual Scene Canvas */}
      <div className="w-full bg-[#BEE3F8] rounded-[32px] border-4 border-[#4A4238] shadow-xl relative overflow-hidden h-[260px] sm:h-[300px] select-none p-4">
        {/* Soft Clouds */}
        <div className="absolute top-4 left-10 w-28 h-8 bg-white/70 rounded-full blur-xs pointer-events-none" />
        <div className="absolute top-8 right-20 w-36 h-10 bg-white/70 rounded-full blur-xs pointer-events-none" />

        {/* Tree on Left with Branch */}
        <div className="absolute bottom-0 left-6 sm:left-14 z-10 pointer-events-none">
          <NeighborhoodTree size={280} />
        </div>

        {/* Playground elements in background */}
        <div className="absolute bottom-2 right-12 sm:right-28 z-5 opacity-80 pointer-events-none">
          <PlaygroundSet size={240} />
        </div>

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#9ED468] border-t-8 border-[#86B952] z-0" />
        <div className="absolute bottom-0 right-4 w-1/3 z-15 pointer-events-none">
          <FlowerBed />
        </div>

        {/* Kkamaki Action State */}
        {isCorrect ? (
          /* Flapping on high tree branch */
          <div className="absolute top-8 sm:top-10 left-32 sm:left-44 z-30 flex flex-col items-center animate-in zoom-in-75 duration-500">
            <div className="bg-[#2D3748] text-white child-font text-xl px-4 py-1 rounded-full shadow-lg border-2 border-white mb-1 flex items-center gap-1 animate-bounce">
              <Sparkles className="w-4 h-4 text-[#ECC94B]" />
              <span>나뭇가지에 쏙! 동네가 다 보여요!</span>
            </div>
            <KkamakiCharacter pose="flapping" size={140} />
          </div>
        ) : (
          /* Flying/Thinking in sky */
          <div className="absolute top-12 right-24 sm:right-40 z-20 flex flex-col items-center">
            <div className="bg-white/95 text-[#4A4238] child-font text-xl px-4 py-1 rounded-full shadow-md border border-[#CBD5E0] mb-1">
              어디가 제일 잘 보일까?
            </div>
            <KkamakiCharacter pose="flying" size={110} />
          </div>
        )}
      </div>

      {/* Feedback notice if wrong */}
      {feedbackMessage && !isCorrect && (
        <div className="w-full mt-3 bg-white/95 border-4 border-[#4A4238] text-[#4A4238] p-4 rounded-[32px] text-center child-font text-2xl shadow-md animate-in fade-in duration-200">
          🐦 {feedbackMessage}
        </div>
      )}

      {/* 3 Choice Cards with Geometric Balance styling */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 mt-4">
        {/* Choice 1: Flowerbed */}
        <button
          id="btn-stage4-choice-flowerbed"
          onClick={() => handleSelect('flowerbed')}
          className={`p-4 sm:p-5 rounded-[28px] border-4 text-center transition-all transform active:scale-95 cursor-pointer shadow-md flex flex-col items-center justify-center ${
            selectedSpot === 'flowerbed' && !isCorrect
              ? 'bg-[#FFF5F5] border-[#E53E3E] ring-4 ring-[#FED7D7]'
              : 'bg-white hover:bg-[#F7FAFC] border-[#CBD5E0] hover:border-[#A0AEC0]'
          }`}
        >
          <div className="w-12 h-12 bg-[#FED7D7] text-[#C53030] rounded-2xl flex items-center justify-center mb-2 border-2 border-white shadow-sm">
            <Flower2 className="w-6 h-6" />
          </div>
          <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#4A4238] mb-0.5">
            1. 화단
          </h3>
          <p className="text-xs sm:text-sm text-[#718096]">
            땅 위 알록달록 꽃들 사이
          </p>
        </button>

        {/* Choice 2: Tree Branch (Correct) */}
        <button
          id="btn-stage4-choice-branch"
          onClick={() => handleSelect('branch')}
          className={`p-4 sm:p-5 rounded-[28px] border-4 text-center transition-all transform active:scale-95 cursor-pointer shadow-md flex flex-col items-center justify-center ${
            isCorrect
              ? 'bg-[#E6FFFA] border-[#319795] ring-4 ring-[#B2F5EA]'
              : 'bg-white hover:bg-[#F0FFF4] border-[#CBD5E0] hover:border-[#38A169]'
          }`}
        >
          <div className="w-12 h-12 bg-[#C6F6D5] text-[#276749] rounded-2xl flex items-center justify-center mb-2 border-2 border-white shadow-sm">
            <Trees className="w-6 h-6" />
          </div>
          <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#234E52] mb-0.5 flex items-center gap-1.5">
            <span>2. 나뭇가지</span>
            {isCorrect && <CheckCircle2 className="w-5 h-5 text-[#319795]" />}
          </h3>
          <p className="text-xs sm:text-sm text-[#2C7A7B] font-medium">
            동네가 한눈에 보이는 높은 곳
          </p>
        </button>

        {/* Choice 3: Playground Ground */}
        <button
          id="btn-stage4-choice-ground"
          onClick={() => handleSelect('ground')}
          className={`p-4 sm:p-5 rounded-[28px] border-4 text-center transition-all transform active:scale-95 cursor-pointer shadow-md flex flex-col items-center justify-center ${
            selectedSpot === 'ground' && !isCorrect
              ? 'bg-[#FFF5F5] border-[#E53E3E] ring-4 ring-[#FED7D7]'
              : 'bg-white hover:bg-[#F7FAFC] border-[#CBD5E0] hover:border-[#A0AEC0]'
          }`}
        >
          <div className="w-12 h-12 bg-[#FEEBC8] text-[#C05621] rounded-2xl flex items-center justify-center mb-2 border-2 border-white shadow-sm">
            <CircleDashed className="w-6 h-6" />
          </div>
          <h3 className="child-font text-2xl sm:text-3xl font-bold text-[#4A4238] mb-0.5">
            3. 놀이터 바닥
          </h3>
          <p className="text-xs sm:text-sm text-[#718096]">
            친구들이 뛰어다니는 모래 바닥
          </p>
        </button>
      </div>

      {/* Correct Result Message & Next Button */}
      {isCorrect && (
        <div className="w-full mt-5 bg-white/90 border-4 border-[#E2DCC8] rounded-[32px] p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 bg-[#4A5568] text-white rounded-2xl flex items-center justify-center child-font text-3xl font-bold shrink-0 shadow-md border-2 border-white">
              🌳
            </div>
            <div>
              <p className="child-font text-3xl sm:text-4xl font-bold text-[#4A4238]">
                “까막이는 높은 곳에서 주변을 살펴봐요.”
              </p>
              <p className="text-xs sm:text-sm text-[#718096] font-medium mt-1">
                까막이는 높은 나뭇가지나 전깃줄에 앉아 동네를 빙글 돌며 친구들을 관찰해요.
              </p>
            </div>
          </div>

          <button
            id="btn-stage4-next"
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
