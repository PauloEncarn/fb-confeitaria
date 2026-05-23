import type { CakeFlavor, CakeSize, Decoration, Filling, FrostingColor, PowderColor, SelectOption, TierCircumference } from '../types/cake';

export const sizeOptions: Array<SelectOption<CakeSize> & { tiers: number; basePrice: number }> = [
  { value: 'P', label: '1 andar', description: 'Base unica', tiers: 1, basePrice: 0, assetUrl: '/assets/cake-base-p.png' },
  { value: 'M', label: '2 andares', description: 'Composicao media', tiers: 2, basePrice: 0, assetUrl: '/assets/cake-base-m.png' },
  { value: 'G', label: '3 andares', description: 'Composicao alta', tiers: 3, basePrice: 0, assetUrl: '/assets/cake-base-g.png' },
];

export const circumferenceOptions: Array<SelectOption<`${TierCircumference}`> & { valueNumber: TierCircumference; price: number }> = [
  { value: '12', valueNumber: 12, label: '12x10 cm', price: 75 },
  { value: '15', valueNumber: 15, label: '15x10 cm', price: 130 },
  { value: '20', valueNumber: 20, label: '20x10 cm', price: 165 },
  { value: '25', valueNumber: 25, label: '25x10 cm', price: 210 },
  { value: '30', valueNumber: 30, label: '30x10 cm', price: 290 },
];

export const flavorOptions: Array<SelectOption<CakeFlavor> & { tint: number }> = [
  { value: 'vanilla', label: 'Baunilha', description: 'Leve e amanteigada', tint: 0xf8e7b8, assetUrl: '/assets/flavor-vanilla.png' },
  { value: 'chocolate', label: 'Chocolate', description: 'Cacau intenso', tint: 0x6b3e26, assetUrl: '/assets/flavor-chocolate.png' },
  { value: 'redVelvet', label: 'Red Velvet', description: 'Aveludado e marcante', tint: 0x9d1f2f, assetUrl: '/assets/flavor-red-velvet.png' },
];

export const fillingOptions: Array<SelectOption<Filling> & { stripe: number }> = [
  { value: 'ninho', label: 'Ninho', stripe: 0xfff5db, assetUrl: '/assets/filling-ninho.png' },
  { value: 'brigadeiro', label: 'Brigadeiro', stripe: 0x4a2618, assetUrl: '/assets/filling-brigadeiro.png' },
  { value: 'strawberry', label: 'Morango', stripe: 0xf43f5e, assetUrl: '/assets/filling-strawberry.png' },
  { value: 'doceLeite', label: 'Doce de leite', stripe: 0xc47a3b, assetUrl: '/assets/filling-ninho.png' },
  { value: 'beijinho', label: 'Beijinho', stripe: 0xfff7ed, assetUrl: '/assets/filling-ninho.png' },
  { value: 'oreo', label: 'Oreo', stripe: 0x2f2a2a, assetUrl: '/assets/filling-brigadeiro.png' },
  { value: 'lemon', label: 'Limao', stripe: 0xd9f99d, assetUrl: '/assets/filling-ninho.png' },
  { value: 'pineapple', label: 'Abacaxi', stripe: 0xfde68a, assetUrl: '/assets/filling-strawberry.png' },
  { value: 'peanut', label: 'Amendoim', description: 'Adicional a combinar', stripe: 0xd6a56d, assetUrl: '/assets/filling-brigadeiro.png' },
  { value: 'coconutPlum', label: 'Coco com ameixa', description: 'Adicional a combinar', stripe: 0x3f2a21, assetUrl: '/assets/filling-ninho.png' },
  { value: 'ninhoStrawberry', label: 'Ninho com morango', description: 'Adicional a combinar', stripe: 0xffd6dc, assetUrl: '/assets/filling-strawberry.png' },
  { value: 'other', label: 'Outro: qual?', stripe: 0xf8a0a5, assetUrl: '/assets/filling-ninho.png' },
];

export const specialFillingValues: Filling[] = ['peanut', 'coconutPlum', 'ninhoStrawberry'];

export const powderColorOptions: Array<SelectOption<PowderColor>> = [
  { value: 'white', label: 'Branco neve', color: '#ffffff' },
  { value: 'pink', label: 'Rosa blush', color: '#ffd6dc' },
  { value: 'gold', label: 'Dourado', color: '#d4af37' },
  { value: 'silver', label: 'Prata', color: '#cbd5e1' },
  { value: 'blue', label: 'Azul suave', color: '#93c5fd' },
  { value: 'green', label: 'Verde suave', color: '#86efac' },
];

export const frostingOptions: Array<SelectOption<FrostingColor> & { tint: number }> = [
  { value: 'cream', label: 'Creme', color: '#fff2dc', tint: 0xfff2dc, assetUrl: '/assets/topping-cream.png' },
  { value: 'white', label: 'Branco', color: '#ffffff', tint: 0xffffff, assetUrl: '/assets/topping-cream.png' },
  { value: 'pink', label: 'Rosa', color: '#f9a8d4', tint: 0xf9a8d4, assetUrl: '/assets/topping-pink.png' },
  { value: 'hotPink', label: 'Pink', color: '#ec4899', tint: 0xec4899, assetUrl: '/assets/topping-pink.png' },
  { value: 'blue', label: 'Azul', color: '#93c5fd', tint: 0x93c5fd, assetUrl: '/assets/topping-blue.png' },
  { value: 'yellow', label: 'Amarelo', color: '#facc15', tint: 0xfacc15, assetUrl: '/assets/topping-cream.png' },
  { value: 'orange', label: 'Laranja', color: '#f97316', tint: 0xf97316, assetUrl: '/assets/topping-cream.png' },
  { value: 'red', label: 'Vermelho', color: '#ef4444', tint: 0xef4444, assetUrl: '/assets/topping-pink.png' },
  { value: 'green', label: 'Verde', color: '#22c55e', tint: 0x22c55e, assetUrl: '/assets/topping-blue.png' },
  { value: 'black', label: 'Preto', color: '#111111', tint: 0x111111, assetUrl: '/assets/topping-chocolate.png' },
  { value: 'chocolate', label: 'Chocolate', color: '#7c2d12', tint: 0x7c2d12, assetUrl: '/assets/topping-chocolate.png' },
  { value: 'lavender', label: 'Lavanda', color: '#c4b5fd', tint: 0xc4b5fd, assetUrl: '/assets/topping-lavender.png' },
];

export const decorationOptions: Array<SelectOption<Decoration>> = [
  { value: 'sprinkles', label: 'Granulado', price: 10, assetUrl: '/assets/decor-sprinkles.png' },
  { value: 'topStrawberries', label: 'Morangos no topo', price: 18, assetUrl: '/assets/decor-strawberries.png' },
  { value: 'flowers', label: 'Flores organizadas', price: 24, assetUrl: '/assets/decor-flowers.png' },
];

export const getTierCountBySize = (size: CakeSize) => sizeOptions.find((option) => option.value === size)?.tiers ?? 1;

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
