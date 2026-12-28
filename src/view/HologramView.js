import * as THREE from 'three';

export class HologramView {
    constructor(pedestalNames, scale = 3) {
        this.pedestalNames = pedestalNames;
        this.scale = scale;
        this.holograms = [];
        this.hitTargets = [];
    }

    /**
     * Creates a vertical gradient texture (bright at the base, fading to 0 near the panel).
     */
    createBeamTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
        grad.addColorStop(0.0, 'rgba(56, 189, 248, 0.55)');
        grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.25)');
        grad.addColorStop(0.8, 'rgba(56, 189, 248, 0.05)');
        grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
    }

    /**
     * Creates a soft radial glow texture for the flat halo on top of each pedestal.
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
     * Builds a flat trapezoid matching the panel's bottom width at the top
     * and narrowing to the pedestal glow at the bottom.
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
     * Finds the 5 pedestals in the loaded glTF model and creates a floating
     * hologram + trapezoidal projection beam + base glow halo above each one.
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

            const group = new THREE.Group();
            const baseY = box.max.y + 0.9 * this.scale;
            group.position.set(center.x, baseY, center.z);
            group.scale.setScalar(this.scale);

            // 1. Canvas texture for the holographic preview panel
            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 300;
            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;

            const panelGeo = new THREE.PlaneGeometry(1.5, 0.88);
            const panelMat = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                opacity: 0.95,
                side: THREE.DoubleSide,
                depthWrite: false,
            });

            const panel = new THREE.Mesh(panelGeo, panelMat);
            panel.userData.pedestalIndex = index;
            panel.name = `hologram_panel_${index}`;
            group.add(panel);

            // 2. Trapezoidal light beam attached to the panel so it rotates with it
            const beamMat = new THREE.MeshBasicMaterial({
                map: beamTexture,
                transparent: true,
                opacity: 0.85,
                side: THREE.DoubleSide,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            });

            const beam = new THREE.Mesh(beamGeo, beamMat);
            beam.position.y = -0.43; // Connects directly under the panel
            panel.add(beam);

            // 3. Soft circular glow sitting flat on the pedestal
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
                panel,
                beam,
                baseGlow,
                canvas,
                texture,
                baseY,
                targetScale: 1,
                targetBeamOpacity: 0.85,
                targetBaseGlowOpacity: 0.75,
                isHovered: false,
                isCollapsed: false,
            };

            this.drawPanel(entry, content.pedestals[index], content.ui.previewHint);
            this.holograms.push(entry);
            this.hitTargets.push(panel);
        });

        this.sharedResources = { beamTexture, baseGlowTexture, beamGeo };
        return this.holograms;
    }

    /**
     * Draws the holographic preview card onto the canvas texture.
     */
    drawPanel(entry, item, hintText) {
        if (!item) return;
        const { canvas, texture } = entry;
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        const cut = 22;

        ctx.clearRect(0, 0, w, h);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cut, 6);
        ctx.lineTo(w - cut, 6);
        ctx.lineTo(w - 6, cut);
        ctx.lineTo(w - 6, h - cut);
        ctx.lineTo(w - cut, h - 6);
        ctx.lineTo(cut, h - 6);
        ctx.lineTo(6, h - cut);
        ctx.lineTo(6, cut);
        ctx.closePath();

        ctx.fillStyle = 'rgba(7, 22, 38, 0.78)';
        ctx.fill();

        ctx.clip();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.06)';
        for (let y = 0; y < h; y += 6) {
            ctx.fillRect(0, y, w, 2);
        }
        ctx.restore();

        ctx.beginPath();
        ctx.moveTo(cut, 6);
        ctx.lineTo(w - cut, 6);
        ctx.lineTo(w - 6, cut);
        ctx.lineTo(w - 6, h - cut);
        ctx.lineTo(w - cut, h - 6);
        ctx.lineTo(cut, h - 6);
        ctx.lineTo(6, h - cut);
        ctx.lineTo(6, cut);
        ctx.closePath();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = '600 18px system-ui, sans-serif';
        ctx.fillText(item.tag.toUpperCase(), 32, 52);

        ctx.fillStyle = '#e0f2fe';
        ctx.font = '700 30px system-ui, sans-serif';
        this.wrapText(ctx, item.title, 32, 98, w - 64, 36, 2);

        ctx.fillStyle = '#93c5fd';
        ctx.font = '400 20px system-ui, sans-serif';
        this.wrapText(ctx, item.teaser, 32, 168, w - 64, 28, 2);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
        ctx.font = '600 18px system-ui, sans-serif';
        ctx.fillText(hintText, 32, h - 28);

        texture.needsUpdate = true;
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
        entry.targetBeamOpacity = isCollapsed ? 0.0 : 0.85;
        entry.targetBaseGlowOpacity = isCollapsed ? 0.15 : 0.75;
    }

    getScreenPosition(index, camera, domElement) {
        const entry = this.holograms[index];
        if (!entry) {
            return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        }
        const worldPos = new THREE.Vector3();
        entry.panel.getWorldPosition(worldPos);
        worldPos.project(camera);

        const rect = domElement.getBoundingClientRect();
        return {
            x: rect.left + (worldPos.x * 0.5 + 0.5) * rect.width,
            y: rect.top + (-worldPos.y * 0.5 + 0.5) * rect.height,
        };
    }

    update(elapsed, camera) {
        this.holograms.forEach((entry, i) => {
            const bob = Math.sin(elapsed * 1.8 + i) * 0.05;
            entry.group.position.y = entry.baseY + bob * this.scale;
            // Keep the pedestal halo anchored firmly on top of the stone
            entry.baseGlow.position.y = -0.89 - bob;

            entry.panel.lookAt(camera.position.x, entry.group.position.y, camera.position.z);

            const desiredScaleY = entry.isCollapsed ? 0.01 : entry.targetScale;
            entry.panel.scale.x += (entry.targetScale - entry.panel.scale.x) * 0.18;
            entry.panel.scale.y += (desiredScaleY - entry.panel.scale.y) * 0.18;
            entry.panel.material.opacity = THREE.MathUtils.lerp(
                entry.panel.material.opacity,
                entry.isCollapsed ? 0 : 0.95,
                0.18
            );

            entry.beam.material.opacity +=
                (entry.targetBeamOpacity - entry.beam.material.opacity) * 0.18;
            entry.baseGlow.material.opacity +=
                (entry.targetBaseGlowOpacity - entry.baseGlow.material.opacity) * 0.18;
        });
    }

    dispose() {
        this.holograms.forEach((entry) => {
            entry.panel.geometry.dispose();
            entry.panel.material.dispose();
            entry.beam.material.dispose();
            entry.baseGlow.geometry.dispose();
            entry.baseGlow.material.dispose();
            entry.texture.dispose();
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