export interface SlideProps {
  isActive: boolean;
}

export interface PresentationState {
  currentSlide: number;
  totalSlides: number;
  direction: number; // 1 for forward, -1 for backward
}

export enum ThemeColors {
  Navy = "#0A1B2A",
  Petrol = "#113B4F",
  Graphite = "#000000",
  Steel = "#C8D1D9",
  Royal = "#3282B8"
}