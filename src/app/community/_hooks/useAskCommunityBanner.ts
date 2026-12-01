import { useCallback, useEffect, useState } from "react";

/**
 * AskCommunityBanner 노출 기준
 * - 검색어가 있고 검색 결과가 1개 이상일 때
 * - 해당 검색어로 상세 글에 진입한 적이 없고, 배너를 아래로 밀어 닫은 적이 없을 때
 * - 결과가 한 화면을 넘을 때: 화면 높이의 200%(두 화면) 이상 스크롤했을 때
 *   단, 그 전에 목록이 끝나면 목록 끝까지 스크롤했을 때
 * - 결과가 한 화면 안에 다 들어올 때: 목록 끝이 이미 보이므로 1초 뒤 노출
 * - 한 번 노출되면 계속 노출되고, 아래로 밀어(slide down) 닫을 수 있음
 */
const ASK_BANNER_TRIGGER = {
  VIEWPORT_SCROLL_RATIO: 2,
  END_OF_LIST_TOLERANCE: 16,
  SHORT_LIST_DELAY_MS: 1000,
};

const getStorageKey = (keyword: string) => `askCommunityBanner:${keyword}`;

type AskBannerHistory = "visited" | "dismissed";

const hasHistory = (keyword: string) => {
  try {
    return sessionStorage.getItem(getStorageKey(keyword)) !== null;
  } catch {
    return false;
  }
};

const saveHistory = (keyword: string, history: AskBannerHistory) => {
  try {
    sessionStorage.setItem(getStorageKey(keyword), history);
  } catch {
    // sessionStorage 접근 불가 시 무시
  }
};

const getMaxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

interface UseAskCommunityBannerParams {
  keyword: string;
  hasResult: boolean;
  isShortList: boolean;
}

export const useAskCommunityBanner = ({ keyword, hasResult, isShortList }: UseAskCommunityBannerParams) => {
  const [isOpen, setIsOpen] = useState(false);

  // 검색어나 결과가 바뀌면 다시 노출 조건을 확인
  useEffect(() => {
    setIsOpen(false);
  }, [keyword, hasResult]);

  useEffect(() => {
    if (isOpen || !keyword || !hasResult || hasHistory(keyword)) return;

    if (isShortList) {
      const timer = setTimeout(() => setIsOpen(true), ASK_BANNER_TRIGGER.SHORT_LIST_DELAY_MS);
      return () => clearTimeout(timer);
    }

    const handleScroll = () => {
      const isDeepEnough = window.scrollY >= window.innerHeight * ASK_BANNER_TRIGGER.VIEWPORT_SCROLL_RATIO;
      const isEndOfList = window.scrollY >= getMaxScroll() - ASK_BANNER_TRIGGER.END_OF_LIST_TOLERANCE;
      if (isDeepEnough || isEndOfList) setIsOpen(true);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen, keyword, hasResult, isShortList]);

  // 상세 글에 진입하거나 배너를 닫으면 해당 검색어로는 배너를 다시 노출하지 않음 (탭 단위로 기억)
  const markPostVisited = useCallback(() => {
    saveHistory(keyword, "visited");
  }, [keyword]);

  const dismiss = useCallback(() => {
    saveHistory(keyword, "dismissed");
    setIsOpen(false);
  }, [keyword]);

  return { isOpen, markPostVisited, dismiss };
};
