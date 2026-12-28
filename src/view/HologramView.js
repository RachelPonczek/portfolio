import * as THREE from 'three';

export class HologramView {
    constructor(pedestalNames, scale = 4) {
        this.pedestalNames = pedestalNames;
        this.scale = scale;
        this.holograms = [];
        this.hitTargets = [];
        this.tmpWorldPos = new THREE.Vector3();
    }

    /**
     * Texture de faisceau avec dégradé vertical et fines stries lumineuses.
     */
    createBeamTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');

        // Dégradé principal (lumineux en bas, transparent en haut)
        const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
        grad.addColorStop(0.0, 'rgba(56, 189, 248, 0.55)');
        grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.24)');
        grad.addColorStop(0.8, 'rgba(56, 189, 248, 0.05)');
        grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Fines stries verticales pour donner de la matière
        ctx.globalCompositeOperation = 'lighter';
        for (let x = 8; x < canvas.width; x += 14) {
            const rayGrad = ctx.createLinearGradient(0, canvas.height, 0, 0);
            rayGrad.addColorStop(0.0, 'rgba(186, 230, 253, 0.25)');
            rayGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.08)');
            rayGrad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
            ctx.fillStyle = rayGrad;
            ctx.fillRect(x, 0, 2, canvas.height);
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }

    /**
     * Halo radial doux posé à plat sur le socle.
     */
    createBaseGlowTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
        grad.addColorStop(0.0, 'rgba(186, 230, 253, 0.95)');
        grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.55)');
        grad.addColorStop(0.75, 'rgba(56, 189, 248, 0.12)');
        grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }

    /**
     * Géométrie trapézoïdale alignée sur la largeur de la carte en haut
     * et resserrée au niveau du socle en bas.
     */
    createTrapezoidGeometry(topWidth, bottomWidth, height) {
        const tw = topWidth / 2;
        const bw = bottomWidth / 2;

        const vertices = new Float32Array([
            -tw, 0, 0,
            tw, 0, 0,
            bw, -height, 0,
            -bw, -height, 0,
        ]);

        const uvs = new Float32Array([
            0, 1,
            1, 1,
            1, 0,
            0, 0,
        ]);

        const indices = [0, 2, 1, 0, 3, 2];

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        return geo;
    }

    /**
     * Crée les 5 hologrammes multicouches et leurs faisceaux statiques.
     */
    createFromModel(model, scene, content) {
        this.dispose();

        const orderedPedestals = [];
        this.pedestalNames.forEach((name) => {
            model.traverse((child) => {
                if (child.name === name) {
                    orderedPedestals.push(child);
                }
            });
        });

        const beamTexture = this.createBeamTexture();
        const baseGlowTexture = this.createBaseGlowTexture();
        const beamGeo = this.createTrapezoidGeometry(1.42, 0.42, 0.48);

        orderedPedestals.forEach((pedestal, index) => {
            const box = new THREE.Box3().setFromObject(pedestal);
            const center = new THREE.Vector3();
            box.getCenter(center);

            // Groupe principal fixe sur le socle
            const group = new THREE.Group();
            const baseY = box.max.y + 0.9 * this.scale;
            group.position.set(center.x, baseY, center.z);
            group.scale.setScalar(this.scale);

            // 1. Groupe flottant de la carte (contient les couches de relief)
            const cardGroup = new THREE.Group();
            group.add(cardGroup);

            // Couche arrière : fond sombre + scanlines + cadre (sert aussi de hit target)
            const backCanvas = document.createElement('canvas');
            backCanvas.width = 512;
            backCanvas.height = 300;
            const backTexture = new THREE.CanvasTexture(backCanvas);
            backTexture.colorSpace = THREE.SRGBColorSpace;

            const panelGeo = new THREE.PlaneGeometry(1.5, 0.88);
            const backMat = new THREE.MeshBasicMaterial({
                map: backTexture,
                transparent: true,
                opacity: 0.92,
                side: THREE.DoubleSide,
                depthWrite: false,
            });

            const backPanel = new THREE.Mesh(panelGeo, backMat);
            backPanel.position.z = -0.025;
            backPanel.userData.pedestalIndex = index;
            backPanel.name = `hologram_panel_${index}`;
            cardGroup.add(backPanel);

            // Couche avant : texte et coins lumineux (effet parallaxe)
            const frontCanvas = document.createElement('canvas');
            frontCanvas.width = 512;
            frontCanvas.height = 300;
            const frontTexture = new THREE.CanvasTexture(frontCanvas);
            frontTexture.colorSpace = THREE.SRGBColorSpace;

            const frontMat = new THREE.MeshBasicMaterial({
                map: frontTexture,
                transparent: true,
                opacity: 0.98,
                side: THREE.DoubleSide,
                depthWrite: false,
            });

            const frontPanel = new THREE.Mesh(panelGeo, frontMat);
            frontPanel.position.z = 0.035;
            cardGroup.add(frontPanel);

            // 2. Faisceau volumétrique statique (2 plans légèrement espacés pour le relief)
            const beamGroup = new THREE.Group();
            beamGroup.position.y = -0.43;
            group.add(beamGroup);

            const beamMatFront = new THREE.MeshBasicMaterial({
                map: beamTexture,
                transparent: true,
                opacity: 0.72,
                side: THREE.DoubleSide,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });
            const beamFront = new THREE.Mesh(beamGeo, beamMatFront);
            beamFront.position.z = 0.02;
            beamGroup.add(beamFront);

            const beamMatBack = new THREE.MeshBasicMaterial({
                map: beamTexture,
                transparent: true,
                opacity: 0.35,
                side: THREE.DoubleSide,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });
            const beamBack = new THREE.Mesh(beamGeo, beamMatBack);
            beamBack.position.z = -0.05;
            beamBack.scale.set(0.94, 1, 1);
            beamGroup.add(beamBack);

            // 3. Halo circulaire lumineux fixe sur le socle
            const baseGlowGeo = new THREE.PlaneGeometry(0.9, 0.9);
            baseGlowGeo.rotateX(-Math.PI / 2);
            const baseGlowMat = new THREE.MeshBasicMaterial({
                map: baseGlowTexture,
                transparent: true,
                opacity: 0.75,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });

            const baseGlow = new THREE.Mesh(baseGlowGeo, baseGlowMat);
            baseGlow.position.y = -0.89;
            group.add(baseGlow);

            scene.add(group);

            const entry = {
                index,
                group,
                cardGroup,
                backPanel,
                frontPanel,
                beamGroup,
                beamFront,
                beamBack,
                baseGlow,
                backCanvas,
                frontCanvas,
                backTexture,
                frontTexture,
                targetScale: 1,
                targetBeamFrontOpacity: 0.72,
                targetBeamBackOpacity: 0.35,
                targetBaseGlowOpacity: 0.75,
                isHovered: false,
                isCollapsed: false,
            };

            this.drawPanel(entry, content.pedestals[index], content.ui.previewHint);
            this.holograms.push(entry);
            this.hitTargets.push(backPanel);
        });

        this.sharedResources = { beamTexture, baseGlowTexture, beamGeo };
        return this.holograms;
    }

    /**
     * Dessine la couche arrière (fond/scanlines) et la couche avant (texte/coins) séparément.
     */
    drawPanel(entry, item, hintText) {
        if (!item) return;
        const { backCanvas, frontCanvas, backTexture, frontTexture } = entry;
        const w = backCanvas.width;
        const h = backCanvas.height;
        const cut = 22;

        const traceCardPath = (ctx, pad = 6) => {
            ctx.beginPath();
            ctx.moveTo(cut, pad);
            ctx.lineTo(w - cut, pad);
            ctx.lineTo(w - pad, cut);
            ctx.lineTo(w - pad, h - cut);
            ctx.lineTo(w - cut, h - pad);
            ctx.lineTo(cut, h - pad);
            ctx.lineTo(pad, h - cut);
            ctx.lineTo(pad, cut);
            ctx.closePath();
        };

        // --- Couche arrière : fond + scanlines + bordure ---
        const bCtx = backCanvas.getContext('2d');
        bCtx.clearRect(0, 0, w, h);

        bCtx.save();
        traceCardPath(bCtx, 6);
        bCtx.fillStyle = 'rgba(7, 22, 38, 0.76)';
        bCtx.fill();

        bCtx.clip();
        bCtx.fillStyle = 'rgba(56, 189, 248, 0.06)';
        for (let y = 0; y < h; y += 6) {
            bCtx.fillRect(0, y, w, 2);
        }
        bCtx.restore();

        traceCardPath(bCtx, 6);
        bCtx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
        bCtx.lineWidth = 3;
        bCtx.stroke();
        backTexture.needsUpdate = true;

        // --- Couche avant : texte + coins lumineux (en relief) ---
        const fCtx = frontCanvas.getContext('2d');
        fCtx.clearRect(0, 0, w, h);


        fCtx.fillStyle = '#38bdf8';
        fCtx.font = '600 18px system-ui, sans-serif';
        fCtx.fillText(item.tag.toUpperCase(), 32, 52);

        fCtx.fillStyle = '#e0f2fe';
        fCtx.font = '700 30px system-ui, sans-serif';
        this.wrapText(fCtx, item.title, 32, 98, w - 64, 36, 2);

        fCtx.fillStyle = '#93c5fd';
        fCtx.font = '400 20px system-ui, sans-serif';
        this.wrapText(fCtx, item.teaser, 32, 168, w - 64, 28, 2);

        fCtx.fillStyle = 'rgba(56, 189, 248, 0.95)';
        fCtx.font = '600 18px system-ui, sans-serif';
        fCtx.fillText(hintText, 32, h - 28);

        frontTexture.needsUpdate = true;
    }

    wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
        const words = text.split(' ');
        let line = '';
        let linesDrawn = 0;

        for (let i = 0; i < words.length; i++) {
            const testLine = line + words[i] + ' ';
            if (ctx.measureText(testLine).width > maxWidth && i > 0) {
                linesDrawn++;
                if (linesDrawn >= maxLines) {
                    ctx.fillText(line.trim() + '…', x, y);
                    return;
                }
                ctx.fillText(line.trim(), x, y);
                line = words[i] + ' ';
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line.trim(), x, y);
    }

    updateLanguage(content) {
        this.holograms.forEach((entry) => {
            this.drawPanel(entry, content.pedestals[entry.index], content.ui.previewHint);
        });
    }

    setHovered(index, isHovered) {
        const entry = this.holograms[index];
        if (!entry) return;
        entry.isHovered = isHovered;
        entry.targetScale = isHovered && !entry.isCollapsed ? 1.07 : 1.0;
    }

    setCollapsed(index, isCollapsed) {
        const entry = this.holograms[index];
        if (!entry) return;
        entry.isCollapsed = isCollapsed;
        entry.targetBeamFrontOpacity = isCollapsed ? 0.0 : 0.72;
        entry.targetBeamBackOpacity = isCollapsed ? 0.0 : 0.35;
        entry.targetBaseGlowOpacity = isCollapsed ? 0.15 : 0.75;
    }

    getScreenPosition(index, camera, domElement) {
        const entry = this.holograms[index];
        if (!entry) {
            return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        }
        const worldPos = new THREE.Vector3();
        entry.cardGroup.getWorldPosition(worldPos);
        worldPos.project(camera);

        const rect = domElement.getBoundingClientRect();
        return {
            x: rect.left + (worldPos.x * 0.5 + 0.5) * rect.width,
            y: rect.top + (-worldPos.y * 0.5 + 0.5) * rect.height,
        };
    }

    update(elapsed, camera) {
        this.holograms.forEach((entry, i) => {
            // Seule la carte flotte ; le faisceau et le halo restent fixes sur le socle
            const bob = Math.sin(elapsed * 1.6 - i * 0.6) * 0.03;
            entry.cardGroup.position.y = bob;

            // Orientation en coordonnées monde (compatible avec la rotation du monde autour de la caméra)
            entry.cardGroup.getWorldPosition(this.tmpWorldPos);
            entry.cardGroup.lookAt(camera.position.x, this.tmpWorldPos.y, camera.position.z);

            entry.beamGroup.getWorldPosition(this.tmpWorldPos);
            entry.beamGroup.lookAt(camera.position.x, this.tmpWorldPos.y, camera.position.z);

            // Animation survol / repli
            const desiredScaleY = entry.isCollapsed ? 0.01 : entry.targetScale;
            entry.cardGroup.scale.x += (entry.targetScale - entry.cardGroup.scale.x) * 0.18;
            entry.cardGroup.scale.y += (desiredScaleY - entry.cardGroup.scale.y) * 0.18;

            entry.backPanel.material.opacity = THREE.MathUtils.lerp(
                entry.backPanel.material.opacity,
                entry.isCollapsed ? 0 : 0.92,
                0.18
            );
            entry.frontPanel.material.opacity = THREE.MathUtils.lerp(
                entry.frontPanel.material.opacity,
                entry.isCollapsed ? 0 : 0.98,
                0.18
            );

            entry.beamFront.material.opacity +=
                (entry.targetBeamFrontOpacity - entry.beamFront.material.opacity) * 0.18;
            entry.beamBack.material.opacity +=
                (entry.targetBeamBackOpacity - entry.beamBack.material.opacity) * 0.18;
            entry.baseGlow.material.opacity +=
                (entry.targetBaseGlowOpacity - entry.baseGlow.material.opacity) * 0.18;
        });
    }

    dispose() {
        this.holograms.forEach((entry) => {
            entry.backPanel.geometry.dispose();
            entry.backPanel.material.dispose();
            entry.frontPanel.material.dispose();
            entry.beamFront.material.dispose();
            entry.beamBack.material.dispose();
            entry.baseGlow.geometry.dispose();
            entry.baseGlow.material.dispose();
            entry.backTexture.dispose();
            entry.frontTexture.dispose();
            if (entry.group.parent) entry.group.parent.remove(entry.group);
        });
        if (this.sharedResources) {
            this.sharedResources.beamTexture.dispose();
            this.sharedResources.baseGlowTexture.dispose();
            this.sharedResources.beamGeo.dispose();
            this.sharedResources = null;
        }
        this.holograms = [];
        this.hitTargets = [];
    }
}