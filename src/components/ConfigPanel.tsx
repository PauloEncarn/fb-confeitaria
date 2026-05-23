import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, ImagePlus, Send, X } from 'lucide-react';
import { circumferenceOptions, fillingOptions, flavorOptions, formatCurrency, frostingOptions, powderColorOptions, sizeOptions, specialFillingValues } from '../data/cakeOptions';
import { cakeThemes, getThemeById } from '../data/cakeThemes';
import { useCakeStore } from '../store/useCakeStore';
import type { CakeFlavor, CakeSize, CakeThemeId, Filling, FrostingColor, PowderColor, SavoryType, SweetType, TierCircumference, TopperType } from '../types/cake';
import { CheckoutPrepModal } from './CheckoutPrepModal';

const steps = ['Andares', 'Tema e decoracao', 'Referencia', 'Massa', 'Recheios', 'Topo', 'Cupcake', 'Doces', 'Salgados', 'Entrega'];
const whatsappNumber = '5571985127819';
const sweetOptions: Array<{ value: SweetType; label: string }> = [
  { value: 'brigadeiro', label: 'Brigadeiro' },
  { value: 'beijinho', label: 'Beijinho' },
  { value: 'bemCasado', label: 'Bem casado' },
  { value: 'other', label: 'Outro' },
];
const savoryOptions: Array<{ value: SavoryType; label: string }> = [
  { value: 'empada', label: 'Empada' },
  { value: 'elisabete', label: 'Elisabete' },
  { value: 'pastelForno', label: 'Pastel de forno' },
  { value: 'pastelzinhoDoce', label: 'Pastelzinho doce' },
  { value: 'coxinha', label: 'Coxinha' },
  { value: 'risole', label: 'Risole' },
  { value: 'bolinhaQueijoPresunto', label: 'Bolinha de queijo/presunto' },
  { value: 'pastelFrito', label: 'Pastel frito' },
  { value: 'empanada', label: 'Empanada' },
  { value: 'empadaDoce', label: 'Empada doce' },
  { value: 'queijadinha', label: 'Queijadinha' },
  { value: 'kibe', label: 'Kibe' },
  { value: 'boliviano', label: 'Boliviano' },
];

const centerUnitCount = 50;
const centerPrice = 150;
const cupcakeMinimumQuantity = 6;
const cupcakeUnitPrice = 5;
const sweetMinimumQuantity = 30;
const sweetUnitPrice = 1.4;

const formatCenterQuantity = (quantity: number) => `${quantity.toLocaleString('pt-BR')} ${quantity === 1 ? 'centro' : 'centros'}`;

const getDistributionTotal = (items: Record<string, number>) => Object.values(items).reduce((total, quantity) => total + quantity, 0);

const getSavoryVarietyLimit = (centerQuantity: number) => Math.round(centerQuantity * 2) * 2;

