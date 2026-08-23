import React from 'react';
import { X, Heart, Eye, Sparkles, CheckCircle2 } from 'lucide-react';

interface TeacherGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStageId: number;
}

export const TeacherGuideModal: React.FC<TeacherGuideModalProps> = ({
  isOpen,
  onClose,
  currentStageId,
}) => {
  if (!isOpen) return null;

  const stageGuides = [
    {
      stage: '도입 (탐험 시작)',
      goal: '동화의 주인공 랑이와 까막이를 회상하고 동네 탐험에 대한 기대감 갖기',
      prompt: '“오늘 읽은 동화 속에서 고양이 랑이와 까마귀 까막이는 동네 어디를 다녔을까요? 우리 다 같이 탐험을 떠나볼까요?”',
    },
    {
      stage: 'Stage 1. 랑이를 찾아라!',
      goal: '골목과 화단 주변을 주의 깊게 관찰하고 고양이의 조심스러운 습성 이해하기',
      prompt: '“랑이는 살금살금 걷는 걸 좋아해요. 어디에 털과 꼬리가 살짝 보이나요? 손가락으로 콕 짚어볼까요?”',
    },
    {
      stage: 'Stage 2. 까막이를 찾아라!',
      goal: '높은 전깃줄이나 지붕, 나무를 올려다보며 까마귀의 행동 특성 탐색하기',
      prompt: '“까막이는 하늘을 슝 날아서 높은 곳에 앉아 동네를 내려다본대요. 높은 곳 어디에 까만 친구가 보이나요?”',
    },
    {
      stage: 'Stage 3. 랑이라면 어떻게 할까?',
      goal: '유아들의 빠른 움직임에 대한 고양이의 반응과 안전한 행동 선택하기',
      prompt: '“친구들이 신나게 달려오면 조그만 랑이는 어떤 기분일까요? 랑이는 어떻게 행동할지 골라볼까요?”',
    },
    {
      stage: 'Stage 4. 까막이라면 어디로 갈까?',
      goal: '주변을 넓게 관찰하기 좋아하는 새의 생태적 특성 유추하기',
      prompt: '“까막이가 동네를 한눈에 쏙 내려다보려면 화단, 나뭇가지, 놀이터 바닥 중 어디가 제일 좋을까요?”',
    },
    {
      stage: 'Stage 5. 동네에서 랑이를 만났어요!',
      goal: '길고양이나 동네 동물을 만났을 때 배려하고 존중하는 태도 기르기',
      prompt: '“진짜 놀이터에서 길고양이를 만나면 큰 소리로 쫓아가야 할까요, 아니면 조용히 지켜봐 주어야 할까요?”',
    },
  ];

  const currentGuide = stageGuides[currentStageId] || stageGuides[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FDFBF0] border-4 border-[#E2DCC8] rounded-[32px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          id="btn-close-guide-modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 bg-[#F7FAFC] border-2 border-[#CBD5E0] hover:bg-white text-[#4A4238] rounded-2xl transition-all cursor-pointer shadow-sm active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-full bg-[#FF9F1C] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="child-font text-3xl sm:text-4xl font-bold text-[#4A4238]">교사 발문 & 지도 팁</h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium">만 4세 누리과정 자연탐구 및 동물 배려 교육</p>
          </div>
        </div>

        {/* Stage Content Card */}
        <div className="bg-white/90 rounded-3xl p-5 sm:p-6 border-2 border-[#CBD5E0] shadow-sm space-y-4 mb-5">
          <div className="flex items-center justify-between border-b border-[#E2DCC8] pb-3">
            <span className="child-font text-2xl font-bold text-[#FF6321]">{currentGuide.stage}</span>
            <span className="text-xs bg-[#BEE3F8] text-[#2B6CB0] font-bold px-3 py-1 rounded-full border border-[#90CDF4]">현재 단계</span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#4A4238] flex items-center gap-1.5 mb-1.5">
              <Eye className="w-4 h-4 text-[#38A169]" />
              <span>활동 목표</span>
            </h4>
            <p className="text-sm text-[#4A4238] bg-[#F7FAFC] p-3 rounded-2xl border border-[#CBD5E0]/70">
              {currentGuide.goal}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#4A4238] flex items-center gap-1.5 mb-1.5">
              <Heart className="w-4 h-4 text-[#E53E3E]" />
              <span>추천 발문 멘트</span>
            </h4>
            <p className="child-font text-xl sm:text-2xl text-[#2D3748] bg-[#FEFCBF]/60 p-4 rounded-2xl border border-[#ECC94B] leading-relaxed">
              {currentGuide.prompt}
            </p>
          </div>
        </div>

        {/* Preschool Teaching Key Notes */}
        <div className="space-y-2 text-xs sm:text-sm text-[#4A4238] bg-white/60 p-4 rounded-2xl border-2 border-[#CBD5E0]">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38A169] shrink-0 mt-0.5" />
            <span>아이들이 함께 소리 내어 말하거나 손으로 화면을 가리키도록 유도해 주세요.</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38A169] shrink-0 mt-0.5" />
            <span>정답/오답 구분보다는 "랑이는 왜 그랬을까?"를 함께 생각해보는 과정이 중요합니다.</span>
          </div>
        </div>

        {/* Action button */}
        <div className="mt-6 text-center">
          <button
            id="btn-close-guide"
            onClick={onClose}
            className="bg-[#4FD1C5] border-b-4 border-[#38B2AC] text-white child-font text-2xl font-bold px-10 py-3 rounded-2xl shadow-md hover:brightness-105 transition-all active:translate-y-1 cursor-pointer"
          >
            확인하고 계속하기
          </button>
        </div>
      </div>
    </div>
  );
};
