/* ==========================================================================
   OryoHub Hub Controller (assets/js/hub.js)
   Handles search, category filtering, and dynamic tool card rendering.
   ========================================================================== */

(function () {
    "use strict";

    let currentCategory = "all";
    let currentQuery = "";

    const toolsGrid = document.getElementById("toolsGrid");
    const noResults = document.getElementById("noResults");
    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const toolCountLabel = document.getElementById("toolCountLabel");

    function getToolsList() {
        if (Array.isArray(window.ORYOHUB_TOOLS)) {
            return window.ORYOHUB_TOOLS;
        }
        if (Array.isArray(window.TOOLS)) {
            return window.TOOLS;
        }
        return [];
    }

    function escapeHtml(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function renderToolCard(tool) {
        const name = escapeHtml(tool.name);
        const categoryLabel = escapeHtml(tool.categoryLabel || tool.category || "Tool");
        const desc = escapeHtml(tool.desc);
        const url = escapeHtml(tool.url);
        const icon = escapeHtml(tool.icon || "wrench");
        const color = escapeHtml(tool.color || "bg-brand-50 text-brand-600");
        const isComingSoon = Boolean(tool.comingSoon);

        const badgeHtml = isComingSoon
            ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">Coming Soon</span>`
            : `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">${categoryLabel}</span>`;

        const footerTextColor = isComingSoon ? "text-amber-600" : "text-brand-600";
        const footerActionText = isComingSoon ? "Preview Roadmap" : "Open Tool";

        return `
            <a href="${url}" class="tool-card group relative flex flex-col justify-between bg-white rounded-2xl border border-slate-200 p-5 hover:border-brand-400">
                <div>
                    <div class="flex items-start justify-between gap-3 mb-4">
                        <div class="w-11 h-11 rounded-xl ${color} flex items-center justify-center shrink-0">
                            <i data-lucide="${icon}" class="w-5 h-5"></i>
                        </div>
                        ${badgeHtml}
                    </div>
                    <h3 class="text-base font-bold text-slate-900 group-hover:text-brand-600 transition mb-1.5">
                        ${name}
                    </h3>
                    <p class="text-xs text-slate-500 leading-relaxed line-clamp-2">
                        ${desc}
                    </p>
                </div>

                <div class="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold ${footerTextColor}">
                    <span>${footerActionText}</span>
                    <i data-lucide="arrow-right" class="w-4 h-4 transform group-hover:translate-x-1 transition"></i>
                </div>
            </a>
        `;
    }

    function renderTools() {
        const tools = getToolsList();
        const q = currentQuery.toLowerCase().trim();

        const filtered = tools.filter((tool) => {
            const matchesCat = currentCategory === "all" || tool.category === currentCategory;
            const haystack = [
                tool.name,
                tool.desc,
                tool.tags,
                tool.category,
                tool.categoryLabel
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch = !q || haystack.includes(q);
            return matchesCat && matchesSearch;
        });

        if (toolCountLabel) {
            toolCountLabel.textContent = `Showing ${filtered.length} tool${filtered.length === 1 ? "" : "s"}`;
        }

        if (!toolsGrid) return;

        if (filtered.length === 0) {
            toolsGrid.innerHTML = "";
            if (noResults) noResults.classList.remove("hidden");
            return;
        }

        if (noResults) noResults.classList.add("hidden");
        toolsGrid.innerHTML = filtered.map(renderToolCard).join("");

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    function updateCategoryButtons(activeCat) {
        document.querySelectorAll(".cat-btn").forEach((btn) => {
            const isActive = btn.dataset.cat === activeCat;
            btn.classList.toggle("active", isActive);
            btn.classList.toggle("bg-brand-600", isActive);
            btn.classList.toggle("text-white", isActive);
            btn.classList.toggle("font-semibold", isActive);
            btn.classList.toggle("shadow-sm", isActive);

            btn.classList.toggle("bg-white", !isActive);
            btn.classList.toggle("text-slate-600", !isActive);
            btn.classList.toggle("hover:bg-slate-100", !isActive);
            btn.classList.toggle("border", !isActive);
            btn.classList.toggle("border-slate-200", !isActive);
            btn.classList.toggle("font-medium", !isActive);
        });
    }

    function filterCategory(cat) {
        currentCategory = cat || "all";
        updateCategoryButtons(currentCategory);
        renderTools();
    }

    function clearSearch() {
        if (searchInput) {
            searchInput.value = "";
        }
        currentQuery = "";
        if (clearSearchBtn) {
            clearSearchBtn.classList.add("hidden");
        }
        filterCategory("all");
    }

    function initEvents() {
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                currentQuery = e.target.value;
                if (clearSearchBtn) {
                    clearSearchBtn.classList.toggle("hidden", currentQuery.length === 0);
                }
                renderTools();
            });
        }

        document.addEventListener("keydown", (e) => {
            const tag = document.activeElement ? document.activeElement.tagName : "";
            const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
            if (e.key === "/" && !isTyping && searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
        });

        const yearEl = document.getElementById("year");
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }

    // Expose helpers for inline onclick handlers in index.html
    window.filterCategory = filterCategory;
    window.clearSearch = clearSearch;
    window.renderOryoHubTools = renderTools;

    document.addEventListener("DOMContentLoaded", () => {
        initEvents();
        renderTools();
    });
})();
