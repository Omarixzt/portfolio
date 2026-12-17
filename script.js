(() => {
    'use strict';

    /* ================================================================
       OPTIONAL PROJECT LINKS (Add your live demo or GitHub URL here)
       Example: 'project-1': 'https://github.com/Omarixzt/your-repo'
       ================================================================ */
    const PROJECT_LINKS = {
        'project-1': '',
        'project-2': ''
    };

    // Connected Formspree endpoint (matches form action). Falls back to mailto if left empty.
    const CONTACT_ENDPOINT = 'https://formspree.io/f/mnjjjpod';

    Object.entries(PROJECT_LINKS).forEach(([id, url]) => {
        if (!url) return;
        const link = document.querySelector(`[data-project-id="${id}"] .project-link`);
        if (link) {
            link.href = url;
            link.hidden = false;
        }
    });

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const prefersReducedMotion = () => motionQuery.matches;
    let avatarDockProgress = 0;
    let isHeroVisible = true;
    const heroVisibilityCallbacks = [];

    function onHeroVisibilityChange(cb) {
        heroVisibilityCallbacks.push(cb);
    }

    /* ================================================================
       1. PIXEL-ART AVATAR (66x71 String Map -> SVG + Separate Shades)
       ================================================================ */
    const AVATAR_MAP = [
        '.............................OOOOOOOO.............................',
        '.........................OOOOhhhhhhhhOOO..........................',
        '.......................OOhhhhhfffhhhhhhhOO........................',
        '......................OhhfhhfffhOOhhhhhhhhOO......................',
        '.....................OhffhOfhfhOOffffOOhhhhhO.....................',
        '.....................OffhOfhfhOOfhOOOOhhOhhhOO....................',
        '....................OhfhOOhOhhOfOOOhffffhOOOhOO...................',
        '....................OhhhOOhOhOOhOOhhhOOOhhhhhOOO..................',
        '...................OOhhhhOOOOOOOOOhOOhhhOOOhhOOO..................',
        '..................OhOOhOhOOOOOOOOhOOOOOOhhhhOOOOO.................',
        '..................OhhOOOOOOssSSSSSSSsOOOOOOOOhhOO.................',
        '.................OhhhOOOOsSSSSSSSSSSSSsOOOhhhhOOO.................',
        '.................OhhhhOhsSSSSSSSSSSSSSSSsOOOOOOOO.................',
        '.................OhfhhhSSSSSSSSSSSSSSSSSSsOOOOOOO.................',
        '.................OfhfhSSSSSSSSSSSSSSSSSSSSsDOOOhO.................',
        '.................OfffDSSSSSSSSSSSSSSSSSSSSssOOHOO.................',
        '.................OfffDSSSSSSSSSSSSSSSSSSSSSsDhhhO.................',
        '.................OfffDSSSSSSSSSSSSSSSSSSSSSsfhhhO.................',
        '.................OfffSSSSSSSSSSSSSSSSSSSSSSsDhhhO.................',
        '.................OffSSSsDDDDsSSSSSSSsDDDDDsssfhhO.................',
        '.................OfhSSDOOOOOOhSSSSSShOOOOOODssOhO.................',
        '.................OfhSSOOOOOOOOsSSSSsHOOOOOOOssOhO.................',
        '.................OfhSODSSssssssSSSSssssssSSDOsOhO.................',
        '................OOHhSSSssssDDssSSSSssDDsssssssOOOO................',
        '...............OSSOhSSSsOOOOOsssSSSssOOOOOssssOOssO...............',
        '...............ODSDOSSDOWOOOWDSSSSSsDSOOOWODssOOsDO...............',
        '...............ODDSOSSSLWHOhWSSSSSSsSWOOhWLsssOsDDO...............',
        '...............OSsDOSSSSSSSSSSSSSSSSSSSSSSSSSsODssO...............',
        '...............OSDDfSSSSSSSSSSSSSSSSSSSSSSSSSshDDsO...............',
        '...............OSssfSSSSSSSSSSSSSSSSSSSSSSSSSsfsDsO...............',
        '...............OSsshSSSSSSSSSSSSSSSSSSSSSSSSSshsDsO...............',
        '................OSDhSSSSSSSSSSSLLSSSSSSSSSSSSshDsO................',
        '................OSSsSSSSSSSSSuSSSSSSuSSSSSSSussssO................',
        '.................OSsOSSSSSSSSvkkvvkkvSSSSSSSvOssO.................',
        '..................OOhSSSSSSSSSusrrvuSSSSSSSSvOOO..................',
        '....................OSSSSSSSggMMkMMDgsSSSSSSvO....................',
        '....................OuSSSSMMMMmmSsmmMMMMSSSuvO....................',
        '.....................MSSSSkluuuuSSuuuukkSSSvM.....................',
        '.....................MSSSSSSkllllllllkSSSSSvM.....................',
        '..................OOOOSSSSSSSSSSSSSSSSSSSSvvOOOOO.................',
        '...............OOOCCCdOSSSSSSSsvvvvSSSSSSvvOnddddOO...............',
        '..............OCCCdddddMSSSSSSSMMMMSSSSSSvOddddddCCOO.............',
        '.............OCCCddddddOMSSSSSSSkkSSSSSSvOOdddddddCCdO............',
        '............OCCCOdddOOOOfHDSSSSSSSSSSSSfOhOOOOddddOCddO...........',
        '............OCCOdddOdddOshOfDSSDDfsSSDhOODOdddOOddddCdO...........',
        '............OCCOddOddddOsshOhfffffffffOfDsOddddOOdddCdO...........',
        '............OCCOdOdCdddOSsshOhhhhhhhhODsssOdddddOdOdCdO...........',
        '............OCCOOdCCdOdOSSssDOOOOOOOODssssOdnddddOOCCdO...........',
        '...........OOCCCOdCCCOOOSSSssDDDDDDDDsssssOOOddddOCCddOO..........',
        '...........OCCCCCOCCCOOsSSSSsssDDDDDsssssssOOCCdOCCCdddO..........',
        '..........OCCdCCCCOCCdOsSSSSSsssssssssSssssOdCCOCCCCddddO.........',
        '..........OCCCdCCCCOCCOsSSSSSSsssssssSSssssOCCOCCCCdddddO.........',
        '..........OCCCCdCCCCOCCOsSSSSSSSSssSSSSsssOCCOCCCCddCdddO.........',
        '........OOdOCCCCdCCCCOCCOSSSSSSSSSSSSSSssOCCOCCCCdCCCddOdOO.......',
        '......OOCCCdOdCCCCCCCCOOdOSSSSSSSSSSSSssOdOOCCCdCCCCdOOddddOO.....',
        '....OOCCCCCCdOOdCCCCCCCCOdOSSSSSSSSSSssOdOCCCCCCCCdOOddddddddOO...',
        '..OOCCCCCCCCCddOOdCCCCCCCOOOSSSSSSSSSsOOOCCCCCCCdOOddddddddddddO..',
        '.OCCCCCCCCCCCCdddOOdCCCCCCCOOsSSSSSSsOOCCCCCCCdOOdddddCCCCCCddddO.',
        'OCCCCCCCCCCCCCCCCddOOdCCOOCCCOsSSSSsOCCCOOCCdOOddddCCCCCCCCCCCdddO',
        'OCCCCCCCCCCCCCCCCCdddOOdOWOCCCOsSSOOCCCOWOdOOddddCCCCCCCCCCCCCCddO',
        'OCCCCCCCCCCCCCCCCCCCCddOOWOCCCCOOOCCCCCOWOOddddCCCCCCCCCCCCCCCCddO',
        '.OCCCdCCCCCCCCCCCCCCCCddOWOOOCCCOCCCdOOOWOddCCCCCCCCCCCCCCCCdCCdO.',
        '..OCCdCCCCCCCCCCCCCCCCCCOWOdddCdCCCOOddOWOdCCCCCCCCCCCCCCCCCdCCO..',
        '...OCdCCCCCCCCCCCCCCCCCCOWOdCCCCCCddddCOWOdCCCCCCCCCCCCCCCCCdCO...',
        '....OOdCCCCCCCCCCCCCCCCCOWOdCCCCCCCCCCCOWOdCCCCCCCCCCCCCCCCdOO....',
        '......OOCCCCCCCCCCCCCCCCOWOdCCCCCCCCCCCOWOdCCCCCCCCCCCCCCCOO......',
        '........OOCCCCCCCCCCCCCCOWOdCCCCCCCCCCCOWOdCCCCCCCCCCCCCOO........',
        '..........OOOCCCCCCCCCCCOWOdCCCCCCCCCCCOWOdCCCCCCCCCCOOO..........',
        '.............OOOOCCCCCCCOWOdCCCCCCCCCCCOWOdCCCCCCOOOO.............',
        '.................OOOOOCCOWOdCCCCCCCCCCCOWOdCOOOOO.................',
        '......................OOOOOOOOOOOOOOOOOOOOOO......................'
    ];

    const SHADES_EMPTY_ROW = '.'.repeat(66);
    const SHADES_MAP = [
        ...Array(24).fill(SHADES_EMPTY_ROW),
        '..................KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..................',
        '..................KKKGGWWGGGGGK....KGGWWGGGGGKKK..................',
        '....................KGGGWWGGGGK....KGGGWWGGGGK....................',
        '....................KGGGGGGGGGK....KGGGGGGGGGK....................',
        '....................KGGGGGGGGGK....KGGGGGGGGGK....................',
        '....................KGGGGGGGGGK....KGGGGGGGGGK....................',
        '.....................KKKKKKKKK......KKKKKKKKK.....................',
        ...Array(40).fill(SHADES_EMPTY_ROW)
    ];

    const PALETTE = {
        W: '#FFFCF6',
        L: '#F4C6A0',
        S: '#E5A978',
        s: '#C6845A',
        D: '#92563A',
        P: '#C27060',
        O: '#111111',
        H: '#1A1616',
        h: '#2E2624',
        f: '#443834',
        C: '#1E40FF',
        c: '#3E5EFF',
        d: '#1228A8',
        n: '#0C1860',
        M: '#3F2C2B',
        m: '#563831',
        l: '#9B4D3E',
        u: '#D58963',
        v: '#C67351',
        k: '#7A3B32',
        g: '#8A6552',
        r: '#A0513D',
        G: '#232630',
        K: '#111111'
    };

    const AVATAR_COLS = 66;
    const AVATAR_ROWS = 71;
    const PIXEL_SCALE = 6;

    function drawMapToCanvas(map, scale) {
        const canvas = document.createElement('canvas');
        canvas.width = AVATAR_COLS * scale;
        canvas.height = AVATAR_ROWS * scale;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;

        map.forEach((row, y) => {
            let x = 0;
            while (x < row.length) {
                const code = row[x];
                if (code === '.' || !PALETTE[code]) {
                    x++;
                    continue;
                }
                let run = 1;
                while (x + run < row.length && row[x + run] === code) {
                    run++;
                }
                ctx.fillStyle = PALETTE[code];
                ctx.fillRect(x * scale, y * scale, run * scale, scale);
                x += run;
            }
        });
        return canvas;
    }

    function createTintedCanvas(source, color) {
        const canvas = document.createElement('canvas');
        canvas.width = source.width;
        canvas.height = source.height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(source, 0, 0);
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        return canvas;
    }

    function createBakedFaceCanvas() {
        const raw = drawMapToCanvas(AVATAR_MAP, PIXEL_SCALE);
        const white = createTintedCanvas(raw, '#FFFFFF');

        // Pre-bake the white sticker outline and 6px hard shadow once to avoid 9x CSS drop-shadow filters
        const outlineOrtho = 5;
        const outlineDiag = 3;
        const shadowOffset = 9;
        const padL = outlineOrtho;
        const padT = outlineOrtho;
        const padR = outlineOrtho + shadowOffset;
        const padB = outlineOrtho + shadowOffset;

        const outW = raw.width + padL + padR;
        const outH = raw.height + padT + padB;

        const outlined = document.createElement('canvas');
        outlined.width = outW;
        outlined.height = outH;
        const oCtx = outlined.getContext('2d');
        oCtx.imageSmoothingEnabled = false;

        const offsets = [
            [outlineOrtho, 0], [-outlineOrtho, 0],
            [0, outlineOrtho], [0, -outlineOrtho],
            [outlineDiag, outlineDiag], [-outlineDiag, -outlineDiag],
            [outlineDiag, -outlineDiag], [-outlineDiag, outlineDiag]
        ];
        for (const [ox, oy] of offsets) {
            oCtx.drawImage(white, padL + ox, padT + oy);
        }
        oCtx.drawImage(raw, padL, padT);

        const blackShadow = createTintedCanvas(outlined, '#111111');

        const finalCanvas = document.createElement('canvas');
        finalCanvas.width = outW;
        finalCanvas.height = outH;
        finalCanvas.className = 'avatar-face-canvas';
        const fCtx = finalCanvas.getContext('2d');
        fCtx.imageSmoothingEnabled = false;
        fCtx.drawImage(blackShadow, shadowOffset, shadowOffset);
        fCtx.drawImage(outlined, 0, 0);

        finalCanvas.style.left = `${(-(padL / raw.width) * 100).toFixed(4)}%`;
        finalCanvas.style.top = `${(-(padT / raw.height) * 100).toFixed(4)}%`;
        finalCanvas.style.width = `${((outW / raw.width) * 100).toFixed(4)}%`;
        finalCanvas.style.height = `${((outH / raw.height) * 100).toFixed(4)}%`;
        return finalCanvas;
    }

    function createShadesCanvas() {
        const canvas = drawMapToCanvas(SHADES_MAP, PIXEL_SCALE);
        canvas.className = 'avatar-shades';
        return canvas;
    }

    function initAvatar() {
        const stage = document.getElementById('avatar-svg');
        const btn = document.getElementById('avatar-btn');
        const tiltEl = document.getElementById('avatar-tilt');
        const bubble = document.getElementById('speech-bubble');
        if (!stage || !btn || !tiltEl || !bubble) return;

        const faceCanvas = createBakedFaceCanvas();
        const shadesCanvas = createShadesCanvas();

        stage.appendChild(faceCanvas);
        stage.appendChild(shadesCanvas);

        const playShadesDrop = () => {
            if (prefersReducedMotion()) {
                shadesCanvas.classList.remove('is-dropping');
                return;
            }
            shadesCanvas.classList.remove('is-dropping');
            void shadesCanvas.offsetWidth;
            shadesCanvas.classList.add('is-dropping');
        };

        playShadesDrop();

        let bubbleTimer = null;
        btn.addEventListener('click', () => {
            if (avatarDockProgress >= 0.45) {
                bubble.classList.remove('is-visible');
                window.scrollTo({
                    top: 0,
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                });
                return;
            }
            playShadesDrop();
            bubble.classList.add('is-visible');
            clearTimeout(bubbleTimer);
            bubbleTimer = setTimeout(() => {
                bubble.classList.remove('is-visible');
            }, 2300);
        });

        // 3D Tilt following mouse (max ~16deg) with cached geometry & rAF coalescing
        if (finePointerQuery.matches) {
            const maxTilt = 16;
            let btnDocX = 0;
            let btnDocY = 0;
            let influenceRadius = 360;
            let pointerX = 0;
            let pointerY = 0;
            let tiltRaf = null;
            let isTilted = false;

            const backdrop = document.getElementById('avatar-backdrop');
            const measureBtnCenter = () => {
                const target = backdrop || btn;
                const rect = target.getBoundingClientRect();
                btnDocX = rect.left + window.scrollX + rect.width / 2;
                btnDocY = rect.top + window.scrollY + rect.height / 2;
                influenceRadius = Math.max(window.innerWidth * 0.45, 360);
            };

            const resetTilt = () => {
                if (!isTilted) return;
                isTilted = false;
                tiltEl.classList.remove('is-tilting');
                tiltEl.style.transform = '';
            };

            const applyTilt = () => {
                tiltRaf = null;
                if (prefersReducedMotion() || !isHeroVisible || avatarDockProgress > 0.02) {
                    resetTilt();
                    return;
                }
                const cx = btnDocX - window.scrollX;
                const cy = btnDocY - window.scrollY;
                const dx = pointerX - cx;
                const dy = pointerY - cy;
                const distSq = dx * dx + dy * dy;

                if (distSq > influenceRadius * influenceRadius) {
                    resetTilt();
                    return;
                }

                const normX = Math.max(-1, Math.min(1, dx / (influenceRadius * 0.65)));
                const normY = Math.max(-1, Math.min(1, dy / (influenceRadius * 0.65)));
                const rotY = normX * maxTilt;
                const rotX = -normY * maxTilt;
                if (!isTilted) {
                    isTilted = true;
                    tiltEl.classList.add('is-tilting');
                }
                tiltEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
            };

            measureBtnCenter();
            window.addEventListener('resize', measureBtnCenter, { passive: true });
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(measureBtnCenter);
            }

            onHeroVisibilityChange((visible) => {
                if (!visible) resetTilt();
            });

            window.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse' || prefersReducedMotion() || !isHeroVisible || avatarDockProgress > 0.02) {
                    if (isTilted) resetTilt();
                    return;
                }
                pointerX = e.clientX;
                pointerY = e.clientY;
                if (!tiltRaf) {
                    tiltRaf = requestAnimationFrame(applyTilt);
                }
            }, { passive: true });

            document.addEventListener('mouseleave', () => {
                if (tiltRaf) {
                    cancelAnimationFrame(tiltRaf);
                    tiltRaf = null;
                }
                resetTilt();
            });
        }
    }

    /* ================================================================
       1B. SCROLL-LINKED HEADER REVEAL & AVATAR DOCKING
       ================================================================ */
    function initScrollHeaderAvatar() {
        const header = document.getElementById('site-header');
        const slot = document.getElementById('nav-avatar-slot');
        const navBrand = document.getElementById('nav-brand');
        const backdrop = document.getElementById('avatar-backdrop');
        const blob = document.getElementById('avatar-blob');
        const circle = document.getElementById('avatar-circle');
        const dock = document.getElementById('avatar-dock');
        const btn = document.getElementById('avatar-btn');
        const tiltEl = document.getElementById('avatar-tilt');
        const bubble = document.getElementById('speech-bubble');

        if (!header || !slot || !backdrop || !dock || !btn || !tiltEl) return;

        if (navBrand) {
            navBrand.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                });
            });
        }

        let heroW = 0;
        let heroH = 0;
        let heroDocX = 0;
        let heroDocY = 0;
        let slotCenterX = 0;
        let slotCenterY = 0;
        let slotTargetW = 38;
        let startScroll = 10;
        let endScroll = 300;

        let currentP = 0;
        let targetP = 0;
        let rafId = null;
        let lastTime = 0;

        let stateFloating = false;
        let stateHeaderShown = false;
        let stateHeaderVisible = false;
        let stateDockedLabel = false;
        let stateBlobFaded = false;
        let stateTiltCleared = false;
        let lastNavP = '0';
        let lastFade = '1';

        const measure = () => {
            const wasFloating = dock.classList.contains('is-floating');
            const prevTransform = dock.style.transform;

            if (wasFloating) {
                dock.classList.remove('is-floating');
                dock.style.transform = '';
                dock.style.width = '';
                dock.style.height = '';
            }

            const dockRect = dock.getBoundingClientRect();
            const backdropRect = backdrop.getBoundingClientRect();
            const headerRect = header.getBoundingClientRect();
            const slotRect = slot.getBoundingClientRect();

            heroW = dockRect.width || 240;
            heroH = dockRect.height || 260;
            heroDocX = backdropRect.left + window.scrollX + backdropRect.width / 2;
            heroDocY = backdropRect.top + window.scrollY + backdropRect.height / 2;

            slotCenterX = slotRect.left + slotRect.width / 2;
            slotCenterY = (slotRect.top - headerRect.top) + slotRect.height / 2;
            slotTargetW = slotRect.width * 0.84;

            startScroll = 10;
            endScroll = Math.max(260, Math.min(440, heroDocY * 1.25));

            if (wasFloating) {
                dock.classList.add('is-floating');
                dock.style.width = `${heroW}px`;
                dock.style.height = `${heroH}px`;
                dock.style.transform = prevTransform;
            }
        };

        const applyProgress = (p) => {
            avatarDockProgress = p;

            if (p <= 0.001) {
                if (stateFloating) {
                    stateFloating = false;
                    dock.classList.remove('is-floating');
                    dock.style.transform = '';
                    dock.style.width = '';
                    dock.style.height = '';
                }
                stateTiltCleared = false;
                if (lastFade !== '1') {
                    lastFade = '1';
                    if (blob) blob.style.opacity = '1';
                    if (circle) circle.style.opacity = '1';
                }
                if (stateBlobFaded) {
                    stateBlobFaded = false;
                    if (blob) blob.classList.remove('is-faded');
                }
                if (lastNavP !== '0') {
                    lastNavP = '0';
                    header.style.setProperty('--nav-p', '0');
                }
                if (stateHeaderVisible || stateHeaderShown) {
                    stateHeaderVisible = false;
                    stateHeaderShown = false;
                    header.classList.remove('is-visible', 'is-shown');
                    header.inert = true;
                }
                if (stateDockedLabel) {
                    stateDockedLabel = false;
                    btn.setAttribute('aria-label', 'Omar pixel-art avatar. Click to replay sunglasses drop.');
                }
                return;
            }

            if (p > 0.02 && !stateTiltCleared) {
                stateTiltCleared = true;
                tiltEl.classList.remove('is-tilting');
                tiltEl.style.transform = '';
                if (bubble) bubble.classList.remove('is-visible');
            } else if (p <= 0.02) {
                stateTiltCleared = false;
            }

            // Very gentle start (p < 0.45 moves barely a few %), then smooth curved swoop at the end
            const u = Math.pow(p, 1.9);
            const t = u * u * (3 - 2 * u);
            const omt = 1 - t;

            // Start point follows hero gently at first without snapping above the header
            const p0X = heroDocX;
            const p0Y = Math.max(slotCenterY + 36, heroDocY - window.scrollY);

            // Quadratic Bezier control point dips low & left so the final stretch glides along a smooth arc
            const ctrlX = slotCenterX + (p0X - slotCenterX) * 0.25;
            const ctrlY = Math.max(slotCenterY + 135, p0Y + 42);

            const curX = omt * omt * p0X + 2 * omt * t * ctrlX + t * t * slotCenterX;
            const curY = omt * omt * p0Y + 2 * omt * t * ctrlY + t * t * slotCenterY;

            const targetScale = slotTargetW / heroW;
            const curScale = 1 + (targetScale - 1) * t;

            if (!stateFloating) {
                stateFloating = true;
                dock.classList.add('is-floating');
                dock.style.width = `${heroW}px`;
                dock.style.height = `${heroH}px`;
            }
            dock.style.transform = `translate3d(${(curX - heroW / 2).toFixed(2)}px, ${(curY - heroH / 2).toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;

            const navP = Math.max(0, Math.min(1, (p - 0.35) / 0.55));
            const navPStr = navP.toFixed(4);
            if (navPStr !== lastNavP) {
                lastNavP = navPStr;
                header.style.setProperty('--nav-p', navPStr);
            }

            const navShown = navP > 0.01;
            if (navShown !== stateHeaderShown) {
                stateHeaderShown = navShown;
                header.classList.toggle('is-shown', navShown);
            }

            const navVisible = navP > 0.25;
            if (navVisible !== stateHeaderVisible) {
                stateHeaderVisible = navVisible;
                header.classList.toggle('is-visible', navVisible);
                header.inert = !navVisible;
            }

            const fade = Math.max(0, Math.min(1, 1 - Math.max(0, p - 0.2) * 1.55));
            const fadeStr = fade.toFixed(3);
            if (fadeStr !== lastFade) {
                lastFade = fadeStr;
                if (blob) blob.style.opacity = fadeStr;
                if (circle) circle.style.opacity = fadeStr;
            }
            const blobFaded = fade <= 0.01;
            if (blobFaded !== stateBlobFaded) {
                stateBlobFaded = blobFaded;
                if (blob) blob.classList.toggle('is-faded', blobFaded);
            }

            const isDocked = p >= 0.45;
            if (isDocked !== stateDockedLabel) {
                stateDockedLabel = isDocked;
                btn.setAttribute(
                    'aria-label',
                    isDocked
                        ? 'Omar Khateeb — back to top'
                        : 'Omar pixel-art avatar. Click to replay sunglasses drop.'
                );
            }
        };

        const computeTarget = () => {
            if (prefersReducedMotion()) {
                targetP = window.scrollY > endScroll * 0.55 ? 1 : 0;
                currentP = targetP;
                applyProgress(currentP);
                return;
            }
            const raw = (window.scrollY - startScroll) / (endScroll - startScroll);
            targetP = Math.max(0, Math.min(1, raw));
        };

        const step = (now) => {
            if (prefersReducedMotion()) {
                rafId = null;
                return;
            }
            const dt = lastTime ? Math.min(0.25, (now - lastTime) / 1000) : 0.016;
            lastTime = now;
            const alpha = 1 - Math.exp(-dt * 20);
            const diff = targetP - currentP;
            if (Math.abs(diff) > 0.0008) {
                currentP += diff * alpha;
                applyProgress(currentP);
                rafId = requestAnimationFrame(step);
            } else {
                currentP = targetP;
                applyProgress(currentP);
                rafId = null;
                lastTime = 0;
            }
        };

        const onScroll = () => {
            computeTarget();
            if (prefersReducedMotion()) return;
            if (Math.abs(targetP - currentP) <= 0.0008) {
                if (!rafId && currentP !== targetP) {
                    currentP = targetP;
                    applyProgress(currentP);
                }
                return;
            }
            if (!rafId) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(step);
            }
        };

        measure();
        computeTarget();
        currentP = targetP;
        applyProgress(currentP);

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', () => {
            measure();
            computeTarget();
            currentP = targetP;
            applyProgress(currentP);
        }, { passive: true });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                measure();
                computeTarget();
                currentP = targetP;
                applyProgress(currentP);
            });
        }
    }

    /* ================================================================
       2. HEADLINE VARIABLE WEIGHT BY CURSOR DISTANCE (200..800)
       ================================================================ */
    function initHeroLetterWeights() {
        const title = document.getElementById('hero-title');
        if (!title) return;

        const text = title.textContent.trim();
        title.textContent = '';

        const chars = [];
        text.split(' ').forEach((word, wordIdx, words) => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'hero-word';

            for (const ch of word) {
                const charSpan = document.createElement('span');
                charSpan.className = 'hero-char';
                charSpan.textContent = ch;
                charSpan.style.setProperty('--char-wght', '760');
                wordSpan.appendChild(charSpan);
                chars.push({ el: charSpan, current: 760, target: 760, docX: 0, docY: 0, lastWght: 760 });
            }

            title.appendChild(wordSpan);
            if (wordIdx < words.length - 1) {
                title.appendChild(document.createTextNode(' '));
            }
        });

        let titleDocBox = { left: 0, right: 0, top: 0, bottom: 0 };
        let cachedTwoSigmaSq = 2 * 110 * 110;

        const measureCenters = () => {
            const sx = window.scrollX;
            const sy = window.scrollY;
            const tRect = title.getBoundingClientRect();
            titleDocBox = {
                left: tRect.left + sx,
                right: tRect.right + sx,
                top: tRect.top + sy,
                bottom: tRect.bottom + sy
            };
            const sigma = Math.max(85, Math.min(145, window.innerWidth * 0.11));
            cachedTwoSigmaSq = 2 * sigma * sigma;

            chars.forEach((item) => {
                const r = item.el.getBoundingClientRect();
                item.docX = r.left + sx + r.width / 2;
                item.docY = r.top + sy + r.height / 2;
            });
        };

        measureCenters();
        window.addEventListener('resize', measureCenters, { passive: true });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(measureCenters);
        }

        if (!finePointerQuery.matches) return;

        let pointerActive = false;
        let docPointerX = 0;
        let docPointerY = 0;
        let rafId = null;

        const step = () => {
            if (prefersReducedMotion()) {
                chars.forEach((c) => {
                    if (c.lastWght !== 760) {
                        c.lastWght = 760;
                        c.current = 760;
                        c.el.style.setProperty('--char-wght', '760');
                    }
                });
                rafId = null;
                return;
            }

            let needsMore = false;

            chars.forEach((item) => {
                if (pointerActive && isHeroVisible) {
                    const dx = docPointerX - item.docX;
                    const dy = docPointerY - item.docY;
                    const dSq = dx * dx + dy * dy;
                    const falloff = Math.exp(-dSq / cachedTwoSigmaSq);
                    item.target = 200 + 600 * falloff;
                } else {
                    item.target = 760;
                }

                const diff = item.target - item.current;
                if (Math.abs(diff) > 0.6) {
                    item.current += diff * 0.24;
                    needsMore = true;
                } else {
                    item.current = item.target;
                }
                const rounded = Math.round(item.current);
                if (rounded !== item.lastWght) {
                    item.lastWght = rounded;
                    item.el.style.setProperty('--char-wght', String(rounded));
                }
            });

            if (needsMore) {
                rafId = requestAnimationFrame(step);
            } else {
                rafId = null;
            }
        };

        const trigger = () => {
            if (!rafId && !prefersReducedMotion()) {
                rafId = requestAnimationFrame(step);
            }
        };

        onHeroVisibilityChange((visible) => {
            if (!visible && pointerActive) {
                pointerActive = false;
                trigger();
            }
        });

        window.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
            if (!isHeroVisible && !pointerActive) return;

            const px = e.clientX + window.scrollX;
            const py = e.clientY + window.scrollY;
            const pad = 220;
            const nearTitle =
                isHeroVisible &&
                px >= titleDocBox.left - pad &&
                px <= titleDocBox.right + pad &&
                py >= titleDocBox.top - pad &&
                py <= titleDocBox.bottom + pad;

            if (!nearTitle && !pointerActive) return;

            pointerActive = nearTitle;
            docPointerX = px;
            docPointerY = py;
            trigger();
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            if (!pointerActive) return;
            pointerActive = false;
            trigger();
        });
    }

    /* ================================================================
       3. TV 4x2 REMOTE FOCUS RING ANIMATION
       ================================================================ */
    function initTvFocusRing() {
        const ring = document.getElementById('tv-focus-ring');
        if (!ring) return;

        // Coordinates align directly over the 4x2 poster cards in assets/project-2.webp
        const positions = [
            { left: 19.3, top: 7.5, width: 12.8, height: 38.3 },
            { left: 33.1, top: 7.5, width: 15.2, height: 38.3 },
            { left: 49.3, top: 7.5, width: 15.2, height: 38.3 },
            { left: 65.5, top: 7.5, width: 15.1, height: 38.3 },
            { left: 64.8, top: 58.3, width: 13.0, height: 33.3 },
            { left: 50.5, top: 58.3, width: 12.9, height: 33.3 },
            { left: 36.4, top: 58.3, width: 12.9, height: 33.3 },
            { left: 22.2, top: 58.3, width: 12.9, height: 33.3 }
        ];

        const base = { left: 19.3, top: 7.5, width: 12.8, height: 38.3 };
        let idx = 0;
        const applyPos = (pos) => {
            const tx = (pos.left / base.width) * 100;
            const ty = (pos.top / base.height) * 100;
            const sx = pos.width / base.width;
            const sy = pos.height / base.height;
            ring.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        };

        applyPos(positions[0]);

        let timer = null;
        const start = () => {
            if (timer || prefersReducedMotion()) return;
            timer = setInterval(() => {
                idx = (idx + 1) % positions.length;
                applyPos(positions[idx]);
            }, 1300);
        };

        const stop = () => {
            clearInterval(timer);
            timer = null;
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !prefersReducedMotion()) {
                    start();
                } else {
                    stop();
                }
            });
        }, { threshold: 0.15 });

        observer.observe(ring.parentElement);

        motionQuery.addEventListener('change', () => {
            if (prefersReducedMotion()) stop();
            else start();
        });
    }

    /* ================================================================
       4. SCROLL BACKGROUND TRANSITIONS (IntersectionObserver)
       ================================================================ */
    function initScrollThemes() {
        const sections = Array.from(document.querySelectorAll('section[data-bg]'));
        if (!sections.length) return;

        let currentTheme = 'sand';
        let scrollBottomThreshold = document.documentElement.scrollHeight - 48;
        let wasNearBottom = false;
        let scrollRaf = null;

        const setTheme = (theme) => {
            if (!theme || theme === currentTheme) return;
            currentTheme = theme;
            document.body.classList.remove('theme-sand', 'theme-yellow', 'theme-cobalt');
            document.body.classList.add(`theme-${theme}`);
        };

        const visibleMap = new Map();

        const updateScrollThreshold = () => {
            scrollBottomThreshold = document.documentElement.scrollHeight - 48;
        };

        const pickTheme = () => {
            // Check bottom of page first so short screens always hit cobalt on Contact
            const nearBottom = window.innerHeight + window.scrollY >= scrollBottomThreshold;
            wasNearBottom = nearBottom;
            if (nearBottom) {
                setTheme('cobalt');
                return;
            }

            let bestSection = null;
            let bestRatio = 0;
            sections.forEach((sec) => {
                const ratio = visibleMap.get(sec) || 0;
                if (ratio > bestRatio) {
                    bestRatio = ratio;
                    bestSection = sec;
                }
            });

            if (bestSection) {
                setTheme(bestSection.dataset.bg);
            }
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                visibleMap.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
            });
            pickTheme();
        }, {
            threshold: [0, 0.15, 0.3, 0.5, 0.75],
            rootMargin: '-18% 0px -18% 0px'
        });

        sections.forEach((sec) => observer.observe(sec));

        window.addEventListener('scroll', () => {
            if (scrollRaf) return;
            scrollRaf = requestAnimationFrame(() => {
                scrollRaf = null;
                const nearBottom = window.innerHeight + window.scrollY >= scrollBottomThreshold;
                if (nearBottom !== wasNearBottom) {
                    pickTheme();
                }
            });
        }, { passive: true });

        window.addEventListener('resize', () => {
            updateScrollThreshold();
            pickTheme();
        }, { passive: true });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(updateScrollThreshold);
        }
    }

    /* ================================================================
       5. SKILL CHIPS HOOP TOSS GAME (PHYSICS + SCORING + WIN)
       ================================================================ */
    function initSkillChips() {
        const board = document.getElementById('skills-board');
        if (!board) return;

        const chipEls = Array.from(board.querySelectorAll('.skill-chip'));
        if (!chipEls.length) return;

        const scoreEl = document.getElementById('skills-score');
        const timerEl = document.getElementById('skills-timer');
        const resetBtn = document.getElementById('skills-reset');
        const hoopEl = document.getElementById('skills-hoop');
        const backboardEl = document.getElementById('hoop-backboard');
        const rimEl = document.getElementById('hoop-rim');
        const calloutEl = document.getElementById('hoop-callout');
        const trayEl = document.getElementById('skills-tray');
        const trayEmptyEl = document.getElementById('skills-tray-empty');
        const winEl = document.getElementById('skills-win');
        const winTimeValEl = document.getElementById('skills-win-time-val');
        const winBestEl = document.getElementById('skills-win-best');
        const playAgainBtn = document.getElementById('skills-play-again');

        const chips = [];
        let boardW = board.clientWidth;
        let boardH = board.clientHeight;
        let floorLimit = boardH - 12;
        let hasDropped = false;
        let simRunning = false;
        let rafId = null;

        let scoredCount = 0;
        let won = false;
        let timerRunning = false;
        let timerStartMs = 0;
        let timerInterval = null;
        let runGeneration = 0;
        let calloutTimer = null;
        let rimAnimTimer = null;
        let netAnimTimer = null;
        let activeDrag = null;

        const BEST_TIME_KEY = 'omar-skills-best-time';
        const pad = 12;
        const gravity = 0.58;
        const bounce = 0.45;
        const floorFriction = 0.92;
        const airDrag = 0.996;

        const hoop = {
            left: 0,
            top: 0,
            bbLeft: 0,
            bbRight: 0,
            bbTop: 0,
            bbBottom: 0,
            rimLeft: 0,
            rimRight: 0,
            rimY: 0
        };

        const measureHoop = () => {
            if (!hoopEl || !backboardEl || !rimEl) return;
            const hl = hoopEl.offsetLeft;
            const ht = hoopEl.offsetTop;
            hoop.left = hl;
            hoop.top = ht;
            hoop.bbLeft = hl + backboardEl.offsetLeft;
            hoop.bbRight = hoop.bbLeft + backboardEl.offsetWidth;
            hoop.bbTop = ht + backboardEl.offsetTop;
            hoop.bbBottom = hoop.bbTop + backboardEl.offsetHeight;
            hoop.rimLeft = hl + rimEl.offsetLeft;
            hoop.rimRight = hoop.bbLeft;
            hoop.rimY = ht + rimEl.offsetTop + rimEl.offsetHeight / 2;
        };

        const measureFloor = () => {
            boardW = board.clientWidth;
            boardH = board.clientHeight;
            floorLimit = trayEl ? Math.max(pad + 80, trayEl.offsetTop - 8) : boardH - pad;
        };

        const measureSizes = () => {
            measureFloor();
            measureHoop();
            chips.forEach((c) => {
                c.w = c.el.offsetWidth || c.w || 90;
                c.h = c.el.offsetHeight || c.h || 42;
            });
        };

        chipEls.forEach((el, i) => {
            const angle = (Math.random() * 10 - 5).toFixed(2);
            chips.push({
                el,
                label: el.textContent.trim(),
                tone: el.dataset.tone || 'sand',
                x: 20,
                y: -80 - i * 40,
                prevCy: -80 - i * 40,
                vx: 0,
                vy: 0,
                w: el.offsetWidth || 90,
                h: el.offsetHeight || 42,
                angle: Number(angle),
                dragging: false,
                thrownByUser: false,
                hitBackboard: false,
                hitRim: false,
                noPileFrames: 0,
                scoring: false,
                scored: false,
                samples: []
            });
        });

        measureSizes();

        const updateScoreHud = () => {
            if (scoreEl) scoreEl.textContent = `${scoredCount} / ${chips.length}`;
        };

        const stopTimer = () => {
            timerRunning = false;
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
            }
        };

        const startTimerIfNeeded = () => {
            if (timerRunning || won) return;
            timerRunning = true;
            timerStartMs = performance.now();
            if (timerEl) timerEl.textContent = '0.0s';
            timerInterval = setInterval(() => {
                if (!timerRunning || won) return;
                const elapsed = (performance.now() - timerStartMs) / 1000;
                if (timerEl) timerEl.textContent = `${elapsed.toFixed(1)}s`;
            }, 100);
        };

        const showCallout = (text) => {
            if (!calloutEl || prefersReducedMotion()) return;
            calloutEl.textContent = text;
            calloutEl.classList.remove('is-pop');
            void calloutEl.offsetWidth;
            calloutEl.classList.add('is-pop');
            clearTimeout(calloutTimer);
            calloutTimer = setTimeout(() => {
                calloutEl.classList.remove('is-pop');
            }, 780);
        };

        const triggerNetAnim = () => {
            if (!hoopEl || prefersReducedMotion()) return;
            hoopEl.classList.remove('is-scored');
            void hoopEl.offsetWidth;
            hoopEl.classList.add('is-scored');
            clearTimeout(netAnimTimer);
            netAnimTimer = setTimeout(() => {
                hoopEl.classList.remove('is-scored');
            }, 440);
        };

        const triggerRimHit = () => {
            if (!hoopEl || prefersReducedMotion()) return;
            if (hoopEl.classList.contains('is-rim-hit')) return;
            hoopEl.classList.add('is-rim-hit');
            clearTimeout(rimAnimTimer);
            rimAnimTimer = setTimeout(() => {
                hoopEl.classList.remove('is-rim-hit');
            }, 270);
        };

        const spawnConfetti = () => {
            if (prefersReducedMotion()) return;
            const colors = ['#FFB400', '#1E40FF', '#F4EFE8', '#FFFCF6'];
            const originX = hoop.rimLeft ? (hoop.rimLeft + hoop.rimRight) / 2 : boardW / 2;
            const originY = hoop.rimY || boardH * 0.35;
            const created = [];

            for (let i = 0; i < 22; i++) {
                const dot = document.createElement('span');
                dot.className = 'confetti-dot';
                const angle = (Math.PI * 2 * i) / 22 + (Math.random() * 0.3 - 0.15);
                const dist = 65 + Math.random() * 145;
                const cx = Math.cos(angle) * dist;
                const cy = Math.sin(angle) * dist - 35;
                const cr = Math.round(Math.random() * 540 - 270);

                dot.style.left = `${originX}px`;
                dot.style.top = `${originY}px`;
                dot.style.background = colors[i % colors.length];
                dot.style.setProperty('--cx', `${cx.toFixed(1)}px`);
                dot.style.setProperty('--cy', `${cy.toFixed(1)}px`);
                dot.style.setProperty('--cr', `${cr}deg`);
                board.appendChild(dot);
                created.push(dot);
            }

            setTimeout(() => {
                created.forEach((el) => el.remove());
            }, 1050);
        };

        const handleWin = () => {
            if (won) return;
            won = true;
            activeDrag = null;
            board.classList.remove('is-dragging-chip');
            board.classList.add('is-won');
            const elapsed = timerRunning ? Math.max(0.1, (performance.now() - timerStartMs) / 1000) : 0.0;
            stopTimer();
            const formatted = `${elapsed.toFixed(1)}s`;
            if (timerEl) timerEl.textContent = formatted;

            if (winTimeValEl) {
                winTimeValEl.textContent = formatted;
            }

            let bestLabel = '';
            let isNewBest = false;
            try {
                const prevRaw = localStorage.getItem(BEST_TIME_KEY);
                const prevBest = prevRaw ? parseFloat(prevRaw) : NaN;
                if (Number.isNaN(prevBest) || elapsed < prevBest) {
                    localStorage.setItem(BEST_TIME_KEY, elapsed.toFixed(1));
                    bestLabel = 'New best!';
                    isNewBest = true;
                } else {
                    bestLabel = `Best ${prevBest.toFixed(1)}s`;
                }
            } catch (_) {
                bestLabel = '';
            }

            if (winBestEl) {
                winBestEl.textContent = bestLabel;
                winBestEl.classList.toggle('is-new-best', isNewBest);
            }

            spawnConfetti();
            if (winEl) {
                winEl.hidden = false;
            }
        };

        const appendTrayPill = (c) => {
            if (!trayEl) return;
            if (trayEmptyEl) trayEmptyEl.hidden = true;
            const pill = document.createElement('span');
            pill.className = 'tray-pill';
            pill.dataset.tone = c.tone;
            pill.textContent = c.label;
            trayEl.appendChild(pill);
            measureFloor();
            chips.forEach((chip) => {
                if (chip.scored || chip.scoring || chip.dragging) return;
                const maxY = Math.max(pad, floorLimit - chip.h);
                if (chip.y > maxY) {
                    chip.y = maxY;
                    renderChip(chip);
                }
            });
        };

        const scoreChip = (c, immediate = false) => {
            if (c.scored || c.scoring) return;
            c.scoring = true;
            c.dragging = false;
            c.el.classList.remove('is-dragging');
            c.vx = 0;
            c.vy = 0;

            scoredCount += 1;
            updateScoreHud();

            if (!immediate) {
                const label = c.hitBackboard ? 'BANK SHOT!' : c.hitRim ? 'NICE!' : 'SWISH!';
                showCallout(label);
                triggerNetAnim();
            }

            const gen = runGeneration;
            const finalize = () => {
                if (gen !== runGeneration) return;
                c.scoring = false;
                c.scored = true;
                c.el.classList.remove('is-scoring');
                c.el.classList.add('is-collected');
                appendTrayPill(c);
                if (scoredCount >= chips.length) {
                    handleWin();
                }
            };

            if (immediate || prefersReducedMotion()) {
                finalize();
                return;
            }

            c.el.classList.add('is-scoring');
            c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${(c.y + 30).toFixed(1)}px, 0) scale(0.65) rotate(${c.angle}deg)`;
            setTimeout(finalize, 220);
        };

        const computeHomePositions = () => {
            measureSizes();
            const gapX = 12;
            const playRight = hoop.rimLeft > pad + 180 ? hoop.rimLeft - 24 : boardW - pad;
            const maxRowW = Math.max(160, playRight - pad);
            const rows = [];
            let currentRow = [];
            let rowW = 0;

            chips.forEach((c) => {
                const addW = currentRow.length ? c.w + gapX : c.w;
                if (rowW + addW > maxRowW && currentRow.length) {
                    rows.push({ items: currentRow, width: rowW });
                    currentRow = [c];
                    rowW = c.w;
                } else {
                    currentRow.push(c);
                    rowW += addW;
                }
            });
            if (currentRow.length) rows.push({ items: currentRow, width: rowW });

            const totalRowsH = rows.length * 52;
            let startY = Math.max(54, floorLimit - totalRowsH);

            rows.forEach((row, rowIdx) => {
                let cursorX = Math.max(pad, pad + (maxRowW - row.width) / 2);
                row.items.forEach((c) => {
                    c.homeX = cursorX;
                    c.homeY = startY;
                    c.homeRow = rowIdx;
                    cursorX += c.w + gapX;
                });
                startY += 52;
            });
        };

        const renderChip = (c) => {
            c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) rotate(${c.angle}deg)`;
        };

        const placeStaticLayout = () => {
            computeHomePositions();
            chips.forEach((c) => {
                if (c.scored || c.scoring) return;
                c.x = c.homeX;
                c.y = c.homeY;
                c.prevCy = c.y + c.h / 2;
                c.vx = 0;
                c.vy = 0;
                renderChip(c);
            });
        };

        const prepareDropFromAbove = () => {
            computeHomePositions();
            const safeMaxX = hoop.rimLeft > pad + 180 ? hoop.rimLeft - 24 : boardW - pad;
            const rowCount = Math.max(1, ...chips.map((c) => (c.homeRow || 0) + 1));
            chips.forEach((c) => {
                if (c.scored || c.scoring) return;
                const clampedHomeX = Math.min(c.homeX, Math.max(pad, safeMaxX - c.w));
                const rowFromBottom = (rowCount - 1) - (c.homeRow || 0);
                c.x = Math.max(pad, Math.min(Math.max(pad, safeMaxX - c.w), clampedHomeX + (Math.random() * 6 - 3)));
                c.y = -c.h - 24 - rowFromBottom * 56 - Math.random() * 14;
                c.prevCy = c.y + c.h / 2;
                c.vx = (Math.random() - 0.5) * 0.45;
                c.vy = 1.0 + Math.random() * 0.8;
                renderChip(c);
            });
        };

        const resolveHoopCollisions = (c) => {
            if (!hoopEl || c.dragging || c.scored || c.scoring) return;

            // Backboard solid collision
            if (
                c.x < hoop.bbRight &&
                c.x + c.w > hoop.bbLeft &&
                c.y < hoop.bbBottom &&
                c.y + c.h > hoop.bbTop
            ) {
                const olLeft = (c.x + c.w) - hoop.bbLeft;
                const olRight = hoop.bbRight - c.x;
                const olTop = (c.y + c.h) - hoop.bbTop;
                const olBottom = hoop.bbBottom - c.y;
                const minOl = Math.min(olLeft, olRight, olTop, olBottom);

                if (minOl === olLeft) {
                    c.x = hoop.bbLeft - c.w;
                    c.vx = -Math.abs(c.vx) * 0.58;
                } else if (minOl === olRight) {
                    c.x = hoop.bbRight;
                    c.vx = Math.abs(c.vx) * 0.58;
                } else if (minOl === olTop) {
                    c.y = hoop.bbTop - c.h;
                    c.vy = -Math.abs(c.vy) * 0.55;
                } else {
                    c.y = hoop.bbBottom;
                    c.vy = Math.abs(c.vy) * 0.55;
                }
                c.hitBackboard = true;
            }

            // Front rim lip bumper (only catches shots near the left edge or hitting from underneath)
            const cx = c.x + c.w / 2;
            const cy = c.y + c.h / 2;
            const rimRadius = 6;
            const lipZone = c.vy >= -4 && cx < hoop.rimLeft + Math.min(26, c.w * 0.35);

            if (lipZone) {
                const closestX = Math.max(c.x, Math.min(hoop.rimLeft, c.x + c.w));
                const closestY = Math.max(c.y, Math.min(hoop.rimY, c.y + c.h));
                const dx = closestX - hoop.rimLeft;
                const dy = closestY - hoop.rimY;
                const dSq = dx * dx + dy * dy;

                if (dSq < rimRadius * rimRadius) {
                    const dist = Math.sqrt(dSq) || 0.001;
                    const nx = dx / dist;
                    const ny = dy / dist;
                    const push = rimRadius - dist + 0.5;
                    c.x += nx * push;
                    c.y += ny * push;

                    const dot = c.vx * nx + c.vy * ny;
                    if (dot < 0) {
                        c.vx -= 1.52 * dot * nx;
                        c.vy -= 1.52 * dot * ny;
                    }
                    c.hitRim = true;
                    triggerRimHit();
                }
            }
        };

        const resolveCollisions = (maxFloorY) => {
            let separated = false;
            const passes = 4;
            for (let pass = 0; pass < passes; pass++) {
                for (let i = 0; i < chips.length; i++) {
                    const a = chips[i];
                    if (a.dragging || a.scored || a.scoring || a.noPileFrames > 0) continue;
                    for (let j = i + 1; j < chips.length; j++) {
                        const b = chips[j];
                        if (b.dragging || b.scored || b.scoring || b.noPileFrames > 0) continue;
                        const ax = a.x + a.w / 2;
                        const ay = a.y + a.h / 2;
                        const bx = b.x + b.w / 2;
                        const by = b.y + b.h / 2;

                        const overlapX = (a.w + b.w) / 2 + 6 - Math.abs(ax - bx);
                        const overlapY = (a.h + b.h) / 2 + 5 - Math.abs(ay - by);

                        if (overlapX > 0 && overlapY > 0) {
                            separated = true;
                            const maxXa = Math.max(pad, boardW - pad - a.w);
                            const maxXb = Math.max(pad, boardW - pad - b.w);
                            const maxYa = Math.max(pad, maxFloorY - a.h);
                            const maxYb = Math.max(pad, maxFloorY - b.h);

                            if (overlapX < overlapY) {
                                const dir = ax < bx ? -1 : 1;
                                const push = overlapX * 0.5;
                                a.x = Math.max(pad, Math.min(maxXa, a.x + dir * push));
                                b.x = Math.max(pad, Math.min(maxXb, b.x - dir * push));
                                if (pass === 0) {
                                    const avgVx = (a.vx + b.vx) * 0.5;
                                    a.vx = avgVx + dir * 0.45;
                                    b.vx = avgVx - dir * 0.45;
                                }
                            } else {
                                const aUpper = ay <= by;
                                const upper = aUpper ? a : b;
                                const lower = aUpper ? b : a;
                                const maxYUpper = aUpper ? maxYa : maxYb;
                                const maxYLower = aUpper ? maxYb : maxYa;
                                const lowerOnFloor = lower.y >= maxYLower - 1.5;

                                if (lowerOnFloor) {
                                    upper.y = Math.max(pad, Math.min(maxYUpper, upper.y - overlapY));
                                } else {
                                    upper.y = Math.max(pad, Math.min(maxYUpper, upper.y - overlapY * 0.65));
                                    lower.y = Math.max(pad, Math.min(maxYLower, lower.y + overlapY * 0.35));
                                }

                                if (pass === 0) {
                                    if (upper.vy > 0) upper.vy = -upper.vy * 0.2;
                                    upper.vx *= 0.94;
                                    const dxCenter = (upper.x + upper.w / 2) - (lower.x + lower.w / 2);
                                    if (Math.abs(dxCenter) < Math.min(upper.w, lower.w) * 0.45 && lower.y > maxFloorY - lower.h - upper.h - 20) {
                                        const nudgeDir = dxCenter === 0 ? (upper.x < boardW / 2 ? 1 : -1) : Math.sign(dxCenter);
                                        upper.vx += nudgeDir * 0.6;
                                    }
                                }
                            }
                        }
                    }
                }
            }
            return separated;
        };

        const applyHoopMagnet = (c, maxFloorY) => {
            if (!hoopEl || !c.thrownByUser || c.dragging || c.scored || c.scoring) return;
            const cy = c.y + c.h / 2;
            const onFloor = c.y >= maxFloorY - c.h - 6;
            if (onFloor || cy > hoop.bbBottom + 24) return;

            const targetX = (hoop.rimLeft + hoop.rimRight) / 2;
            const targetY = hoop.rimY - 6;
            const cx = c.x + c.w / 2;
            const dx = targetX - cx;
            const dy = targetY - cy;
            const dist = Math.hypot(dx, dy);
            const magnetRadius = Math.min(200, Math.max(130, boardW * 0.22));

            if (dist <= 1 || dist >= magnetRadius) return;

            const falloff = Math.pow(1 - dist / magnetRadius, 1.15);
            // Predict short lookahead so already well-aimed fast arcs aren't pushed past the rim
            const lookahead = dist < 95 ? 4.5 : 6.0;
            const leadDx = targetX - (cx + c.vx * lookahead);
            const pullX = Math.max(-1, Math.min(1, leadDx / 48));

            c.vx += pullX * (0.14 + 0.30 * falloff);

            // Gently settle descending shots above the rim without flattening rising arcs
            if (c.vy >= -1.5 && cy <= hoop.rimY + 10) {
                const ny = dy / dist;
                if (ny > 0) {
                    c.vy += ny * (0.05 + 0.14 * falloff);
                }
            }
        };

        const tick = () => {
            if (prefersReducedMotion()) {
                simRunning = false;
                board.classList.remove('is-simulating');
                placeStaticLayout();
                return;
            }

            let anyMoving = false;
            const maxFloorY = floorLimit;

            chips.forEach((c) => {
                if (c.scored || c.scoring) return;

                if (c.dragging) {
                    c.prevCy = c.y + c.h / 2;
                    anyMoving = true;
                    return;
                }

                c.prevCy = c.y + c.h / 2;
                if (c.noPileFrames > 0) c.noPileFrames -= 1;

                c.vy += gravity;
                applyHoopMagnet(c, maxFloorY);
                c.vx *= airDrag;
                c.vy *= airDrag;

                c.x += c.vx;
                c.y += c.vy;

                resolveHoopCollisions(c);

                const currCx = c.x + c.w / 2;
                const currCy = c.y + c.h / 2;
                if (
                    c.thrownByUser &&
                    c.vy > 0 &&
                    c.prevCy <= hoop.rimY + 8 &&
                    currCy >= hoop.rimY - 2 &&
                    currCx >= hoop.rimLeft + 8 &&
                    currCx <= hoop.bbLeft - 4
                ) {
                    scoreChip(c, false);
                    return;
                }

                const maxX = Math.max(pad, boardW - pad - c.w);
                const maxY = Math.max(pad, maxFloorY - c.h);

                if (c.x < pad) {
                    c.x = pad;
                    c.vx = Math.abs(c.vx) * bounce;
                } else if (c.x > maxX) {
                    c.x = maxX;
                    c.vx = -Math.abs(c.vx) * bounce;
                }

                if (c.y > maxY) {
                    c.y = maxY;
                    if (Math.abs(c.vy) > 1.2) {
                        c.vy = -c.vy * bounce;
                    } else {
                        c.vy = 0;
                        c.hitBackboard = false;
                        c.hitRim = false;
                    }
                    c.vx *= floorFriction;
                } else if (c.y < pad && c.vy < 0 && hasDropped) {
                    c.y = pad;
                    c.vy = Math.abs(c.vy) * bounce;
                }

                if (Math.abs(c.vx) > 0.08 || Math.abs(c.vy) > 0.08 || c.y < maxY - 1) {
                    anyMoving = true;
                } else {
                    c.vx = 0;
                    c.vy = 0;
                    c.thrownByUser = false;
                }
            });

            if (resolveCollisions(maxFloorY)) {
                anyMoving = true;
            }

            chips.forEach((c) => {
                if (c.scored || c.scoring || c.dragging) return;
                const maxX = Math.max(pad, boardW - pad - c.w);
                const maxY = Math.max(pad, maxFloorY - c.h);
                c.x = Math.max(pad, Math.min(maxX, c.x));
                if (c.y > maxY) c.y = maxY;
                renderChip(c);
            });

            if (anyMoving) {
                rafId = requestAnimationFrame(tick);
            } else {
                simRunning = false;
                rafId = null;
                board.classList.remove('is-simulating');
            }
        };

        const ensureSim = () => {
            if (!simRunning && !prefersReducedMotion()) {
                simRunning = true;
                board.classList.add('is-simulating');
                rafId = requestAnimationFrame(tick);
            }
        };

        let pointerTouchingPage = false;
        let hasCenteredOnStart = false;
        window.addEventListener('touchstart', (e) => {
            pointerTouchingPage = e.touches.length > 0;
        }, { passive: true });
        window.addEventListener('touchend', (e) => {
            pointerTouchingPage = e.touches.length > 0;
        }, { passive: true });
        window.addEventListener('touchcancel', (e) => {
            pointerTouchingPage = e.touches.length > 0;
        }, { passive: true });

        const getBoardVisibilityRatio = () => {
            const rect = board.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            if (rect.height <= 0 || vh <= 0) return 0;
            const visibleTop = Math.max(0, rect.top);
            const visibleBottom = Math.min(vh, rect.bottom);
            const visibleH = Math.max(0, visibleBottom - visibleTop);
            return visibleH / Math.min(rect.height, vh);
        };

        const centerBoardIfNeeded = (force = false) => {
            if (won || activeDrag) return;
            const rect = board.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            const boardCenter = rect.top + rect.height / 2;
            const viewportCenter = vh / 2;
            const clipped = rect.top < 12 || rect.bottom > vh - 12;
            const offCenter = Math.abs(boardCenter - viewportCenter) > 44;
            if (force || clipped || offCenter) {
                hasCenteredOnStart = true;
                board.scrollIntoView({
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                    block: 'center'
                });
            } else {
                hasCenteredOnStart = true;
            }
        };

        const resetGame = () => {
            runGeneration += 1;
            stopTimer();
            activeDrag = null;
            scoredCount = 0;
            won = false;
            board.classList.remove('is-won', 'is-dragging-chip');
            updateScoreHud();
            if (timerEl) timerEl.textContent = '0.0s';
            if (winEl) winEl.hidden = true;

            if (trayEl) {
                trayEl.querySelectorAll('.tray-pill').forEach((p) => p.remove());
            }
            if (trayEmptyEl) trayEmptyEl.hidden = false;

            chips.forEach((c) => {
                c.dragging = false;
                c.thrownByUser = false;
                c.hitBackboard = false;
                c.hitRim = false;
                c.scoring = false;
                c.scored = false;
                c.noPileFrames = 0;
                c.el.classList.remove('is-dragging', 'is-scoring', 'is-collected');
            });

            measureSizes();
            hasDropped = true;
            board.classList.add('is-started');

            if (prefersReducedMotion()) {
                placeStaticLayout();
            } else {
                prepareDropFromAbove();
                ensureSim();
            }
            centerBoardIfNeeded(false);
        };

        if (resetBtn) {
            resetBtn.addEventListener('click', resetGame);
        }
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', resetGame);
        }

        if (winEl) {
            winEl.querySelectorAll('.rack-tile').forEach((tile) => {
                tile.addEventListener('click', () => {
                    tile.classList.remove('is-tapped');
                    void tile.offsetWidth;
                    tile.classList.add('is-tapped');
                    setTimeout(() => tile.classList.remove('is-tapped'), 160);
                });
            });
        }

        if (prefersReducedMotion()) {
            placeStaticLayout();
        } else {
            prepareDropFromAbove();
            let dropSettleTimer = null;
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (hasDropped) return;
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
                        if (dropSettleTimer) return;
                        dropSettleTimer = setTimeout(() => {
                            dropSettleTimer = null;
                            if (hasDropped || won) return;
                            if (getBoardVisibilityRatio() < 0.45) return;
                            hasDropped = true;
                            board.classList.add('is-started');
                            observer.disconnect();
                            ensureSim();
                            if (!pointerTouchingPage && !activeDrag) {
                                centerBoardIfNeeded(false);
                            } else {
                                const centerOnRelease = () => {
                                    if (!won && !activeDrag && getBoardVisibilityRatio() >= 0.45) {
                                        centerBoardIfNeeded(false);
                                    }
                                };
                                window.addEventListener('touchend', centerOnRelease, { once: true, passive: true });
                                window.addEventListener('touchcancel', centerOnRelease, { once: true, passive: true });
                            }
                        }, 150);
                    } else if (dropSettleTimer) {
                        clearTimeout(dropSettleTimer);
                        dropSettleTimer = null;
                    }
                });
            }, { threshold: [0.25, 0.45, 0.65] });
            observer.observe(board);
        }

        const findGrabbableChip = (clientX, clientY, targetEl, haloPx = 4) => {
            if (won) return null;
            if (targetEl && targetEl.closest && targetEl.closest('.skills-controls, .skills-win, button:not(.skill-chip), a')) {
                return null;
            }
            const directEl = targetEl && targetEl.closest ? targetEl.closest('.skill-chip') : null;
            if (directEl) {
                const directChip = chips.find((item) => item.el === directEl && !item.scored && !item.scoring && item.y + item.h > 0);
                if (directChip) return directChip;
            }

            const rect = board.getBoundingClientRect();
            const bx = clientX - rect.left;
            const by = clientY - rect.top;
            let bestChip = null;
            let bestDist = Infinity;

            for (let i = chips.length - 1; i >= 0; i--) {
                const item = chips[i];
                if (item.scored || item.scoring || item.y + item.h <= 0) continue;
                if (
                    bx >= item.x - haloPx &&
                    bx <= item.x + item.w + haloPx &&
                    by >= item.y - haloPx &&
                    by <= item.y + item.h + haloPx
                ) {
                    const cx = item.x + item.w / 2;
                    const cy = item.y + item.h / 2;
                    const d = Math.hypot(bx - cx, by - cy);
                    if (d < bestDist) {
                        bestDist = d;
                        bestChip = item;
                    }
                }
            }
            return bestChip;
        };

        const startChipDrag = (c, clientX, clientY, kind, id) => {
            if (!c || c.scored || c.scoring || won) return;
            if (activeDrag) endChipDrag(activeDrag.kind === 'touch');
            startTimerIfNeeded();

            c.dragging = true;
            c.thrownByUser = false;
            c.hitBackboard = false;
            c.hitRim = false;
            hasDropped = true;
            board.classList.add('is-started');
            c.el.classList.add('is-dragging');
            board.classList.add('is-dragging-chip');

            const boardRect = board.getBoundingClientRect();
            activeDrag = {
                chip: c,
                kind,
                id,
                grabOffsetX: clientX - boardRect.left - c.x,
                grabOffsetY: clientY - boardRect.top - c.y
            };
            c.vx = 0;
            c.vy = 0;
            c.samples = [{ x: c.x, y: c.y, t: performance.now() }];
            ensureSim();
        };

        const moveChipDrag = (clientX, clientY) => {
            if (!activeDrag) return;
            const c = activeDrag.chip;
            if (!c.dragging) return;
            const boardRect = board.getBoundingClientRect();
            const maxX = Math.max(pad, boardW - pad - c.w);
            const maxY = Math.max(pad, floorLimit - c.h);

            c.x = Math.max(pad, Math.min(maxX, clientX - boardRect.left - activeDrag.grabOffsetX));
            c.y = Math.max(pad, Math.min(maxY, clientY - boardRect.top - activeDrag.grabOffsetY));
            renderChip(c);

            const now = performance.now();
            c.samples.push({ x: c.x, y: c.y, t: now });
            while (c.samples.length > 2 && (c.samples.length > 6 || now - c.samples[0].t > 75)) {
                c.samples.shift();
            }
        };

        const endChipDrag = (isTouch) => {
            if (!activeDrag) return;
            const c = activeDrag.chip;
            activeDrag = null;
            board.classList.remove('is-dragging-chip');
            if (!c.dragging) return;

            c.dragging = false;
            c.thrownByUser = true;
            c.el.classList.remove('is-dragging');

            if (prefersReducedMotion()) {
                const cx = c.x + c.w / 2;
                const cy = c.y + c.h / 2;
                if (cx >= hoop.rimLeft && cx <= hoop.bbRight && cy <= hoop.bbBottom + 30) {
                    scoreChip(c, true);
                }
                return;
            }

            const now = performance.now();
            if (c.samples.length >= 2) {
                const last = c.samples[c.samples.length - 1];
                if (now - last.t > 45) {
                    c.vx = 0;
                    c.vy = 0;
                } else {
                    const first = c.samples[0];
                    const dt = Math.max(12, last.t - first.t);
                    const touchBoost = isTouch ? 1.12 : 1;
                    // Convert px/ms into px/frame (~16.67ms), capped for control
                    const rawVx = ((last.x - first.x) / dt) * 16.67 * touchBoost;
                    const rawVy = ((last.y - first.y) / dt) * 16.67 * touchBoost;
                    c.vx = Math.max(-26, Math.min(26, rawVx));
                    c.vy = Math.max(-26, Math.min(26, rawVy));
                }
            }
            c.prevCy = c.y + c.h / 2;
            ensureSim();
            if (!hasCenteredOnStart) {
                centerBoardIfNeeded(false);
            }
        };

        const findTouchById = (touchList, id) => {
            if (!touchList) return null;
            for (let i = 0; i < touchList.length; i++) {
                if (touchList[i].identifier === id) return touchList[i];
            }
            return null;
        };

        // Lock touch scrolling inside the active game board and handle chip touch drag
        board.addEventListener('touchstart', (e) => {
            if (won) return;
            if (e.target && e.target.closest && e.target.closest('.skills-controls, button:not(.skill-chip), a')) {
                return;
            }
            if (activeDrag && activeDrag.kind === 'touch') {
                e.preventDefault();
                return;
            }
            const touch = e.changedTouches[0];
            if (!touch) return;
            const chip = findGrabbableChip(touch.clientX, touch.clientY, e.target, 12);
            if (hasDropped || chip) {
                e.preventDefault();
            }
            if (!chip) return;
            startChipDrag(chip, touch.clientX, touch.clientY, 'touch', touch.identifier);
        }, { passive: false });

        board.addEventListener('touchmove', (e) => {
            if (!won && hasDropped && !(e.target && e.target.closest && e.target.closest('.skills-controls'))) {
                e.preventDefault();
            }
        }, { passive: false });

        window.addEventListener('touchmove', (e) => {
            if (!activeDrag || activeDrag.kind !== 'touch') return;
            const touch = findTouchById(e.changedTouches, activeDrag.id) || findTouchById(e.touches, activeDrag.id);
            if (!touch) return;
            e.preventDefault();
            moveChipDrag(touch.clientX, touch.clientY);
        }, { passive: false });

        window.addEventListener('touchend', (e) => {
            if (!activeDrag || activeDrag.kind !== 'touch') return;
            const touch = findTouchById(e.changedTouches, activeDrag.id);
            if (!touch) return;
            e.preventDefault();
            endChipDrag(true);
        }, { passive: false });

        window.addEventListener('touchcancel', (e) => {
            if (!activeDrag || activeDrag.kind !== 'touch') return;
            const touch = findTouchById(e.changedTouches, activeDrag.id);
            if (!touch) return;
            endChipDrag(true);
        });

        // Mouse & pen pointer drag
        const hasNativeTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        board.addEventListener('pointerdown', (e) => {
            if (won) return;
            if (e.pointerType === 'touch' && hasNativeTouch) return;
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            const chip = findGrabbableChip(e.clientX, e.clientY, e.target, 8);
            if (!chip) return;
            e.preventDefault();
            startChipDrag(chip, e.clientX, e.clientY, 'pointer', e.pointerId);
            if (board.setPointerCapture) {
                try {
                    board.setPointerCapture(e.pointerId);
                } catch (_) {
                    // Ignore if browser rejects capture on synthetic events
                }
            }
        });

        window.addEventListener('pointermove', (e) => {
            if (!activeDrag || activeDrag.kind !== 'pointer' || e.pointerId !== activeDrag.id) return;
            moveChipDrag(e.clientX, e.clientY);
        });

        const handlePointerRelease = (e) => {
            if (!activeDrag || activeDrag.kind !== 'pointer' || e.pointerId !== activeDrag.id) return;
            if (board.hasPointerCapture && board.hasPointerCapture(e.pointerId)) {
                try {
                    board.releasePointerCapture(e.pointerId);
                } catch (_) {
                    // Ignore
                }
            }
            endChipDrag(e.pointerType === 'touch');
        };

        window.addEventListener('pointerup', handlePointerRelease);
        window.addEventListener('pointercancel', handlePointerRelease);

        // Keyboard toss aimed toward the hoop
        chips.forEach((c) => {
            c.el.addEventListener('keydown', (e) => {
                if (c.scored || c.scoring || won) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    startTimerIfNeeded();
                    hasDropped = true;

                    if (prefersReducedMotion()) {
                        scoreChip(c, true);
                        return;
                    }

                    c.thrownByUser = true;
                    c.hitBackboard = false;
                    c.hitRim = false;
                    c.noPileFrames = 26;
                    const targetX = (hoop.rimLeft + hoop.rimRight) / 2;
                    const targetY = hoop.rimY - 36;
                    const cx = c.x + c.w / 2;
                    const cy = c.y + c.h / 2;
                    const dx = targetX - cx;
                    const dy = targetY - cy;
                    const frames = Math.max(36, Math.min(44, Math.round(Math.abs(dx) / 18)));
                    const dragSum = (1 - Math.pow(airDrag, frames)) / (1 - airDrag);
                    const maxUpVy = -Math.sqrt(2 * gravity * Math.max(24, c.y - pad - 10));
                    const rawVy = (dy - 0.5 * gravity * frames * frames) / dragSum;
                    c.vx = Math.max(-26, Math.min(26, (dx / dragSum) + (Math.random() * 0.8 - 0.4)));
                    c.vy = Math.max(maxUpVy, Math.min(-5, rawVy));
                    ensureSim();
                }
            });
        });

        window.addEventListener('resize', () => {
            const prevW = boardW;
            measureSizes();
            if (prefersReducedMotion() || !hasDropped) {
                if (prefersReducedMotion()) placeStaticLayout();
                else if (Math.abs(boardW - prevW) > 1) prepareDropFromAbove();
                return;
            }
            const scaleX = Math.abs(boardW - prevW) > 1 && prevW > pad * 2
                ? (boardW - pad * 2) / (prevW - pad * 2)
                : 1;
            chips.forEach((c) => {
                if (c.scored || c.scoring) return;
                c.x = Math.max(pad, Math.min(boardW - pad - c.w, c.x * scaleX));
                c.y = Math.max(pad, Math.min(floorLimit - c.h, c.y));
                renderChip(c);
            });
            ensureSim();
        }, { passive: true });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                if (!hasDropped) {
                    if (prefersReducedMotion()) placeStaticLayout();
                    else prepareDropFromAbove();
                } else {
                    measureSizes();
                }
            });
        }
    }

    /* ================================================================
       6. ABOUT MINI TERMINAL + THERMAL POS RECEIPT PRINTER & FX
       ================================================================ */
    function initMiniTerminal() {
        const btn = document.getElementById('term-card');
        const cmdEl = document.getElementById('term-cmd');
        const outEl = document.getElementById('term-out');
        const badgeEl = document.getElementById('term-badge');
        const trayEl = document.getElementById('term-receipt-tray');
        const receiptBtn = document.getElementById('term-receipt');
        const receiptScoreEl = document.getElementById('receipt-score');
        const receiptTimeEl = document.getElementById('receipt-time');
        const factsCardEl = document.getElementById('facts-card');
        const stampEl = document.getElementById('facts-stamp');
        if (!btn || !cmdEl || !outEl || !badgeEl) return;

        let busy = false;
        let receiptOpen = false;
        let tearing = false;
        let cmdIndex = 0;
        let typingTimer = null;
        let tearTimer = null;
        const fxTimers = [];

        const clearFxTimers = () => {
            while (fxTimers.length) {
                clearTimeout(fxTimers.pop());
            }
            btn.classList.remove('is-printing', 'is-flash-ok');
            if (factsCardEl) factsCardEl.classList.remove('is-recoiling');
        };

        const setOutputText = (text, toneClass) => {
            outEl.classList.remove('is-ok', 'is-accent');
            if (toneClass) outEl.classList.add(toneClass);
            outEl.textContent = text;
        };

        const populateReceiptMeta = () => {
            const liveScore = document.getElementById('skills-score');
            if (receiptScoreEl && liveScore) {
                receiptScoreEl.textContent = liveScore.textContent.trim();
            }
            if (receiptTimeEl) {
                receiptTimeEl.textContent = new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                });
            }
        };

        const openReceipt = () => {
            if (!trayEl || !receiptBtn) return;
            if (tearTimer) {
                clearTimeout(tearTimer);
                tearTimer = null;
            }
            populateReceiptMeta();
            tearing = false;
            receiptOpen = true;
            trayEl.classList.remove('is-tearing');
            trayEl.classList.add('is-open');
            trayEl.setAttribute('aria-hidden', 'false');
            receiptBtn.tabIndex = 0;
            btn.classList.add('is-running');
            btn.setAttribute('aria-pressed', 'true');
            badgeEl.textContent = 'tear ✂';

            if (!prefersReducedMotion()) {
                btn.classList.remove('is-printing');
                void btn.offsetWidth;
                btn.classList.add('is-printing');
                fxTimers.push(setTimeout(() => btn.classList.remove('is-printing'), 600));
            }
        };

        const tearReceipt = () => {
            if (!trayEl || !receiptBtn || !receiptOpen || tearing) return;
            tearing = true;
            receiptOpen = false;
            btn.classList.remove('is-running');
            btn.setAttribute('aria-pressed', 'false');
            badgeEl.textContent = 'run ▸';
            setOutputText('✂ Receipt torn off · tap for next', '');

            if (prefersReducedMotion()) {
                tearing = false;
                trayEl.classList.remove('is-open', 'is-tearing');
                trayEl.setAttribute('aria-hidden', 'true');
                receiptBtn.tabIndex = -1;
                return;
            }

            trayEl.classList.add('is-tearing');
            tearTimer = setTimeout(() => {
                tearTimer = null;
                tearing = false;
                trayEl.classList.remove('is-open', 'is-tearing');
                trayEl.setAttribute('aria-hidden', 'true');
                receiptBtn.tabIndex = -1;
            }, 340);
        };

        const renderStackTags = () => {
            outEl.classList.remove('is-ok', 'is-accent');
            outEl.textContent = '';
            const wrap = document.createElement('span');
            wrap.className = 'term-stack-tags';
            const tags = [
                { label: 'Desktop', cls: '' },
                { label: 'Flutter', cls: 'term-tag--accent' },
                { label: 'Web & SQL', cls: 'term-tag--ok' }
            ];
            tags.forEach((tag, idx) => {
                const span = document.createElement('span');
                span.className = `term-tag ${tag.cls}`.trim();
                span.style.setProperty('--tag-i', String(idx));
                span.textContent = tag.label;
                wrap.appendChild(span);
            });
            outEl.appendChild(wrap);
        };

        const runPingSequence = () => {
            if (prefersReducedMotion()) {
                setOutputText('→ 64 bytes: 0.4ms · 0% packet loss', 'is-ok');
                return;
            }
            busy = true;
            outEl.classList.remove('is-accent');
            outEl.classList.add('is-ok');
            outEl.textContent = '';

            const row = document.createElement('span');
            row.className = 'term-ping-row';
            const bars = document.createElement('span');
            bars.className = 'term-ping-bars';
            for (let i = 0; i < 4; i++) {
                const b = document.createElement('span');
                b.style.setProperty('--bar-i', String(i));
                bars.appendChild(b);
            }
            const label = document.createElement('span');
            label.textContent = 'seq=1 time=0.4ms';
            row.appendChild(bars);
            row.appendChild(label);
            outEl.appendChild(row);

            fxTimers.push(setTimeout(() => { label.textContent = 'seq=2 time=0.3ms'; }, 240));
            fxTimers.push(setTimeout(() => { label.textContent = 'seq=3 time=0.5ms'; }, 480));
            fxTimers.push(setTimeout(() => {
                busy = false;
                setOutputText('✓ 0% loss · caffeinated & shipping', 'is-ok');
            }, 780));
        };

        const runStampSlam = () => {
            if (stampEl) {
                stampEl.classList.remove('is-stamped');
                void stampEl.offsetWidth;
                stampEl.classList.add('is-stamped');
            }
            if (factsCardEl && !prefersReducedMotion()) {
                factsCardEl.classList.remove('is-recoiling');
                void factsCardEl.offsetWidth;
                factsCardEl.classList.add('is-recoiling');
                fxTimers.push(setTimeout(() => factsCardEl.classList.remove('is-recoiling'), 300));
            }
            setOutputText('✓ Card stamped [SHIPPED ✓]', 'is-accent');
        };

        const runBuildCheckSpinner = () => {
            if (prefersReducedMotion()) {
                setOutputText('✓ All systems nominal · 0 excuses', 'is-ok');
                return;
            }
            busy = true;
            const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧'];
            let step = 0;
            const spin = () => {
                if (step < frames.length) {
                    setOutputText(`${frames[step]} Verifying 11 modules…`, 'is-accent');
                    step += 1;
                    fxTimers.push(setTimeout(spin, 60));
                } else {
                    busy = false;
                    setOutputText('✓ All systems nominal · 0 excuses', 'is-ok');
                    btn.classList.add('is-flash-ok');
                    fxTimers.push(setTimeout(() => btn.classList.remove('is-flash-ok'), 520));
                }
            };
            spin();
        };

        const commands = [
            {
                cmd: 'print --receipt',
                execText: 'Feeding paper…',
                run: () => {
                    setOutputText('✓ Fed thermal slip · tap to tear off', 'is-ok');
                    openReceipt();
                }
            },
            {
                cmd: 'whoami --stack',
                execText: 'Loading stack…',
                run: () => {
                    if (prefersReducedMotion()) {
                        renderStackTags();
                        return;
                    }
                    busy = true;
                    setOutputText('[████░░░░░░] 40%', 'is-accent');
                    fxTimers.push(setTimeout(() => setOutputText('[████████░░] 80%', 'is-accent'), 120));
                    fxTimers.push(setTimeout(() => {
                        busy = false;
                        renderStackTags();
                    }, 260));
                }
            },
            {
                cmd: 'ping coffee.local',
                execText: 'Resolving coffee.local…',
                run: runPingSequence
            },
            {
                cmd: 'stamp --ok',
                execText: 'Inking seal…',
                run: runStampSlam
            },
            {
                cmd: 'build --check',
                execText: 'Starting check…',
                run: () => {
                    if (stampEl) stampEl.classList.remove('is-stamped');
                    runBuildCheckSpinner();
                }
            }
        ];

        const typeCommand = (item) => {
            clearFxTimers();
            if (typingTimer) {
                clearInterval(typingTimer);
                typingTimer = null;
            }

            if (prefersReducedMotion()) {
                cmdEl.textContent = item.cmd;
                item.run();
                return;
            }

            busy = true;
            cmdEl.textContent = '';
            setOutputText(item.execText, '');
            let pos = 0;

            typingTimer = setInterval(() => {
                pos += 1;
                cmdEl.textContent = item.cmd.slice(0, pos);
                if (pos >= item.cmd.length) {
                    clearInterval(typingTimer);
                    typingTimer = null;
                    busy = false;
                    item.run();
                }
            }, 24);
        };

        btn.addEventListener('click', () => {
            if (busy || tearing) return;
            if (receiptOpen) {
                tearReceipt();
                return;
            }
            const item = commands[cmdIndex % commands.length];
            cmdIndex = (cmdIndex + 1) % commands.length;
            typeCommand(item);
        });

        if (receiptBtn) {
            receiptBtn.addEventListener('click', tearReceipt);
        }
    }

    /* ================================================================
       7. EMAIL SCRAMBLE ON HOVER
       ================================================================ */
    function initEmailScramble() {
        const link = document.getElementById('email-link');
        if (!link) return;

        const target = link.dataset.email || link.textContent.trim();
        const glyphs = 'abcdefghijklmnopqrstuvwxyz0123456789@._';
        let frameId = null;

        const scramble = () => {
            if (prefersReducedMotion()) {
                link.textContent = target;
                return;
            }

            cancelAnimationFrame(frameId);
            const start = performance.now();
            const duration = 420;

            const tick = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const lockedCount = Math.floor(progress * target.length);
                let out = '';

                for (let i = 0; i < target.length; i++) {
                    if (i < lockedCount || target[i] === '@' || target[i] === '.') {
                        out += target[i];
                    } else {
                        out += glyphs[Math.floor(Math.random() * glyphs.length)];
                    }
                }

                link.textContent = out;
                if (progress < 1) {
                    frameId = requestAnimationFrame(tick);
                } else {
                    link.textContent = target;
                }
            };

            frameId = requestAnimationFrame(tick);
        };

        link.addEventListener('mouseenter', scramble);
        link.addEventListener('focus', scramble);
    }

    /* ================================================================
       8. CUSTOM CURSOR (MIX-BLEND-MODE DIFFERENCE, rAF COALESCED)
       ================================================================ */
    function initCustomCursor() {
        const cursor = document.getElementById('custom-cursor');
        if (!cursor || !finePointerQuery.matches || prefersReducedMotion()) return;

        document.body.classList.add('cursor-ready');
        let cursorX = -100;
        let cursorY = -100;
        let visible = false;
        let active = false;
        let lastTarget = null;
        let checkedTarget = null;
        let rafId = null;

        const render = () => {
            rafId = null;
            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

            if (!visible) {
                visible = true;
                cursor.classList.add('is-visible');
            }

            if (lastTarget !== checkedTarget) {
                checkedTarget = lastTarget;
                const overTextInput = Boolean(lastTarget && lastTarget.closest('input, textarea'));
                if (overTextInput) {
                    if (visible) {
                        visible = false;
                        cursor.classList.remove('is-visible', 'is-active');
                    }
                    active = false;
                    return;
                }
                const nextActive = Boolean(lastTarget && lastTarget.closest('a, button, .skill-chip, .previewable-screen, .lightbox-stage'));
                if (nextActive !== active) {
                    active = nextActive;
                    cursor.classList.toggle('is-active', active);
                }
            }
        };

        window.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
            cursorX = e.clientX;
            cursorY = e.clientY;
            lastTarget = e.target;
            if (!rafId) {
                rafId = requestAnimationFrame(render);
            }
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
            visible = false;
            active = false;
            lastTarget = null;
            checkedTarget = null;
            cursor.classList.remove('is-visible', 'is-active');
        });
    }

    /* ================================================================
       9. PAUSE INFINITE CSS ANIMATIONS WHEN OFF-SCREEN
       ================================================================ */
    function initOffscreenAnimationPause() {
        const hero = document.getElementById('hero');
        const blob = document.getElementById('avatar-blob');
        const tapeWrap = document.querySelector('.tape-wrap');
        const tapeTrack = document.querySelector('.tape-track');
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target === hero) {
                    const nextVisible = entry.isIntersecting;
                    if (nextVisible !== isHeroVisible) {
                        isHeroVisible = nextVisible;
                        heroVisibilityCallbacks.forEach((cb) => cb(isHeroVisible));
                    }
                    if (blob) blob.classList.toggle('is-paused', !nextVisible);
                } else if (entry.target === tapeWrap && tapeTrack) {
                    tapeTrack.classList.toggle('is-paused', !entry.isIntersecting);
                }
            });
        }, { threshold: 0 });

        if (hero) observer.observe(hero);
        if (tapeWrap) observer.observe(tapeWrap);
    }

    /* ================================================================
       10. IN-SITE IMAGE LIGHTBOX & FEATURED PROJECT SWITCHER
       ================================================================ */
    function initImageLightbox() {
        const modal = document.getElementById('image-lightbox');
        if (!modal) return null;

        const backdrop = document.getElementById('lightbox-backdrop');
        const titleEl = document.getElementById('lightbox-title');
        const badgeEl = document.getElementById('lightbox-badge');
        const counterEl = document.getElementById('lightbox-counter');
        const zoomBtn = document.getElementById('lightbox-zoom');
        const zoomLabelEl = document.getElementById('lightbox-zoom-label');
        const closeBtn = document.getElementById('lightbox-close');
        const prevBtn = document.getElementById('lightbox-prev');
        const nextBtn = document.getElementById('lightbox-next');
        const stageEl = document.getElementById('lightbox-stage');
        const imgEl = document.getElementById('lightbox-img');
        const captionEl = document.getElementById('lightbox-caption');
        const thumbsEl = document.getElementById('lightbox-thumbs');

        let currentItems = [];
        let currentIndex = 0;
        let currentOnSelect = null;
        let isOpen = false;
        let isZoomed = false;
        let lastFocusedEl = null;
        let closeTimer = null;
        let switchTimer = null;

        const setZoom = (nextZoom) => {
            isZoomed = nextZoom;
            if (stageEl) {
                stageEl.classList.toggle('is-zoomed', isZoomed);
                if (!isZoomed) {
                    stageEl.scrollTop = 0;
                    stageEl.scrollLeft = 0;
                }
            }
            if (zoomBtn) zoomBtn.setAttribute('aria-pressed', String(isZoomed));
            if (zoomLabelEl) zoomLabelEl.textContent = isZoomed ? 'Reset' : 'Zoom';
        };

        const renderSlide = (index, animate = true) => {
            if (!currentItems.length) return;
            const total = currentItems.length;
            currentIndex = ((index % total) + total) % total;
            const item = currentItems[currentIndex];

            setZoom(false);

            const applyContent = () => {
                if (imgEl) {
                    imgEl.src = item.src;
                    imgEl.alt = item.alt || item.title || 'Project screenshot';
                }
                if (titleEl) titleEl.textContent = item.title || 'Preview';
                if (badgeEl) {
                    if (item.badge) {
                        badgeEl.textContent = item.badge;
                        badgeEl.hidden = false;
                    } else {
                        badgeEl.hidden = true;
                    }
                }
                if (captionEl) captionEl.textContent = item.caption || '';
                if (counterEl) {
                    counterEl.textContent = `${currentIndex + 1} / ${total}`;
                    counterEl.hidden = total <= 1;
                }
                if (thumbsEl && total > 1) {
                    Array.from(thumbsEl.children).forEach((btn, i) => {
                        btn.classList.toggle('is-active', i === currentIndex);
                        btn.setAttribute('aria-current', String(i === currentIndex));
                    });
                }
            };

            if (animate && imgEl && !prefersReducedMotion()) {
                clearTimeout(switchTimer);
                imgEl.classList.add('is-switching');
                switchTimer = setTimeout(() => {
                    applyContent();
                    imgEl.classList.remove('is-switching');
                }, 120);
            } else {
                applyContent();
            }

            if (typeof currentOnSelect === 'function') {
                currentOnSelect(currentIndex);
            }
        };

        const buildThumbs = () => {
            if (!thumbsEl) return;
            thumbsEl.innerHTML = '';
            if (currentItems.length <= 1) {
                thumbsEl.hidden = true;
                return;
            }
            thumbsEl.hidden = false;
            currentItems.forEach((item, i) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'lightbox-thumb-btn';
                btn.setAttribute('aria-label', `Preview ${item.title || `image ${i + 1}`}`);
                const thumbImg = document.createElement('img');
                thumbImg.src = item.src;
                thumbImg.alt = '';
                thumbImg.draggable = false;
                btn.appendChild(thumbImg);
                btn.addEventListener('click', () => renderSlide(i, true));
                thumbsEl.appendChild(btn);
            });
        };

        const close = () => {
            if (!isOpen) return;
            isOpen = false;
            setZoom(false);
            document.body.classList.remove('lightbox-open');
            modal.classList.remove('is-open');
            modal.classList.add('is-closing');

            const finishClose = () => {
                modal.hidden = true;
                modal.classList.remove('is-closing');
                if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
                    lastFocusedEl.focus({ preventScroll: true });
                }
                lastFocusedEl = null;
            };

            clearTimeout(closeTimer);
            if (prefersReducedMotion()) {
                finishClose();
            } else {
                closeTimer = setTimeout(finishClose, 190);
            }
        };

        const open = ({ items, index = 0, onSelect = null }) => {
            if (!items || !items.length) return;
            clearTimeout(closeTimer);
            clearTimeout(switchTimer);

            currentItems = items;
            currentOnSelect = onSelect;
            lastFocusedEl = document.activeElement;

            const hasMultiple = items.length > 1;
            if (prevBtn) prevBtn.hidden = !hasMultiple;
            if (nextBtn) nextBtn.hidden = !hasMultiple;

            buildThumbs();
            renderSlide(index, false);

            modal.classList.remove('is-closing');
            modal.hidden = false;
            isOpen = true;
            document.body.classList.add('lightbox-open');

            if (prefersReducedMotion()) {
                modal.classList.add('is-open');
            } else {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => modal.classList.add('is-open'));
                });
            }

            if (closeBtn) {
                setTimeout(() => closeBtn.focus({ preventScroll: true }), 40);
            }
        };

        if (closeBtn) closeBtn.addEventListener('click', close);
        if (backdrop) backdrop.addEventListener('click', close);
        if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1, true));
        if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1, true));
        if (zoomBtn) zoomBtn.addEventListener('click', () => setZoom(!isZoomed));

        if (stageEl) {
            let swipeStartX = 0;
            let swipeStartY = 0;
            let swiping = false;

            stageEl.addEventListener('pointerdown', (e) => {
                if (isZoomed || (e.pointerType === 'mouse' && e.button !== 0)) return;
                swipeStartX = e.clientX;
                swipeStartY = e.clientY;
                swiping = true;
            }, { passive: true });

            stageEl.addEventListener('pointerup', (e) => {
                if (!swiping) return;
                swiping = false;
                const dx = e.clientX - swipeStartX;
                const dy = e.clientY - swipeStartY;
                if (currentItems.length > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1, true);
                    return;
                }
                if (Math.hypot(dx, dy) < 8 && (e.target === imgEl || e.target === stageEl)) {
                    setZoom(!isZoomed);
                }
            }, { passive: true });

            stageEl.addEventListener('pointercancel', () => { swiping = false; }, { passive: true });
        }

        document.addEventListener('keydown', (e) => {
            if (!isOpen) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                close();
            } else if (e.key === 'ArrowRight' && currentItems.length > 1) {
                e.preventDefault();
                renderSlide(currentIndex + 1, true);
            } else if (e.key === 'ArrowLeft' && currentItems.length > 1) {
                e.preventDefault();
                renderSlide(currentIndex - 1, true);
            }
        });

        // Wire single-screen and gallery-enabled project cards
        document.querySelectorAll('.tablet-screen.previewable-screen, .tv-screen.previewable-screen').forEach((screenEl) => {
            const img = screenEl.querySelector('img');
            if (!img) return;
            screenEl.addEventListener('click', () => {
                let items = null;
                if (screenEl.dataset.previewGallery) {
                    try {
                        const parsed = JSON.parse(screenEl.dataset.previewGallery);
                        if (Array.isArray(parsed) && parsed.length > 0) {
                            items = parsed.map((entry) => ({
                                src: entry.src || img.getAttribute('src') || img.src,
                                alt: entry.alt || img.alt || '',
                                title: entry.title || screenEl.dataset.previewTitle || 'Project Screenshot',
                                badge: entry.badge || screenEl.dataset.previewBadge || '',
                                caption: entry.caption || screenEl.dataset.previewCaption || '',
                            }));
                        }
                    } catch (_) {
                        items = null;
                    }
                }
                if (!items) {
                    items = [{
                        src: img.getAttribute('src') || img.src,
                        alt: img.alt,
                        title: screenEl.dataset.previewTitle || 'Project Screenshot',
                        badge: screenEl.dataset.previewBadge || '',
                        caption: screenEl.dataset.previewCaption || img.alt || '',
                    }];
                }
                open({
                    items,
                    index: Number(screenEl.dataset.activeIndex || 0),
                });
            });
        });

        return { open, close };
    }

    function initSyantakShowcase(lightbox) {
        const card = document.querySelector('[data-project-id="syantak"]');
        if (!card) return;

        const pipeline = card.querySelector('.showcase-pipeline');
        const nodes = Array.from(card.querySelectorAll('.pipeline-node'));
        const viewport = document.getElementById('syantak-viewport');
        const track = document.getElementById('syantak-track');
        const slides = Array.from(card.querySelectorAll('.showcase-slide'));
        const urlEl = document.getElementById('syantak-url');
        const badgeEl = document.getElementById('syantak-badge');
        const expandBtn = document.getElementById('syantak-expand');
        const stageLink = document.getElementById('syantak-stage-link');
        const stagePrivate = document.getElementById('syantak-stage-private');
        const stagePrivateText = document.getElementById('syantak-stage-private-text');
        const captionEl = document.getElementById('syantak-caption');
        const counterEl = document.getElementById('syantak-counter');
        const prevBtn = document.getElementById('syantak-prev');
        const nextBtn = document.getElementById('syantak-next');

        if (!nodes.length || !track || !slides.length) return;

        let activeIndex = 0;
        const total = slides.length;

        const lightboxItems = slides.map((slide, idx) => {
            const img = slide.querySelector('img');
            const node = nodes[idx];
            const label = node ? node.querySelector('.pipeline-label')?.textContent?.trim() : '';
            return {
                src: img ? (img.getAttribute('src') || img.src) : '',
                alt: img ? img.alt : '',
                title: label ? `Syantak · ${label}` : `Syantak Screen ${idx + 1}`,
                badge: node?.dataset.badge || '',
                caption: node?.dataset.caption || '',
            };
        });

        const activate = (rawIndex) => {
            const index = ((rawIndex % total) + total) % total;
            activeIndex = index;

            if (pipeline) {
                const progress = total > 1 ? index / (total - 1) : 0;
                pipeline.style.setProperty('--pipe-p', progress.toFixed(2));
            }

            nodes.forEach((node, i) => {
                const isActive = i === index;
                node.classList.toggle('is-active', isActive);
                node.classList.toggle('is-visited', i < index);
                node.setAttribute('aria-selected', String(isActive));
            });

            track.style.setProperty('--active-slide', String(index));
            track.style.setProperty('--drag-x', '0px');
            slides.forEach((slide, i) => {
                slide.setAttribute('aria-hidden', String(i !== index));
            });

            const activeNode = nodes[index];
            if (activeNode) {
                if (urlEl && activeNode.dataset.url) {
                    urlEl.textContent = activeNode.dataset.url;
                }
                if (badgeEl && activeNode.dataset.badge) {
                    badgeEl.textContent = activeNode.dataset.badge;
                    badgeEl.className = `browser-badge browser-badge--${activeNode.dataset.badgeTone || 'cobalt'}`;
                }
                if (stageLink) {
                    const href = activeNode.dataset.href || '';
                    const cta = activeNode.dataset.cta || 'Open Project ↗';
                    const ctaTone = activeNode.dataset.ctaTone || 'cobalt';
                    if (href) {
                        stageLink.hidden = false;
                        stageLink.setAttribute('href', href);
                        stageLink.textContent = cta;
                        stageLink.classList.toggle('project-link--secondary', ctaTone === 'secondary');
                        if (stagePrivate) stagePrivate.hidden = true;
                    } else {
                        stageLink.hidden = true;
                        if (stagePrivate) {
                            stagePrivate.hidden = false;
                            if (stagePrivateText) stagePrivateText.textContent = cta;
                        }
                    }
                }
                if (captionEl && activeNode.dataset.caption) {
                    captionEl.textContent = activeNode.dataset.caption;
                }
            }
            if (counterEl) {
                counterEl.textContent = `${index + 1} / ${total}`;
            }
        };

        const openCurrentInLightbox = () => {
            if (!lightbox) return;
            lightbox.open({
                items: lightboxItems,
                index: activeIndex,
                onSelect: (idx) => {
                    if (idx !== activeIndex) activate(idx);
                },
            });
        };

        nodes.forEach((node, idx) => {
            node.addEventListener('click', () => activate(idx));
            node.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const dir = e.key === 'ArrowRight' ? 1 : -1;
                    const next = (idx + dir + total) % total;
                    activate(next);
                    nodes[next].focus();
                }
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => activate(activeIndex - 1));
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => activate(activeIndex + 1));
        }
        if (expandBtn) {
            expandBtn.addEventListener('click', openCurrentInLightbox);
        }

        if (viewport) {
            let swipeStartX = 0;
            let swipeStartY = 0;
            let lastDx = 0;
            let tracking = false;
            let lockedAxis = null;
            let suppressNextClick = false;

            viewport.addEventListener('pointerdown', (e) => {
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                swipeStartX = e.clientX;
                swipeStartY = e.clientY;
                lastDx = 0;
                tracking = true;
                lockedAxis = null;
                suppressNextClick = false;
            }, { passive: true });

            viewport.addEventListener('pointermove', (e) => {
                if (!tracking) return;
                const dx = e.clientX - swipeStartX;
                const dy = e.clientY - swipeStartY;

                if (!lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
                    lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
                    if (lockedAxis === 'x') {
                        suppressNextClick = true;
                        viewport.classList.add('is-dragging');
                    }
                }

                if (lockedAxis === 'x') {
                    lastDx = dx;
                    const atEdge = (activeIndex === 0 && dx > 0) || (activeIndex === total - 1 && dx < 0);
                    const visualDx = atEdge ? dx * 0.28 : dx;
                    track.style.setProperty('--drag-x', `${visualDx.toFixed(1)}px`);
                }
            }, { passive: true });

            const endDrag = (e) => {
                if (!tracking) return;
                tracking = false;
                viewport.classList.remove('is-dragging');

                const dx = lockedAxis === 'x' ? (e.clientX - swipeStartX) : lastDx;
                if (lockedAxis === 'x' && Math.abs(dx) > 42) {
                    activate(dx < 0 ? activeIndex + 1 : activeIndex - 1);
                } else {
                    track.style.setProperty('--drag-x', '0px');
                }
                lockedAxis = null;
            };

            viewport.addEventListener('pointerup', endDrag, { passive: true });
            viewport.addEventListener('pointercancel', endDrag, { passive: true });
            viewport.addEventListener('click', () => {
                if (suppressNextClick) {
                    suppressNextClick = false;
                    return;
                }
                openCurrentInLightbox();
            });
        }

        activate(0);
    }

    function initNasaqShowcase() {
        const card = document.querySelector('[data-project-id="project-1"]');
        if (!card) return;

        const screenEl = card.querySelector('.tablet-screen.previewable-screen');
        const activeImg = document.getElementById('nasaq-active-img');
        const modeBtns = Array.from(card.querySelectorAll('.nasaq-mode-btn'));
        const thumbs = Array.from(card.querySelectorAll('.nasaq-thumb'));
        const prevBtn = document.getElementById('nasaq-prev');
        const nextBtn = document.getElementById('nasaq-next');
        const captionEl = document.getElementById('nasaq-caption');
        const modulesPill = document.getElementById('nasaq-modules-pill');
        const counterEl = document.getElementById('nasaq-counter');

        if (!screenEl || !activeImg || !thumbs.length) return;

        let slides = [];
        try {
            slides = JSON.parse(screenEl.dataset.previewGallery || '[]');
        } catch (_) {
            slides = [];
        }
        if (!slides.length) return;

        const modeModulesMap = {};
        modeBtns.forEach((btn) => {
            if (btn.dataset.mode) {
                modeModulesMap[btn.dataset.mode] = btn.dataset.modules || '';
            }
        });

        let activeIndex = 0;
        let swapTimer = null;
        const total = slides.length;

        const activate = (rawIndex, options = {}) => {
            const { animate = true, mode = '' } = options;
            const index = ((rawIndex % total) + total) % total;
            const slide = slides[index];
            const changed = index !== activeIndex;
            activeIndex = index;

            screenEl.dataset.activeIndex = String(index);
            screenEl.dataset.previewTitle = slide.title || 'Nasaq POS';
            screenEl.dataset.previewBadge = slide.badge || '';
            screenEl.dataset.previewCaption = slide.caption || '';

            const applyImage = () => {
                if (slide.src && activeImg.getAttribute('src') !== slide.src) {
                    activeImg.setAttribute('src', slide.src);
                }
                if (slide.alt) activeImg.alt = slide.alt;
            };

            if (changed && animate && !prefersReducedMotion()) {
                clearTimeout(swapTimer);
                activeImg.classList.add('is-swapping');
                swapTimer = setTimeout(() => {
                    applyImage();
                    activeImg.classList.remove('is-swapping');
                }, 110);
            } else {
                applyImage();
                activeImg.classList.remove('is-swapping');
            }

            let activeMode = mode;
            thumbs.forEach((thumb, i) => {
                const isCurrent = i === index;
                thumb.classList.toggle('is-active', isCurrent);
                thumb.setAttribute('aria-selected', String(isCurrent));
                if (isCurrent && !activeMode) activeMode = thumb.dataset.mode || '';
            });

            modeBtns.forEach((btn) => {
                const isMatch = btn.dataset.mode === activeMode;
                btn.classList.toggle('is-active', isMatch);
                btn.setAttribute('aria-selected', String(isMatch));
            });

            if (captionEl) captionEl.textContent = slide.caption || '';
            if (modulesPill && activeMode && modeModulesMap[activeMode]) {
                modulesPill.textContent = modeModulesMap[activeMode];
            }
            if (counterEl) counterEl.textContent = `${index + 1} / ${total}`;
        };

        thumbs.forEach((thumb) => {
            thumb.addEventListener('click', () => {
                activate(Number(thumb.dataset.slide || 0), { animate: true });
            });
        });

        modeBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                activate(Number(btn.dataset.target || 0), {
                    animate: true,
                    mode: btn.dataset.mode || '',
                });
            });
        });

        if (prevBtn) prevBtn.addEventListener('click', () => activate(activeIndex - 1, { animate: true }));
        if (nextBtn) nextBtn.addEventListener('click', () => activate(activeIndex + 1, { animate: true }));

        card.querySelector('.nasaq-showcase')?.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                activate(activeIndex + 1, { animate: true });
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                activate(activeIndex - 1, { animate: true });
            }
        });

        activate(0, { animate: false });
    }

    /* ================================================================
       11. CONTACT FORM (VALIDATION, ENDPOINT OR MAILTO + COPY FALLBACK)
       ================================================================ */
    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const contactCard = document.getElementById('contact-card');
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const msgInput = document.getElementById('contact-message');
        const feedbackEl = document.getElementById('contact-feedback');
        const statusTextEl = document.getElementById('contact-status-text');
        const copyBtn = document.getElementById('contact-copy');
        const submitBtn = document.getElementById('contact-submit');
        const submitTextEl = document.getElementById('send-btn-text');

        let lastFormattedMessage = '';
        let launchTimer = null;
        let resetTimer = null;

        const setBtnText = (text) => {
            if (submitTextEl) submitTextEl.textContent = text;
            else if (submitBtn) submitBtn.textContent = text;
        };

        const playPlaneFlight = () => {
            clearTimeout(launchTimer);
            clearTimeout(resetTimer);

            if (submitBtn) {
                submitBtn.classList.remove('is-sending');
                submitBtn.classList.add('is-sent');
            }
            setBtnText('Sent ✓');

            if (contactCard && !prefersReducedMotion()) {
                contactCard.classList.remove('is-launching');
                void contactCard.offsetWidth; // Restart keyframe animations cleanly on repeat sends
                contactCard.classList.add('is-launching');
                launchTimer = setTimeout(() => {
                    contactCard.classList.remove('is-launching');
                }, 1350);
            }

            resetTimer = setTimeout(() => {
                if (submitBtn) submitBtn.classList.remove('is-sent');
                setBtnText('Send message');
            }, 2600);
        };

        const setStatus = (state, message, showCopy = false) => {
            if (feedbackEl) {
                feedbackEl.classList.remove('is-error', 'is-success');
                if (state) feedbackEl.classList.add(state);
            }
            if (statusTextEl) statusTextEl.textContent = message;
            if (copyBtn) copyBtn.hidden = !showCopy;
        };

        const clearFieldError = (input) => {
            if (input) input.classList.remove('is-invalid');
        };

        [nameInput, emailInput, msgInput].forEach((field) => {
            if (!field) return;
            field.addEventListener('input', () => {
                clearFieldError(field);
                if (feedbackEl && feedbackEl.classList.contains('is-error')) {
                    setStatus('', '', false);
                }
            });
        });

        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                if (!lastFormattedMessage) return;
                try {
                    await navigator.clipboard.writeText(lastFormattedMessage);
                    copyBtn.textContent = 'Copied!';
                    setTimeout(() => { copyBtn.textContent = 'Copy message'; }, 2000);
                } catch {
                    setStatus('is-success', 'Please email omarizxt@gmail.com directly.', false);
                }
            });
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const message = msgInput ? msgInput.value.trim() : '';
            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            [nameInput, emailInput, msgInput].forEach(clearFieldError);

            if (!name) {
                if (nameInput) { nameInput.classList.add('is-invalid'); nameInput.focus(); }
                setStatus('is-error', 'Please enter your name.');
                return;
            }
            if (!emailValid) {
                if (emailInput) { emailInput.classList.add('is-invalid'); emailInput.focus(); }
                setStatus('is-error', 'Please enter a valid email address.');
                return;
            }
            if (message.length < 4) {
                if (msgInput) { msgInput.classList.add('is-invalid'); msgInput.focus(); }
                setStatus('is-error', 'Please add a short message.');
                return;
            }

            lastFormattedMessage = `Name: ${name}\nEmail: ${email}\n\n${message}`;

            const endpoint = form.getAttribute('action') || CONTACT_ENDPOINT;
            if (endpoint) {
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.classList.remove('is-sent');
                    submitBtn.classList.add('is-sending');
                }
                setBtnText('Sending…');
                try {
                    const bodyData = typeof FormData !== 'undefined'
                        ? new FormData(form)
                        : JSON.stringify({ name, email, message });
                    const headers = { 'Accept': 'application/json' };
                    if (typeof bodyData === 'string') headers['Content-Type'] = 'application/json';

                    const res = await fetch(endpoint, {
                        method: 'POST',
                        headers,
                        body: bodyData,
                    });
                    if (!res.ok) throw new Error('Request failed');
                    form.reset();
                    setStatus('is-success', 'Message on its way — thank you!');
                    playPlaneFlight();
                } catch {
                    if (submitBtn) submitBtn.classList.remove('is-sending');
                    setBtnText('Send message');
                    setStatus('is-error', 'Could not send right now. Try Copy message below.', Boolean(navigator.clipboard));
                } finally {
                    if (submitBtn) submitBtn.disabled = false;
                }
                return;
            }

            const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
            const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
            window.location.href = `mailto:omarizxt@gmail.com?subject=${subject}&body=${body}`;
            playPlaneFlight();
            setStatus('is-success', 'Opening your email app…', Boolean(navigator.clipboard));
        });
    }

    /* ================================================================
       BOOT
       ================================================================ */
    document.addEventListener('DOMContentLoaded', () => {
        const yearEl = document.getElementById('footer-year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        initOffscreenAnimationPause();
        initAvatar();
        initScrollHeaderAvatar();
        initHeroLetterWeights();
        const lightbox = initImageLightbox();
        initSyantakShowcase(lightbox);
        initNasaqShowcase();
        initTvFocusRing();
        initScrollThemes();
        initSkillChips();
        initMiniTerminal();
        initEmailScramble();
        initContactForm();
        initCustomCursor();
    });
})();
