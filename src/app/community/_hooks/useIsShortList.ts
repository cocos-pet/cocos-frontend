import { RefObject, useEffect, useState } from "react";

/**
 * 검색 결과 목록이 스크롤 없이 한 화면 안에 모두 들어오는지 여부
 * - 목록 끝이 화면 높이 안에 있으면 true
 * - 게시글 이미지 로딩 등으로 높이가 바뀌면 다시 계산
 */
export const useIsShortList = (listRef: RefObject<HTMLElement | null>, enabled: boolean) => {
  const [isShortList, setIsShortList] = useState(false);

  useEffect(() => {
    const listElement = listRef.current;
    if (!enabled || !listElement) {
      setIsShortList(false);
      return;
    }

    const measure = () => {
      const listBottom = listElement.getBoundingClientRect().bottom + window.scrollY;
      setIsShortList(listBottom <= window.innerHeight);
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(listElement);
    window.addEventListener("resize", measure);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [listRef, enabled]);

  return isShortList;
};
