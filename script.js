// ==========================================================================
// AADRICS EXTRA VIRGIN COCONUT OIL — AWARD-WINNING INTERACTIVE ENGINE
// Features: Lenis Smooth Scroll, Custom Velvet Cursor, Magnetic Buttons,
// Dynamic Specular Glare, Ambient Caustics, Metric Odometers, & 3D WebGL Glass Physics
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. LENIS INERTIAL SMOOTH SCROLLING ENGINE
  // ==========================================================================
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 1.8,
    });
  }

  // ==========================================================================
  // 2. CUSTOM CONTEXTUAL VELVET CURSOR
  // ==========================================================================
  const cursor = document.getElementById('custom-cursor');
  const cursorLabel = document.getElementById('cursor-label');

  let mouseX = -100, mouseY = -100;
  let cursorX = -100, cursorY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  document.querySelectorAll('[data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (!cursor) return;
      const text = el.getAttribute('data-cursor');
      cursor.classList.add('active');
      if (text && text.trim().length > 0) {
        cursor.classList.add('has-label');
        if (cursorLabel) cursorLabel.textContent = text;
      }
    });

    el.addEventListener('mouseleave', () => {
      if (!cursor) return;
      cursor.classList.remove('active', 'has-label');
      if (cursorLabel) cursorLabel.textContent = '';
    });
  });

  // ==========================================================================
  // 3. MAGNETIC BUTTON PHYSICS & 3D SPECULAR TILT CARDS
  // ==========================================================================
  const magneticButtons = document.querySelectorAll('.btn-retro, .nav-brand, .qty-btn, .circular-stamp-container');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.4)';
    });

    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'none';
    });
  });

  // 3D Perspective Tilt with Specular Light Tracking
  const tiltCards = document.querySelectorAll('.comparison-card, .planto-card, .uses-display-box, .order-box, .package-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotX = ((y - centerY) / centerY) * -6; // max 6 deg
      const rotY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });

  // ==========================================================================
  // 4. ANIMATED METRIC ODOMETER COUNTERS
  // ==========================================================================
  function initCounters() {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endVal = parseFloat(target.getAttribute('data-counter'));
          const prefix = target.getAttribute('data-prefix') || '';
          const suffix = target.getAttribute('data-suffix') || '';
          const duration = 1400; // ms
          const startTime = performance.now();

          function updateCount(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(ease * endVal);
            target.textContent = `${prefix}${currentVal.toLocaleString('en-IN')}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              target.textContent = `${prefix}${endVal.toLocaleString('en-IN')}${suffix}`;
            }
          }
          requestAnimationFrame(updateCount);
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.35 });

    document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));
  }
  initCounters();

  // ==========================================================================
  // 5. AMBIENT GOLDEN CAUSTICS ENGINE
  // ==========================================================================
  const causticCanvas = document.getElementById('caustic-canvas');
  if (causticCanvas) {
    const ctx = causticCanvas.getContext('2d');
    let cWidth = causticCanvas.width = window.innerWidth;
    let cHeight = causticCanvas.height = window.innerHeight;
    let causticTime = 0;

    window.addEventListener('resize', () => {
      cWidth = causticCanvas.width = window.innerWidth;
      cHeight = causticCanvas.height = window.innerHeight;
    });

    function renderCaustics() {
      causticTime += 0.008;
      ctx.clearRect(0, 0, cWidth, cHeight);

      // Warm organic light pulses
      const grad1 = ctx.createRadialGradient(
        cWidth * 0.75 + Math.sin(causticTime * 0.6) * 90,
        cHeight * 0.35 + Math.cos(causticTime * 0.8) * 70,
        20,
        cWidth * 0.75,
        cHeight * 0.35,
        Math.max(cWidth, cHeight) * 0.55
      );
      grad1.addColorStop(0, 'rgba(245, 200, 80, 0.08)');
      grad1.addColorStop(0.5, 'rgba(255, 248, 235, 0.02)');
      grad1.addColorStop(1, 'rgba(121, 17, 34, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, cWidth, cHeight);

      const grad2 = ctx.createRadialGradient(
        cWidth * 0.25 + Math.cos(causticTime * 0.5) * 80,
        cHeight * 0.75 + Math.sin(causticTime * 0.7) * 60,
        20,
        cWidth * 0.25,
        cHeight * 0.75,
        Math.max(cWidth, cHeight) * 0.5
      );
      grad2.addColorStop(0, 'rgba(245, 200, 80, 0.05)');
      grad2.addColorStop(1, 'rgba(121, 17, 34, 0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, cWidth, cHeight);
    }
    
    // Will be invoked inside the main RAF loop
  }

  // ==========================================================================
  // 6. 4-IN-1 USES TABS & SENSORY BADGE SWITCHER
  // ==========================================================================
  const usesData = {
    skin: {
      title: "Deep Dermal Hydration & Glow",
      desc: "Centrifugally extracted raw coconut oil preserves natural Lauric Acid and Vitamin E. Applied topically, it penetrates deep skin layers, locking in moisture without clogging pores.",
      image: "assets/coconut_beauty.jpg",
      sensory: "Aroma: Pure Coconut Cream",
      tips: [
        "Daily facial moisturizer for a natural glass-skin glow",
        "Pure makeup remover & deep cleanser",
        "Soothing post-sun recovery lotion"
      ]
    },
    hair: {
      title: "Intensive Hair Restoration Therapy",
      desc: "The high Lauric Acid content penetrates the hair shaft deeply. Pre-wash oil treatment dramatically reduces protein loss and breakage.",
      image: "assets/coconut_hair.jpg",
      sensory: "Texture: Ultra-Light Silk",
      tips: [
        "Deep conditioning pre-wash hair mask",
        "Scalp massage to boost circulation",
        "Frizz control serum for dry ends"
      ]
    },
    cooking: {
      title: "Gourmet High-Temp Cooking",
      desc: "With a smoke point of 177°C, Aadrics EVCO is perfect for light sautéing, baking, and tropical cuisine.",
      image: "assets/coconut_pour.jpg",
      sensory: "Flavor: Delicate Nutty Note",
      tips: [
        "Light sautéing & stir-fry base",
        "Paleo & keto baking substitute",
        "Drizzle over warm rice & grain bowls"
      ]
    },
    dressing: {
      title: "Raw Cold Dressing & Finishing",
      desc: "Applied unheated, Aadrics retains every phytonutrient and fatty acid. A subtle, clean tropical note and silky texture.",
      image: "assets/fresh_coconuts.jpg",
      sensory: "Finish: Silky Clean Sheen",
      tips: [
        "Smoothie & protein shake booster",
        "Fresh salad dressing base oil",
        "Raw grain bowl finishing drizzle"
      ]
    }
  };

  const tabBtns = document.querySelectorAll('.tab-btn');
  const usesImg = document.getElementById('uses-img');
  const sensoryBadge = document.getElementById('sensory-badge');
  const usesTitle = document.getElementById('uses-title');
  const usesDesc = document.getElementById('uses-desc');
  const usesTips = document.getElementById('uses-tips');

  function switchTab(useKey) {
    const d = usesData[useKey];
    if (!d) return;

    if (usesImg) usesImg.style.opacity = '0';
    if (usesTitle) usesTitle.style.opacity = '0';
    if (sensoryBadge) sensoryBadge.style.opacity = '0';

    setTimeout(() => {
      if (usesImg) {
        usesImg.src = d.image;
        usesImg.alt = d.title;
        usesImg.style.opacity = '1';
      }
      if (sensoryBadge) {
        sensoryBadge.textContent = d.sensory;
        sensoryBadge.style.opacity = '1';
      }
      if (usesTitle) {
        usesTitle.textContent = d.title;
        usesTitle.style.opacity = '1';
      }
      if (usesDesc) usesDesc.textContent = d.desc;
      if (usesTips) {
        usesTips.innerHTML = d.tips.map(t => `<li><span class="icon-check">✦</span> ${t}</li>`).join('');
      }
    }, 200);
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      switchTab(btn.getAttribute('data-use'));
    });
  });

  // ==========================================================================
  // 7. ORDER CALCULATOR & MODAL
  // ==========================================================================
  const pkgCards = document.querySelectorAll('.package-card');
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn = document.getElementById('qty-plus');
  const qtyVal = document.getElementById('qty-val');
  const totalDisp = document.getElementById('order-total');

  let qty = 1;
  let selPrice = 799;

  function animTotal(n) {
    if (!totalDisp) return;
    totalDisp.style.transform = 'scale(1.2)';
    totalDisp.style.color = '#f5c850';
    setTimeout(() => {
      totalDisp.innerText = `₹${n.toLocaleString('en-IN')}`;
      totalDisp.style.transform = 'scale(1)';
      totalDisp.style.color = '';
    }, 180);
  }

  pkgCards.forEach(c => {
    c.addEventListener('click', () => {
      pkgCards.forEach(x => x.classList.remove('selected'));
      c.classList.add('selected');
      selPrice = parseInt(c.getAttribute('data-price'), 10);
      animTotal(selPrice * qty);
    });
  });

  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      if (qty > 1) {
        qty--;
        if (qtyVal) qtyVal.innerText = qty;
        animTotal(selPrice * qty);
      }
    });
  }

  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      qty++;
      if (qtyVal) qtyVal.innerText = qty;
      animTotal(selPrice * qty);
    });
  }

  const checkoutBtn = document.getElementById('checkout-btn');
  const modalOv = document.getElementById('order-modal');
  const modalClose = document.getElementById('modal-close');
  const modalSum = document.getElementById('modal-summary');

  if (checkoutBtn && modalOv) {
    checkoutBtn.addEventListener('click', () => {
      if (modalSum && totalDisp) {
        modalSum.innerText = `Order Reserved: ${qty} x Aadrics Extra Virgin Coconut Oil (750 ml). Total: ${totalDisp.innerText}`;
      }
      modalOv.classList.add('active');
    });
  }

  if (modalClose && modalOv) {
    modalClose.addEventListener('click', () => modalOv.classList.remove('active'));
    modalOv.addEventListener('click', (e) => {
      if (e.target === modalOv) modalOv.classList.remove('active');
    });
  }

  const newsForm = document.getElementById('newsletter-form');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('🌴 Thank you for subscribing to Aadrics Pure Living!');
      newsForm.reset();
    });
  }

  // ==========================================================================
  // 8. THREE.JS WEBGL PHOTOREALISTIC GLASS BOTTLE & OIL ENGINE
  // ==========================================================================
  const canvas = document.getElementById('bottle-webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;
  const container = document.getElementById('floating-bottle-wrapper');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 9.8);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.45;
  if (renderer.outputColorSpace !== undefined) renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (renderer.useLegacyLights !== undefined) renderer.useLegacyLights = false;

  // Environment lighting map (softbox studio reflections)
  function buildEnvMap() {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 1024;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, 1024);
    bg.addColorStop(0, '#FFFDF9');
    bg.addColorStop(0.45, '#F2E6D0');
    bg.addColorStop(1, '#C5B79C');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 2048, 1024);

    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(30, 40, 420, 940);     // Left main softbox
    ctx.fillRect(1590, 40, 420, 940);   // Right key softbox
    ctx.fillRect(520, 0, 1000, 180);    // Top rim softbox
    ctx.fillRect(680, 840, 680, 180);   // Bottom fill bounce

    ctx.globalAlpha = 0.14;
    ctx.fillStyle = '#791122';
    ctx.fillRect(470, 80, 50, 860);
    ctx.fillRect(1530, 80, 50, 860);
    ctx.globalAlpha = 1.0;

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const envMap = buildEnvMap();
  scene.environment = envMap;

  // Label Texture
  const loader = new THREE.TextureLoader();
  const labelTex = loader.load('assets/aadrics_label.jpg');
  labelTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  if (THREE.SRGBColorSpace) labelTex.colorSpace = THREE.SRGBColorSpace;

  // Materials
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0.98, 0.99, 1.0),
    roughness: 0.01,
    metalness: 0.02,
    transmission: 0.96,
    ior: 1.52,         // Crown glass refractive index
    thickness: 0.5,          // Real glass refraction depth
    clearcoat: 1.0,
    clearcoatRoughness: 0.01,
    reflectivity: 1.0,
    specularIntensity: 1.3,
    specularColor: new THREE.Color(1, 1, 1),
    envMap: envMap,
    envMapIntensity: 2.4,
    transparent: true,
    opacity: 1.0,
    side: THREE.FrontSide
  });

  const oilMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0.96, 0.78, 0.16), // Warm golden coconut oil
    roughness: 0.03,
    metalness: 0.0,
    transmission: 0.60,
    ior: 1.47,
    thickness: 1.2,
    envMap: envMap,
    envMapIntensity: 0.7,
    transparent: true,
    opacity: 0.92,
    side: THREE.FrontSide
  });

  const capMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0.82, 0.82, 0.79),
    metalness: 0.94,
    roughness: 0.16,
    envMap: envMap,
    envMapIntensity: 1.1
  });

  const labelMat = new THREE.MeshBasicMaterial({ map: labelTex });

  // 3D Marasca Bottle Geometry
  const bottleGroup = new THREE.Group();

  function createRoundedRectShape(w, h, r) {
    const shape = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    return shape;
  }

  // 1. Smooth Radiused Marasca Glass Body
  const BW = 1.52, BD = 1.52, BH = 3.20, R = 0.20;
  const bodyShape = createRoundedRectShape(BW, BD, R);
  const bodyExtrudeSettings = {
    depth: BH,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 1,
    bevelSize: 0.07,
    bevelThickness: 0.07,
    curveSegments: 24
  };
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, bodyExtrudeSettings);
  bodyGeo.rotateX(Math.PI / 2);
  bodyGeo.center();

  const bodyMesh = new THREE.Mesh(bodyGeo, glassMat);
  bodyMesh.renderOrder = 3;
  bottleGroup.add(bodyMesh);

  // 2. Smooth Shoulder Transition
  const SH = 0.40;
  const shoulderGeo = new THREE.CylinderGeometry(0.36, BW / 2 * 0.94, SH, 32);
  const shoulderMesh = new THREE.Mesh(shoulderGeo, glassMat);
  shoulderMesh.renderOrder = 3;
  shoulderMesh.position.y = BH / 2 + SH / 2;
  bottleGroup.add(shoulderMesh);

  // 3. Tall, Distinct Glass Neck
  const NH = 1.05, NR = 0.36;
  const neckGeo = new THREE.CylinderGeometry(NR, NR + 0.02, NH, 32);
  const neckMesh = new THREE.Mesh(neckGeo, glassMat);
  neckMesh.renderOrder = 3;
  const neckBaseY = BH / 2 + SH + NH / 2;
  neckMesh.position.y = neckBaseY;
  bottleGroup.add(neckMesh);

  // Thread Lip Collar Ring
  const lipGeo = new THREE.TorusGeometry(NR + 0.02, 0.025, 16, 32);
  const lipMesh = new THREE.Mesh(lipGeo, glassMat);
  lipMesh.rotation.x = Math.PI / 2;
  lipMesh.renderOrder = 3;
  lipMesh.position.y = BH / 2 + SH + NH * 0.75;
  bottleGroup.add(lipMesh);

  // 4. Deluxe Aluminum Cap
  const CH = 0.44, CR = 0.40;
  const capBaseY = BH / 2 + SH + NH + 0.005;
  const capBody = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, CH, 48), capMat);
  capBody.renderOrder = 4;
  capBody.position.y = capBaseY + CH / 2;
  bottleGroup.add(capBody);

  const capTopGeo = new THREE.CircleGeometry(CR, 48);
  capTopGeo.rotateX(-Math.PI / 2);
  const capTopMesh = new THREE.Mesh(capTopGeo, capMat);
  capTopMesh.renderOrder = 4;
  capTopMesh.position.y = capBaseY + CH;
  bottleGroup.add(capTopMesh);

  const capRimGeo = new THREE.TorusGeometry(CR, 0.025, 12, 48);
  const capRimMesh = new THREE.Mesh(capRimGeo, capMat);
  capRimMesh.rotation.x = Math.PI / 2;
  capRimMesh.renderOrder = 4;
  capRimMesh.position.y = capBaseY + CH;
  bottleGroup.add(capRimMesh);

  const knurlGeo = new THREE.TorusGeometry(CR, 0.02, 8, 48);
  const knurlMesh = new THREE.Mesh(knurlGeo, capMat);
  knurlMesh.rotation.x = Math.PI / 2;
  knurlMesh.renderOrder = 4;
  knurlMesh.position.y = capBaseY + 0.07;
  bottleGroup.add(knurlMesh);

  // 5. Centered Proportional Label with Clear Glass Margins
  const lW = 1.05, lH = 1.85;
  const labelGeo = new THREE.PlaneGeometry(lW, lH);
  const fl = new THREE.Mesh(labelGeo, labelMat);
  fl.renderOrder = 4;
  fl.position.set(0, -0.18, BD / 2 + 0.072);
  bottleGroup.add(fl);

  const bl = new THREE.Mesh(labelGeo, labelMat);
  bl.renderOrder = 4;
  bl.position.set(0, -0.18, -BD / 2 - 0.072);
  bl.rotateY(Math.PI);
  bottleGroup.add(bl);

  // Inner Golden Oil Volume (Anchored from base)
  const oilGroup = new THREE.Group();
  oilGroup.renderOrder = 1;
  bottleGroup.add(oilGroup);

  const maxOilH = BH * 0.88;
  const oilGeo = new THREE.BoxGeometry(BW - 0.24, maxOilH, BD - 0.24);
  const oilMesh = new THREE.Mesh(oilGeo, oilMat);
  oilMesh.renderOrder = 1;
  oilMesh.position.y = -BH / 2 + maxOilH / 2 + 0.05;
  oilGroup.add(oilMesh);

  // Small oil volume in neck
  const neckOilGeo = new THREE.CylinderGeometry(NR - 0.04, NR - 0.04, NH * 0.6, 24);
  const neckOilMesh = new THREE.Mesh(neckOilGeo, oilMat);
  neckOilMesh.renderOrder = 1;
  neckOilMesh.position.y = BH / 2 + SH + NH * 0.25;
  bottleGroup.add(neckOilMesh);

  // Physics state
  let sloshZ = 0, sloshVelZ = 0;
  let sloshX = 0, sloshVelX = 0;
  let prevRotZ = 0, prevRotY = 0;
  let fillLevel = 1.0;
  let targetFill = 1.0;

  // Gravity-Aligned Pour Stream (In World Space)
  const streamGroup = new THREE.Group();
  streamGroup.renderOrder = 5;
  const streamMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0.97, 0.82, 0.18),
    transparent: true,
    opacity: 0.0,
    roughness: 0.0,
    transmission: 0.72,
    ior: 1.47,
    thickness: 0.2,
    envMap: envMap
  });
  const sMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 3.6, 12), streamMat);
  sMesh.position.y = -1.8;
  streamGroup.add(sMesh);

  const dMesh = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 14), streamMat);
  dMesh.scale.set(1, 1.3, 1);
  dMesh.position.y = -3.75;
  streamGroup.add(dMesh);

  scene.add(streamGroup);

  // Center bottle group vertically
  const totalH = BH + SH + NH + CH;
  bottleGroup.position.y = -totalH / 2 + BH / 2;
  scene.add(bottleGroup);

  // Studio Lighting
  scene.add(new THREE.AmbientLight(0xFFF8EB, 1.4));
  const key = new THREE.DirectionalLight(0xFFFFFF, 4.2);
  key.position.set(-4, 8, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xFFD070, 2.2);
  fill.position.set(6, 1, 4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xFFFFFF, 5.2);
  rim.position.set(0, 2, -8);
  scene.add(rim);
  const bounce = new THREE.DirectionalLight(0xFFF0CC, 1.2);
  bounce.position.set(0, -6, 3);
  scene.add(bounce);

  // Mouse Parallax
  let mX = 0, mY = 0, tmX = 0, tmY = 0;
  window.addEventListener('mousemove', (e) => {
    tmX = (e.clientX / window.innerWidth - 0.5) * 0.22;
    tmY = (e.clientY / window.innerHeight - 0.5) * 0.14;
  });

  // Scroll Position Lerp System
  const heroPedestal = document.getElementById('hero-pedestal');
  const pourSection = document.getElementById('pour-showcase');
  const coconutBox = document.getElementById('coconut-target-box');
  const liquidPool = document.getElementById('liquid-pool');

  let targetRotY = 0, targetRotZ = 0.08, curRotY = 0, curRotZ = 0.08;
  let tLeft = window.innerWidth * 0.55, tTop = 140, tScale = 1.0;
  let cLeft = tLeft, cTop = tTop, cScale = 1.0;
  let targetSceneX = 0, curSceneX = 0;

  container.style.transition = 'none';
  container.style.right = 'auto';
  container.style.left = `${cLeft}px`;
  container.style.top = `${cTop}px`;
  container.style.transform = `scale(${cScale})`;

  let pourAbsL = 0, pourAbsT = 0;
  function cachePour() {
    if (!coconutBox) return;
    const r = coconutBox.getBoundingClientRect();
    pourAbsL = r.left + (window.scrollX || 0);
    pourAbsT = r.top + (window.scrollY || 0);
  }
  cachePour();
  window.addEventListener('resize', cachePour);

  function updateScrollState() {
    const sy = window.scrollY || (lenis ? lenis.scroll : 0) || 0;
    const maxS = document.documentElement.scrollHeight - window.innerHeight;
    targetRotY = Math.min(1, Math.max(0, sy / (maxS || 1))) * Math.PI * 4;

    if (!pourSection || !coconutBox) return;
    const pr = pourSection.getBoundingClientRect();
    const inPour = pr.top < window.innerHeight * 0.80 && pr.bottom > window.innerHeight * 0.15;

    if (inPour) {
      const cvL = pourAbsL - (window.scrollX || 0);
      const cvT = pourAbsT - sy;
      const cW = coconutBox.clientWidth;
      tLeft = cvL + cW / 2 - container.clientWidth / 2;
      tTop = cvT - container.clientHeight * 0.62;
      tScale = 0.88;
      targetRotZ = -0.52;    // ~30° pour tilt
      targetSceneX = 0.35;   // shift bottle left in scene to prevent right-edge clipping
      streamMat.opacity = 0.92;
      targetFill = 0.52;
      if (liquidPool) liquidPool.classList.add('filling');
    } else {
      streamMat.opacity = 0.0;
      targetFill = 1.0;
      targetSceneX = 0;
      if (liquidPool) liquidPool.classList.remove('filling');

      if (sy < 380 && heroPedestal) {
        const pr2 = heroPedestal.getBoundingClientRect();
        tLeft = pr2.left + pr2.width / 2 - container.clientWidth / 2;
        tTop = pr2.top + pr2.height / 2 - container.clientHeight / 2;
        tScale = 1.0;
        targetRotZ = 0.08;
      } else {
        tLeft = window.innerWidth - container.clientWidth - Math.round(window.innerWidth * 0.025);
        tTop = 140;
        tScale = 0.78;
        targetRotZ = 0.08;
      }
    }
  }

  if (lenis) {
    lenis.on('scroll', updateScrollState);
  } else {
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }
  window.addEventListener('resize', updateScrollState, { passive: true });
  updateScrollState();

  // ==========================================================================
  // 9. MASTER ANIMATION & RENDER LOOP (60/120 FPS)
  // ==========================================================================
  const baseY = bottleGroup.position.y;
  let lastTime = performance.now();

  function animate(time) {
    requestAnimationFrame(animate);

    // Update Lenis smooth scroll
    if (lenis) lenis.raf(time);

    const now = performance.now();
    const dt = Math.min(0.033, (now - lastTime) / 1000);
    lastTime = now;

    // Fluid Cursor Lerp
    if (cursor) {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    }

    // Ambient Caustics
    if (typeof renderCaustics === 'function') {
      renderCaustics();
    }

    // Mouse Parallax Lerp
    mX += (tmX - mX) * 0.05;
    mY += (tmY - mY) * 0.05;

    // Rotation Lerp
    curRotY += (targetRotY - curRotY) * 0.06;
    curRotZ += (targetRotZ - curRotZ) * 0.07;
    bottleGroup.rotation.y = curRotY + mX;
    bottleGroup.rotation.z = curRotZ + mY;

    // Scene X Offset
    curSceneX += (targetSceneX - curSceneX) * 0.06;
    bottleGroup.position.x = curSceneX;

    // Floating Bob
    bottleGroup.position.y = baseY + Math.sin(performance.now() * 0.0018) * 0.06;

    // Update Matrix for World Space Pour Stream
    bottleGroup.updateMatrixWorld(true);
    const capMouthLocal = new THREE.Vector3(0, BH / 2 + SH + NH + CH * 0.5, 0);
    const capMouthWorld = capMouthLocal.applyMatrix4(bottleGroup.matrixWorld);
    streamGroup.position.copy(capMouthWorld);
    streamGroup.rotation.z = 0; // Always 100% vertical under gravity

    // Sloshing Physics
    const dRotZ = curRotZ - prevRotZ;
    const dRotY = curRotY - prevRotY;
    prevRotZ = curRotZ;
    prevRotY = curRotY;

    const SPRING = 18.0;
    const DAMP = 0.85;

    sloshVelZ += (-dRotZ * 2.2 - sloshZ) * SPRING * dt;
    sloshVelX += (-dRotY * 1.2 - sloshX) * SPRING * dt;

    sloshVelZ *= Math.pow(DAMP, dt * 60);
    sloshVelX *= Math.pow(DAMP, dt * 60);

    sloshZ += sloshVelZ;
    sloshX += sloshVelX;

    sloshZ = Math.max(-0.08, Math.min(0.08, sloshZ));
    sloshX = Math.max(-0.08, Math.min(0.08, sloshX));

    oilGroup.rotation.z = sloshZ;
    oilGroup.rotation.x = sloshX;

    // Fill Level Animation
    fillLevel += (targetFill - fillLevel) * dt * 1.5;
    oilMesh.scale.y = fillLevel;
    const curOilH = maxOilH * fillLevel;
    oilMesh.position.y = -BH / 2 + curOilH / 2 + 0.05;
    neckOilMesh.visible = fillLevel > 0.8;

    // Container Position Lerp
    const ease = 0.065;
    cLeft += (tLeft - cLeft) * ease;
    cTop += (tTop - cTop) * ease;
    cScale += (tScale - cScale) * ease;
    container.style.left = `${cLeft}px`;
    container.style.top = `${cTop}px`;
    container.style.transform = `scale(${cScale})`;

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  window.addEventListener('resize', () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
    cachePour();
  });

});
