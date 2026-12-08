export const clerkAppearance = {
  variables: {
    colorPrimary: "#171a20",
    colorText: "#171a20",
    colorTextSecondary: "#5c5e62",
    colorBackground: "#ffffff",
    colorInputBackground: "#ffffff",
    colorInputText: "#171a20",
    borderRadius: "4px",
    fontFamily: "inherit",
  },
  elements: {
    cardBox: { boxShadow: "none", border: "1px solid #e2e3e3" },
    card: { boxShadow: "none" },
    headerTitle: { fontWeight: 500, fontSize: "28px" },
    formButtonPrimary: {
      backgroundColor: "#171a20",
      boxShadow: "none",
      fontSize: "13px",
      textTransform: "none",
      "&:hover": { backgroundColor: "#000" },
    },
    socialButtonsBlockButton: { border: "1px solid #d0d1d2", boxShadow: "none" },
    footerActionLink: { color: "#171a20", textDecoration: "underline" },
  },
} as const;