(() => {
    const bottleCanvases = [...document.querySelectorAll("canvas[data-bottle]")];

    if (bottleCanvases.length === 0) return;
    if (!window.THREE) {
        console.error("Three.js could not be loaded; the Tahsini bottle previews are unavailable.");
        bottleCanvases.forEach((canvas) => {
            canvas.dataset.renderState = "error";
        });
        return;
    }

    const T = window.THREE;
    const TAU = Math.PI * 2;
    const vector2 = (x, y) => new T.Vector2(x, y);
    const linearColor = (hex) => new T.Color(hex).convertSRGBToLinear();
    const material = (color, roughness, metalness, options = {}) => new T.MeshStandardMaterial({
        color: linearColor(color),
        roughness,
        metalness,
        envMapIntensity: 1.6,
        ...options,
    });
    const GOLD = 0xc9a35b;

    const bottles = {
        drop: {
            points: [[0, 0], [.45, 0], [.8, .25], [.88, .7], [.7, 1.3], [.38, 1.8], [.2, 2.1], [.2, 2.4]],
            fill: 1.5,
            liquid: 0xf2a48c,
            front: -.45,
            label: { y0: .5, y1: 1.05, width: 1.1 },
            addCap(group) {
                const capMaterial = new T.MeshPhysicalMaterial({
                    color: linearColor(0x3d2b4a),
                    roughness: .12,
                    metalness: .1,
                    clearcoat: 1,
                    clearcoatRoughness: .05,
                    envMapIntensity: 1.8,
                });
                const capPoints = [[0, 2.44], [.26, 2.44], [.30, 2.5], [.30, 2.85], [.27, 2.98], [.2, 3.07], [.1, 3.11], [0, 3.12]];
                group.add(new T.Mesh(
                    new T.LatheGeometry(capPoints.map(([x, y]) => vector2(x, y)), 64),
                    capMaterial
                ));
                const band = new T.Mesh(new T.CylinderGeometry(.31, .31, .07, 64), material(GOLD, .18, 1));
                band.position.y = 2.52;
                group.add(band);
            },
        },
        round: {
            points: [[0, 0], [.6, 0], [.95, .35], [1, .85], [.85, 1.3], [.4, 1.5], [.3, 1.65], [.3, 1.8]],
            fill: 1.2,
            liquid: 0xb7a2ea,
            front: .4,
            label: { y0: .5, y1: 1.15, width: 1.3 },
            addCap(group) {
                const base = new T.Mesh(new T.CylinderGeometry(.5, .42, .5, 8), material(0xd8c3a5, .15, 1, { flatShading: true }));
                base.position.y = 2.05;
                group.add(base);
                const top = new T.Mesh(new T.OctahedronGeometry(.3), material(0xefe3cf, .08, 1, { flatShading: true }));
                top.scale.y = .6;
                top.position.y = 2.42;
                group.add(top);
            },
        },
        flacon: {
            points: [[0, 0], [.9, 0], [1, .1], [1, .9], [.9, 1.15], [.5, 1.3], [.3, 1.4], [.3, 1.6]],
            fill: 1,
            liquid: 0x1d9a82,
            front: -.35,
            label: { y0: .25, y1: .9, width: 1.3 },
            addCap(group) {
                const base = new T.Mesh(new T.CylinderGeometry(.42, .46, .3, 6), material(GOLD, .15, 1, { flatShading: true }));
                base.position.y = 1.75;
                group.add(base);
                const top = new T.Mesh(
                    new T.SphereGeometry(.4, 6, 4, 0, TAU, 0, Math.PI / 2),
                    material(0x1b2f2a, .12, .5, { flatShading: true })
                );
                top.position.y = 1.9;
                group.add(top);
            },
        },
    };

    const getProfile = (points) => new T.SplineCurve(points.map(([x, y]) => vector2(x, y)))
        .getPoints(80)
        .map((point) => vector2(Math.max(point.x, 0), point.y));

    const getRadiusAt = (profile, height) => {
        for (let index = 0; index < profile.length - 1; index += 1) {
            const start = profile[index];
            const end = profile[index + 1];
            if (height >= Math.min(start.y, end.y) && height <= Math.max(start.y, end.y)) {
                return start.x + (end.x - start.x) * ((height - start.y) / (end.y - start.y || 1));
            }
        }
        return profile[profile.length - 1].x;
    };

    const createLiquidGeometry = (profile, fill, wall, base) => {
        const points = [vector2(0, base)];
        profile.forEach((point) => {
            if (point.y > base && point.y < fill) points.push(vector2(Math.max(point.x - wall, .001), point.y));
        });
        points.push(vector2(Math.max(getRadiusAt(profile, fill) - wall, .001), fill), vector2(0, fill));
        return new T.LatheGeometry(points, 64);
    };

    const createBaseGeometry = (profile, height) => {
        const points = [vector2(0, 0)];
        profile.forEach((point) => {
            if (point.y <= height) points.push(vector2(Math.max(point.x - .006, 0), point.y));
        });
        points.push(vector2(0, height));
        return new T.LatheGeometry(points, 64);
    };

    const createEnvironment = (renderer) => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Could not create the bottle lighting environment.");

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

    const createLogoTexture = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;
        const texture = new T.CanvasTexture(canvas);
        texture.encoding = T.sRGBEncoding;
        texture.anisotropy = 8;
        const serif = '"Cormorant Garamond","Playfair Display",Georgia,serif';
        const draw = () => {
            const context = canvas.getContext("2d");
            if (!context) return;
            context.clearRect(0, 0, 1024, 512);
            const goldFoil = context.createLinearGradient(260, 60, 760, 460);
            [[0, "#f6e6b0"], [.3, "#d2ab62"], [.5, "#fff2c8"], [.72, "#b98f47"], [1, "#f0d896"]]
                .forEach(([stop, color]) => goldFoil.addColorStop(stop, color));
            context.fillStyle = goldFoil;
            context.strokeStyle = goldFoil;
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
            texture.needsUpdate = true;
        };

        draw();
        if (document.fonts) {
            document.fonts.load('500 40px "Cormorant Garamond"').then(draw).catch((error) => {
                console.error("Could not load the bottle wordmark font.", error);
            });
        }
        return texture;
    };

    const createLabel = (profile, label, texture) => {
        const angle = label.width / getRadiusAt(profile, (label.y0 + label.y1) / 2);
        const points = [];
        for (let index = 0; index <= 12; index += 1) {
            const height = label.y0 + ((label.y1 - label.y0) * index) / 12;
            points.push(vector2(getRadiusAt(profile, height) + .012, height));
        }
        const mesh = new T.Mesh(
            new T.LatheGeometry(points, 32, -angle / 2, angle),
            new T.MeshBasicMaterial({
                map: texture,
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

    const mountBottle = (canvas) => {
        const config = bottles[canvas.dataset.bottle];
        if (!config) throw new Error(`Bottle setup is incomplete for "${canvas.dataset.bottle}".`);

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

        const profile = getProfile(config.points);
        const neck = config.points[config.points.length - 1];
        const group = new T.Group();
        const pivot = new T.Group();
        const glass = new T.MeshPhysicalMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: .3,
            roughness: .02,
            metalness: 0,
            clearcoat: 1,
            clearcoatRoughness: 0,
            envMapIntensity: 2.6,
            side: T.DoubleSide,
            depthWrite: false,
        });
        const thickGlass = new T.MeshPhysicalMaterial({
            color: 0xf4f7ff,
            transparent: true,
            opacity: .5,
            roughness: .03,
            clearcoat: 1,
            envMapIntensity: 2.2,
            side: T.DoubleSide,
            depthWrite: false,
        });
        const liquid = new T.Mesh(
            createLiquidGeometry(profile, config.fill, .09, .24),
            new T.MeshStandardMaterial({
                color: linearColor(config.liquid),
                emissive: linearColor(config.liquid),
                emissiveIntensity: .22,
                roughness: .1,
                transparent: true,
                opacity: .92,
                envMapIntensity: 1.2,
            })
        );
        liquid.renderOrder = 1;
        group.add(liquid);
        const base = new T.Mesh(createBaseGeometry(profile, .24), thickGlass);
        base.renderOrder = 2;
        group.add(base);
        const body = new T.Mesh(new T.LatheGeometry(profile, 72), glass);
        body.renderOrder = 2;
        group.add(body);

        const tubeHeight = neck[1] - .14;
        const tube = new T.Mesh(
            new T.CylinderGeometry(.022, .022, tubeHeight, 12),
            new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .45, roughness: .2, envMapIntensity: 1.5 })
        );
        tube.position.set(.05, .14 + tubeHeight / 2, 0);
        tube.renderOrder = 2;
        group.add(tube);
        const collar = new T.Mesh(new T.CylinderGeometry(neck[0] + .07, neck[0] + .07, .16, 48), material(GOLD, .18, 1));
        collar.position.y = neck[1] - .04;
        group.add(collar);
        config.addCap(group);
        group.add(createLabel(profile, config.label, createLogoTexture()));

        const bounds = new T.Box3().setFromObject(group);
        const size = bounds.getSize(new T.Vector3());
        const center = bounds.getCenter(new T.Vector3());
        const scale = 3.4 / size.y;
        group.scale.setScalar(scale);
        group.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
        pivot.add(group);
        scene.add(pivot);

        const shadowCanvas = document.createElement("canvas");
        shadowCanvas.width = shadowCanvas.height = 128;
        const shadowContext = shadowCanvas.getContext("2d");
        if (!shadowContext) throw new Error("Could not create the bottle shadow.");
        const shadowGradient = shadowContext.createRadialGradient(64, 64, 0, 64, 64, 64);
        shadowGradient.addColorStop(0, "rgba(40,25,50,.42)");
        shadowGradient.addColorStop(1, "rgba(40,25,50,0)");
        shadowContext.fillStyle = shadowGradient;
        shadowContext.fillRect(0, 0, 128, 128);
        const shadow = new T.Mesh(
            new T.PlaneGeometry(2.8, 2.8),
            new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -1.72;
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
        new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
        }).observe(canvas);

        const render = (now) => {
            window.requestAnimationFrame(render);
            if (!visible) return;
            pivot.rotation.y = rotation;
            renderer.render(scene, camera);
        };
        canvas.dataset.renderState = "ready";
        window.requestAnimationFrame(render);
    };

    bottleCanvases.forEach((canvas) => {
        try {
            mountBottle(canvas);
        } catch (error) {
            canvas.dataset.renderState = "error";
            console.error(`Could not render Tahsini bottle "${canvas.dataset.bottle}".`, error);
        }
    });
})();
