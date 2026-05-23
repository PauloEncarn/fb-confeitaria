import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import * as THREE from 'three';
import { flavorOptions, frostingOptions } from '../data/cakeOptions';
import { getThemeById, type CakeTheme } from '../data/cakeThemes';
import { useCakeStore } from '../store/useCakeStore';

const circumferenceToRadius = (circumference: number) => 0.72 + (circumference / 30) * 1.75;

const getTierHeight = (tierIndex: number, totalTiers: number) => {
  if (totalTiers === 1) {
    return 1.34;
  }

  if (totalTiers === 2) {
    return tierIndex === 0 ? 0.98 : 0.9;
  }

  return [0.9, 0.84, 0.78][tierIndex] ?? 0.78;
};

const colorFromNumber = (value: number) => new THREE.Color(value);

const vibrantThemeColor = (hex: string) => {
  const color = new THREE.Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl);

  if (hsl.l < 0.12) {
    color.setHSL(hsl.h, hsl.s, Math.max(0.025, hsl.l));
    return color;
  }

  color.setHSL(hsl.h, Math.min(1, hsl.s * 1.35 + 0.08), Math.min(0.82, Math.max(0.36, hsl.l * 1.08)));
  return color;
};

const createButtercreamTexture = (baseColor: THREE.Color) => {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return null;
  }

  const light = baseColor.clone().lerp(new THREE.Color('#ffffff'), 0.36);
  const dark = baseColor.clone().lerp(new THREE.Color('#3a2118'), 0.24);
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, `#${light.getHexString()}`);
  gradient.addColorStop(0.52, `#${baseColor.getHexString()}`);
  gradient.addColorStop(1, `#${dark.getHexString()}`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  for (let y = 22; y < size; y += 18) {
    ctx.strokeStyle = y % 36 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(72,43,31,0.10)';
    ctx.lineWidth = 2 + (y % 5);
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 34) {
      ctx.lineTo(x, y + Math.sin(x * 0.035 + y * 0.04) * 7);
    }
    ctx.stroke();
  }

  for (let index = 0; index < 1800; index += 1) {
    const alpha = 0.03 + Math.random() * 0.075;
    ctx.fillStyle = Math.random() > 0.55 ? `rgba(255,255,255,${alpha})` : `rgba(58,34,24,${alpha})`;
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, Math.random() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.35, 1);

  return texture;
};

const makeCakeMaterial = (color: THREE.Color) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: 0.72,
    metalness: 0,
  });

const makeFrostingMaterial = (color: THREE.Color) =>
  new THREE.MeshPhysicalMaterial({
    color,
    map: createButtercreamTexture(color) ?? undefined,
    roughness: 0.55,
    metalness: 0,
    clearcoat: 0.18,
    clearcoatRoughness: 0.54,
    sheen: 0.35,
    sheenRoughness: 0.75,
  });

const disposeObject = (object: THREE.Object3D) => {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry.dispose();
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        const maybeMapped = material as THREE.Material & { map?: THREE.Texture | null };
        maybeMapped.map?.dispose();
        material.dispose();
      });
    }
  });
};

const createTier = ({
  radius,
  height,
  frostingColor,
  flavorColor,
}: {
  radius: number;
  height: number;
  frostingColor: THREE.Color;
  flavorColor: THREE.Color;
}) => {
  const group = new THREE.Group();

  const outerMaterial = makeCakeMaterial(frostingColor);
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 1.02, height, 96, 1, false),
    outerMaterial,
  );
  body.userData.kind = 'xrayOuter';
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.03, radius * 1.03, 0.18, 96),
    outerMaterial,
  );
  top.userData.kind = 'xrayOuter';
  top.position.y = height / 2 + 0.05;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  const crumbMaterial = new THREE.MeshStandardMaterial({
    color: flavorColor,
    roughness: 0.9,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  const crumb = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.72, radius * 0.73, height * 0.78, 72, 1, false), crumbMaterial);
  crumb.userData.kind = 'xrayInner';
  crumb.visible = false;
  crumb.position.set(0, -height * 0.03, 0);
  crumb.castShadow = false;
  crumb.receiveShadow = true;
  group.add(crumb);

  const layerMaterial = new THREE.MeshStandardMaterial({
    color: flavorColor.clone().lerp(new THREE.Color('#ffffff'), 0.42),
    roughness: 0.82,
    metalness: 0,
    transparent: true,
    opacity: 0,
  });
  [-0.18, 0.18].forEach((offset) => {
    const layer = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.74, radius * 0.74, 0.045, 72, 1, false), layerMaterial);
    layer.userData.kind = 'xrayInner';
    layer.visible = false;
    layer.position.y = offset * height;
    group.add(layer);
  });

  return group;
};

