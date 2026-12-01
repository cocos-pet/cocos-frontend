import { useCallback, useEffect, useState } from "react";

/**
 * AskCommunityBanner 노출 기준
 * - 검색어가 있고, 검색 결과가 한 화면을 넘을 만큼 있을 때
 *   (한 화면 안에 다 들어오면 배너 대신 목록 아래 물어보기 버튼이 노출됨)
 * - 해당 검색어로 상세 글에 한 번도 진입하지 않았을 때
 * - 화면 높이의 200%(두 화면) 이상 스크롤했을 때
 *   단, 그 전에 목록이 끝나면 목록 끝까지 스크롤했을 때
 * - 한 번 노출되면 해당 화면에서는 계속 노출 (닫기 버튼 없음)
 */
const ASK_BANNER_TRIGGER = {
  VIEWPORT_SCROLL_RATIO: 2,
  END_OF_LIST_TOLERANCE: 16,
};

const getStorageKey = (keyword: string) => `askCommunityBanner:${keyword}`;

const hasVisitedPost = (keyword: string) => {
  try {
    return sessionStorage.getItem(getStorageKey(keyword)) === "visited";
  } catch {
    return false;
  }
};

const getMaxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

export const useAskCommunityBanner = ({ keyword, hasResult }: { keyword: string; hasResult: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
    if (!keyword || !hasResult || hasVisitedPost(keyword)) return;

    const handleScroll = () => {
      const isDeepEnough = window.scrollY >= window.innerHeight * ASK_BANNER_TRIGGER.VIEWPORT_SCROLL_RATIO;
      const isEndOfList = window.scrollY >= getMaxScroll() - ASK_BANNER_TRIGGER.END_OF_LIST_TOLERANCE;
      if (isDeepEnough || isEndOfList) setIsOpen(true);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [keyword, hasResult]);

  // 상세 글에 진입하면 해당 검색어로는 배너를 다시 노출하지 않음 (탭 단위로 기억)
  const markPostVisited = useCallback(() => {
    try {
      sessionStorage.setItem(getStorageKey(keyword), "visited");
    } catch {
      // sessionStorage 접근 불가 시 무시
    }
  }, [keyword]);

  return { isOpen, markPostVisited };
};
