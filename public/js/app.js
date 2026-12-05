document.addEventListener("DOMContentLoaded", () => {
    const video = document.querySelector(".campaign-video");
    const portraitStage = document.querySelector(".portrait-stage");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const bagDialog = document.querySelector(".bag-dialog");
    const contactDialog = document.querySelector(".contact-dialog");
    const bagToggle = document.querySelector("[data-open-bag]");
    const bagItems = document.querySelector("[data-bag-items]");
    const bagEmpty = document.querySelector("[data-bag-empty]");
    const bagSummary = document.querySelector("[data-bag-summary]");
    const bagCount = document.querySelector("[data-bag-count]");
    const dialogBagCount = document.querySelector("[data-dialog-bag-count]");
    const bagSubtotal = document.querySelector("[data-bag-subtotal]");
    const checkoutNote = document.querySelector("[data-checkout-note]");
    const toast = document.querySelector("[data-cart-toast]");
    const bag = new Map();
    let toastTimeout;

    const showFinishedPortrait = () => portraitStage?.classList.add("is-still");

    if (video && portraitStage) {
        video.muted = true;
        video.playsInline = true;

        video.addEventListener("ended", () => {
            video.pause();
            showFinishedPortrait();
        }, { once: true });

        video.addEventListener("error", showFinishedPortrait, { once: true });

        if (reducedMotion) {
            video.pause();
            showFinishedPortrait();
        } else {
            const playVideo = () => {
                video.play().catch(() => showFinishedPortrait());
            };

            if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
                playVideo();
            } else {
                video.addEventListener("canplay", playVideo, { once: true });
            }
        }
    }

    const setMenuOpen = (isOpen) => {
        mobileMenu.hidden = !isOpen;
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    };

    menuToggle?.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    const showToast = (message) => {
        toast.textContent = message;
        toast.classList.add("is-visible");
        window.clearTimeout(toastTimeout);
        toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
    };

    const renderBag = () => {
        const items = [...bag.values()];
        const itemCount = items.reduce((total, item) => total + item.quantity, 0);
        const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

        bagCount.textContent = String(itemCount);
        dialogBagCount.textContent = `(${itemCount})`;
        bagToggle.setAttribute("aria-label", `Open shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
        bagEmpty.hidden = items.length > 0;
        bagSummary.hidden = items.length === 0;
        checkoutNote.hidden = true;
        bagSubtotal.textContent = `$${subtotal.toFixed(0)}`;
        bagItems.replaceChildren();

        items.forEach((item) => {
            const row = document.createElement("article");
            row.className = "bag-item";

            const details = document.createElement("div");
            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = "";
                row.append(image);
            } else {
                const preview = document.createElement("div");
                preview.className = "bag-item-preview";
                preview.setAttribute("aria-hidden", "true");
                row.append(preview);
            }

            const name = document.createElement("h3");
            name.textContent = item.name;
            const quantity = document.createElement("p");
            quantity.textContent = `Quantity: ${item.quantity} · $${item.price} each`;
            const remove = document.createElement("button");
            remove.className = "bag-item-remove";
            remove.type = "button";
            remove.textContent = "Remove";
            remove.setAttribute("aria-label", `Remove ${item.name} from your bag`);
            remove.addEventListener("click", () => {
                bag.delete(item.id);
                renderBag();
            });
            details.append(name, quantity, remove);

            const total = document.createElement("span");
            total.className = "bag-item-total";
            total.textContent = `$${item.price * item.quantity}`;
            row.append(details, total);
            bagItems.append(row);
        });
    };

    document.querySelectorAll("[data-add-to-bag]").forEach((button) => {
        button.addEventListener("click", () => {
            const { id, name, price } = button.dataset;
            const existingItem = bag.get(id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                const image = button.closest(".product-card").querySelector(".product-image img");
                bag.set(id, { id, name, price: Number(price), quantity: 1, image: image?.src ?? null });
            }

            renderBag();
            showToast(`${name} added to your bag`);
        });
    });

    bagToggle?.addEventListener("click", () => bagDialog.showModal());
    document.querySelector("[data-close-bag]")?.addEventListener("click", () => bagDialog.close());
    document.querySelectorAll("[data-open-contact]").forEach((button) => {
        button.addEventListener("click", () => {
            setMenuOpen(false);
            contactDialog?.showModal();
        });
    });
    document.querySelector("[data-close-contact]")?.addEventListener("click", () => contactDialog?.close());

    bagDialog?.addEventListener("click", (event) => {
        if (event.target === bagDialog) bagDialog.close();
    });
    contactDialog?.addEventListener("click", (event) => {
        if (event.target === contactDialog) contactDialog.close();
    });

    document.querySelector("[data-checkout]")?.addEventListener("click", () => {
        checkoutNote.hidden = false;
    });
});