export function ConfigPanel() {
  const [currentStep, setCurrentStep] = useState(0);
  const [maxStepReached, setMaxStepReached] = useState(0);
  const [themeSearch, setThemeSearch] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [fulfillmentType, setFulfillmentType] = useState<'retirada' | 'entrega'>('retirada');
  const [fulfillmentDate, setFulfillmentDate] = useState('');
  const [referencePhoto, setReferencePhoto] = useState<{ name: string; previewUrl: string } | null>(null);

  const {
    size,
    tiers,
    tierCircumferences,
    flavor,
    fillings,
    frostingColor,
    tierFrostingColors,
    themeId,
    topperType,
    topperMessage,
    customFilling,
    wantsCupcakes,
    cupcakeQuantity,
    wantsSweets,
    sweetDistribution,
    customSweetName,
    customSweetQuantity,
    wantsSavories,
    savoryCenterQuantity,
    savoryDistribution,
    powderColor,
    setSize,
    setTierCircumference,
    setFlavor,
    setFilling,
    setFrostingColor,
    setTierFrostingColor,
    setTheme,
    setTopperType,
    setTopperMessage,
    setCustomFilling,
    setWantsCupcakes,
    setCupcakeQuantity,
    setWantsSweets,
    setSweetDistribution,
    setCustomSweetName,
    setCustomSweetQuantity,
    setWantsSavories,
    setSavoryCenterQuantity,
    setSavoryDistribution,
    setPowderColor,
    getTotalPrice,
  } = useCakeStore();

  const total = getTotalPrice();
  const activeTitle = steps[currentStep];
  const selectedTheme = getThemeById(themeId);
  const progressSteps = steps.slice(0, maxStepReached + 1);
  const sweetSelectedQuantity = getDistributionTotal(sweetDistribution) + customSweetQuantity;
  const sweetBillableQuantity = wantsSweets ? Math.max(sweetMinimumQuantity, sweetSelectedQuantity) : sweetSelectedQuantity;
  const sweetEstimatedPrice = sweetBillableQuantity * sweetUnitPrice;
  const savoryRequiredQuantity = savoryCenterQuantity * centerUnitCount;
  const savorySelectedQuantity = getDistributionTotal(savoryDistribution);
  const savoryVarietyLimit = getSavoryVarietyLimit(savoryCenterQuantity);
  const savorySelectedVarieties = Object.values(savoryDistribution).filter((quantity) => quantity > 0).length;

  const goToStep = (step: number) => {
    const nextStep = Math.min(Math.max(step, 0), steps.length - 1);
    setCurrentStep(nextStep);
    setMaxStepReached((current) => Math.max(current, nextStep));
  };

  useEffect(
    () => () => {
      if (referencePhoto?.previewUrl) {
        URL.revokeObjectURL(referencePhoto.previewUrl);
      }
    },
    [referencePhoto],
  );

  const filteredThemes = useMemo(() => {
    const normalized = themeSearch.trim().toLowerCase();

    if (!normalized) {
      return cakeThemes;
    }

    return cakeThemes.filter((theme) =>
      [theme.name, theme.category, ...theme.tags, ...theme.visualElements].some((item) => item.toLowerCase().includes(normalized)),
    );
  }, [themeSearch]);

  const orderMessage = useMemo(() => {
    const flavorLabel = flavorOptions.find((option) => option.value === flavor)?.label ?? flavor;
    const themeLabel = selectedTheme.name;
    const powderLabel = powderColorOptions.find((option) => option.value === powderColor)?.label ?? powderColor;
    const fillingLabels = fillings
      .slice(0, tiers)
      .map((filling, index) => {
        const optionLabel = fillingOptions.find((option) => option.value === filling)?.label ?? filling;
        const label = filling === 'other' ? `Outro: ${customFilling || 'a informar'}` : optionLabel;
        const suffix = specialFillingValues.includes(filling) ? ' - adicional a combinar' : '';
        return `Andar ${index + 1}: ${label}${suffix}`;
      })
      .join('\n');
    const colorLabels =
      themeId !== 'none'
        ? selectedTheme.palette.slice(0, tiers).map((color, index) => `Andar ${index + 1}: ${color}`).join('\n')
        : tierFrostingColors
            .slice(0, tiers)
            .map((color, index) => `Andar ${index + 1}: ${frostingOptions.find((option) => option.value === color)?.label ?? color}`)
            .join('\n');
    const circumferenceLabels = tierCircumferences
      .slice(0, tiers)
      .map((circumference, index) => {
        const option = circumferenceOptions.find((item) => item.valueNumber === circumference);
        return `Andar ${index + 1}: ${option?.label ?? `${circumference}x10 cm`} - ${formatCurrency(option?.price ?? 0)}`;
      })
      .join('\n');
    const sweetLabels = sweetOptions
      .map((option) => {
        const label = option.value === 'other' ? `Outro (${customSweetName || 'a informar'})` : option.label;
        return `${label}: ${option.value === 'other' ? customSweetQuantity : sweetDistribution[option.value]}`;
      })
      .join('\n');
    const savoryLabels = savoryOptions.map((option) => `${option.label}: ${savoryDistribution[option.value]}`).join('\n');
    const extrasLabels = [
      `Cupcakes: ${wantsCupcakes ? `${cupcakeQuantity} unidade(s) - ${formatCurrency(cupcakeQuantity * cupcakeUnitPrice)}` : 'Nao'}`,
      `Doces: ${wantsSweets ? `${sweetSelectedQuantity} unidade(s) selecionada(s) - minimo cobrado ${sweetBillableQuantity} unidade(s) - ${formatCurrency(sweetEstimatedPrice)}\n${sweetLabels}` : 'Nao'}`,
      `Salgados: ${wantsSavories ? `${formatCenterQuantity(savoryCenterQuantity)} - ${formatCurrency(savoryCenterQuantity * centerPrice)}\n${savoryLabels}` : 'Nao'}`,
    ].join('\n');
    const deliveryLabel = fulfillmentType === 'entrega' ? 'Entrega' : 'Retirada';
    const dateLabel = fulfillmentDate ? new Date(`${fulfillmentDate}T12:00:00`).toLocaleDateString('pt-BR') : 'A combinar';
    const referenceLabel = referencePhoto ? `${referencePhoto.name} (vou enviar a foto em seguida no WhatsApp)` : 'Sem foto de referencia';
    const decorationLabels = `Po decorado ${powderLabel} incluso`;

    const sections = [
      'Olá! Quero enviar este pedido de bolo personalizado:',
      '',
      `Tema: ${themeLabel}`,
      `Foto de referencia: ${referenceLabel}`,
      `Tamanho: ${size} - ${tiers} ${tiers === 1 ? 'andar' : 'andares'}`,
      'Circunferência:',
      circumferenceLabels,
      `Massa: ${flavorLabel}`,
      'Recheios:',
      fillingLabels,
      'Cores/cobertura:',
      colorLabels,
      `Decoracao: ${decorationLabels}`,
      `Topo: ${topperType === 'custom' ? 'Personalizado - valor a combinar' : 'Simples'}`,
      `Mensagens do topo: ${topperMessage || 'Sem mensagem'}`,
      `${deliveryLabel} em: ${dateLabel}`,
      `Total estimado: ${formatCurrency(total)}`,
    ];

    const richSections = [
      'NOVO PEDIDO DE BOLO PERSONALIZADO',
      '━━━━━━━━━━━━━━━━━━━━',
      '',
      `Tema: ${themeLabel}`,
      `Foto de referencia: ${referenceLabel}`,
      '',
      'ESTRUTURA DO BOLO',
      `• Tamanho: ${size}`,
      `• Andares: ${tiers}`,
      '• Circunferencia:',
      circumferenceLabels,
      '',
      'SABORES E RECHEIOS',
      `• Massa: ${flavorLabel}`,
      '• Recheios:',
      fillingLabels,
      '',
      'COBERTURA E DECORACAO',
      '• Cores/cobertura:',
      colorLabels,
      `• Po decorado: ${powderLabel} incluso`,
      '',
      'CUPCAKES, DOCES E SALGADOS',
      extrasLabels,
      '',
      'TOPO DO BOLO',
      `• Tipo: ${topperType === 'custom' ? 'Personalizado - valor a combinar' : 'Simples'}`,
      `• Mensagens: ${topperMessage || 'Sem mensagem'}`,
      '',
      'RECEBIMENTO',
      `• Modalidade: ${deliveryLabel}`,
      `• Data: ${dateLabel}`,
      '',
      'TOTAL ESTIMADO',
      formatCurrency(total),
      '',
      '━━━━━━━━━━━━━━━━━━━━',
      'Gostaria de confirmar disponibilidade e detalhes do pedido.',
    ];

    return richSections.join('\n');
  }, [
    powderColor,
    fillings,
    flavor,
    customFilling,
    fulfillmentDate,
    fulfillmentType,
    referencePhoto,
    selectedTheme,
    size,
    wantsCupcakes,
    cupcakeQuantity,
    wantsSweets,
    sweetSelectedQuantity,
    sweetBillableQuantity,
    sweetEstimatedPrice,
    sweetDistribution,
    customSweetName,
    customSweetQuantity,
    wantsSavories,
    savoryCenterQuantity,
    savoryDistribution,
    themeId,
    tierCircumferences,
    tierFrostingColors,
    tiers,
    topperMessage,
    topperType,
    total,
  ]);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  const finalizeOrder = () => {
    setCheckoutOpen(true);
  };

  const handleReferencePhoto = (file?: File) => {
    if (!file) {
      return;
    }

    if (referencePhoto?.previewUrl) {
      URL.revokeObjectURL(referencePhoto.previewUrl);
    }

    setReferencePhoto({
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    });
  };

  const removeReferencePhoto = () => {
    if (referencePhoto?.previewUrl) {
      URL.revokeObjectURL(referencePhoto.previewUrl);
    }

    setReferencePhoto(null);
  };

  const topperMessages = Array.from({ length: 3 }, (_, index) => topperMessage.split('\n')[index] ?? '');

  const updateTopperMessage = (index: number, message: string) => {
    const nextMessages = topperMessages.map((item, itemIndex) => (itemIndex === index ? message.slice(0, 28) : item));
    setTopperMessage(nextMessages.map((item) => item.trim()).filter(Boolean).join('\n'));
  };

  const canUseCircumference = (tierIndex: number, circumference: TierCircumference) => {
    const below = tierCircumferences[tierIndex - 1];
    const above = tierCircumferences[tierIndex + 1];

    if (below !== undefined && circumference >= below) {
      return false;
    }

    if (above !== undefined && circumference <= above) {
      return false;
    }

    return true;
  };

  return (
    <>
      <aside className="flex min-h-[640px] min-w-0 flex-col border-t border-[#ead8c8] bg-white lg:max-h-[720px] lg:border-l lg:border-t-0">
        <div className="border-b border-[#ead8c8] px-5 py-5 sm:px-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#be3455]">FB Confeitaria</p>
          <h1 className="mt-2 text-2xl font-bold text-[#3f2a21]">Monte seu bolo personalizado</h1>
        </div>

      <div className="flex flex-wrap gap-2 border-b border-[#ead8c8] px-4 py-4 sm:px-7">
        {progressSteps.map((step, index) => (
          <button
            key={step}
            type="button"
            onClick={() => goToStep(index)}
            className={`flex min-w-0 items-center gap-2 rounded-[8px] border px-3 py-2 text-left text-xs font-semibold transition sm:text-sm ${
              currentStep === index
                ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]'
                : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
            }`}
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-current text-[11px] text-white">
              {index < currentStep ? <Check size={14} /> : index + 1}
            </span>
            {step}
          </button>
        ))}
      </div>

      <div className="min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-7">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#3f2a21]">{activeTitle}</h2>
          <span className="rounded-[8px] bg-[#f8f1ea] px-3 py-1 text-sm font-semibold text-[#765448]">
            {currentStep + 1}/{steps.length}
          </span>
        </div>

        {currentStep === 0 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Quantidade de andares</p>
              <div className="grid gap-3">
                {sizeOptions.map((option) => (
                  <OptionButton
                    key={option.value}
                    selected={size === option.value}
                    label={option.label}
                    description={option.description}
                    onClick={() => setSize(option.value as CakeSize)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-bold text-[#5b4036]">Circunferencia por andar</p>
              {Array.from({ length: tiers }, (_, tierIndex) => (
                <div key={tierIndex}>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8b6d60]">Andar {tierIndex + 1}</p>
                  <div className="grid grid-cols-5 gap-2">
                    {circumferenceOptions.map((option) => {
                      const circumference = option.valueNumber as TierCircumference;
                      const disabled = !canUseCircumference(tierIndex, circumference);

                      return (
                        <button
                          key={option.value}
                          type="button"
                          disabled={disabled}
                          onClick={() => setTierCircumference(tierIndex, circumference)}
                          className={`rounded-[8px] border px-2 py-3 text-center text-sm font-bold transition ${
                            tierCircumferences[tierIndex] === option.valueNumber
                              ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]'
                              : disabled
                                ? 'cursor-not-allowed border-[#ead8c8] bg-[#f8f1ea] text-[#a59086] opacity-50'
                                : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
                          }`}
                        >
                          <span className="block">{option.label}</span>
                          <span className="mt-1 block text-[11px] font-semibold opacity-75">{formatCurrency(option.price)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            <input
              type="search"
              value={themeSearch}
              onChange={(event) => setThemeSearch(event.target.value)}
              placeholder="Buscar tema: safari, gamer, princesa..."
              className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
            />

            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex min-w-0 gap-4">
                {selectedTheme.topperAsset && (
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-[8px] bg-white p-2">
                    <img src={selectedTheme.topperAsset} alt={`Topo ${selectedTheme.name}`} className="max-h-full max-w-full object-contain" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="break-words text-sm font-bold text-[#3f2a21]">{selectedTheme.name}</p>
                  <p className="mt-1 text-xs font-semibold text-[#8b6d60]">
                    {selectedTheme.category} - {selectedTheme.visualElements.join(', ')}
                  </p>
                  <div className="mt-3 flex gap-2">
                    {selectedTheme.palette.map((color) => (
                      <span key={color} className="h-6 w-6 rounded-full border border-black/10" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:max-h-[460px]">
              {filteredThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setTheme(theme.id as CakeThemeId)}
                  className={`rounded-[8px] border p-3 text-left transition ${
                    themeId === theme.id ? 'border-[#be3455] bg-[#fff1f5]' : 'border-[#ead8c8] bg-white hover:border-[#d8b8aa]'
                  }`}
                >
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    {theme.topperAsset && (
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[8px] bg-[#fffaf7] p-1.5">
                        <img src={theme.topperAsset} alt="" className="max-h-full max-w-full object-contain" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-black text-[#3f2a21]">{theme.name}</span>
                      <span className="mt-1 block text-xs font-semibold text-[#8b6d60]">{theme.category}</span>
                    </span>
                  </div>
                  <div className="mt-3 flex gap-1.5">
                    {theme.palette.map((color) => (
                      <span key={color} className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </button>
              ))}
            </div>
            <div className="space-y-7 rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div>
                <p className="mb-3 text-sm font-bold text-[#5b4036]">Cor por andar</p>
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={() => setFrostingColor(frostingColor)}
                    className="rounded-[8px] border border-[#ead8c8] bg-white px-3 py-2 text-sm font-bold text-[#6f5a50] transition hover:border-[#d8b8aa]"
                  >
                    Aplicar cor atual em todos
                  </button>
                </div>
                <div className="space-y-4">
                  {Array.from({ length: tiers }, (_, tierIndex) => (
                    <div key={tierIndex}>
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8b6d60]">Andar {tierIndex + 1}</p>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3">
                        {frostingOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            title={`${option.label} - andar ${tierIndex + 1}`}
                            onClick={() => setTierFrostingColor(tierIndex, option.value as FrostingColor)}
                            className={`grid aspect-square place-items-center rounded-[8px] border transition ${
                              tierFrostingColors[tierIndex] === option.value ? 'border-[#be3455] ring-2 ring-[#f9a8d4]' : 'border-[#ead8c8]'
                            }`}
                          >
                            <span className="h-8 w-8 rounded-full border border-black/10" style={{ backgroundColor: option.color }} />
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-bold text-[#5b4036]">Cor do po decorado</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {powderColorOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setPowderColor(option.value as PowderColor)}
                      className={`flex items-center gap-3 rounded-[8px] border px-3 py-3 text-left text-sm font-bold transition ${
                        powderColor === option.value ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]' : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
                      }`}
                    >
                      <span className="h-6 w-6 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: option.color }} />
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-5">
            <label className="block cursor-pointer rounded-[8px] border border-dashed border-[#d8b8aa] bg-[#fffaf7] p-5 text-center transition hover:border-[#be3455] hover:bg-[#fff1f5]">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => handleReferencePhoto(event.target.files?.[0])}
              />
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-[#be3455] shadow-soft">
                <ImagePlus size={22} />
              </span>
              <span className="mt-3 block text-base font-black text-[#3f2a21]">Adicionar foto de referencia</span>
              <span className="mt-1 block text-sm font-semibold leading-6 text-[#775f54]">
                Use uma imagem de inspiracao para tema, cores, topo ou acabamento.
              </span>
            </label>

            {referencePhoto && (
              <div className="overflow-hidden rounded-[8px] border border-[#ead8c8] bg-white">
                <div className="relative aspect-video bg-[#f8f1ea]">
                  <img src={referencePhoto.previewUrl} alt="Referencia do bolo" className="h-full w-full object-contain" />
                  <button
                    type="button"
                    onClick={removeReferencePhoto}
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/92 text-[#3f2a21] shadow-soft"
                    title="Remover foto"
                  >
                    <X size={17} />
                  </button>
                </div>
                <p className="truncate px-4 py-3 text-sm font-bold text-[#5b4036]">{referencePhoto.name}</p>
              </div>
            )}

            <p className="rounded-[8px] bg-[#f8f1ea] p-4 text-sm font-semibold leading-6 text-[#775f54]">
              Por limitacao do WhatsApp Web, a foto nao vai anexada automaticamente. O pedido vai avisar que voce enviara a imagem logo depois.
            </p>
          </div>
        )}

        {currentStep === 3 && (
          <div className="grid gap-3">
            {flavorOptions.map((option) => (
              <OptionButton
                key={option.value}
                selected={flavor === option.value}
                label={option.label}
                description={option.description}
                onClick={() => setFlavor(option.value as CakeFlavor)}
              />
            ))}
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-5">
            {Array.from({ length: tiers }, (_, tierIndex) => (
              <div key={tierIndex}>
                <p className="mb-2 text-sm font-bold text-[#5b4036]">Andar {tierIndex + 1}</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {fillingOptions.map((option) => {
                    const isSpecial = specialFillingValues.includes(option.value as Filling);

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setFilling(tierIndex, option.value as Filling)}
                        className={`rounded-[8px] border px-3 py-3 text-left text-sm transition ${
                          fillings[tierIndex] === option.value
                            ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]'
                            : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
                        }`}
                      >
                        <span className="block font-bold">{option.label}</span>
                        <span className="mt-1 block text-xs opacity-75">{isSpecial ? 'Adicional a combinar' : 'Sem acrescimo'}</span>
                      </button>
                    );
                  })}
                </div>
                {fillings[tierIndex] === 'other' && (
                  <label className="mt-3 block">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#8b6d60]">Qual recheio?</span>
                    <input
                      type="text"
                      value={customFilling}
                      onChange={(event) => setCustomFilling(event.target.value)}
                      placeholder="Ex: ameixa, maracuja, nozes..."
                      className="h-11 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-3 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Tipo do topo</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionButton
                  selected={topperType === 'simple'}
                  label="Topo simples"
                  description="Sem acrescimo"
                  onClick={() => setTopperType('simple' as TopperType)}
                />
                <OptionButton
                  selected={topperType === 'custom'}
                  label="Topo personalizado"
                  description="Valor a combinar"
                  onClick={() => setTopperType('custom' as TopperType)}
                />
              </div>
            </div>

            <div>
              <span className="mb-2 block text-sm font-bold text-[#5b4036]">Mensagens do topo</span>
              <div className="space-y-3">
                {topperMessages.map((message, index) => (
                  <label key={index} className="block">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#8b6d60]">Mensagem {index + 1}</span>
                    <input
                      type="text"
                      value={message}
                      onChange={(event) => updateTopperMessage(index, event.target.value)}
                      placeholder={index === 0 ? (topperType === 'custom' ? 'Ex: Feliz 30, Ana!' : 'Ex: Parabens') : 'Opcional'}
                      className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                    />
                    <span className="mt-1 block text-xs font-semibold text-[#8b6d60]">{message.length}/28 caracteres</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-black text-[#3f2a21]">Deseja cupcake?</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-[#775f54]">Minimo de 6 unidades. R$ 5,00 cada.</p>
                </div>
                <strong className="shrink-0 text-[#be3455]">{formatCurrency(wantsCupcakes ? cupcakeQuantity * cupcakeUnitPrice : 0)}</strong>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <OptionButton selected={wantsCupcakes} label="Sim" description="Adicionar cupcakes" onClick={() => setWantsCupcakes(true)} />
                <OptionButton selected={!wantsCupcakes} label="Nao" description="Seguir sem cupcakes" onClick={() => setWantsCupcakes(false)} />
              </div>
              {wantsCupcakes && (
              <label className="mt-4 block">
                <span className="mb-2 block text-sm font-bold text-[#5b4036]">Quantidade de cupcakes</span>
                <input
                  type="number"
                  min={cupcakeMinimumQuantity}
                  inputMode="numeric"
                  value={cupcakeQuantity}
                  onChange={(event) => setCupcakeQuantity(Number(event.target.value))}
                  className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                />
              </label>
              )}
            </div>
          </div>
        )}

        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-black text-[#3f2a21]">Deseja doces?</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-[#775f54]">Minimo de 30 unidades. R$ 1,40 cada.</p>
                </div>
                <strong className="shrink-0 text-[#be3455]">{formatCurrency(wantsSweets ? sweetEstimatedPrice : 0)}</strong>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <OptionButton selected={wantsSweets} label="Sim" description="Adicionar doces" onClick={() => setWantsSweets(true)} />
                <OptionButton selected={!wantsSweets} label="Nao" description="Seguir sem doces" onClick={() => setWantsSweets(false)} />
              </div>
              {wantsSweets && (
                <>
                  <div className="mt-5">
                    <p className="mb-3 text-sm font-bold text-[#5b4036]">Distribuicao entre as opcoes</p>
                    <p className="mb-3 text-xs font-semibold text-[#8b6d60]">
                      Selecionado: {sweetSelectedQuantity} unidade(s). Pedido minimo: {sweetMinimumQuantity} unidades.
                    </p>
                    {sweetSelectedQuantity < sweetMinimumQuantity && (
                      <p className="mb-3 rounded-[8px] bg-[#fff1f5] px-3 py-2 text-xs font-bold text-[#8a2340]">
                        Complete pelo menos {sweetMinimumQuantity - sweetSelectedQuantity} unidade(s) para fechar o minimo.
                      </p>
                    )}
                    <div className="grid gap-3 sm:grid-cols-2">
                      {sweetOptions.map((option) => (
                        <label key={option.value} className="block">
                          <span className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#8b6d60]">{option.label}</span>
                          {option.value === 'other' && (
                            <input
                              type="text"
                              value={customSweetName}
                              onChange={(event) => setCustomSweetName(event.target.value)}
                              placeholder="Qual doce?"
                              className="mb-2 h-11 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-3 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                            />
                          )}
                          <input
                            type="number"
                            min={0}
                            step={1}
                            inputMode="numeric"
                            value={option.value === 'other' ? customSweetQuantity : sweetDistribution[option.value]}
                            onChange={(event) =>
                              option.value === 'other' ? setCustomSweetQuantity(Number(event.target.value)) : setSweetDistribution(option.value, Number(event.target.value))
                            }
                            className="h-11 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-3 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {currentStep === 8 && (
          <div className="space-y-6">
            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-black text-[#3f2a21]">Deseja salgados?</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-[#775f54]">Meio centro R$ 75,00. Centro completo R$ 150,00.</p>
                </div>
                <strong className="shrink-0 text-[#be3455]">{formatCurrency(wantsSavories ? savoryCenterQuantity * centerPrice : 0)}</strong>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <OptionButton selected={wantsSavories} label="Sim" description="Adicionar salgados" onClick={() => setWantsSavories(true)} />
                <OptionButton selected={!wantsSavories} label="Nao" description="Seguir sem salgados" onClick={() => setWantsSavories(false)} />
              </div>
              {wantsSavories && (
                <>
                  <label className="mt-4 block">
                    <span className="mb-2 block text-sm font-bold text-[#5b4036]">Quantidade de centros</span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      inputMode="decimal"
                      value={savoryCenterQuantity}
                      onChange={(event) => setSavoryCenterQuantity(Number(event.target.value))}
                      className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                    />
                  </label>
                  <div className="mt-5">
                    <p className="mb-3 text-sm font-bold text-[#5b4036]">Distribuicao entre as opcoes</p>
                    <p className="mb-3 text-xs font-semibold text-[#8b6d60]">
                      Informe em multiplos de 25. Selecionado: {savorySelectedQuantity}/{savoryRequiredQuantity} unidades. Voce pode escolher ate {savoryVarietyLimit} tipos.
                    </p>
                    {savorySelectedVarieties >= savoryVarietyLimit && (
                      <p className="mb-3 rounded-[8px] bg-[#fff1f5] px-3 py-2 text-xs font-bold text-[#8a2340]">
                        Limite de tipos atingido para {formatCenterQuantity(savoryCenterQuantity)}. Aumente a quantidade de centros para liberar mais opcoes.
                      </p>
                    )}
                    <div className="grid gap-3 sm:grid-cols-2">
                      {savoryOptions.map((option) => {
                        const isLocked = savoryDistribution[option.value] <= 0 && savorySelectedVarieties >= savoryVarietyLimit;

                        return (
                          <label key={option.value} className={`block ${isLocked ? 'opacity-45' : ''}`}>
                            <span className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#8b6d60]">{option.label}</span>
                            <input
                              type="number"
                              min={0}
                              step={25}
                              inputMode="numeric"
                              disabled={isLocked}
                              value={savoryDistribution[option.value]}
                              onChange={(event) => setSavoryDistribution(option.value, Number(event.target.value))}
                              className="h-11 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-3 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4] disabled:cursor-not-allowed"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {currentStep === 9 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Como voce quer receber?</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionButton
                  selected={fulfillmentType === 'retirada'}
                  label="Retirada"
                  description="Buscar no atelier"
                  onClick={() => setFulfillmentType('retirada')}
                />
                <OptionButton
                  selected={fulfillmentType === 'entrega'}
                  label="Entrega"
                  description="Combinar endereco no WhatsApp"
                  onClick={() => setFulfillmentType('entrega')}
                />
              </div>
            </div>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#5b4036]">
                <CalendarDays size={17} />
                Data do bolo
              </span>
              <input
                type="date"
                value={fulfillmentDate}
                onChange={(event) => setFulfillmentDate(event.target.value)}
                className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
              />
              <span className="mt-2 block text-xs font-semibold text-[#8b6d60]">
                A confirmacao de disponibilidade acontece pelo WhatsApp.
              </span>
            </label>

            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4 text-sm font-semibold leading-6 text-[#6f5a50]">
              <p className="font-black text-[#3f2a21]">Resumo para envio</p>
              <p className="mt-2 break-words">Tema: {selectedTheme.name}</p>
              <p className="break-words">
                {tiers} {tiers === 1 ? 'andar' : 'andares'} - {tierCircumferences.slice(0, tiers).map((item) => `${item}x10`).join(', ')} cm
              </p>
              <p className="break-words">Referencia: {referencePhoto?.name ?? 'sem foto'}</p>
              <p className="break-words">Cupcakes: {wantsCupcakes ? `${cupcakeQuantity} unidade(s)` : 'nao'}</p>
              <p className="break-words">Doces: {wantsSweets ? `${sweetSelectedQuantity} unidade(s)` : 'nao'}</p>
              <p className="break-words">Salgados: {wantsSavories ? formatCenterQuantity(savoryCenterQuantity) : 'nao'}</p>
              <p className="break-words">Po decorado: {powderColorOptions.find((option) => option.value === powderColor)?.label ?? powderColor}</p>
              <p className="break-words">{fulfillmentType === 'entrega' ? 'Entrega' : 'Retirada'}: {fulfillmentDate ? new Date(`${fulfillmentDate}T12:00:00`).toLocaleDateString('pt-BR') : 'data a combinar'}</p>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-[#ead8c8] bg-[#fffaf7] px-5 py-5 sm:px-7">
        <div className="mb-4 flex items-end justify-between gap-4">
          <span className="text-sm font-semibold text-[#765448]">Total atualizado</span>
          <strong className="text-2xl text-[#3f2a21]">{formatCurrency(total)}</strong>
        </div>
        <div className="grid grid-cols-[44px_minmax(0,1fr)_44px] gap-2 sm:grid-cols-[48px_1fr_48px] sm:gap-3">
          <button
            type="button"
            title="Etapa anterior"
            onClick={() => goToStep(currentStep - 1)}
            disabled={currentStep === 0}
            className="grid h-12 place-items-center rounded-[8px] border border-[#d8b8aa] text-[#5b4036] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={20} />
          </button>
          {currentStep === steps.length - 1 ? (
            <button
              type="button"
              onClick={finalizeOrder}
              className="flex h-12 min-w-0 items-center justify-center gap-2 rounded-[8px] bg-[#be3455] px-3 text-sm font-bold text-white transition hover:bg-[#a92847] sm:px-4 sm:text-base"
            >
              <Send size={19} />
              Finalizar pedido
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goToStep(currentStep + 1)}
              className="h-12 rounded-[8px] bg-[#3f2a21] px-3 text-sm font-bold text-white transition hover:bg-[#2d1d17] sm:px-4 sm:text-base"
            >
              Continuar
            </button>
          )}
          <button
            type="button"
            title="Proxima etapa"
            onClick={() => goToStep(currentStep + 1)}
            disabled={currentStep === steps.length - 1}
            className="grid h-12 place-items-center rounded-[8px] border border-[#d8b8aa] text-[#5b4036] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      </aside>
      <CheckoutPrepModal open={checkoutOpen} total={total} whatsappUrl={whatsappUrl} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}

interface OptionButtonProps {
  selected: boolean;
  label: string;
  description?: string;
  onClick: () => void;
}

function OptionButton({ selected, label, description, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-w-0 rounded-[8px] border px-4 py-4 text-left transition ${
        selected ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]' : 'border-[#ead8c8] bg-white text-[#5b4036] hover:border-[#d8b8aa]'
      }`}
    >
      <span className="block break-words text-base font-bold">{label}</span>
      {description && <span className="mt-1 block break-words text-sm opacity-75">{description}</span>}
    </button>
  );
}
