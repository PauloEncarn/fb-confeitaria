import { create } from 'zustand';
import type {
  CakeFlavor,
  CakeOrder,
  CakeSize,
  CakeThemeId,
  Decoration,
  Filling,
  FrostingColor,
  PowderColor,
  SavoryDistribution,
  SavoryType,
  SweetDistribution,
  SweetType,
  TierCircumference,
  TopperType,
} from '../types/cake';
import { circumferenceOptions, decorationOptions, getTierCountBySize } from '../data/cakeOptions';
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
  customFilling: string;
  wantsCupcakes: boolean;
  cupcakeQuantity: number;
  wantsSweets: boolean;
  sweetCenterQuantity: number;
  sweetDistribution: SweetDistribution;
  customSweetName: string;
  customSweetQuantity: number;
  wantsSavories: boolean;
  savoryCenterQuantity: number;
  savoryDistribution: SavoryDistribution;
  powderColor: PowderColor;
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
  setCustomFilling: (customFilling: string) => void;
  setWantsCupcakes: (wantsCupcakes: boolean) => void;
  setCupcakeQuantity: (quantity: number) => void;
  setWantsSweets: (wantsSweets: boolean) => void;
  setSweetCenterQuantity: (quantity: number) => void;
  setSweetDistribution: (type: SweetType, quantity: number) => void;
  setCustomSweetName: (customSweetName: string) => void;
  setCustomSweetQuantity: (quantity: number) => void;
  setWantsSavories: (wantsSavories: boolean) => void;
  setSavoryCenterQuantity: (quantity: number) => void;
  setSavoryDistribution: (type: SavoryType, quantity: number) => void;
  setPowderColor: (powderColor: PowderColor) => void;
  getTotalPrice: () => number;
  getOrderJson: () => CakeOrder;
}

const normalizeFillings = (current: Filling[], tiers: number): Filling[] =>
  Array.from({ length: tiers }, (_, index) => current[index] ?? 'ninho');

const circumferenceOrder: TierCircumference[] = [12, 15, 20, 25, 30];

const coerceDescendingCircumferences = (values: TierCircumference[], tiers: number): TierCircumference[] => {
  const defaults: TierCircumference[] = tiers === 1 ? [20] : tiers === 2 ? [25, 15] : [30, 20, 12];
  const normalized = Array.from({ length: tiers }, (_, index) => values[index] ?? defaults[index] ?? 15);

  for (let index = tiers - 2; index >= 0; index -= 1) {
    if (normalized[index] <= normalized[index + 1]) {
      const upperIndex = circumferenceOrder.indexOf(normalized[index + 1]);
      normalized[index] = circumferenceOrder[Math.min(circumferenceOrder.length - 1, upperIndex + 1)] ?? normalized[index + 1];
    }
  }

  for (let index = 1; index < tiers; index += 1) {
    if (normalized[index] >= normalized[index - 1]) {
      const lowerIndex = circumferenceOrder.indexOf(normalized[index - 1]);
      normalized[index] = circumferenceOrder[Math.max(0, lowerIndex - 1)] ?? normalized[index - 1];
    }
  }

  return normalized;
};

