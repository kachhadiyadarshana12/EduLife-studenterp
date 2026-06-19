/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "inverse-surface": "#263143",
        "secondary": "#505f76",
        "inverse-on-surface": "#ecf1ff",
        "on-secondary-fixed": "#0b1c30",
        "error-container": "#ffdad6",
        "surface-dim": "#cfdaf2",
        "secondary-fixed-dim": "#b7c8e1",
        "surface-container-low": "#f0f3ff",
        "surface-container-highest": "#d8e3fb",
        "on-tertiary-fixed": "#191c1e",
        "on-tertiary": "#ffffff",
        "surface": "#f9f9ff",
        "on-error": "#ffffff",
        "primary": "#004349",
        "on-secondary": "#ffffff",
        "on-tertiary-fixed-variant": "#444749",
        "inverse-primary": "#8fd1d9",
        "tertiary": "#393d3f",
        "surface-container": "#e7eeff",
        "outline": "#6f797a",
        "surface-bright": "#f9f9ff",
        "on-background": "#111c2d",
        "secondary-container": "#d0e1fb",
        "on-primary-container": "#90d2da",
        "on-secondary-container": "#54647a",
        "tertiary-container": "#505456",
        "error": "#ba1a1a",
        "primary-fixed": "#abeef6",
        "on-surface-variant": "#3f484a",
        "surface-variant": "#d8e3fb",
        "on-tertiary-container": "#c5c8ca",
        "on-primary-fixed": "#002023",
        "surface-tint": "#20686f",
        "on-primary": "#ffffff",
        "secondary-fixed": "#d3e4fe",
        "tertiary-fixed": "#e0e3e5",
        "surface-container-high": "#dee8ff",
        "on-surface": "#111c2d",
        "primary-container": "#0d5c63",
        "on-secondary-fixed-variant": "#38485d",
        "on-primary-fixed-variant": "#004f55",
        "tertiary-fixed-dim": "#c4c7c9",
        "outline-variant": "#bfc8c9",
        "primary-fixed-dim": "#8fd1d9",
        "background": "#f9f9ff",
        "surface-container-lowest": "#ffffff",
        "on-error-container": "#93000a"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "xs": "4px",
        "base": "4px",
        "max-container": "1440px",
        "md": "16px",
        "sm": "8px",
        "xl": "32px",
        "lg": "24px",
        "sidebar-width": "260px"
      },
      fontFamily: {
        "display-lg": ["Inter", "sans-serif"],
        "body-sm": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "headline-md": ["Inter", "sans-serif"],
        "title-sm": ["Inter", "sans-serif"],
        "label-caps": ["Inter", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["36px", { "lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
        "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
        "title-sm": ["18px", { "lineHeight": "28px", "fontWeight": "600" }],
        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
