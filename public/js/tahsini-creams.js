(() => {
    const canvases = [...document.querySelectorAll("canvas[data-cream]")];
    if (canvases.length === 0) return;
    if (!window.THREE) {
        console.error("Three.js could not be loaded; the Tahsini skincare previews are unavailable.");
        canvases.forEach((canvas) => { canvas.dataset.renderState = "error"; });
        return;
    }

    const T = window.THREE;
    const GOLD = 0xc9a35b;
    const vector2 = (x, y) => new T.Vector2(x, y);
    const linearColor = (hex) => new T.Color(hex).convertSRGBToLinear();
    const material = (hex, roughness, metalness, options = {}) => new T.MeshStandardMaterial({
        color: linearColor(hex),
        roughness,
        metalness,
        envMapIntensity: 1.6,
        ...options,
    });
    const lacquer = (hex) => new T.MeshPhysicalMaterial({
        color: linearColor(hex),
        roughness: .14,
        metalness: .15,
        clearcoat: 1,
        clearcoatRoughness: .04,
        envMapIntensity: 1.8,
    });
    const cylinder = (bottom, top, height, y, mat, segments = 64) => {
        const mesh = new T.Mesh(new T.CylinderGeometry(top, bottom, height, segments), mat);
        mesh.position.y = y;
        return mesh;
    };

    const profile = (points) => new T.SplineCurve(points.map(([x, y]) => vector2(x, y)))
        .getPoints(80)
        .map((point) => vector2(Math.max(point.x, 0), point.y));

    const dropperProfile = profile([[0, 0], [.78, 0], [.82, .08], [.82, 1.5], [.75, 1.75], [.4, 1.95], [.36, 2.1]]);

    const radiusAt = (shape, y) => {
        for (let index = 0; index < shape.length - 1; index += 1) {
            const start = shape[index];
            const end = shape[index + 1];
            if (y >= Math.min(start.y, end.y) && y <= Math.max(start.y, end.y)) {
                return start.x + (end.x - start.x) * ((y - start.y) / (end.y - start.y || 1));
            }
        }
        return shape[shape.length - 1].x;
    };

    const liquidGeometry = (shape, fill, wall, base) => {
        const points = [vector2(0, base)];
        shape.forEach((point) => {
            if (point.y > base && point.y < fill) points.push(vector2(Math.max(point.x - wall, .001), point.y));
        });
        points.push(vector2(Math.max(radiusAt(shape, fill) - wall, .001), fill), vector2(0, fill));
        return new T.LatheGeometry(points, 64);
    };

    const baseGeometry = (shape, height) => {
        const points = [vector2(0, 0)];
        shape.forEach((point) => {
            if (point.y <= height) points.push(vector2(Math.max(point.x - .006, 0), point.y));
        });
        points.push(vector2(0, height));
        return new T.LatheGeometry(points, 64);
    };

    const glass = (opacity, environmentIntensity) => new T.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity,
        roughness: .02,
        clearcoat: 1,
        clearcoatRoughness: 0,
        envMapIntensity: environmentIntensity,
        side: T.DoubleSide,
        depthWrite: false,
    });

    const items = {
        dropper: {
            front: -.4,
            build(group, logoTexture) {
                const gold = material(GOLD, .16, 1);
                const liquidColor = 0xe9c88a;
                const liquid = new T.Mesh(
                    liquidGeometry(dropperProfile, 1.35, .09, .24),
                    new T.MeshStandardMaterial({
                        color: linearColor(liquidColor),
                        emissive: linearColor(liquidColor),
                        emissiveIntensity: .25,
                        roughness: .1,
                        transparent: true,
                        opacity: .92,
                        envMapIntensity: 1.2,
                    })
                );
                liquid.renderOrder = 1;
                group.add(liquid);
                const base = new T.Mesh(baseGeometry(dropperProfile, .24), glass(.5, 2.2));
                base.renderOrder = 2;
                group.add(base);
                const body = new T.Mesh(new T.LatheGeometry(dropperProfile, 72), glass(.3, 2.6));
                body.renderOrder = 2;
                group.add(body);
                const pipette = cylinder(.08, .08, 2.22, 1.29, glass(.4, 2), 24);
                pipette.renderOrder = 2;
                group.add(pipette);
                group.add(cylinder(.05, .05, .9, .65, material(liquidColor, .1, 0), 24));
                group.add(cylinder(.44, .44, .4, 2.2, gold));
                group.add(cylinder(.47, .47, .06, 2.42, gold));
                const capPoints = [[0, 2.4], [.32, 2.4], [.34, 2.55], [.31, 3.05], [.2, 3.4], [.1, 3.52], [0, 3.56]];
                group.add(new T.Mesh(
                    new T.LatheGeometry(capPoints.map(([x, y]) => vector2(x, y)), 48),
                    material(0x16111b, .5, 0)
                ));
                group.add(createBottleLabel(dropperProfile, .45, 1.2, 1.5, logoTexture));
            },
        },
        jar: {
            front: -.35,
            tilt: .45,
            build(group, logoTexture) {
                const gold = material(GOLD, .16, 1);
                const jar = cylinder(1.2, 1.2, .95, .475, lacquer(0x4a1a2c), 96);
                group.add(jar);
                group.add(cylinder(1.22, 1.22, .06, .95, gold, 96));
                group.add(cylinder(1.22, 1.2, .4, 1.18, lacquer(0x120e17), 96));
                const label = new T.Mesh(
                    new T.PlaneGeometry(1.9, .95),
                    new T.MeshBasicMaterial({ map: logoTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
                );
                label.position.set(0, .53, 1.205);
                group.add(label);
            },
        },
        tube: {
            front: .3,
            build(group) {
                const gold = material(GOLD, .16, 1);
                const plum = new T.MeshPhysicalMaterial({
                    color: linearColor(0x432f55),
                    roughness: .2,
                    metalness: .1,
                    clearcoat: 1,
                    clearcoatRoughness: .05,
                    envMapIntensity: 1.6,
                });
                group.add(cylinder(.53, .53, .6, .3, gold));
                const tubePoints = [[0, .6], [.5, .6], [.56, .72], [.57, .9], [.57, 2.85], [.52, 3.1], [.4, 3.25], [0, 3.25]];
                group.add(new T.Mesh(
                    new T.LatheGeometry(tubePoints.map(([x, y]) => vector2(x, y)), 64),
                    plum
                ));
                group.add(cylinder(.575, .575, .05, .72, gold));
                const foldedSeal = new T.Mesh(new T.BoxGeometry(.95, .38, .07), plum);
                foldedSeal.position.y = 3.42;
                group.add(foldedSeal);
                const labelCanvas = document.createElement("canvas");
                labelCanvas.width = 512;
                labelCanvas.height = 256;
                const context = labelCanvas.getContext("2d");
                if (!context) throw new Error("Could not create the tube label.");
                context.fillStyle = "#d5b77d";
                context.textAlign = "center";
                context.textBaseline = "middle";
                context.font = '500 42px "Cormorant Garamond", Georgia, serif';
                context.fillText("T A H S I N I", 256, 104);
                context.font = '600 20px "Cormorant Garamond", Georgia, serif';
                context.fillText("S K I N C A R E", 256, 148);
                const labelTexture = new T.CanvasTexture(labelCanvas);
                labelTexture.encoding = T.sRGBEncoding;
                const label = new T.Mesh(
                    new T.PlaneGeometry(.83, .38),
                    new T.MeshBasicMaterial({ map: labelTexture, transparent: true, depthWrite: false })
                );
                label.position.set(0, 2, .572);
                group.add(label);
            },
        },
    };

    const createEnvironment = (renderer) => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create the skincare lighting environment.");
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

    const logoTexture = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create the Tahsini skincare logo.");
        const foil = context.createLinearGradient(260, 60, 760, 460);
        [[0, "#f6e6b0"], [.3, "#d2ab62"], [.5, "#fff2c8"], [.72, "#b98f47"], [1, "#f0d896"]]
            .forEach(([stop, shade]) => foil.addColorStop(stop, shade));
        context.fillStyle = context.strokeStyle = foil;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.lineWidth = 2.5;
        [46, 38].forEach((halfSize) => {
            context.save();
            context.translate(512, 122);
            context.rotate(Math.PI / 4);
            context.strokeRect(-halfSize, -halfSize, halfSize * 2, halfSize * 2);
            context.restore();
        });
        context.font = '500 58px "Cormorant Garamond", "Playfair Display", Georgia, serif';
        context.fillText("T", 512, 126);
        context.font = '500 100px "Cormorant Garamond", "Playfair Display", Georgia, serif';
        context.fillText("T A H S I N I", 512, 288);
        context.fillRect(300, 352, 176, 2);
        context.fillRect(548, 352, 176, 2);
        context.save();
        context.translate(512, 353);
        context.rotate(Math.PI / 4);
        context.fillRect(-7, -7, 14, 14);
        context.restore();
        context.font = '600 30px "Cormorant Garamond", "Playfair Display", Georgia, serif';
        context.fillText("S K I N C A R E", 512, 410);
        const texture = new T.CanvasTexture(canvas);
        texture.encoding = T.sRGBEncoding;
        texture.anisotropy = 8;
        if (document.fonts) document.fonts.load('500 40px "Cormorant Garamond"').then(() => {
            texture.needsUpdate = true;
        }).catch((error) => console.error("Could not load the skincare wordmark font.", error));
        return texture;
    };

    const createBottleLabel = (shape, bottom, top, width, textureFactory) => {
        const middle = (bottom + top) / 2;
        const angle = width / radiusAt(shape, middle);
        const points = [];
        for (let index = 0; index <= 12; index += 1) {
            const y = bottom + ((top - bottom) * index) / 12;
            points.push(vector2(radiusAt(shape, y) + .012, y));
        }
        const mesh = new T.Mesh(
            new T.LatheGeometry(points, 32, -angle / 2, angle),
            new T.MeshBasicMaterial({
                map: textureFactory(),
                transparent: true,
                side: T.DoubleSide,
                depthWrite: false,
                polygonOffset: true,
                polygonOffsetFactor: -2,
            })
        );
        mesh.renderOrder = 3;
        return mesh;
    };

    const createShadow = (size, scale, tilt) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 128;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create the skincare product shadow.");
        const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
        gradient.addColorStop(0, "rgba(40,25,50,.42)");
        gradient.addColorStop(1, "rgba(40,25,50,0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 128, 128);
        const width = Math.max(size.x, size.z) * scale * 1.5;
        const shadow = new T.Mesh(
            new T.PlaneGeometry(width, width),
            new T.MeshBasicMaterial({ map: new T.CanvasTexture(canvas), transparent: true, depthWrite: false })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -(size.y * scale / 2) - .03 - (tilt ? .5 : 0);
        return shadow;
    };

    const mount = (canvas) => {
        const config = items[canvas.dataset.cream];
        if (!config) throw new Error(`Skincare setup is incomplete for "${canvas.dataset.cream}".`);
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
        config.build(group, logoTexture);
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
        scene.add(createShadow(size, scale, config.tilt));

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
            console.error(`Could not render Tahsini skincare item "${canvas.dataset.cream}".`, error);
        }
    });
})();
