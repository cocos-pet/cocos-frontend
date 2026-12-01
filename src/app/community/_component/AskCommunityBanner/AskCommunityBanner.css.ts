import { style } from "@vanilla-extract/css";
import { font, semanticColor } from "@style/styles.css.ts";

export const container = style({
  position: "fixed",
  left: 0,
  right: 0,
  bottom: "calc(1.6rem + env(safe-area-inset-bottom, 0px))",
  margin: "0 auto",
  zIndex: 10,
  width: "33.5rem",
  maxWidth: "calc(100% - 4rem)",
});

export const banner = style({
  width: "100%",
  height: "6.4rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0.8rem 1.6rem",
  border: "none",
  borderRadius: "0.8rem",
  background: "rgba(61, 196, 245, 0.7)",
  boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.15)",
  backdropFilter: "blur(6px)",
  cursor: "pointer",
  textAlign: "left",
});

export const iconWrap = style({
  flexShrink: 0,
  width: "3.6rem",
  height: "3.6rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
});

export const icon = style({
  width: "auto",
  height: "3.6rem",
  objectFit: "contain",
});

export const textWrap = style({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "0 1.2rem",
});

export const title = style([
  font.body01,
  {
    color: semanticColor.text.inverse,
  },
]);

export const subTitle = style([
  font.label01,
  {
    color: semanticColor.text.inverse,
    fontWeight: 500,
    lineHeight: "130%",
  },
]);

export const arrow = style({
  flexShrink: 0,
  width: "2.4rem",
  height: "2.4rem",
});
