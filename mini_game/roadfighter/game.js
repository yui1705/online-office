const W = 400;
const H = 600;

const COLORS = {
    black: "#050505",
    road: "#34383a",
    roadDark: "#1b1e20",
    roadLine: "#f2d14a",
    red: "#c81717",
    white: "#fff0c6",
    blue: "#156bc5",
    cyan: "#38c7ff",
    green: "#0c8a2a",
    greenDark: "#075d1d",
    sand: "#d5a83a",
    sea: "#0e5fa7",
    seaDark: "#083a6d",
    night: "#05050b",
    yellow: "#f2d14a",
    magenta: "#d94191",
    gray: "#8c9698"
};

const STAGES = [
    {
        name: "GREEN FIELD",
        theme: "field",
        distance: 8000,
        roadWidth: 260,
        spawnEvery: 1.25,
        obstacleChance: 0.24,
        enemySpeed: 88
    },
    {
        name: "OCEAN HIGHWAY",
        theme: "coast",
        distance: 10000,
        roadWidth: 224,
        spawnEvery: 1.05,
        obstacleChance: 0.32,
        enemySpeed: 105
    },
    {
        name: "NIGHT CITY",
        theme: "city",
        distance: 12000,
        roadWidth: 238,
        spawnEvery: 0.86,
        obstacleChance: 0.42,
        enemySpeed: 124
    }
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const rectHit = (a, b, shrink = 0) =>
    Math.abs(a.x - b.x) < (a.w + b.w) * 0.5 - shrink &&
    Math.abs(a.y - b.y) < (a.h + b.h) * 0.5 - shrink;

class RoadFighter {
    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.ctx.imageSmoothingEnabled = false;

        this.ui = {
            score: document.getElementById("ui-score"),
            hi: document.getElementById("ui-hiscore"),
            stage: document.getElementById("ui-stage"),
            speed: document.getElementById("ui-speed"),
            fuel: document.getElementById("ui-fuel"),
            fuelText: document.getElementById("ui-fuel-text"),
            distance: document.getElementById("ui-distance"),
            low: document.getElementById("ui-low"),
            high: document.getElementById("ui-high"),
            status: document.getElementById("ui-status"),
            overlay: document.getElementById("overlay"),
            overlayTitle: document.getElementById("overlay-title"),
            overlayCopy: document.getElementById("overlay-copy"),
            start: document.getElementById("btn-start")
        };

        this.keys = { left: false, right: false, accel: false, brake: false, high: false };
        this.hiScore = Number(localStorage.getItem("roadfighter-hi-score") || 50000);
        this.state = "menu";
        this.lastTime = 0;
        this.loopActive = false;
        this.bindEvents();
        this.resetAll();
        this.draw();
    }

    bindEvents() {
        this.ui.start.addEventListener("click", () => this.startGame());
        window.addEventListener("keydown", (e) => {
            if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(e.code)) e.preventDefault();
            if (e.code === "ArrowLeft" || e.code === "KeyA") this.keys.left = true;
            if (e.code === "ArrowRight" || e.code === "KeyD") this.keys.right = true;
            if (e.code === "ArrowUp" || e.code === "KeyW") this.keys.accel = true;
            if (e.code === "ArrowDown" || e.code === "KeyS") this.keys.brake = true;
            if (e.code === "Space") {
                this.keys.high = true;
                this.keys.accel = true;
            }
            if (this.player.spinning) this.counterSteer();
        });
        window.addEventListener("keyup", (e) => {
            if (e.code === "ArrowLeft" || e.code === "KeyA") this.keys.left = false;
            if (e.code === "ArrowRight" || e.code === "KeyD") this.keys.right = false;
            if (e.code === "ArrowUp" || e.code === "KeyW") this.keys.accel = false;
            if (e.code === "ArrowDown" || e.code === "KeyS") this.keys.brake = false;
            if (e.code === "Space") {
                this.keys.high = false;
                this.keys.accel = false;
            }
        });

        this.touchButton("ctrl-left", "left");
        this.touchButton("ctrl-right", "right");
        this.touchButton("ctrl-brake", "brake");
        this.touchButton("ctrl-low", "accel", false);
        this.touchButton("ctrl-high", "accel", true);
    }

    touchButton(id, key, highGear = null) {
        const btn = document.getElementById(id);
        const down = (e) => {
            e.preventDefault();
            this.keys[key] = true;
            if (highGear !== null) this.keys.high = highGear;
            if (this.player?.spinning) this.counterSteer();
        };
        const up = (e) => {
            e.preventDefault();
            this.keys[key] = false;
            if (highGear !== null) this.keys.high = false;
        };
        btn.addEventListener("pointerdown", down);
        btn.addEventListener("pointerup", up);
        btn.addEventListener("pointercancel", up);
        btn.addEventListener("pointerleave", up);
    }

    resetAll() {
        this.stageIndex = 0;
        this.score = 0;
        this.resetStage();
    }

    resetStage() {
        const stage = STAGES[this.stageIndex];
        this.player = {
            x: W / 2,
            y: 502,
            w: 24,
            h: 42,
            vx: 0,
            speed: 0,
            targetSpeed: 0,
            fuel: 100,
            distance: stage.distance,
            invuln: 1.6,
            spinning: false,
            spinTime: 0,
            spinDir: 0,
            spinRecover: 0,
            lean: 0
        };
        this.cars = [];
        this.obstacles = [];
        this.particles = [];
        this.sideObjects = [];
        this.roadScroll = 0;
        this.sideScroll = 0;
        this.spawnTimer = 0;
        this.obstacleTimer = 0;
        this.finishY = -999;
        this.finishSpawned = false;
        this.messageTimer = 0;
        this.statusText = stage.name;
        for (let i = 0; i < 18; i++) this.spawnSideObject(Math.random() * H);
        this.updateUi();
    }

    startGame() {
        window.arcadeAudio.init();
        window.arcadeAudio.startBgm();
        this.ui.overlay.classList.remove("active");
        if (this.state === "menu" || this.state === "gameover" || this.state === "victory") {
            this.resetAll();
        }
        this.state = "playing";
        this.lastTime = performance.now();
        if (!this.loopActive) {
            this.loopActive = true;
            requestAnimationFrame((t) => this.loop(t));
        }
    }

    loop(time) {
        if (this.state === "menu") return;
        const dt = Math.min(0.033, (time - this.lastTime) / 1000 || 0.016);
        this.lastTime = time;
        if (this.state === "playing" || this.state === "crashed" || this.state === "clear") this.update(dt);
        this.draw();
        requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
        const stage = STAGES[this.stageIndex];
        if (this.state === "crashed" || this.state === "clear") {
            this.messageTimer -= dt;
            if (this.messageTimer <= 0) {
                if (this.state === "clear") this.nextStage();
                else if (this.player.fuel <= 0) this.gameOver();
                else {
                    this.state = "playing";
                    this.player.x = W / 2;
                    this.player.vx = 0;
                    this.player.speed = 70;
                    this.player.invuln = 1.8;
                    this.player.spinning = false;
                }
            }
        }

        this.updatePlayer(dt, stage);
        const scroll = this.player.speed * 0.105 * dt;
        this.roadScroll = (this.roadScroll + scroll) % 96;
        this.sideScroll += scroll;
        this.updateWorld(dt, scroll, stage);
        this.updateParticles(dt);
        if (this.state === "playing") this.checkCollisions(stage);
        this.updateUi();
        window.arcadeAudio.setEngine(this.player.speed / 390, this.offRoad(stage) ? 1 : 0);
    }

    updatePlayer(dt, stage) {
        const p = this.player;
        const gearHigh = this.keys.high;
        this.ui.low.classList.toggle("on", !gearHigh);
        this.ui.high.classList.toggle("on", gearHigh);

        if (p.fuel <= 0) p.targetSpeed = 0;
        else if (this.keys.brake) p.targetSpeed = 0;
        else if (this.keys.accel) p.targetSpeed = gearHigh ? 390 : 175;
        else p.targetSpeed = p.speed * 0.962;

        const accelEase = this.keys.brake ? 7.2 : (p.targetSpeed > p.speed ? 2.15 : 1.25);
        p.speed += (p.targetSpeed - p.speed) * accelEase * dt;
        p.speed = clamp(p.speed, 0, 400);

        const speedRatio = p.speed / 400;
        if (p.spinning) {
            p.spinTime -= dt;
            p.vx += p.spinDir * (42 + speedRatio * 70) * dt;
            p.vx *= Math.pow(0.78, dt * 8);
            p.x += p.vx * dt * 60 + Math.sin(p.spinTime * 30) * 1.7;
            p.lean = p.spinDir * 0.45;
            if (p.spinTime <= 0 || p.spinRecover >= 100) {
                p.spinning = false;
                p.vx *= 0.35;
                p.spinRecover = 0;
            }
        } else {
            const input = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
            const highSpeedWeight = 1 - Math.min(0.45, speedRatio * 0.45);
            const steerAccel = input * (58 + Math.max(0, 120 - p.speed) * 0.12) * highSpeedWeight;
            const grip = this.offRoad(stage) ? 0.72 : 0.84 - speedRatio * 0.1;
            const maxVx = 4.5 - speedRatio * 1.35;
            p.vx += steerAccel * dt;
            p.vx *= Math.pow(grip, dt * 9);
            p.vx = clamp(p.vx, -maxVx, maxVx);
            p.x += p.vx * dt * 60;
            p.lean += ((p.vx / maxVx) * 0.18 - p.lean) * 8 * dt;
        }

        if (this.offRoad(stage) && p.speed > 60) {
            p.speed -= (70 + speedRatio * 90) * dt;
            p.vx *= Math.pow(0.78, dt * 8);
            if (Math.random() < 0.015) window.arcadeAudio.screech();
        }

        if (p.x < 42 || p.x > 358) this.crash();
        if (p.x < 45 || p.x > 355) p.vx *= -0.25;
        p.x = clamp(p.x, 45, 355);

        if (this.state === "playing") {
            const fuelRate = (gearHigh ? 0.019 : 0.011) * (0.35 + p.speed / 220);
            p.fuel = Math.max(0, p.fuel - fuelRate * dt * 12);
            if (p.fuel <= 0 && p.speed < 6) this.gameOver();
            this.score += p.speed * dt * 0.78;
            if (!this.finishSpawned) {
                p.distance -= p.speed * dt * 0.82;
                if (p.distance <= 0) {
                    p.distance = 0;
                    this.finishSpawned = true;
                    this.finishY = -90;
                }
            }
        }

        if (p.invuln > 0) p.invuln -= dt;
    }

    updateWorld(dt, scroll, stage) {
        this.spawnTimer += dt;
        this.obstacleTimer += dt;

        this.sideObjects.forEach((o) => o.y += scroll);
        this.sideObjects = this.sideObjects.filter((o) => o.y < H + 80);
        while (this.sideObjects.length < 18) this.spawnSideObject(-Math.random() * 120);

        if (!this.finishSpawned && this.spawnTimer >= stage.spawnEvery) {
            this.spawnTimer = 0;
            this.spawnCar(stage);
        }
        if (!this.finishSpawned && this.obstacleTimer >= 1.4 && Math.random() < stage.obstacleChance) {
            this.obstacleTimer = 0;
            this.spawnObstacle(stage);
        }

        this.cars.forEach((car) => {
            car.y += scroll + car.vy * dt;
            car.signal += dt;
            if (car.kind === "blue" && Math.abs(car.y - this.player.y) < 230 && car.y < this.player.y && !car.laneChanging) {
                car.laneChanging = 0.75;
                car.vx = car.x < this.player.x ? 72 : -72;
            }
            if (car.laneChanging > 0) {
                car.laneChanging -= dt;
                car.x += car.vx * dt;
            } else {
                car.vx *= 0.9;
            }
            if (car.kind === "pink" && car.y > this.player.y) car.x += Math.sign(this.player.x - car.x) * 35 * dt;
            if (car.kind === "truck" && !car.dropped && car.y > 80 && car.y < 260 && Math.random() < 0.006) {
                car.dropped = true;
                this.obstacles.push({ x: car.x, y: car.y + 46, w: 38, h: 18, kind: "oil" });
            }
        });
        this.cars = this.cars.filter((c) => c.y > -160 && c.y < H + 160);

        this.obstacles.forEach((o) => o.y += scroll);
        this.obstacles = this.obstacles.filter((o) => o.y < H + 80);

        if (this.finishSpawned) {
            this.finishY += scroll;
            if (this.finishY >= this.player.y && this.state === "playing") this.stageClear();
        }
    }

    spawnCar(stage) {
        const road = this.roadBounds(stage);
        const r = Math.random();
        let kind = "yellow";
        if (r < 0.14) kind = "fuel";
        else if (r < 0.38) kind = "blue";
        else if (r < 0.58) kind = "pink";
        else if (r > 0.86) kind = "truck";
        const fromBottom = kind === "pink";
        this.cars.push({
            kind,
            x: road.left + 26 + Math.random() * (road.width - 52),
            y: fromBottom ? H + 70 : -80,
            w: kind === "truck" ? 36 : 25,
            h: kind === "truck" ? 70 : 42,
            vx: 0,
            vy: fromBottom ? -stage.enemySpeed * 1.25 : -stage.enemySpeed * (kind === "fuel" ? 0.55 : 0.85),
            signal: 0,
            laneChanging: 0,
            dropped: false
        });
    }

    spawnObstacle(stage) {
        const road = this.roadBounds(stage);
        const oil = Math.random() < 0.62;
        this.obstacles.push({
            x: road.left + 30 + Math.random() * (road.width - 60),
            y: -36,
            w: oil ? 40 : 24,
            h: oil ? 18 : 30,
            kind: oil ? "oil" : "drum"
        });
    }

    spawnSideObject(y) {
        const stage = STAGES[this.stageIndex];
        const road = this.roadBounds(stage);
        const left = Math.random() < 0.5;
        const gap = 30 + Math.random() * 54;
        const x = left ? road.left - gap : road.right + gap;
        let kind = "tree";
        if (stage.theme === "coast") kind = Math.random() < 0.65 ? "palm" : "sand";
        if (stage.theme === "city") kind = Math.random() < 0.62 ? "building" : "lamp";
        this.sideObjects.push({ x, y, kind });
    }

    checkCollisions(stage) {
        const p = this.player;
        if (p.invuln > 0) return;
        const playerBox = { x: p.x, y: p.y, w: p.w, h: p.h };

        for (const obs of this.obstacles) {
            if (!rectHit(playerBox, obs, 3)) continue;
            if (obs.kind === "oil") {
                this.spin(Math.random() < 0.5 ? -1 : 1);
                obs.y = H + 200;
            } else {
                this.crash();
            }
            return;
        }

        for (const car of this.cars) {
            if (!rectHit(playerBox, car, 5)) continue;
            if (car.kind === "fuel") {
                p.fuel = Math.min(100, p.fuel + 25);
                this.score += 600;
                car.y = H + 200;
                window.arcadeAudio.fuel();
                this.statusText = "FUEL BONUS";
                return;
            }
            const directHit = Math.abs(p.x - car.x) < 12 && p.y > car.y && p.speed > 115;
            if (directHit || car.kind === "truck") this.crash();
            else {
                this.spin(p.x < car.x ? -1 : 1);
                car.x += p.x < car.x ? 24 : -24;
            }
            return;
        }
    }

    counterSteer() {
        const p = this.player;
        if (!p.spinning) return;
        if ((p.spinDir > 0 && this.keys.left) || (p.spinDir < 0 && this.keys.right)) {
            p.spinRecover += 24;
            window.arcadeAudio.screech();
        }
    }

    spin(dir) {
        const p = this.player;
        p.spinning = true;
        p.spinTime = 1.15;
        p.spinDir = dir;
        p.spinRecover = 0;
        p.speed *= 0.86;
        this.statusText = "SPIN";
        window.arcadeAudio.screech();
    }

    crash() {
        if (this.state !== "playing") return;
        this.state = "crashed";
        this.messageTimer = 1.45;
        this.player.speed = 0;
        this.player.targetSpeed = 0;
        this.player.vx = 0;
        this.player.fuel = Math.max(0, this.player.fuel - 16);
        this.statusText = "CRASH";
        this.explode(this.player.x, this.player.y);
        window.arcadeAudio.crash();
    }

    stageClear() {
        this.state = "clear";
        this.messageTimer = 2.4;
        this.score += 2000 + this.player.fuel * 25;
        this.statusText = "STAGE CLEAR";
        window.arcadeAudio.clear();
    }

    nextStage() {
        if (this.stageIndex >= STAGES.length - 1) {
            this.victory();
            return;
        }
        this.stageIndex++;
        this.resetStage();
        this.state = "playing";
    }

    gameOver() {
        this.state = "gameover";
        this.statusText = "GAME OVER";
        window.arcadeAudio.stopBgm();
        window.arcadeAudio.gameOver();
        this.saveHiScore();
        this.showOverlay("GAME<br>OVER", `FINAL SCORE ${Math.floor(this.score).toString().padStart(6, "0")}`, "RETRY");
    }

    victory() {
        this.state = "victory";
        this.statusText = "VICTORY";
        window.arcadeAudio.stopBgm();
        window.arcadeAudio.clear();
        this.saveHiScore();
        this.showOverlay("VICTORY!", `TOTAL SCORE ${Math.floor(this.score).toString().padStart(6, "0")}`, "PLAY AGAIN");
    }

    showOverlay(title, copy, button) {
        this.ui.overlayTitle.innerHTML = title;
        this.ui.overlayCopy.textContent = copy;
        this.ui.start.textContent = button;
        this.ui.overlay.classList.add("active");
    }

    saveHiScore() {
        if (this.score > this.hiScore) {
            this.hiScore = Math.floor(this.score);
            localStorage.setItem("roadfighter-hi-score", String(this.hiScore));
        }
    }

    offRoad(stage) {
        const road = this.roadBounds(stage);
        return this.player.x - 12 < road.left || this.player.x + 12 > road.right;
    }

    roadBounds(stage) {
        const left = W / 2 - stage.roadWidth / 2;
        return { left, right: left + stage.roadWidth, width: stage.roadWidth };
    }

    explode(x, y) {
        for (let i = 0; i < 36; i++) {
            const a = Math.random() * Math.PI * 2;
            const s = 40 + Math.random() * 190;
            this.particles.push({
                x,
                y,
                vx: Math.cos(a) * s,
                vy: Math.sin(a) * s,
                life: 0.35 + Math.random() * 0.45,
                color: [COLORS.red, COLORS.yellow, COLORS.white, COLORS.gray][Math.floor(Math.random() * 4)]
            });
        }
    }

    updateParticles(dt) {
        this.particles.forEach((p) => {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt;
        });
        this.particles = this.particles.filter((p) => p.life > 0);
        if (this.state === "playing" && this.player.speed > 170 && Math.random() < 0.45) {
            this.particles.push({
                x: this.player.x + (Math.random() - 0.5) * 22,
                y: this.player.y + 24,
                vx: (Math.random() - 0.5) * 18,
                vy: 80 + Math.random() * 80,
                life: 0.18,
                color: "rgba(255,255,255,0.4)"
            });
        }
    }

    updateUi() {
        const p = this.player;
        const stage = STAGES[this.stageIndex];
        this.ui.score.textContent = Math.floor(this.score).toString().padStart(6, "0");
        this.ui.hi.textContent = Math.floor(Math.max(this.hiScore, this.score)).toString().padStart(6, "0");
        this.ui.stage.textContent = `${this.stageIndex + 1}/${STAGES.length}`;
        this.ui.speed.textContent = Math.floor(p.speed);
        this.ui.fuel.style.width = `${clamp(p.fuel, 0, 100)}%`;
        this.ui.fuelText.textContent = Math.floor(p.fuel);
        this.ui.distance.textContent = `${Math.floor(Math.max(0, p.distance))}m`;
        this.ui.status.textContent = this.statusText || stage.name;
    }

    draw() {
        const ctx = this.ctx;
        const stage = STAGES[this.stageIndex];
        const road = this.roadBounds(stage);
        ctx.clearRect(0, 0, W, H);
        this.drawBackdrop(stage, road);
        this.drawRoad(stage, road);
        this.sideObjects.forEach((o) => this.drawSideObject(o));
        this.drawFinish(road);
        this.obstacles.forEach((o) => this.drawObstacle(o));
        this.cars.forEach((c) => this.drawCar(c));
        if (this.state !== "crashed" || Math.floor(performance.now() / 80) % 2) this.drawPlayer();
        this.drawParticles();
        this.drawHudMessage();
        this.drawTint();
    }

    drawBackdrop(stage, road) {
        const ctx = this.ctx;
        if (stage.theme === "field") {
            ctx.fillStyle = COLORS.green;
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = COLORS.greenDark;
            for (let y = -(this.sideScroll % 36); y < H; y += 36) {
                for (let x = 0; x < W; x += 32) {
                    if (x < road.left - 20 || x > road.right + 20) ctx.fillRect(x, y, 14, 4);
                }
            }
        } else if (stage.theme === "coast") {
            ctx.fillStyle = COLORS.sand;
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = COLORS.seaDark;
            ctx.fillRect(road.right + 24, 0, W - road.right - 24, H);
            ctx.fillStyle = COLORS.sea;
            ctx.fillRect(road.right + 34, 0, W - road.right - 34, H);
            ctx.fillStyle = COLORS.white;
            for (let y = -(this.sideScroll % 42); y < H; y += 42) ctx.fillRect(road.right + 38, y, 26, 4);
        } else {
            ctx.fillStyle = COLORS.night;
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = "#0d1020";
            ctx.fillRect(0, 0, road.left - 25, H);
            ctx.fillRect(road.right + 25, 0, W - road.right - 25, H);
            for (let y = -(this.sideScroll % 60); y < H; y += 60) {
                ctx.fillStyle = COLORS.yellow;
                ctx.fillRect(20, y + 10, 8, 8);
                ctx.fillStyle = COLORS.magenta;
                ctx.fillRect(W - 34, y + 24, 8, 8);
            }
        }
    }

    drawRoad(stage, road) {
        const ctx = this.ctx;
        ctx.fillStyle = COLORS.roadDark;
        ctx.fillRect(road.left - 18, 0, road.width + 36, H);
        ctx.fillStyle = COLORS.road;
        ctx.fillRect(road.left, 0, road.width, H);

        for (let y = -(this.roadScroll % 28); y < H; y += 28) {
            ctx.fillStyle = "#4a4f52";
            ctx.fillRect(road.left + 12, y, road.width - 24, 2);
        }

        for (let y = -(this.roadScroll % 24); y < H; y += 24) {
            const red = Math.floor((y + this.roadScroll) / 24) % 2 === 0;
            ctx.fillStyle = red ? COLORS.red : COLORS.white;
            ctx.fillRect(road.left - 8, y, 8, 24);
            ctx.fillRect(road.right, y, 8, 24);
        }

        const dash = 54;
        for (let lane = 1; lane < 3; lane++) {
            const x = road.left + road.width * lane / 3;
            for (let y = -(this.roadScroll % dash); y < H; y += dash) {
                ctx.fillStyle = "#604f14";
                ctx.fillRect(x - 3, y + 3, 6, 28);
                ctx.fillStyle = COLORS.roadLine;
                ctx.fillRect(x - 2, y, 4, 28);
            }
        }
    }

    drawFinish(road) {
        if (!this.finishSpawned) return;
        const ctx = this.ctx;
        const size = 14;
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < Math.ceil(road.width / size); c++) {
                ctx.fillStyle = (r + c) % 2 ? COLORS.white : COLORS.black;
                ctx.fillRect(road.left + c * size, this.finishY + r * size, size, size);
            }
        }
    }

    drawSideObject(o) {
        const ctx = this.ctx;
        if (o.kind === "tree") {
            ctx.fillStyle = "#062f13";
            ctx.fillRect(o.x - 4, o.y + 8, 8, 18);
            ctx.fillStyle = COLORS.greenDark;
            ctx.fillRect(o.x - 18, o.y - 12, 36, 18);
            ctx.fillStyle = COLORS.green;
            ctx.fillRect(o.x - 12, o.y - 26, 24, 18);
        } else if (o.kind === "palm") {
            ctx.fillStyle = "#7b451c";
            ctx.fillRect(o.x - 3, o.y - 10, 6, 42);
            ctx.fillStyle = COLORS.greenDark;
            ctx.fillRect(o.x - 22, o.y - 22, 44, 6);
            ctx.fillRect(o.x - 15, o.y - 32, 30, 6);
        } else if (o.kind === "sand") {
            ctx.fillStyle = COLORS.white;
            ctx.fillRect(o.x - 12, o.y, 24, 4);
        } else if (o.kind === "lamp") {
            ctx.fillStyle = COLORS.gray;
            ctx.fillRect(o.x - 2, o.y - 30, 4, 60);
            ctx.fillStyle = COLORS.yellow;
            ctx.fillRect(o.x - 8, o.y - 36, 16, 8);
        } else {
            ctx.fillStyle = "#111524";
            ctx.fillRect(o.x - 28, o.y - 60, 56, 120);
            for (let r = 0; r < 5; r++) {
                for (let c = 0; c < 3; c++) {
                    ctx.fillStyle = (r + c) % 2 ? COLORS.cyan : COLORS.magenta;
                    ctx.fillRect(o.x - 18 + c * 14, o.y - 46 + r * 20, 7, 8);
                }
            }
        }
    }

    drawShadow(x, y, w, h) {
        const ctx = this.ctx;
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(x - w / 2 + 4, y + h / 2 - 8, w - 2, 8);
    }

    drawCar(car) {
        const color = {
            yellow: COLORS.yellow,
            blue: COLORS.blue,
            pink: COLORS.magenta,
            truck: COLORS.gray,
            fuel: "#8c3cc7"
        }[car.kind];
        this.drawShadow(car.x, car.y, car.w + 12, car.h);
        if (car.kind === "truck") this.drawTruck(car, color);
        else this.drawSportCar(car.x, car.y, car.w, car.h, color, car.kind === "blue" && Math.floor(car.signal * 8) % 2 === 0);
    }

    drawPlayer() {
        const p = this.player;
        if (p.invuln > 0 && Math.floor(performance.now() / 95) % 2 === 0) return;
        this.drawShadow(p.x, p.y, p.w + 16, p.h);
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.lean);
        this.drawSportCar(0, 0, p.w + 4, p.h + 4, COLORS.red, false, true);
        this.ctx.restore();
    }

    drawSportCar(x, y, w, h, color, blink = false, player = false) {
        const ctx = this.ctx;
        ctx.fillStyle = COLORS.black;
        ctx.fillRect(x - w / 2 - 3, y - h / 2 + 6, 6, h - 12);
        ctx.fillRect(x + w / 2 - 3, y - h / 2 + 6, 6, h - 12);
        ctx.fillStyle = color;
        ctx.fillRect(x - w / 2, y - h / 2 + 3, w, h - 6);
        ctx.fillRect(x - w / 2 + 4, y - h / 2 - 2, w - 8, 10);
        ctx.fillStyle = COLORS.white;
        ctx.fillRect(x - w / 2 + 5, y - h / 2 + 8, w - 10, 8);
        ctx.fillStyle = COLORS.black;
        ctx.fillRect(x - w / 2 + 7, y - 2, w - 14, 12);
        ctx.fillStyle = player ? COLORS.white : COLORS.red;
        ctx.fillRect(x - w / 2 + 4, y + h / 2 - 8, 7, 4);
        ctx.fillRect(x + w / 2 - 11, y + h / 2 - 8, 7, 4);
        if (blink) {
            ctx.fillStyle = COLORS.yellow;
            ctx.fillRect(x - w / 2 - 8, y - h / 2 + 7, 6, 5);
            ctx.fillRect(x + w / 2 + 2, y - h / 2 + 7, 6, 5);
        }
        if (player) {
            ctx.fillStyle = COLORS.white;
            ctx.fillRect(x - 3, y - h / 2, 6, h);
        }
    }

    drawTruck(car, color) {
        const ctx = this.ctx;
        const x = car.x;
        const y = car.y;
        ctx.fillStyle = COLORS.black;
        ctx.fillRect(x - car.w / 2 - 4, y - car.h / 2 + 8, car.w + 8, car.h - 14);
        ctx.fillStyle = color;
        ctx.fillRect(x - car.w / 2, y - car.h / 2, car.w, car.h);
        ctx.fillStyle = COLORS.white;
        ctx.fillRect(x - car.w / 2 + 5, y - car.h / 2 + 6, car.w - 10, 12);
        ctx.fillStyle = "#4d5558";
        for (let yy = y - 10; yy < y + car.h / 2 - 8; yy += 16) ctx.fillRect(x - car.w / 2 + 5, yy, car.w - 10, 6);
    }

    drawObstacle(o) {
        this.drawShadow(o.x, o.y, o.w, o.h);
        const ctx = this.ctx;
        if (o.kind === "oil") {
            ctx.fillStyle = "#080808";
            ctx.fillRect(o.x - 20, o.y - 8, 40, 16);
            ctx.fillStyle = "#202427";
            ctx.fillRect(o.x - 14, o.y - 5, 28, 10);
        } else {
            ctx.fillStyle = COLORS.black;
            ctx.fillRect(o.x - 14, o.y - 17, 28, 34);
            ctx.fillStyle = COLORS.red;
            ctx.fillRect(o.x - 10, o.y - 15, 20, 30);
            ctx.fillStyle = COLORS.white;
            ctx.fillRect(o.x - 10, o.y - 5, 20, 5);
            ctx.fillRect(o.x - 10, o.y + 7, 20, 5);
        }
    }

    drawParticles() {
        const ctx = this.ctx;
        this.particles.forEach((p) => {
            ctx.globalAlpha = clamp(p.life * 2.5, 0, 1);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
            ctx.globalAlpha = 1;
        });
    }

    drawHudMessage() {
        if (this.state !== "clear" && this.state !== "crashed") return;
        const ctx = this.ctx;
        ctx.fillStyle = "rgba(0,0,0,0.72)";
        ctx.fillRect(50, 248, 300, 72);
        ctx.fillStyle = this.state === "clear" ? COLORS.yellow : COLORS.red;
        ctx.font = "bold 28px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText(this.state === "clear" ? "STAGE CLEAR" : "CRASH!", W / 2, 292);
        ctx.textAlign = "start";
    }

    drawTint() {
        const ctx = this.ctx;
        ctx.fillStyle = "rgba(255,248,216,0.025)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "rgba(0,0,0,0.16)";
        ctx.fillRect(0, 0, W, 16);
        ctx.fillRect(0, H - 16, W, 16);
    }
}

window.addEventListener("load", () => {
    window.roadFighter = new RoadFighter();
});
