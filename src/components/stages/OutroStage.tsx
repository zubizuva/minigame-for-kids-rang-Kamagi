import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RangiCharacter } from '../RangiCharacter';
import { KkamakiCharacter } from '../KkamakiCharacter';
import { Award, RotateCcw, Heart, Sparkles, Footprints, Feather } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface OutroStageProps {
  onRestart: () => void;
}

export const OutroStage: React.FC<OutroStageProps> = ({ onRestart }) => {
  useEffect(() => {
    // Launch celebratory confetti for preschoolers!
    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FF6321', '#4FD1C5', '#FF9F1C', '#9ED468', '#4A4238'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 70,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 70,
          origin: { x: 1 },
        });
      }, 400);
    } catch {
      // safe ignore
    }
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center p-4 text-center">
      {/* Badge Trophy */}
      <div className="inline-flex items-center gap-2 bg-[#FF9F1C] text-white px-6 py-2 rounded-full child-font text-2xl shadow-lg border-2 border-white mb-3 animate-bounce">
        <Award className="w-6 h-6 text-white" />
        <span>동네 동물 지킴이 탐험대 임명장</span>
      </div>

      {/* Main Congratulations Header */}
      <h1 className="child-font text-4xl sm:text-5xl md:text-6xl font-bold text-[#4A4238] mb-2 tracking-tight">
        우리 반 친구들 모두 탐험 완료!
      </h1>
      <p className="child-font text-2xl sm:text-3xl text-[#718096] mb-6">
        랑이와 까막이의 마음을 잘 이해하는 최고의 탐험대원이 되었어요!
      </p>

      {/* Characters in celebratory pose in Geometric Card */}
      <div className="w-full bg-white/90 rounded-[32px] p-6 sm:p-8 border-4 border-[#E2DCC8] shadow-xl mb-8 flex flex-col items-center">
        <div className="flex items-center justify-center gap-8 sm:gap-16 mb-8">
          <div className="flex flex-col items-center">
            <div className="character-wiggle">
              <RangiCharacter pose="happy" size={150} />
            </div>
            <span className="child-font text-2xl font-bold text-[#C05621] mt-3 bg-[#FEEBC8] px-5 py-1 rounded-full border border-[#FBD38D]">
              고마워, 야옹~! 🐱
            </span>
          </div>
          <div className="flex flex-col items-center">
            <div className="floating">
              <KkamakiCharacter pose="flapping" size={150} />
            </div>
            <span className="child-font text-2xl font-bold text-[#2D3748] mt-3 bg-[#E2E8F0] px-5 py-1 rounded-full border border-[#CBD5E0]">
              최고야, 까악~! 🦅
            </span>
          </div>
        </div>

        {/* 3 Summary Takeaways for 4-year-olds */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left">
          <div className="bg-[#FDFBF0] rounded-3xl p-4 sm:p-5 border-2 border-[#CBD5E0] flex items-start gap-3 shadow-sm">
            <div className="p-2.5 bg-[#FF9F1C] text-white rounded-2xl shrink-0 mt-0.5 border-2 border-white shadow-sm">
              <Footprints className="w-5 h-5" />
            </div>
            <div>
              <h4 className="child-font text-2xl font-bold text-[#4A4238] mb-0.5">살금살금 랑이</h4>
              <p className="text-xs sm:text-sm text-[#718096] font-medium leading-relaxed">
                작고 조심스러운 고양이는 화단과 골목을 조용히 다녀요.
              </p>
            </div>
          </div>

          <div className="bg-[#FDFBF0] rounded-3xl p-4 sm:p-5 border-2 border-[#CBD5E0] flex items-start gap-3 shadow-sm">
            <div className="p-2.5 bg-[#4A5568] text-white rounded-2xl shrink-0 mt-0.5 border-2 border-white shadow-sm">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <h4 className="child-font text-2xl font-bold text-[#4A4238] mb-0.5">높은 곳 까막이</h4>
              <p className="text-xs sm:text-sm text-[#718096] font-medium leading-relaxed">
                까마귀는 전깃줄과 나뭇가지 위에서 동네를 잘 살펴봐요.
              </p>
            </div>
          </div>

          <div className="bg-[#FDFBF0] rounded-3xl p-4 sm:p-5 border-2 border-[#CBD5E0] flex items-start gap-3 shadow-sm">
            <div className="p-2.5 bg-[#E53E3E] text-white rounded-2xl shrink-0 mt-0.5 border-2 border-white shadow-sm">
              <Heart className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h4 className="child-font text-2xl font-bold text-[#4A4238] mb-0.5">따뜻한 마음</h4>
              <p className="text-xs sm:text-sm text-[#718096] font-medium leading-relaxed">
                동네 동물을 만나면 쫓아가지 않고 조금 떨어져서 지켜봐요.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Restart Button */}
      <button
        id="btn-outro-restart"
        onClick={() => {
          soundManager.playPop();
          onRestart();
        }}
        className="bg-[#FF6321] text-white px-12 py-4 rounded-3xl child-font text-3xl sm:text-4xl font-bold border-b-8 border-[#C05621] hover:translate-y-1 hover:border-b-4 transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl active:translate-y-2"
      >
        <RotateCcw className="w-8 h-8 text-white" />
        <span>처음부터 다시 하기 ▶</span>
      </button>
    </div>
  );
};