const createStrawberry = () => {
  const group = new THREE.Group();
  const berry = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 24, 20),
    new THREE.MeshPhysicalMaterial({ color: '#d91f45', roughness: 0.46, clearcoat: 0.35, clearcoatRoughness: 0.35 }),
  );
  berry.scale.set(0.86, 1.15, 0.8);
  berry.castShadow = true;
  group.add(berry);

  const leafMaterial = new THREE.MeshStandardMaterial({ color: '#2f8c4c', roughness: 0.68 });
  for (let index = 0; index < 5; index += 1) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.13, 6), leafMaterial);
    leaf.position.y = 0.15;
    leaf.rotation.z = (Math.PI * 2 * index) / 5;
    leaf.rotation.x = 1.1;
    group.add(leaf);
  }

  return group;
};

const createFlower = () => {
  const group = new THREE.Group();
  const petalMaterial = new THREE.MeshStandardMaterial({ color: '#f0a3c3', roughness: 0.72 });
  for (let index = 0; index < 6; index += 1) {
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 12), petalMaterial);
    petal.scale.set(0.75, 0.25, 1.35);
    petal.position.set(Math.cos((Math.PI * 2 * index) / 6) * 0.1, 0, Math.sin((Math.PI * 2 * index) / 6) * 0.1);
    petal.rotation.y = (Math.PI * 2 * index) / 6;
    petal.castShadow = true;
    group.add(petal);
  }
  group.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshStandardMaterial({ color: '#f4c542', roughness: 0.58 })));
  return group;
};

const createTopper = (message: string, isCustom: boolean) => {
  const group = new THREE.Group();
  const messageLines = message
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3);
  const cleanMessages = messageLines.length ? messageLines : ['Parabens'];
  const width = isCustom ? 1.78 : 1.32;
  const height = isCustom ? 0.62 : 0.44;

  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = isCustom ? '#fff4f8' : '#fffaf0';
    ctx.strokeStyle = isCustom ? '#be3455' : '#8a5b49';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.roundRect(28, 38, canvas.width - 56, canvas.height - 76, 36);
    ctx.fill();
    ctx.stroke();

    if (isCustom) {
      ctx.fillStyle = '#f8b6c7';
      ctx.beginPath();
      ctx.arc(98, 92, 22, 0, Math.PI * 2);
      ctx.arc(canvas.width - 98, 92, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#3f2a21';
    const longestMessage = cleanMessages.reduce((longest, current) => (current.length > longest.length ? current : longest), '');
    ctx.font = cleanMessages.length > 1 || longestMessage.length > 18 ? '700 48px Georgia' : '700 68px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lineHeight = cleanMessages.length > 1 ? 58 : 72;
    const startY = canvas.height / 2 - ((cleanMessages.length - 1) * lineHeight) / 2 + 6;
    cleanMessages.forEach((line, index) => {
      ctx.fillText(line, canvas.width / 2, startY + index * lineHeight, canvas.width - 120);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.38,
      metalness: 0,
      clearcoat: 0.16,
      side: THREE.DoubleSide,
      transparent: true,
    }),
  );
  board.position.y = 0.58;
  board.position.z = 0.02;
  board.castShadow = true;
  group.add(board);

  const stickMaterial = new THREE.MeshStandardMaterial({ color: isCustom ? '#be3455' : '#6b3f2d', roughness: 0.58 });
  [-width * 0.32, width * 0.32].forEach((x) => {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 12), stickMaterial);
    stick.position.set(x, 0.14, 0);
    stick.castShadow = true;
    group.add(stick);
  });

  return group;
};

