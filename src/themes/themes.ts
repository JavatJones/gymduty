// src/theme/themes.ts

export const lightTheme = {
  colors: {
    //layout
    background: "#f0f0f0",
    highlight: "#fff",
    shadow: "#8b0000",
    border: "#e1e1e1",
    primary: "#ff0000",
    secondary: "#FFD700",
    tertiary: "#8b0000",
    error: "#ff0000",

    // components

    //texts
    title: "#000",
    subtitle: "#1b1b1b",
    text: "#1c1c1c",
    subtext: "#3c3c3c",
    message: "#000",
  },

  spacing: {
    sm: 8,
    md: 16,
    lg: 24,
  },

  padding_layout: {
    mobile: 16,
    tablet: 24,
    web: 32,
  },
};

export const darkTheme: typeof lightTheme = {
  colors: {
    //layout
    background: "#000000",
    highlight: "#212121",
    shadow: "#333333",
    border: "#333333",
    primary: lightTheme.colors.primary,
    secondary: lightTheme.colors.secondary,
    tertiary: lightTheme.colors.tertiary,
    error: lightTheme.colors.error,

    // components

    //texts
    title: "#fff",
    subtitle: "#f8f8f8",
    text: "#f7f7f7",
    subtext: "#bebebeff",
    message: "#fff",
  },
  spacing: lightTheme.spacing, // same spacing of light theme
  padding_layout: lightTheme.padding_layout, //same padding of light theme
};
