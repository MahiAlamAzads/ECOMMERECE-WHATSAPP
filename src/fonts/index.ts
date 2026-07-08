import localFont from "next/font/local";

export const ulagadiSans = localFont({
  src: [
    {
      path: "./ulagadi-sans/UlagadiSansThin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansThinItalic.ttf",
      weight: "100",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansExtraLightItalic.ttf",
      weight: "200",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansLight.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansLightItalic.ttf",
      weight: "300",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansRegular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansItalic.ttf",
      weight: "400",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansMedium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansMediumItalic.ttf",
      weight: "500",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansSemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansSemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansBold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansBoldItalic.ttf",
      weight: "700",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansExtraBoldItalic.ttf",
      weight: "800",
      style: "italic",
    },

    {
      path: "./ulagadi-sans/UlagadiSansBlack.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./ulagadi-sans/UlagadiSansBlackItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-ulagadi",
  display: "swap",
});

export const openSans = localFont({
  src: [
    {
      path: "./Open_Sans/static/OpenSans_Condensed-Light.ttf",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-open-sans",
  display: "swap",
});
