const menuButton = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const header = document.querySelector("[data-header]");

if (menuButton && mobileMenu) {
    const setMenu = (open) => {
        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.setAttribute(
            "aria-label",
            open ? "Close menu" : "Open menu",
        );
        mobileMenu.classList.toggle("is-open", open);
        document.body.classList.toggle("menu-open", open);
    };
    menuButton.addEventListener("click", () =>
        setMenu(menuButton.getAttribute("aria-expanded") !== "true"),
    );
    mobileMenu
        .querySelectorAll("a")
        .forEach((link) =>
            link.addEventListener("click", () => setMenu(false)),
        );
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
    });
}

const slides = [...document.querySelectorAll(".hero-slide")];
if (
    slides.length > 1 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const index = document.querySelector("[data-slide-index]");
    const showNextSlide = (current) => {
        if (!current.classList.contains("is-active")) return;
        const currentScale =
            current.style.getPropertyValue("--scale-to") || "1.08";
        const nextScale = currentScale === "1.08" ? "1" : "1.08";
        const next = slides[(slides.indexOf(current) + 1) % slides.length];

        // Freeze the outgoing frame at its final scale so the incoming frame can
        // continue from the same scale without a one-frame snap.
        current.style.transform = getComputedStyle(current).transform;
        current.classList.remove("is-active");
        current.classList.add("is-leaving");

        next.classList.remove("is-leaving");
        next.style.transform = "";
        next.style.setProperty("--scale-from", currentScale);
        next.style.setProperty("--scale-to", nextScale);
        next.classList.add("is-active");

        if (index) {
            const slideNumber = slides.indexOf(next) + 1;
            index.innerHTML = `${String(slideNumber).padStart(2, "0")} <span>/</span> ${String(slides.length).padStart(2, "0")}`;
        }
    };

    slides.forEach((slide) =>
        slide.addEventListener("animationend", (event) => {
            if (event.animationName === "hero-breathe") showNextSlide(slide);
        }),
    );
}

const updateHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 30);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const marquee = document.querySelector("[data-marquee]");
const track = marquee?.querySelector(".marquee-track");
if (marquee && track) {
    let startX = 0;
    let startTime = 0;
    let animation;
    marquee.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        animation = track.getAnimations()[0];
        if (!animation) return;
        animation.pause();
        startTime = Number(animation.currentTime) || 0;
        startX = event.clientX;
        marquee.classList.add("is-dragging");
        marquee.setPointerCapture(event.pointerId);
    });
    marquee.addEventListener("pointermove", (event) => {
        if (!marquee.hasPointerCapture(event.pointerId) || !animation) return;
        const cycleWidth = track.scrollWidth / 2;
        const duration = Number(animation.effect.getTiming().duration);
        const offset = ((event.clientX - startX) / cycleWidth) * duration;
        animation.currentTime = startTime - offset;
    });
    const finishDrag = (event) => {
        if (!marquee.hasPointerCapture(event.pointerId)) return;
        marquee.releasePointerCapture(event.pointerId);
        marquee.classList.remove("is-dragging");
        animation?.play();
    };
    marquee.addEventListener("pointerup", finishDrag);
    marquee.addEventListener("pointercancel", finishDrag);
}

const journey = document.querySelector("[data-journey]");
if (journey) {
    const journeyPaths = [...journey.querySelectorAll("[data-draw-path]")];
    journeyPaths.forEach((path) => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
    });

    const revealJourney = () => {
        journey.classList.add("is-visible");
        journeyPaths.forEach((path) => {
            path.style.strokeDashoffset = "0";
        });
    };

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
    ) {
        revealJourney();
    } else {
        const journeyObserver = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    revealJourney();
                    journeyObserver.disconnect();
                }
            },
            { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
        );
        journeyObserver.observe(journey);
    }
}

const proteinForm = document.querySelector("[data-protein-form]");
const proteinResult = document.querySelector("[data-protein-result]");
const proteinEdit = document.querySelector("[data-protein-edit]");
if (proteinForm && proteinResult && proteinEdit) {
    const vegetarianInput = proteinForm.querySelector("[data-vegetarian]");
    proteinForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!proteinForm.reportValidity()) return;
        proteinResult.querySelectorAll("[data-meal-nonveg]").forEach((item) => {
            item.hidden = vegetarianInput.checked;
        });
        proteinResult.querySelectorAll("[data-meal-veg]").forEach((item) => {
            item.hidden = !vegetarianInput.checked;
        });
        proteinForm.hidden = true;
        proteinResult.hidden = false;
        proteinEdit.focus();
    });
    proteinEdit.addEventListener("click", () => {
        proteinResult.hidden = true;
        proteinForm.hidden = false;
        proteinForm.querySelector('input[name="height"]').focus();
    });
}

const proteinCard = document.querySelector(".protein-card");
const foodField = document.querySelector(".protein-floats");
const floatingFoods = [...document.querySelectorAll(".protein-float")];
const motionReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

