import { create } from 'zustand';
import type {
  CakeFlavor,
  CakeOrder,
  CakeSize,
  CakeThemeId,
  Decoration,
  DecorationFinish,
  Filling,
  FrostingColor,
  SavoryDistribution,
  SavoryType,
  TierCircumference,
  TopperType,
} from '../types/cake';
import { circumferenceOptions, decorationOptions, fillingOptions, getTierCountBySize, sizeOptions } from '../data/cakeOptions';
import { getThemeById } from '../data/cakeThemes';

interface CakeState {
  size: CakeSize;
  tiers: number;
  tierCircumferences: TierCircumference[];
  flavor: CakeFlavor;
  fillings: Filling[];
  frostingColor: FrostingColor;
  tierFrostingColors: FrostingColor[];
  decorations: Decoration[];
  themeId: CakeThemeId;
  topperType: TopperType;
  topperMessage: string;
  cupcakeQuantity: number;
  savoryCenterQuantity: number;
  savoryDistribution: SavoryDistribution;
  decorationFinish: DecorationFinish;
  setSize: (size: CakeSize) => void;
  setTierCircumference: (tierIndex: number, circumference: TierCircumference) => void;
  setFlavor: (flavor: CakeFlavor) => void;
  setFilling: (tierIndex: number, filling: Filling) => void;
  setFrostingColor: (color: FrostingColor) => void;
  setTierFrostingColor: (tierIndex: number, color: FrostingColor) => void;
  toggleDecoration: (decoration: Decoration) => void;
  setTheme: (themeId: CakeThemeId) => void;
  setTopperType: (type: TopperType) => void;
  setTopperMessage: (message: string) => void;
  setCupcakeQuantity: (quantity: number) => void;
  setSavoryCenterQuantity: (quantity: number) => void;
  setSavoryDistribution: (type: SavoryType, quantity: number) => void;
  setDecorationFinish: (finish: DecorationFinish) => void;
  getTotalPrice: () => number;
  getOrderJson: () => CakeOrder;
}

const normalizeFillings = (current: Filling[], tiers: number): Filling[] =>
  Array.from({ length: tiers }, (_, index) => current[index] ?? 'ninho');

const normalizeCircumferences = (current: TierCircumference[], tiers: number): TierCircumference[] => {
  const defaults: TierCircumference[] = tiers === 1 ? [20] : tiers === 2 ? [25, 15] : [30, 20, 12];
  return Array.from({ length: tiers }, (_, index) => current[index] ?? defaults[index] ?? 15);
};

const normalizeTierColors = (current: FrostingColor[], tiers: number, fallback: FrostingColor): FrostingColor[] =>
  Array.from({ length: tiers }, (_, index) => current[index] ?? fallback);

const colorDistance = (a: string, b: string) => {
  const parse = (hex: string) => {
    const clean = hex.replace('#', '');
    return {
      r: Number.parseInt(clean.slice(0, 2), 16),
      g: Number.parseInt(clean.slice(2, 4), 16),
      b: Number.parseInt(clean.slice(4, 6), 16),
    };
  };
  const left = parse(a);
  const right = parse(b);
  return Math.abs(left.r - right.r) + Math.abs(left.g - right.g) + Math.abs(left.b - right.b);
};

const closestFrostingColor = (hex: string): FrostingColor => {
  const colorMap: Array<{ color: FrostingColor; hex: string }> = [
    { color: 'cream', hex: '#fff2dc' },
    { color: 'white', hex: '#ffffff' },
    { color: 'pink', hex: '#f9a8d4' },
    { color: 'hotPink', hex: '#ec4899' },
    { color: 'blue', hex: '#93c5fd' },
    { color: 'yellow', hex: '#facc15' },
    { color: 'orange', hex: '#f97316' },
    { color: 'red', hex: '#ef4444' },
    { color: 'green', hex: '#22c55e' },
    { color: 'black', hex: '#111111' },
    { color: 'chocolate', hex: '#7c2d12' },
    { color: 'lavender', hex: '#c4b5fd' },
  ];

  return colorMap.reduce((best, current) => (colorDistance(hex, current.hex) < colorDistance(hex, best.hex) ? current : best)).color;
};

const themeTierColors = (palette: [string, string, string], tiers: number): FrostingColor[] =>
  Array.from({ length: tiers }, (_, index) => closestFrostingColor(palette[index % palette.length]));

const sanitizeQuantity = (quantity: number) => Math.max(0, Math.floor(Number.isFinite(quantity) ? quantity : 0));