const normalizeCircumferences = (current: TierCircumference[], tiers: number): TierCircumference[] => {
  const defaults: TierCircumference[] = tiers === 1 ? [20] : tiers === 2 ? [25, 15] : [30, 20, 12];
  return coerceDescendingCircumferences(Array.from({ length: tiers }, (_, index) => current[index] ?? defaults[index] ?? 15), tiers);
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

const sanitizeCupcakeQuantity = (quantity: number) => {
  const safeQuantity = sanitizeQuantity(quantity);
  return safeQuantity <= 0 ? 0 : Math.max(6, safeQuantity);
};

const sanitizeSweetQuantity = (quantity: number) => sanitizeQuantity(quantity);

const sanitizeCenterQuantity = (quantity: number) => {
  const safeQuantity = Number.isFinite(quantity) ? quantity : 0;
  if (safeQuantity <= 0) {
    return 0;
  }

  return Math.max(0.5, Math.round(safeQuantity * 2) / 2);
};

const sanitizeDistributionQuantity = (quantity: number) => {
  const safeQuantity = Number.isFinite(quantity) ? quantity : 0;
  if (safeQuantity <= 0) {
    return 0;
  }

  return Math.round(safeQuantity / 25) * 25;
};

const getDistributionTotal = (items: Record<string, number>) => Object.values(items).reduce((total, quantity) => total + quantity, 0);

const getSavoryVarietyLimit = (centerQuantity: number) => Math.round(sanitizeCenterQuantity(centerQuantity) * 2) * 2;

const calculateTotalPrice = (
  state: Pick<
    CakeState,
    | 'size'
    | 'fillings'
    | 'decorations'
    | 'tierCircumferences'
    | 'topperType'
    | 'themeId'
    | 'wantsCupcakes'
    | 'cupcakeQuantity'
    | 'wantsSweets'
    | 'sweetDistribution'
    | 'customSweetQuantity'
    | 'wantsSavories'
    | 'savoryCenterQuantity'
    | 'powderColor'
  >,
) => {
  const circumferencePrice = state.tierCircumferences.reduce((total, circumference) => {
    const option = circumferenceOptions.find((item) => item.valueNumber === circumference);
    return total + (option?.price ?? 0);
  }, 0);
  const decorationsPrice = state.decorations.reduce((total, decoration) => {
    const option = decorationOptions.find((item) => item.value === decoration);
    return total + (option?.price ?? 0);
  }, 0);
  const cupcakePrice = state.wantsCupcakes ? sanitizeCupcakeQuantity(state.cupcakeQuantity) * 5 : 0;
  const sweetQuantity = getDistributionTotal(state.sweetDistribution) + sanitizeSweetQuantity(state.customSweetQuantity);
  const sweetPrice = state.wantsSweets ? Math.max(30, sweetQuantity) * 1.4 : 0;
  const savoryCenterPrice = state.wantsSavories ? sanitizeCenterQuantity(state.savoryCenterQuantity) * 150 : 0;

  return circumferencePrice + decorationsPrice + cupcakePrice + sweetPrice + savoryCenterPrice;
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
  customFilling: '',
  wantsCupcakes: false,
  cupcakeQuantity: 0,
  wantsSweets: false,
  sweetCenterQuantity: 0,
  sweetDistribution: {
    brigadeiro: 0,
    beijinho: 0,
    bemCasado: 0,
    other: 0,
  },
  customSweetName: '',
  customSweetQuantity: 0,
  wantsSavories: false,
  savoryCenterQuantity: 0,
  savoryDistribution: {
    empada: 0,
    elisabete: 0,
    pastelForno: 0,
    pastelzinhoDoce: 0,
    coxinha: 0,
    risole: 0,
    bolinhaQueijoPresunto: 0,
    pastelFrito: 0,
    empanada: 0,
    empadaDoce: 0,
    queijadinha: 0,
    kibe: 0,
    boliviano: 0,
  },
  powderColor: 'pink',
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
      tierCircumferences: coerceDescendingCircumferences(
        state.tierCircumferences.map((item, index) => (index === tierIndex ? circumference : item)),
        state.tiers,
      ),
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
  setTopperMessage: (topperMessage) => set({ topperMessage: topperMessage.slice(0, 90) }),
  setCustomFilling: (customFilling) => set({ customFilling: customFilling.slice(0, 40) }),
  setWantsCupcakes: (wantsCupcakes) => set({ wantsCupcakes, cupcakeQuantity: wantsCupcakes ? sanitizeCupcakeQuantity(get().cupcakeQuantity || 6) : 0 }),
  setCupcakeQuantity: (cupcakeQuantity) => set({ cupcakeQuantity: sanitizeCupcakeQuantity(cupcakeQuantity) }),
  setWantsSweets: (wantsSweets) =>
    set((state) => {
      if (!wantsSweets) {
        return { wantsSweets };
      }

      const selectedTotal = getDistributionTotal(state.sweetDistribution) + state.customSweetQuantity;

      return {
        wantsSweets,
        sweetDistribution:
          selectedTotal > 0
            ? state.sweetDistribution
            : {
                ...state.sweetDistribution,
                brigadeiro: 30,
              },
      };
    }),
  setSweetCenterQuantity: (sweetCenterQuantity) => set({ sweetCenterQuantity: sanitizeCenterQuantity(sweetCenterQuantity) }),
  setSweetDistribution: (type, quantity) =>
    set((state) => ({
      sweetDistribution: {
        ...state.sweetDistribution,
        [type]: sanitizeSweetQuantity(quantity),
      },
    })),
  setCustomSweetName: (customSweetName) => set({ customSweetName: customSweetName.slice(0, 40) }),
  setCustomSweetQuantity: (customSweetQuantity) => set({ customSweetQuantity: sanitizeSweetQuantity(customSweetQuantity) }),
  setWantsSavories: (wantsSavories) => set({ wantsSavories, savoryCenterQuantity: wantsSavories ? get().savoryCenterQuantity || 0.5 : 0 }),
  setSavoryCenterQuantity: (savoryCenterQuantity) =>
    set((state) => {
      const nextCenterQuantity = sanitizeCenterQuantity(savoryCenterQuantity);
      const nextLimit = getSavoryVarietyLimit(nextCenterQuantity);
      const activeEntries = Object.entries(state.savoryDistribution).filter(([, quantity]) => quantity > 0);
      const limitedEntries = activeEntries.slice(0, nextLimit);
      const nextDistribution = Object.fromEntries(
        Object.keys(state.savoryDistribution).map((key) => [key, limitedEntries.find(([entryKey]) => entryKey === key)?.[1] ?? 0]),
      ) as SavoryDistribution;

      return {
        savoryCenterQuantity: nextCenterQuantity,
        savoryDistribution: nextDistribution,
      };
    }),
  setSavoryDistribution: (type, quantity) =>
    set((state) => {
      const sanitizedQuantity = sanitizeDistributionQuantity(quantity);
      const currentQuantity = state.savoryDistribution[type];
      const activeVarieties = Object.values(state.savoryDistribution).filter((item) => item > 0).length;
      const isAddingNewVariety = currentQuantity <= 0 && sanitizedQuantity > 0;
      const varietyLimit = getSavoryVarietyLimit(state.savoryCenterQuantity);

      if (isAddingNewVariety && activeVarieties >= varietyLimit) {
        return { savoryDistribution: state.savoryDistribution };
      }

      return {
        savoryDistribution: {
          ...state.savoryDistribution,
          [type]: sanitizedQuantity,
        },
      };
    }),
  setPowderColor: (powderColor) => set({ powderColor }),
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
      customFilling: state.customFilling,
      wantsCupcakes: state.wantsCupcakes,
      cupcakeQuantity: state.cupcakeQuantity,
      wantsSweets: state.wantsSweets,
      sweetCenterQuantity: state.sweetCenterQuantity,
      sweetDistribution: state.sweetDistribution,
      customSweetName: state.customSweetName,
      customSweetQuantity: state.customSweetQuantity,
      wantsSavories: state.wantsSavories,
      savoryCenterQuantity: state.savoryCenterQuantity,
      savoryDistribution: state.savoryDistribution,
      powderColor: state.powderColor,
      totalPrice: calculateTotalPrice(state),
    };
  },
}));
