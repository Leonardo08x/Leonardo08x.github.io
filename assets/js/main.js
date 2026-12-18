const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

filterButtons.forEach((button) => {
	button.addEventListener("click", () => {
		const category = button.dataset.filter;
		let visibleCount = 0;

		filterButtons.forEach((filter) => {
			const isActive = filter === button;
			filter.classList.toggle("is-active", isActive);
			filter.setAttribute("aria-pressed", String(isActive));
		});

		projectCards.forEach((card) => {
			const isVisible = category === "all" || card.dataset.category === category;
			card.hidden = !isVisible;
			if (isVisible) visibleCount += 1;
		});

		emptyState.hidden = visibleCount > 0;
	});
});

menuToggle.addEventListener("click", () => {
	const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
	menuToggle.setAttribute("aria-expanded", String(!isOpen));
	menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
	siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		menuToggle.setAttribute("aria-expanded", "false");
		menuToggle.setAttribute("aria-label", "Abrir menu");
		siteNav.classList.remove("is-open");
	});
});

document.querySelectorAll("[data-dialog]").forEach((button) => {
	button.addEventListener("click", () => {
		const dialog = document.getElementById(button.dataset.dialog);
		if (dialog && typeof dialog.showModal === "function") dialog.showModal();
	});
});

document.querySelectorAll(".project-dialog").forEach((dialog) => {
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});
});

document.querySelectorAll("[data-print]").forEach((button) => {
	button.addEventListener("click", () => window.print());
});