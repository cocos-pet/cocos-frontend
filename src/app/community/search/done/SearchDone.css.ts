import { style } from "@vanilla-extract/css";
import { color, font } from "@style/styles.css.ts";

export const styles = {
  container: style({
    display: "flex",
    flexDirection: "column",
    minHeight: ["100vh", "100dvh"],
  }),
  icon: style({
    width: "2.4rem",
  }),
  searchHeader: style({
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    padding: "1.6rem 2rem",
    borderBottom: `0.1rem solid ${color.gray.gray200}`,
  }),
  searchContent: style({
    flex: 1,
    padding: "1.6rem 2rem 0 2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  }),
  searchWrap: style({
    marginTop: "1.6rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.6rem",
  }),
  // 하단 배너(6.4rem + 하단 여백 1.6rem)에 마지막 게시글이 가려지지 않도록 여백 확보
  searchWrapWithAskBanner: style({
    marginTop: "1.6rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.6rem",
    paddingBottom: "10.4rem",
  }),
  filterwrap: style({}),

  noSearchData: style({
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    // 헤더+필터 높이(약 12rem)만큼 아래 여백을 줘서 콘텐츠가 화면 정중앙에 오도록 함
    paddingBottom: "12rem",
  }),

  noSearchResultImage: style({
    width: "26.3rem",
    height: "15.5rem",
    objectFit: "cover",
  }),

  noSearchText: style([
    font.heading03,
    {
      marginTop: "1.7rem",
      color: color.gray.gray700,
      width: "25.3rem",
      textAlign: "center",
    },
  ]),

  // 마지막 검색 결과 32px 아래, 가로 가운데 정렬
  shortListAskButtonWrap: style({
    width: "100%",
    display: "flex",
    justifyContent: "center",
    marginTop: "3.2rem",
    paddingBottom: "calc(1.6rem + env(safe-area-inset-bottom, 0px))",
  }),

  noSearchButton: style({
    marginTop: "2.2rem",
  }),
};
