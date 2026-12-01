import { useRef } from "react";
import Image from "next/image";
import { motion, PanInfo } from "framer-motion";
import { IcChevronRight } from "@asset/svg";
import askQuestion from "@asset/image/askQuestion.png";
import {
  arrow,
  banner,
  container,
  icon,
  iconWrap,
  subTitle,
  textWrap,
  title,
} from "@app/community/_component/AskCommunityBanner/AskCommunityBanner.css.ts";

interface AskCommunityBannerProps {
  onClick: () => void;
  onDismiss: () => void;
}

// 이만큼 아래로 끌어내리거나, 짧게라도(최소 8px) 이 속도(px/s) 이상으로 튕기면 배너를 닫음
const DISMISS_OFFSET_PX = 32;
const FLICK_MIN_OFFSET_PX = 8;
const FLICK_VELOCITY = 400;

/**
 * 검색 결과 하단에 노출되는 '반려인들에게 직접 물어보기' 플로팅 배너
 * - 아래로 밀면(slide down) 닫힘
 * @param onClick 배너 클릭 시 동작
 * @param onDismiss 배너를 아래로 밀어 닫았을 때 동작
 */
const AskCommunityBanner = ({ onClick, onDismiss }: AskCommunityBannerProps) => {
  const isDraggingRef = useRef(false);
  const dragStartTimeRef = useRef(0);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const elapsedSec = Math.max((performance.now() - dragStartTimeRef.current) / 1000, 0.001);
    const flickVelocity = Math.max(info.velocity.y, info.offset.y / elapsedSec);
    const isFlick = info.offset.y > FLICK_MIN_OFFSET_PX && flickVelocity > FLICK_VELOCITY;
    if (info.offset.y > DISMISS_OFFSET_PX || isFlick) {
      onDismiss();
    }
    // 드래그 직후 발생하는 클릭은 무시
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 0);
  };

  const handleClick = () => {
    if (isDraggingRef.current) return;
    onClick();
  };

  return (
    <motion.div
      className={container}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 96 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.8 }}
      onDragStart={() => {
        isDraggingRef.current = true;
        dragStartTimeRef.current = performance.now();
      }}
      onDragEnd={handleDragEnd}
    >
      <button type="button" className={banner} onClick={handleClick}>
        <span className={iconWrap}>
          <Image src={askQuestion} alt="" className={icon} />
        </span>
        <span className={textWrap}>
          <span className={title}>원하는 검색 결과가 없나요?</span>
          <span className={subTitle}>반려인들에게 직접 물어보기</span>
        </span>
        <IcChevronRight className={arrow} stroke="#fff" />
      </button>
    </motion.div>
  );
};

export default AskCommunityBanner;