if (proteinCard) {
    if (motionReduced || !("IntersectionObserver" in window)) {
        proteinCard.classList.add("is-in-view");
    } else {
        const cardObserver = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    proteinCard.classList.add("is-in-view");
                    cardObserver.disconnect();
                }
            },
            { threshold: 0.2 },
        );
        cardObserver.observe(proteinCard);
    }
}

if (foodField && floatingFoods.length && !motionReduced) {
    const random = (min, max) => min + Math.random() * (max - min);
    let fieldWidth = 0;
    let fieldHeight = 0;
    let foods = [];
    let animationFrame = 0;
    let lastFrame = 0;
    let fieldVisible = false;

    const measureField = () => {
        fieldWidth = foodField.clientWidth;
        fieldHeight = foodField.clientHeight;
        foods = floatingFoods.map((element) => ({
            element,
            width: element.offsetWidth,
            height: element.offsetHeight,
            radius: Math.min(
                Math.max(element.offsetWidth, element.offsetHeight) * 0.38,
                62,
            ),
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
        }));
        foods.forEach(spawnAtEdge);
    };

    const spawnAtEdge = (food) => {
        const edge = Math.floor(Math.random() * 4);
        const maxX = Math.max(0, fieldWidth - food.width);
        const maxY = Math.max(0, fieldHeight - food.height);
        if (edge === 0) {
            food.x = random(0, maxX);
            food.y = -food.height;
        }
        if (edge === 1) {
            food.x = fieldWidth;
            food.y = random(0, maxY);
        }
        if (edge === 2) {
            food.x = random(0, maxX);
            food.y = fieldHeight;
        }
        if (edge === 3) {
            food.x = -food.width;
            food.y = random(0, maxY);
        }

        const inward =
            edge === 0
                ? Math.PI / 2
                : edge === 1
                  ? Math.PI
                  : edge === 2
                    ? -Math.PI / 2
                    : 0;
        const angle = inward + random(-Math.PI * 0.44, Math.PI * 0.44);
        const speed = random(34, 58);
        food.vx = Math.cos(angle) * speed;
        food.vy = Math.sin(angle) * speed;
        food.element.style.opacity = "0";
        food.element.style.transform = `translate3d(${food.x}px, ${food.y}px, 0)`;
    };

    const animateFoods = (now) => {
        if (!fieldVisible) {
            animationFrame = 0;
            return;
        }
        const delta = Math.min((now - (lastFrame || now)) / 1000, 0.05);
        lastFrame = now;

        foods.forEach((food) => {
            food.x += food.vx * delta;
            food.y += food.vy * delta;
            if (
                food.x > fieldWidth + food.width ||
                food.x < -food.width ||
                food.y > fieldHeight + food.height ||
                food.y < -food.height
            )
                spawnAtEdge(food);
        });

        for (let first = 0; first < foods.length; first += 1) {
            for (let second = first + 1; second < foods.length; second += 1) {
                const a = foods[first];
                const b = foods[second];
                const dx = b.x + b.width / 2 - (a.x + a.width / 2);
                const dy = b.y + b.height / 2 - (a.y + a.height / 2);
                const distance = Math.hypot(dx, dy) || 0.001;
                const collisionDistance = a.radius + b.radius;
                if (distance >= collisionDistance) continue;
                const nx = dx / distance;
                const ny = dy / distance;
                const relativeSpeed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                if (relativeSpeed < 0) {
                    a.vx += relativeSpeed * nx;
                    a.vy += relativeSpeed * ny;
                    b.vx -= relativeSpeed * nx;
                    b.vy -= relativeSpeed * ny;
                }
                const separateBy = (collisionDistance - distance) / 2;
                a.x -= nx * separateBy;
                a.y -= ny * separateBy;
                b.x += nx * separateBy;
                b.y += ny * separateBy;
            }
        }

        foods.forEach((food) => {
            const edgeDistance = Math.min(
                food.x + food.width,
                food.y + food.height,
                fieldWidth - food.x,
                fieldHeight - food.y,
            );
            food.element.style.opacity = String(
                Math.max(0, Math.min(0.85, edgeDistance / 80)),
            );
            food.element.style.transform = `translate3d(${food.x}px, ${food.y}px, 0)`;
        });
        animationFrame = window.requestAnimationFrame(animateFoods);
    };

    const foodObserver = new IntersectionObserver(
        (entries) => {
            fieldVisible = entries.some((entry) => entry.isIntersecting);
            if (fieldVisible && !animationFrame) {
                if (!foods.length) measureField();
                lastFrame = 0;
                animationFrame = window.requestAnimationFrame(animateFoods);
            } else if (!fieldVisible && animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            }
        },
        { rootMargin: "100px" },
    );
    foodObserver.observe(foodField);
    window.addEventListener(
        "resize",
        () => {
            if (foods.length) measureField();
        },
        { passive: true },
    );
}