const createThemeTopperSvg = (theme: CakeTheme) => {
  const [primary, secondary, accent] = theme.palette;
  const stroke = '#3f2a21';
  const base = `<circle cx="256" cy="256" r="218" fill="${secondary}" opacity=".18"/>`;
  const sparkle = `<path d="M110 94l18 38 39 17-39 17-18 38-17-38-39-17 39-17 17-38zM410 78l11 25 25 11-25 11-11 25-11-25-25-11 25-11 11-25z" fill="${accent}"/>`;

  const svgByTheme: Partial<Record<string, string>> = {
    dinosaur: `<path d="M116 302c0-82 65-148 156-148 74 0 127 41 142 102l48 8c18 3 24 25 10 37l-47 42c-26 42-76 68-138 68H155c-22 0-39-17-39-39v-70z" fill="${primary}" stroke="${stroke}" stroke-width="16" stroke-linejoin="round"/><circle cx="330" cy="224" r="12" fill="${stroke}"/><path d="M201 158l28-42 28 42M277 149l28-42 26 48" fill="${accent}" stroke="${stroke}" stroke-width="12" stroke-linejoin="round"/><path d="M168 410l26-70M324 410l28-70" stroke="${stroke}" stroke-width="18" stroke-linecap="round"/>`,
    princess: `<path d="M112 346l34-170 82 84 50-122 58 122 80-84 34 170H112z" fill="${primary}" stroke="${stroke}" stroke-width="16" stroke-linejoin="round"/><circle cx="146" cy="174" r="24" fill="${accent}"/><circle cx="278" cy="132" r="24" fill="${accent}"/><circle cx="416" cy="174" r="24" fill="${accent}"/>`,
    unicorn: `<path d="M234 112l44-86 44 86-43 154z" fill="${accent}" stroke="${stroke}" stroke-width="14" stroke-linejoin="round"/><circle cx="256" cy="306" r="122" fill="${primary}" stroke="${stroke}" stroke-width="16"/><path d="M154 252c26-62 80-94 164-96" stroke="${secondary}" stroke-width="34" stroke-linecap="round"/><circle cx="213" cy="300" r="12" fill="${stroke}"/><circle cx="309" cy="300" r="12" fill="${stroke}"/>`,
    safari: `<path d="M112 378c72-164 168-226 292-252-18 104-66 196-186 276" fill="${primary}" stroke="${stroke}" stroke-width="16" stroke-linejoin="round"/><path d="M176 344c76-80 130-126 208-176" stroke="${accent}" stroke-width="18" stroke-linecap="round"/><circle cx="334" cy="230" r="42" fill="${secondary}" stroke="${stroke}" stroke-width="12"/>`,
    soccer: `<circle cx="256" cy="256" r="154" fill="#f8fafc" stroke="${stroke}" stroke-width="18"/><path d="M256 154l66 48-25 78h-82l-25-78z" fill="${stroke}"/><path d="M132 235l58-33M380 235l-58-33M179 354l36-74M333 354l-36-74" stroke="${stroke}" stroke-width="16" stroke-linecap="round"/>`,
    space: `<path d="M250 76c86 82 98 184 36 306-94-74-117-173-36-306z" fill="${primary}" stroke="${stroke}" stroke-width="16"/><circle cx="248" cy="178" r="34" fill="${secondary}" stroke="${stroke}" stroke-width="12"/><path d="M193 348l-54 82 92-40M316 348l58 82-96-40" fill="${accent}" stroke="${stroke}" stroke-width="12" stroke-linejoin="round"/>`,
    cars: `<path d="M112 306l36-88c10-25 34-42 62-42h110c31 0 58 18 70 46l34 84v62H112v-62z" fill="${primary}" stroke="${stroke}" stroke-width="16" stroke-linejoin="round"/><circle cx="178" cy="370" r="36" fill="${stroke}"/><circle cx="360" cy="370" r="36" fill="${stroke}"/><path d="M180 248h152" stroke="${secondary}" stroke-width="32" stroke-linecap="round"/>`,
    butterfly: `<path d="M250 260c-76-150-190-96-146 18 39 102 125 74 146-18zM262 260c76-150 190-96 146 18-39 102-125 74-146-18z" fill="${primary}" stroke="${stroke}" stroke-width="14" stroke-linejoin="round"/><path d="M256 210v140" stroke="${stroke}" stroke-width="18" stroke-linecap="round"/><circle cx="256" cy="190" r="18" fill="${accent}"/>`,
    music: `<path d="M182 352c0 30-31 54-70 54s-70-24-70-54 31-54 70-54 70 24 70 54zM402 318c0 30-31 54-70 54s-70-24-70-54 31-54 70-54 70 24 70 54z" fill="${primary}" stroke="${stroke}" stroke-width="14"/><path d="M178 350V116l224-42v242M178 164l224-42" stroke="${stroke}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>`,
    gamerNeon: `<rect x="102" y="180" width="308" height="156" rx="66" fill="${primary}" stroke="${stroke}" stroke-width="16"/><path d="M178 258h70M213 223v70" stroke="${secondary}" stroke-width="18" stroke-linecap="round"/><circle cx="328" cy="238" r="18" fill="${accent}"/><circle cx="365" cy="276" r="18" fill="${secondary}"/>`,
  };

  const byCategory: Partial<Record<string, string>> = {
    Games: svgByTheme.gamerNeon,
    Herois: `<path d="M256 76l154 62v102c0 98-61 162-154 198-93-36-154-100-154-198V138l154-62z" fill="${primary}" stroke="${stroke}" stroke-width="16" stroke-linejoin="round"/><path d="M256 142l36 74 82 12-59 58 14 82-73-38-73 38 14-82-59-58 82-12z" fill="${accent}" stroke="${stroke}" stroke-width="10" stroke-linejoin="round"/>`,
    Fantasia: svgByTheme.unicorn,
    Encantado: svgByTheme.princess,
    Natureza: svgByTheme.butterfly,
    Esporte: svgByTheme.soccer,
    Veiculos: svgByTheme.cars,
    Musical: svgByTheme.music,
    Arte: svgByTheme.music,
    Aventura: svgByTheme.dinosaur,
  };

  const drawing =
    svgByTheme[theme.id] ??
    byCategory[theme.category] ??
    `<path d="M256 96l42 96 104 10-78 70 23 102-91-54-91 54 23-102-78-70 104-10z" fill="${primary}" stroke="${stroke}" stroke-width="16" stroke-linejoin="round"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${base}${sparkle}${drawing}</svg>`;
};

