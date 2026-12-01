import Image from "next/image";
import { motion } from "framer-motion";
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
}

/**
 * 검색 결과 하단에 노출되는 '반려인들에게 직접 물어보기' 플로팅 배너
 * @param onClick 배너 클릭 시 동작
 */
const AskCommunityBanner = ({ onClick }: AskCommunityBannerProps) => {
  return (
    <motion.div
      className={container}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <button type="button" className={banner} onClick={onClick}>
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
