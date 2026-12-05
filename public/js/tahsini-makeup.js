(() => {
    const canvases = [...document.querySelectorAll("canvas[data-item]")];
    if (canvases.length === 0) return;
    if (!window.THREE) {
        console.error("Three.js could not be loaded; the Tahsini makeup previews are unavailable.");
        canvases.forEach((canvas) => { canvas.dataset.renderState = "error"; });
        return;
    }

    const T = window.THREE;
    const TAU = Math.PI * 2;
    const vector2 = (x, y) => new T.Vector2(x, y);
    const color = (hex) => new T.Color(hex).convertSRGBToLinear();
    const GOLD = 0xc9a35b;
    const standard = (hex, roughness, metalness, options = {}) => new T.MeshStandardMaterial({
        color: color(hex),
        roughness,
        metalness,
        envMapIntensity: 1.6,
        ...options,
    });
    const lacquer = (hex) => new T.MeshPhysicalMaterial({
        color: color(hex),
        roughness: .14,
        metalness: .15,
        clearcoat: 1,
        clearcoatRoughness: .04,
        envMapIntensity: 1.8,
    });
    const cylinder = (bottomRadius, topRadius, height, y, material, segments = 64) => {
        const mesh = new T.Mesh(new T.CylinderGeometry(topRadius, bottomRadius, height, segments), material);
        mesh.position.y = y;
        return mesh;
    };

    const createBullet = (radius, height) => {
        const geometry = new T.CylinderGeometry(radius, radius, height, 64, 12);
        const positions = geometry.attributes.position;
        for (let index = 0; index < positions.count; index += 1) {
            const x = positions.getX(index);
            const y = positions.getY(index);
            const z = positions.getZ(index);
            const weight = Math.pow(Math.max(y / height + .5, 0), 6);
            positions.setY(index, y + weight * (x * .55 + .22 - .9 * (x * x + z * z)));
        }
        geometry.computeVertexNormals();
        return geometry;
    };

    const createPowderTexture = (baseColor) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 512;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create the makeup powder texture.");
        context.fillStyle = baseColor;
        context.fillRect(0, 0, 512, 512);
        for (let index = 0; index < 9000; index += 1) {
            context.fillStyle = Math.random() < .5 ? "rgba(255,255,255,.07)" : "rgba(120,30,50,.08)";
            context.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
        }
        context.strokeStyle = "rgba(255,255,255,.06)";
        context.lineWidth = 3;
        for (let radius = 40; radius < 256; radius += 36) {
            context.beginPath();
            context.arc(256, 256, radius, 0, TAU);
            context.stroke();
        }
        const texture = new T.CanvasTexture(canvas);
        texture.encoding = T.sRGBEncoding;
        return texture;
    };

    const createRoundedBox = (width, depth, height, radius, material) => {
        const shape = new T.Shape();
        const halfWidth = width / 2;
        const halfDepth = depth / 2;
        shape.moveTo(-halfWidth + radius, -halfDepth);
        shape.lineTo(halfWidth - radius, -halfDepth);
        shape.quadraticCurveTo(halfWidth, -halfDepth, halfWidth, -halfDepth + radius);
        shape.lineTo(halfWidth, halfDepth - radius);
        shape.quadraticCurveTo(halfWidth, halfDepth, halfWidth - radius, halfDepth);
        shape.lineTo(-halfWidth + radius, halfDepth);
        shape.quadraticCurveTo(-halfWidth, halfDepth, -halfWidth, halfDepth - radius);
        shape.lineTo(-halfWidth, -halfDepth + radius);
        shape.quadraticCurveTo(-halfWidth, -halfDepth, -halfWidth + radius, -halfDepth);
        const geometry = new T.ExtrudeGeometry(shape, {
            depth: height,
            bevelEnabled: true,
            bevelThickness: .03,
            bevelSize: .03,
            bevelSegments: 4,
            curveSegments: 12,
        });
        geometry.rotateX(-Math.PI / 2);
        geometry.translate(0, .03, 0);
        return new T.Mesh(geometry, material);
    };

    const items = {
        lipstick: {
            front: -.5,
            label: { y0: .25, y1: .8, width: 1.1, radius: () => .48 },
            build(group) {
                const black = lacquer(0x15101a);
                const gold = standard(GOLD, .16, 1);
                group.add(cylinder(.48, .48, 1.05, .525, black));
                group.add(cylinder(.49, .49, .07, .035, gold));
                group.add(cylinder(.49, .49, .09, 1, gold));
                group.add(cylinder(.4, .4, .5, 1.3, gold));
                group.add(cylinder(.42, .42, .04, 1.57, gold));
                group.add(cylinder(.34, .34, .35, 1.72, standard(0xd9d9de, .12, 1)));
                const lipstick = new T.Mesh(createBullet(.31, 1), new T.MeshPhysicalMaterial({
                    color: color(0xa3122b),
                    emissive: color(0x5a0010),
                    emissiveIntensity: .15,
                    roughness: .22,
                    clearcoat: .8,
                    clearcoatRoughness: .08,
                    envMapIntensity: 1.4,
                }));
                lipstick.position.y = 2.3;
                group.add(lipstick);
            },
        },
        compact: {
            front: -.3,
            tilt: .5,
            build(group, makeLogo) {
                const black = lacquer(0x17111d);
                const gold = standard(GOLD, .16, 1);
                group.add(cylinder(1.25, 1.25, .34, .17, black, 96));
                const rim = new T.Mesh(new T.TorusGeometry(1.25, .03, 16, 128), gold);
                rim.rotation.x = Math.PI / 2;
                rim.position.y = .34;
                group.add(rim);
                group.add(cylinder(1.08, 1.08, .04, .34, gold, 96));
                const powderTexture = createPowderTexture("#e0808f");
                const powder = new T.Mesh(
                    new T.CylinderGeometry(1, 1, .1, 96),
                    new T.MeshStandardMaterial({ color: 0xffffff, map: powderTexture, bumpMap: powderTexture, bumpScale: .8, roughness: .95, envMapIntensity: .25 })
                );
                powder.position.y = .37;
                group.add(powder);
                const emboss = new T.Mesh(
                    new T.PlaneGeometry(1.5, .75),
                    new T.MeshBasicMaterial({ map: makeLogo("tone"), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
                );
                emboss.rotation.x = -Math.PI / 2;
                emboss.position.y = .425;
                group.add(emboss);
                const lid = new T.Group();
                lid.position.set(0, .34, -1.2);
                lid.rotation.x = -1.8;
                const lidBase = cylinder(1.25, 1.25, .22, .11, black, 96);
                lidBase.position.z = 1.2;
                lid.add(lidBase);
                const mirror = cylinder(1.1, 1.1, .02, -.01, standard(0xe4e8ef, .03, 1, { envMapIntensity: 2.6 }), 96);
                mirror.position.z = 1.2;
                lid.add(mirror);
                [.22, 0].forEach((y) => {
                    const lidRim = new T.Mesh(new T.TorusGeometry(1.25, .03, 16, 128), gold);
                    lidRim.rotation.x = Math.PI / 2;
                    lidRim.position.set(0, y, 1.2);
                    lid.add(lidRim);
                });
                group.add(lid);
                const hinge = new T.Mesh(new T.CylinderGeometry(.07, .07, .6, 24), gold);
                hinge.rotation.z = Math.PI / 2;
                hinge.position.set(0, .36, -1.22);
                group.add(hinge);
            },
        },
        palette: {
            front: -.3,
            tilt: .5,
            build(group, makeLogo) {
                const black = lacquer(0x17111d);
                const gold = standard(GOLD, .16, 1);
                const top = .33;
                group.add(createRoundedBox(3, 3, .3, .2, black));
                [[-.72, -.95, "#e8cfae", .35], [.72, -.95, "#d98a95", .55], [-.72, 0, "#a9703f", .35], [.72, 0, "#5b3452", .5]]
                    .forEach(([x, z, shade, roughness]) => {
                        const cup = cylinder(.46, .46, .04, top + .02, gold);
                        cup.position.set(x, top + .02, z);
                        group.add(cup);
                        const powderTexture = createPowderTexture(shade);
                        const pan = new T.Mesh(
                            new T.CylinderGeometry(.42, .42, .06, 64),
                            new T.MeshStandardMaterial({ color: 0xffffff, map: powderTexture, bumpMap: powderTexture, bumpScale: .8, roughness, metalness: .25, envMapIntensity: .6 })
                        );
                        pan.position.set(x, top + .05, z);
                        group.add(pan);
                    });
                const frontLogo = new T.Mesh(
                    new T.PlaneGeometry(1.6, .8),
                    new T.MeshBasicMaterial({ map: makeLogo("gold"), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
                );
                frontLogo.rotation.x = -Math.PI / 2;
                frontLogo.position.set(0, top + .005, .95);
                group.add(frontLogo);
                const lid = new T.Group();
                lid.position.set(0, .3, -1.5);
                lid.rotation.x = -1.8;
                const lidBase = createRoundedBox(3, 3, .2, .2, black);
                lidBase.position.z = 1.5;
                lid.add(lidBase);
                const frame = new T.Mesh(new T.PlaneGeometry(2.7, 2.7), gold);
                frame.rotation.x = Math.PI / 2;
                frame.position.set(0, -.004, 1.5);
                lid.add(frame);
                const mirror = new T.Mesh(new T.PlaneGeometry(2.5, 2.5), standard(0xe4e8ef, .03, 1, { envMapIntensity: 2.6 }));
                mirror.rotation.x = Math.PI / 2;
                mirror.position.set(0, -.012, 1.5);
                lid.add(mirror);
                const backLogo = new T.Mesh(
                    new T.PlaneGeometry(2, 1),
                    new T.MeshBasicMaterial({ map: makeLogo("gold"), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
                );
                backLogo.rotation.set(-Math.PI / 2, 0, Math.PI);
                backLogo.position.set(0, .268, 1.5);
                lid.add(backLogo);
                group.add(lid);
                const hinge = new T.Mesh(new T.CylinderGeometry(.07, .07, .9, 24), gold);
                hinge.rotation.z = Math.PI / 2;
                hinge.position.set(0, .33, -1.52);
                group.add(hinge);
            },
        },
    };

    const createEnvironment = (renderer) => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create the makeup lighting environment.");
        const gradient = context.createLinearGradient(0, 0, 0, 512);
        gradient.addColorStop(0, "#ffffff");
        gradient.addColorStop(.5, "#cfc7d6");
        gradient.addColorStop(1, "#4a4152");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 1024, 512);
        context.shadowColor = "#fff";
        context.shadowBlur = 40;
        context.fillStyle = "#fff";
        [[90, 90, 70, 300], [330, 70, 40, 320], [560, 100, 120, 280], [820, 80, 50, 300], [960, 120, 40, 260]]
            .forEach(([x, y, width, height]) => context.fillRect(x, y, width, height));
        context.shadowBlur = 0;
        context.fillStyle = "#17121c";
        context.fillRect(200, 150, 26, 220);
        context.fillRect(700, 140, 30, 230);
        const texture = new T.CanvasTexture(canvas);
        texture.mapping = T.EquirectangularReflectionMapping;
        texture.encoding = T.sRGBEncoding;
        const generator = new T.PMREMGenerator(renderer);
        const environment = generator.fromEquirectangular(texture).texture;
        texture.dispose();
        generator.dispose();
        return environment;
    };

    const drawSpacedText = (context, text, centerX, centerY, font, gap) => {
        context.font = font;
        const characters = [...text];
        const widths = characters.map((character) => context.measureText(character).width);
        let x = centerX - (widths.reduce((total, width) => total + width, 0) + gap * (characters.length - 1)) / 2;
        context.textAlign = "left";
        characters.forEach((character, index) => {
            context.fillText(character, x, centerY);
            x += widths[index] + gap;
        });
        context.textAlign = "center";
    };

    const createLogoTexture = (mode) => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;
        const texture = new T.CanvasTexture(canvas);
        texture.encoding = T.sRGBEncoding;
        texture.anisotropy = 8;
        const serif = '"Cormorant Garamond","Playfair Display",Georgia,serif';
        const drawMark = (context, fill, offsetX, offsetY) => {
            context.save();
            context.translate(offsetX, offsetY);
            context.fillStyle = context.strokeStyle = fill;
            context.textBaseline = "middle";
            context.textAlign = "center";
            context.lineWidth = 2.5;
            [46, 38].forEach((halfSize) => {
                context.save();
                context.translate(512, 122);
                context.rotate(Math.PI / 4);
                context.strokeRect(-halfSize, -halfSize, halfSize * 2, halfSize * 2);
                context.restore();
            });
            context.font = `500 58px ${serif}`;
            context.fillText("T", 512, 126);
            drawSpacedText(context, "TAHSINI", 512, 288, `500 100px ${serif}`, 36);
            context.fillRect(300, 352, 176, 2);
            context.fillRect(548, 352, 176, 2);
            context.save();
            context.translate(512, 353);
            context.rotate(Math.PI / 4);
            context.fillRect(-7, -7, 14, 14);
            context.restore();
            drawSpacedText(context, "PARFUM", 512, 410, `600 30px ${serif}`, 24);
            context.restore();
        };
        const draw = () => {
            const context = canvas.getContext("2d");
            if (!context) return;
            context.clearRect(0, 0, 1024, 512);
            if (mode === "tone") {
                drawMark(context, "rgba(255,225,230,.5)", -2, -2);
                drawMark(context, "rgba(95,25,45,.65)", 2, 2);
            } else {
                const foil = context.createLinearGradient(260, 60, 760, 460);
                [[0, "#f6e6b0"], [.3, "#d2ab62"], [.5, "#fff2c8"], [.72, "#b98f47"], [1, "#f0d896"]]
                    .forEach(([stop, shade]) => foil.addColorStop(stop, shade));
                drawMark(context, foil, 0, 0);
            }
            texture.needsUpdate = true;
        };
        draw();
        if (document.fonts) document.fonts.load('500 40px "Cormorant Garamond"').then(draw).catch((error) => {
            console.error("Could not load the makeup wordmark font.", error);
        });
        return texture;
    };

    const createLabel = (label, texture) => {
        const halfAngle = label.width / label.radius((label.y0 + label.y1) / 2) / 2;
        const points = [];
        for (let index = 0; index <= 12; index += 1) {
            const y = label.y0 + ((label.y1 - label.y0) * index) / 12;
            points.push(vector2(label.radius(y) + .012, y));
        }
        const mesh = new T.Mesh(
            new T.LatheGeometry(points, 32, -halfAngle, halfAngle * 2),
            new T.MeshBasicMaterial({ map: texture, transparent: true, side: T.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
        );
        mesh.renderOrder = 3;
        return mesh;
    };

    const mount = (canvas) => {
        const config = items[canvas.dataset.item];
        if (!config) throw new Error(`Makeup setup is incomplete for "${canvas.dataset.item}".`);
        const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputEncoding = T.sRGBEncoding;
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        const scene = new T.Scene();
        scene.environment = createEnvironment(renderer);
        const camera = new T.PerspectiveCamera(30, 1, .1, 50);
        camera.position.set(0, .4, 10);
        const keyLight = new T.DirectionalLight(0xffffff, .9);
        keyLight.position.set(3, 5, 4);
        scene.add(keyLight);
        const rimLight = new T.DirectionalLight(0xffe9f2, .6);
        rimLight.position.set(-4, 2, -3);
        scene.add(rimLight);

        const group = new T.Group();
        const pivot = new T.Group();
        config.build(group, createLogoTexture);
        if (config.label) group.add(createLabel(config.label, createLogoTexture("gold")));
        const bounds = new T.Box3().setFromObject(group);
        const size = bounds.getSize(new T.Vector3());
        const center = bounds.getCenter(new T.Vector3());
        const scale = 3.4 / Math.max(size.y, size.x * .85);
        group.scale.setScalar(scale);
        group.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
        pivot.add(group);
        const outer = new T.Group();
        outer.add(pivot);
        outer.rotation.x = config.tilt || 0;
        scene.add(outer);

        const shadowCanvas = document.createElement("canvas");
        shadowCanvas.width = shadowCanvas.height = 128;
        const shadowContext = shadowCanvas.getContext("2d");
        if (!shadowContext) throw new Error("Could not create the makeup shadow.");
        const shadowGradient = shadowContext.createRadialGradient(64, 64, 0, 64, 64, 64);
        shadowGradient.addColorStop(0, "rgba(40,25,50,.42)");
        shadowGradient.addColorStop(1, "rgba(40,25,50,0)");
        shadowContext.fillStyle = shadowGradient;
        shadowContext.fillRect(0, 0, 128, 128);
        const shadowWidth = Math.max(size.x, size.z) * scale * 1.5;
        const shadow = new T.Mesh(
            new T.PlaneGeometry(shadowWidth, shadowWidth),
            new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -(size.y * scale / 2) - .03 - (config.tilt ? .5 : 0);
        scene.add(shadow);

        let rotation = config.front;
        let dragging = false;
        let lastPointerX = 0;
        let visible = true;
        pivot.rotation.y = rotation;
        canvas.addEventListener("pointerdown", (event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            dragging = true;
            lastPointerX = event.clientX;
            canvas.setPointerCapture(event.pointerId);
        });
        canvas.addEventListener("pointermove", (event) => {
            if (!dragging) return;
            rotation += (event.clientX - lastPointerX) * .012;
            lastPointerX = event.clientX;
        });
        const stopDragging = () => { dragging = false; };
        canvas.addEventListener("pointerup", stopDragging);
        canvas.addEventListener("pointercancel", stopDragging);
        canvas.addEventListener("lostpointercapture", stopDragging);
        canvas.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                rotation -= .2;
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                rotation += .2;
            }
        });

        const resize = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            if (!width || !height) return;
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        };
        new ResizeObserver(resize).observe(canvas);
        resize();
        new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);

        const render = (now) => {
            window.requestAnimationFrame(render);
            if (!visible) return;
            pivot.rotation.y = rotation;
            renderer.render(scene, camera);
        };
        canvas.dataset.renderState = "ready";
        window.requestAnimationFrame(render);
    };

    canvases.forEach((canvas) => {
        try {
            mount(canvas);
        } catch (error) {
            canvas.dataset.renderState = "error";
            console.error(`Could not render Tahsini makeup item "${canvas.dataset.item}".`, error);
        }
    });
})();