const createThemeTopper = (theme: CakeTheme) => {
  if (theme.topperAsset) {
    const texture = new THREE.TextureLoader().load(theme.topperAsset);
    texture.colorSpace = THREE.SRGBColorSpace;

    const group = new THREE.Group();
    const icon = new THREE.Mesh(
      new THREE.PlaneGeometry(1.38, 1.38),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    icon.position.set(0, 1.1, 0.06);
    group.add(icon);

    return group;
  }

  const [primary, secondary, accent] = theme.palette;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = secondary;
    ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.arc(256, 256, 218, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(110, 94);
    ctx.lineTo(128, 132);
    ctx.lineTo(167, 149);
    ctx.lineTo(128, 166);
    ctx.lineTo(110, 204);
    ctx.lineTo(93, 166);
    ctx.lineTo(54, 149);
    ctx.lineTo(93, 132);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#3f2a21';
    ctx.fillStyle = primary;

    const drawCrown = () => {
      ctx.beginPath();
      ctx.moveTo(96, 356);
      ctx.lineTo(132, 178);
      ctx.lineTo(220, 270);
      ctx.lineTo(270, 142);
      ctx.lineTo(330, 270);
      ctx.lineTo(418, 178);
      ctx.lineTo(452, 356);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accent;
      [132, 270, 418].forEach((x, index) => {
        ctx.beginPath();
        ctx.arc(x, index === 1 ? 134 : 176, 24, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawDino = () => {
      ctx.beginPath();
      ctx.roundRect(104, 190, 300, 166, 72);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(382, 236);
      ctx.lineTo(472, 260);
      ctx.lineTo(392, 306);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3f2a21';
      ctx.beginPath();
      ctx.arc(324, 238, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent;
      [176, 238, 300].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x, 190);
        ctx.lineTo(x + 28, 122);
        ctx.lineTo(x + 54, 198);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    };

    const drawBall = () => {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(256, 256, 152, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3f2a21';
      ctx.beginPath();
      ctx.moveTo(256, 154);
      ctx.lineTo(322, 202);
      ctx.lineTo(297, 280);
      ctx.lineTo(215, 280);
      ctx.lineTo(190, 202);
      ctx.closePath();
      ctx.fill();
    };

    const drawRocket = () => {
      ctx.beginPath();
      ctx.moveTo(254, 72);
      ctx.bezierCurveTo(350, 166, 342, 286, 286, 386);
      ctx.bezierCurveTo(186, 310, 178, 184, 254, 72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = secondary;
      ctx.beginPath();
      ctx.arc(256, 190, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(212, 360);
      ctx.lineTo(144, 446);
      ctx.lineTo(238, 398);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(302, 360);
      ctx.lineTo(370, 446);
      ctx.lineTo(274, 398);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    const drawGamepad = () => {
      ctx.beginPath();
      ctx.roundRect(96, 184, 320, 150, 68);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = secondary;
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(172, 258);
      ctx.lineTo(246, 258);
      ctx.moveTo(209, 220);
      ctx.lineTo(209, 296);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(328, 240, 18, 0, Math.PI * 2);
      ctx.arc(370, 282, 18, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawButterfly = () => {
      ctx.beginPath();
      ctx.moveTo(248, 260);
      ctx.bezierCurveTo(168, 112, 56, 174, 104, 292);
      ctx.bezierCurveTo(146, 396, 230, 358, 248, 260);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(264, 260);
      ctx.bezierCurveTo(344, 112, 456, 174, 408, 292);
      ctx.bezierCurveTo(366, 396, 282, 358, 264, 260);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#3f2a21';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(256, 206);
      ctx.lineTo(256, 352);
      ctx.stroke();
    };

    const drawDefault = () => {
      ctx.beginPath();
      ctx.moveTo(256, 94);
      ctx.lineTo(302, 196);
      ctx.lineTo(414, 210);
      ctx.lineTo(330, 284);
      ctx.lineTo(354, 396);
      ctx.lineTo(256, 338);
      ctx.lineTo(158, 396);
      ctx.lineTo(182, 284);
      ctx.lineTo(98, 210);
      ctx.lineTo(210, 196);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    if (theme.id === 'dinosaur' || theme.category === 'Aventura') {
      drawDino();
    } else if (theme.id === 'princess' || theme.category === 'Encantado') {
      drawCrown();
    } else if (theme.id === 'soccer' || theme.category === 'Esporte') {
      drawBall();
    } else if (theme.id === 'space' || theme.id === 'astronaut' || theme.category === 'Fantasia') {
      drawRocket();
    } else if (theme.category === 'Games') {
      drawGamepad();
    } else if (theme.category === 'Natureza' || theme.id === 'butterfly') {
      drawButterfly();
    } else {
      drawDefault();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const group = new THREE.Group();
  const icon = new THREE.Mesh(
    new THREE.PlaneGeometry(0.98, 0.98),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
    }),
  );
  icon.position.set(0, 1.1, 0.04);
  group.add(icon);

  return group;
};

const createThemeAccents = (palette: [string, string, string], radius: number) => {
  const group = new THREE.Group();
  const colors = palette.map((color) => new THREE.Color(color));

  for (let index = 0; index < 6; index += 1) {
    const angle = (Math.PI * 2 * index) / 6 + 0.25;
    const distance = radius * (0.48 + (index % 2) * 0.12);
    const accent = new THREE.Mesh(
      new THREE.SphereGeometry(0.055 + (index % 3) * 0.012, 18, 12),
      new THREE.MeshStandardMaterial({ color: colors[index % colors.length], roughness: 0.44 }),
    );
    accent.position.set(Math.cos(angle) * distance, 0.075, Math.sin(angle) * distance);
    accent.castShadow = true;
    group.add(accent);
  }

  return group;
};

const materialList = (material: THREE.Material | THREE.Material[]) => (Array.isArray(material) ? material : [material]);

const setXrayMode = (cakeGroup: THREE.Group | null, enabled: boolean) => {
  if (!cakeGroup) {
    return;
  }

  cakeGroup.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) {
      return;
    }

    if (child.userData.kind === 'xrayOuter') {
      materialList(child.material).forEach((material) => {
        material.transparent = enabled;
        gsap.to(material, {
          opacity: enabled ? 0.22 : 1,
          duration: 0.28,
          ease: 'power2.out',
          onUpdate: () => {
            material.needsUpdate = true;
          },
          onComplete: () => {
            material.transparent = enabled;
            material.needsUpdate = true;
          },
        });
      });
    }

    if (child.userData.kind === 'xrayInner') {
      child.visible = true;
      materialList(child.material).forEach((material) => {
        material.transparent = true;
        gsap.to(material, {
          opacity: enabled ? 1 : 0,
          duration: 0.28,
          ease: 'power2.out',
          onUpdate: () => {
            material.needsUpdate = true;
          },
          onComplete: () => {
            child.visible = enabled;
            material.needsUpdate = true;
          },
        });
      });
    }
  });
};

export function CakeCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cakeGroupRef = useRef<THREE.Group | null>(null);
  const frameRef = useRef<number | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const xrayEnabledRef = useRef(false);

  const { tiers, tierCircumferences, tierFrostingColors, flavor, fillings, frostingColor, decorations, themeId, topperType, topperMessage } = useCakeStore();

  const palette = useMemo(
    () => ({
      flavorColor: colorFromNumber(flavorOptions.find((option) => option.value === flavor)?.tint ?? 0xf8e7b8),
      frostingColor: colorFromNumber(frostingOptions.find((option) => option.value === frostingColor)?.tint ?? 0xf9a8d4),
      theme: getThemeById(themeId),
    }),
    [flavor, frostingColor, themeId],
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#fff4e8', 9, 18);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 3.25, 10.2);
    camera.lookAt(0, 1.12, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = 'h-full w-full';
    host.appendChild(renderer.domElement);

    const ambient = new THREE.HemisphereLight('#fff6ee', '#7a5143', 1.25);
    scene.add(ambient);

    const key = new THREE.DirectionalLight('#fff3df', 3.2);
    key.position.set(-4, 6, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -6;
    key.shadow.camera.right = 6;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -6;
    scene.add(key);

    const rim = new THREE.DirectionalLight('#f7c0ce', 1.15);
    rim.position.set(4, 2.5, -4);
    scene.add(rim);

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(3.25, 3.45, 0.22, 128),
      new THREE.MeshPhysicalMaterial({ color: '#f5eee6', roughness: 0.42, metalness: 0, clearcoat: 0.22 }),
    );
    platform.position.y = -1.28;
    platform.receiveShadow = true;
    scene.add(platform);

    const backPlate = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 96),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.28 }),
    );
    backPlate.position.set(0, 1.25, -2.15);
    scene.add(backPlate);

    const cakeGroup = new THREE.Group();
    scene.add(cakeGroup);

    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    cakeGroupRef.current = cakeGroup;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resizeObserverRef.current = resizeObserver;

    const animate = () => {
      cakeGroup.rotation.y += 0.0032;
      renderer.render(scene, camera);
      frameRef.current = window.requestAnimationFrame(animate);
    };
    animate();

    const showXray = () => {
      xrayEnabledRef.current = true;
      setXrayMode(cakeGroupRef.current, true);
    };
    const hideXray = () => {
      xrayEnabledRef.current = false;
      setXrayMode(cakeGroupRef.current, false);
    };

    host.addEventListener('pointerenter', showXray);
    host.addEventListener('pointerleave', hideXray);

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      resizeObserver.disconnect();
      gsap.killTweensOf(cakeGroup.position);
      gsap.killTweensOf(cakeGroup.rotation);
      host.removeEventListener('pointerenter', showXray);
      host.removeEventListener('pointerleave', hideXray);
      disposeObject(scene);
      renderer.dispose();
      host.replaceChildren();
      rendererRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      cakeGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const cakeGroup = cakeGroupRef.current;
    if (!cakeGroup) {
      return;
    }

    cakeGroup.children.forEach((child) => disposeObject(child));
    cakeGroup.clear();

    const activeProfiles = Array.from({ length: tiers }, (_, index) => ({
      radius: circumferenceToRadius(tierCircumferences[index] ?? 20),
      height: getTierHeight(index, tiers),
    }));

    let y = -0.98;
    for (let index = 0; index < tiers; index += 1) {
      const profile = activeProfiles[index];
      const tierFrostingColor =
        themeId !== 'none'
          ? vibrantThemeColor(palette.theme.palette[index % palette.theme.palette.length])
          : colorFromNumber(frostingOptions.find((option) => option.value === (tierFrostingColors[index] ?? frostingColor))?.tint ?? 0xf9a8d4);
      const tier = createTier({
        radius: profile.radius,
        height: profile.height,
        frostingColor: tierFrostingColor,
        flavorColor: palette.flavorColor.clone(),
      });
      tier.position.y = y + profile.height / 2;
      tier.position.x = 0;
      cakeGroup.add(tier);

      if (index === tiers - 1) {
        const landingY = tier.position.y;
        tier.position.y = landingY + 4;
        gsap.to(tier.position, {
          y: landingY,
          duration: 0.95,
          ease: 'elastic.out(1, 0.58)',
          delay: index * 0.04,
        });
      }

      y += profile.height + 0.08;
    }

    const topProfile = activeProfiles[tiers - 1];
    const topY = -0.98 + activeProfiles.reduce((total, item) => total + item.height + 0.08, 0) - 0.08 + 0.18;
    const decorGroup = new THREE.Group();
    decorGroup.name = 'decorations';
    decorGroup.position.y = topY;
    cakeGroup.add(decorGroup);

    if (decorations.includes('sprinkles')) {
      const colors = ['#ef4444', '#2563eb', '#facc15', '#22c55e', '#f472b6'];
      for (let index = 0; index < 28; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.sqrt(Math.random()) * topProfile.radius * 0.78;
        const sprinkle = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.014, 0.085, 4, 8),
          new THREE.MeshStandardMaterial({ color: colors[index % colors.length], roughness: 0.42 }),
        );
        sprinkle.position.set(Math.cos(angle) * distance, 0.05, Math.sin(angle) * distance);
        sprinkle.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        sprinkle.castShadow = true;
        decorGroup.add(sprinkle);
      }
    }

    if (decorations.includes('topStrawberries')) {
      [-0.42, 0.42].forEach((x, index) => {
        const strawberry = createStrawberry();
        strawberry.position.set(x, 0.2, index % 2 === 0 ? -0.1 : 0.15);
        strawberry.rotation.y = index * 0.8;
        decorGroup.add(strawberry);
      });
    }

    if (decorations.includes('flowers')) {
      [
        [-0.72, 0.14],
        [0.72, -0.12],
      ].forEach(([x, z], index) => {
        const flower = createFlower();
        flower.position.set(x, 0.16, z);
        flower.rotation.set(-0.18, index * 1.7, 0.18);
        flower.scale.setScalar(index === 2 ? 0.86 : 1);
        decorGroup.add(flower);
      });
    }

    if (themeId !== 'none') {
      decorGroup.add(createThemeAccents(palette.theme.palette, topProfile.radius));
    }

    const topper = createTopper(topperMessage, topperType === 'custom');
    if (themeId !== 'none') {
      topper.add(createThemeTopper(palette.theme));
    }
    topper.position.set(0, 0.16, -topProfile.radius * 0.12);
    topper.rotation.x = -0.08;
    decorGroup.add(topper);

    cakeGroup.rotation.y = -0.28;
    cakeGroup.scale.setScalar(0.78);
    gsap.fromTo(cakeGroup.scale, { x: 0.74, y: 0.74, z: 0.74 }, { x: 0.78, y: 0.78, z: 0.78, duration: 0.34, ease: 'power2.out' });
    setXrayMode(cakeGroup, xrayEnabledRef.current);
  }, [decorations, fillings, frostingColor, palette.flavorColor, palette.frostingColor, palette.theme.palette, themeId, tierCircumferences, tierFrostingColors, tiers, topperMessage, topperType]);

  return (
    <section className="flex min-h-[460px] items-center justify-center bg-[#fff7f0] p-4 sm:min-h-[520px] lg:min-h-[720px] lg:p-6">
      <div className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[8px] border border-[#ead8c8] bg-[radial-gradient(circle_at_50%_12%,#ffffff_0%,#fff3e8_34%,#dcc2b5_100%)] shadow-soft sm:max-w-[560px] lg:max-w-[620px]">
        <div className="pointer-events-none absolute left-6 top-6 z-10 rounded-full border border-white/50 bg-white/55 px-4 py-2 text-sm font-bold text-[#6f3f35] backdrop-blur-md">
          visualizacao 3D
        </div>
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/55 bg-white/65 px-4 py-2 text-xs font-bold text-[#6f3f35] backdrop-blur-md">
          passe o mouse para ver a massa
        </div>
        <div className="pointer-events-none absolute inset-x-12 bottom-10 h-10 rounded-full bg-[#4b2f25]/20 blur-xl" />
        <div ref={hostRef} className="absolute inset-0" aria-label="Visualizador 3D interativo do bolo personalizado" />
      </div>
    </section>
  );
}
