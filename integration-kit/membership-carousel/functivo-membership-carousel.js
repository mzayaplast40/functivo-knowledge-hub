/* Functivo Membership Carousel — vanilla JavaScript, no dependencies. */
(() => {
  "use strict";

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const safeHref = (value) => {
    const raw = String(value ?? "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    if (/^\/(?!\/)/.test(raw) || /^\.\.?\//.test(raw) || raw.startsWith("#")) return raw;
    return "";
  };

  const formatDate = (value, lang) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return escapeHTML(value);
    try {
      return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ar-EG", {
        day: "numeric", month: "short", year: "numeric"
      }).format(date);
    } catch {
      return escapeHTML(value);
    }
  };

  const initials = (name) => {
    const words = String(name ?? "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "F";
    return words.slice(0, 2).map((word) => Array.from(word)[0]).join("");
  };

  const labels = {
    ar: {
      previous: "البطاقات السابقة",
      next: "البطاقات التالية",
      region: "بطاقات العضويات",
      emptyTitle: "لا توجد بطاقات لعرضها بعد",
      emptyText: "أضف بيانات الأعضاء وروابط ملفاتهم إلى مصدر البيانات الخاص بالموقع.",
      verified: "تاريخ الانضمام",
      member: "العضو",
      open: "فتح الملف"
    },
    en: {
      previous: "Previous cards",
      next: "Next cards",
      region: "Membership cards",
      emptyTitle: "No cards to display yet",
      emptyText: "Connect the member data and profile links from your website.",
      verified: "Joined",
      member: "Member",
      open: "Open profile"
    }
  };

  class FunctivoMembershipCarousel {
    constructor(options = {}) {
      const root = typeof options.root === "string"
        ? document.querySelector(options.root)
        : options.root;
      if (!(root instanceof HTMLElement)) {
        throw new TypeError("FunctivoMembershipCarousel: a valid root element or selector is required.");
      }

      this.root = root;
      this.items = Array.isArray(options.items) ? options.items : [];
      this.lang = options.lang === "en" ? "en" : "ar";
      this.dir = options.dir === "ltr" || options.dir === "rtl"
        ? options.dir
        : (document.documentElement.dir === "ltr" ? "ltr" : "rtl");
      this.status = options.showStatus !== false;
      this.onCardOpen = typeof options.onCardOpen === "function" ? options.onCardOpen : null;
      this.track = null;
      this.prevButton = null;
      this.nextButton = null;
      this._scrollHandler = () => this.updateControls();
      this._resizeObserver = null;

      this.render();
    }

    cardMarkup(item, index) {
      const title = escapeHTML(item.title || item.name || (this.lang === "en" ? "Untitled" : "بدون عنوان"));
      const description = escapeHTML(item.description || item.summary || "");
      const badge = escapeHTML(item.badge || item.category || (this.lang === "en" ? "Member" : "عضو"));
      const date = formatDate(item.date || item.joinedAt, this.lang);
      const memberName = escapeHTML(item.memberName || item.name || (this.lang === "en" ? "Functivo member" : "عضو Functivo"));
      const memberLabel = escapeHTML(item.memberLabel || item.role || item.level || (this.lang === "en" ? "Community member" : "عضو المجتمع"));
      const avatar = safeHref(item.avatar || item.avatarUrl || "");
      const avatarInitials = escapeHTML(initials(item.memberName || item.name));
      const href = safeHref(item.href || item.url || item.profileUrl || "");
      let external = false;
      if (/^https?:\/\//i.test(href)) {
        try { external = new URL(href, location.href).origin !== location.origin; } catch { external = true; }
      }
      const avatarMarkup = avatar
        ? `<img src="${escapeHTML(avatar)}" alt="" data-fallback="${avatarInitials}" loading="lazy" decoding="async">`
        : `<span aria-hidden="true">${avatarInitials}</span>`;
      const content = `
        <span class="fct-membership-carousel__card-top">
          <span class="fct-membership-carousel__badge">${badge}</span>
          <time class="fct-membership-carousel__date">${date ? `${escapeHTML(labels[this.lang].verified)} · ${escapeHTML(date)}` : ""}</time>
        </span>
        <span class="fct-membership-carousel__title">${title}</span>
        ${description ? `<span class="fct-membership-carousel__description">${description}</span>` : ""}
        <span class="fct-membership-carousel__spacer" aria-hidden="true"></span>
        <span class="fct-membership-carousel__member">
          <span class="fct-membership-carousel__avatar">${avatarMarkup}</span>
          <span class="fct-membership-carousel__member-copy">
            <span class="fct-membership-carousel__member-label">${memberLabel}</span>
            <strong class="fct-membership-carousel__member-name">${memberName}</strong>
          </span>
          <span class="fct-membership-carousel__open" aria-hidden="true">↗</span>
        </span>`;

      if (!href) {
        return `<article class="fct-membership-carousel__card" data-index="${index}">${content}</article>`;
      }
      return `<a class="fct-membership-carousel__card" data-index="${index}" href="${escapeHTML(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""} aria-label="${escapeHTML(labels[this.lang].open)}: ${title}">${content}</a>`;
    }

    render() {
      const text = labels[this.lang];
      this.root.classList.add("fct-membership-carousel");
      this.root.setAttribute("dir", this.dir);
      this.root.setAttribute("role", "region");
      this.root.setAttribute("aria-roledescription", "carousel");
      this.root.setAttribute("aria-label", text.region);

      if (!this.items.length) {
        this.root.innerHTML = `
          <div class="fct-membership-carousel__frame">
            <div class="fct-membership-carousel__empty">
              <div><strong>${text.emptyTitle}</strong><span>${text.emptyText}</span></div>
            </div>
          </div>`;
        return;
      }

      this.root.innerHTML = `
        <div class="fct-membership-carousel__frame">
          <div class="fct-membership-carousel__track" tabindex="0" aria-label="${text.region}">
            ${this.items.map((item, index) => this.cardMarkup(item || {}, index)).join("")}
          </div>
          <button class="fct-membership-carousel__arrow fct-membership-carousel__arrow--prev" type="button" aria-label="${text.previous}" title="${text.previous}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 18-6-6 6-6"/></svg>
          </button>
          <button class="fct-membership-carousel__arrow fct-membership-carousel__arrow--next" type="button" aria-label="${text.next}" title="${text.next}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 18 6-6-6-6"/></svg>
          </button>
        </div>
        ${this.status ? '<p class="fct-membership-carousel__status" aria-live="polite"></p>' : ""}`;

      this.track = this.root.querySelector(".fct-membership-carousel__track");
      this.prevButton = this.root.querySelector(".fct-membership-carousel__arrow--prev");
      this.nextButton = this.root.querySelector(".fct-membership-carousel__arrow--next");
      this.statusNode = this.root.querySelector(".fct-membership-carousel__status");

      this.prevButton.addEventListener("click", () => this.move(-1));
      this.nextButton.addEventListener("click", () => this.move(1));
      this.track.addEventListener("scroll", this._scrollHandler, { passive: true });
      this.track.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const physicalStep = event.key === "ArrowRight" ? 1 : -1;
        const logicalStep = this.dir === "rtl" ? -physicalStep : physicalStep;
        this.move(logicalStep);
      });
      if (this.onCardOpen) {
        this.track.addEventListener("click", (event) => {
          const card = event.target.closest(".fct-membership-carousel__card");
          if (!card) return;
          const item = this.items[Number(card.dataset.index)];
          this.onCardOpen(item, event);
        });
      }
      this.track.querySelectorAll("img").forEach((image) => {
        image.addEventListener("error", () => {
          const wrapper = image.parentElement;
          const fallback = image.dataset.fallback || "F";
          image.remove();
          wrapper.textContent = fallback;
        }, { once: true });
      });

      if ("ResizeObserver" in window) {
        this._resizeObserver = new ResizeObserver(() => this.updateControls());
        this._resizeObserver.observe(this.track);
      } else {
        window.addEventListener("resize", this._scrollHandler, { passive: true });
      }
      requestAnimationFrame(() => this.updateControls());
    }

    move(step) {
      if (!this.track) return;
      const cards = [...this.track.querySelectorAll(".fct-membership-carousel__card")];
      if (!cards.length) return;
      const viewport = this.track.getBoundingClientRect();
      const center = viewport.left + viewport.width / 2;
      let currentIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        const bounds = card.getBoundingClientRect();
        const distance = Math.abs((bounds.left + bounds.width / 2) - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          currentIndex = index;
        }
      });
      const targetIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + step));
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      cards[targetIndex].scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center"
      });
    }

    updateControls() {
      if (!this.track || !this.prevButton || !this.nextButton) return;
      const cards = [...this.track.querySelectorAll(".fct-membership-carousel__card")];
      if (!cards.length) return;
      const viewport = this.track.getBoundingClientRect();
      const first = cards[0].getBoundingClientRect();
      const last = cards[cards.length - 1].getBoundingClientRect();
      const tolerance = 8;
      const startReached = this.dir === "rtl"
        ? first.right <= viewport.right + tolerance
        : first.left >= viewport.left - tolerance;
      const endReached = this.dir === "rtl"
        ? last.left >= viewport.left - tolerance
        : last.right <= viewport.right + tolerance;
      this.prevButton.disabled = startReached;
      this.nextButton.disabled = endReached;
      if (this.statusNode) {
        const current = cards.reduce((best, card, index) => {
          const box = card.getBoundingClientRect();
          const d = Math.abs((box.left + box.width / 2) - (viewport.left + viewport.width / 2));
          return d < best.distance ? { index, distance: d } : best;
        }, { index: 0, distance: Number.POSITIVE_INFINITY });
        this.statusNode.textContent = `${current.index + 1} / ${cards.length}`;
      }
    }

    destroy() {
      if (this.track) this.track.removeEventListener("scroll", this._scrollHandler);
      if (this._resizeObserver) this._resizeObserver.disconnect();
      else window.removeEventListener("resize", this._scrollHandler);
      this.root.classList.remove("fct-membership-carousel");
      this.root.removeAttribute("role");
      this.root.removeAttribute("aria-roledescription");
      this.root.removeAttribute("aria-label");
      this.root.innerHTML = "";
    }
  }

  window.FunctivoMembershipCarousel = FunctivoMembershipCarousel;
})();
