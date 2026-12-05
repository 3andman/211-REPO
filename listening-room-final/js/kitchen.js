// the same camera moves in when an appliance page opens
const kitchenViews = {
    coffee: { x: 30.5, y: 51, zoom: 4 },
    fridge: { x: 84, y: 57, zoom: 1.46 }
};

const page = document.querySelector("[data-kitchen-view]");
const scene = page.querySelector(".kitchen-scene");
const statusText = page.querySelector(".kitchen-status");
const view = kitchenViews[page.dataset.kitchenView];

function cameraOffset(center, scale) {
    return Math.max(100 - scale * 100, Math.min(0, 50 - center * scale)) + "%";
}

if (view) {
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            scene.style.setProperty("--camera-x", cameraOffset(view.x, view.zoom));
            scene.style.setProperty("--camera-y", cameraOffset(view.y, view.zoom));
            scene.style.setProperty("--camera-scale", view.zoom);
        });
    });
}

page.querySelectorAll(".kitchen-drag").forEach(function (draggable) {
    const camera = scene.querySelector(".kitchen-camera");
    const counterHeight = 0.634;
    const isBeer = draggable.classList.contains("beer-prop");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let grab;
    let fallFrame;

    function counterTop() {
        const art = camera.getBoundingClientRect();
        return art.top + art.height * counterHeight - draggable.getBoundingClientRect().height;
    }

    // keep the whole item inside the visible part of the close-up
    function moveItem(left, top) {
        const frame = scene.getBoundingClientRect();
        const art = camera.getBoundingClientRect();
        const item = draggable.getBoundingClientRect();
        const x = Math.max(frame.left, Math.min(left, frame.right - item.width));
        const bottom = isBeer ? frame.bottom - item.height : counterTop();
        const y = Math.max(frame.top, Math.min(top, bottom));

        draggable.style.setProperty("--item-x", (x - art.left) / art.width * 100 + "%");
        draggable.style.setProperty("--item-y", (y - art.top) / art.height * 100 + "%");
    }

    function beerLanding(item) {
        const art = camera.getBoundingClientRect();
        const x = (item.left + item.width / 2 - art.left) / art.width;
        const bottom = (item.bottom - art.top) / art.height;

        // shelf heights are measured against the original fridge artwork
        const surfaces = x >= 0.765 && x <= 0.88
            ? [0.579, 0.697, 0.74, 0.83]
            : x < 0.735 ? [counterHeight] : [];
        return surfaces.find(height => height >= bottom - 0.001) ?? 0.945;
    }

    // drop straight down to the next surface under the item
    function dropItem() {
        cancelAnimationFrame(fallFrame);
        const start = draggable.getBoundingClientRect();
        const startedAt = performance.now();
        const landing = isBeer ? beerLanding(start) : counterHeight;

        function fall(now) {
            if (draggable.hidden) return;
            const seconds = (now - startedAt) / 1000;
            const art = camera.getBoundingClientRect();
            const frame = scene.getBoundingClientRect();
            const floor = Math.min(frame.bottom, art.top + art.height * landing)
                - draggable.getBoundingClientRect().height;
            const top = reducedMotion.matches ? floor : start.top + 900 * seconds ** 2;
            moveItem(draggable.getBoundingClientRect().left, Math.min(top, floor));
            if (top < floor) fallFrame = requestAnimationFrame(fall);
        }

        fallFrame = requestAnimationFrame(fall);
    }

    // grab the object where the mouse lands
    draggable.addEventListener("pointerdown", function (event) {
        if (grab || event.pointerType !== "mouse" || event.button !== 0 || camera.getAnimations().length) return;
        cancelAnimationFrame(fallFrame);
        const item = draggable.getBoundingClientRect();
        grab = { id: event.pointerId, x: event.clientX - item.left, y: event.clientY - item.top };
        draggable.setPointerCapture(event.pointerId);
        draggable.classList.add("is-grabbed");
    });

    draggable.addEventListener("pointermove", function (event) {
        if (grab?.id !== event.pointerId) return;
        grab.moved = true;
        moveItem(event.clientX - grab.x, event.clientY - grab.y);
    });

    draggable.addEventListener("lostpointercapture", function (event) {
        if (grab?.id !== event.pointerId) return;
        const moved = grab.moved;
        grab = null;
        draggable.classList.remove("is-grabbed");
        if (moved) dropItem();
    });
});

if (page.dataset.kitchenView === "fridge") {
    const fridge = page.querySelector(".fridge-use");
    const bottles = page.querySelectorAll(".beer-prop");

    // show the bottles when the door opens
    fridge.addEventListener("click", function () {
        const open = scene.classList.toggle("fridge-open");
        fridge.setAttribute("aria-pressed", String(open));
        bottles.forEach(function (bottle) { bottle.hidden = !open; });
        statusText.textContent = open ? "Grab a beer. Click the door to close the fridge." : "Click the fridge door to open it.";
    });
}