const calculateTotalPrice = (
  state: Pick<
    CakeState,
    | 'size'
    | 'fillings'
    | 'decorations'
    | 'tierCircumferences'
    | 'topperType'
    | 'themeId'
    | 'cupcakeQuantity'
    | 'savoryCenterQuantity'
    | 'decorationFinish'
  >,
) => {
  const sizePrice = sizeOptions.find((option) => option.value === state.size)?.basePrice ?? 0;
  const circumferencePrice = state.tierCircumferences.reduce((total, circumference) => {
    const option = circumferenceOptions.find((item) => item.valueNumber === circumference);
    return total + (option?.price ?? 0);
  }, 0);
  const fillingsPrice = state.fillings.reduce((total, filling) => {
    const option = fillingOptions.find((item) => item.value === filling);
    return total + (option?.price ?? 0);
  }, 0);
  const decorationsPrice = state.decorations.reduce((total, decoration) => {
    const option = decorationOptions.find((item) => item.value === decoration);
    return total + (option?.price ?? 0);
  }, 0);
  const topperPrice = state.topperType === 'custom' ? 35 : 14;
  const themePrice = getThemeById(state.themeId).price;
  const cupcakePrice = sanitizeQuantity(state.cupcakeQuantity) * 8;
  const savoryCenterPrice = sanitizeQuantity(state.savoryCenterQuantity) * 120;
  const decorationFinishPrice = state.decorationFinish === 'glitter' ? 10 : 0;

  return sizePrice + circumferencePrice + fillingsPrice + decorationsPrice + topperPrice + themePrice + cupcakePrice + savoryCenterPrice + decorationFinishPrice;
};

export const useCakeStore = create<CakeState>((set, get) => ({
  size: 'M',
  tiers: 2,
  tierCircumferences: [25, 15],
  flavor: 'vanilla',
  fillings: ['ninho', 'brigadeiro'],
  frostingColor: 'pink',
  tierFrostingColors: ['pink', 'cream'],
  decorations: [],
  themeId: 'none',
  topperType: 'simple',
  topperMessage: 'Parabens',
  cupcakeQuantity: 0,
  savoryCenterQuantity: 0,
  savoryDistribution: {
    coxinha: 0,
    risole: 0,
    empada: 0,
    elisabeth: 0,
  },
  decorationFinish: 'powder',
  setSize: (size) =>
    set((state) => {
      const tiers = getTierCountBySize(size);
      return {
        size,
        tiers,
        fillings: normalizeFillings(state.fillings, tiers),
        tierCircumferences: normalizeCircumferences(state.tierCircumferences, tiers),
        tierFrostingColors: normalizeTierColors(state.tierFrostingColors, tiers, state.frostingColor),
      };
    }),
  setTierCircumference: (tierIndex, circumference) =>
    set((state) => ({
      tierCircumferences: state.tierCircumferences.map((item, index) => (index === tierIndex ? circumference : item)),
    })),
  setFlavor: (flavor) => set({ flavor }),
  setFilling: (tierIndex, filling) =>
    set((state) => ({
      fillings: state.fillings.map((item, index) => (index === tierIndex ? filling : item)),
    })),
  setFrostingColor: (frostingColor) =>
    set((state) => ({
      frostingColor,
      tierFrostingColors: Array.from({ length: state.tiers }, () => frostingColor),
    })),
  setTierFrostingColor: (tierIndex, color) =>
    set((state) => ({
      tierFrostingColors: state.tierFrostingColors.map((item, index) => (index === tierIndex ? color : item)),
      frostingColor: color,
    })),
  toggleDecoration: (decoration) =>
    set((state) => ({
      decorations: state.decorations.includes(decoration)
        ? state.decorations.filter((item) => item !== decoration)
        : [...state.decorations, decoration],
    })),
  setTheme: (themeId) => {
    const theme = getThemeById(themeId);
    const tierFrostingColors = themeTierColors(theme.palette, get().tiers);
    set({
      themeId,
      frostingColor: tierFrostingColors[0] ?? theme.frostingColor,
      tierFrostingColors,
      decorations: [],
      topperType: theme.topperType,
      topperMessage: theme.topperMessage,
    });
  },
  setTopperType: (topperType) =>
    set((state) => ({
      topperType,
      topperMessage: topperType === 'simple' && !state.topperMessage.trim() ? 'Parabens' : state.topperMessage,
    })),
  setTopperMessage: (topperMessage) => set({ topperMessage: topperMessage.slice(0, 28) }),
  setCupcakeQuantity: (cupcakeQuantity) => set({ cupcakeQuantity: sanitizeQuantity(cupcakeQuantity) }),
  setSavoryCenterQuantity: (savoryCenterQuantity) => set({ savoryCenterQuantity: sanitizeQuantity(savoryCenterQuantity) }),
  setSavoryDistribution: (type, quantity) =>
    set((state) => ({
      savoryDistribution: {
        ...state.savoryDistribution,
        [type]: sanitizeQuantity(quantity),
      },
    })),
  setDecorationFinish: (decorationFinish) => set({ decorationFinish }),
  getTotalPrice: () => calculateTotalPrice(get()),
  getOrderJson: () => {
    const state = get();
    return {
      size: state.size,
      tiers: state.tiers,
      tierCircumferences: state.tierCircumferences,
      flavor: state.flavor,
      fillings: state.fillings,
      frostingColor: state.frostingColor,
      tierFrostingColors: state.tierFrostingColors,
      decorations: state.decorations,
      themeId: state.themeId,
      topperType: state.topperType,
      topperMessage: state.topperMessage,
      cupcakeQuantity: state.cupcakeQuantity,
      savoryCenterQuantity: state.savoryCenterQuantity,
      savoryDistribution: state.savoryDistribution,
      decorationFinish: state.decorationFinish,
      totalPrice: calculateTotalPrice(state),
    };
  },
}));
