const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

const loginOrigin =
	window.self !== window.top && document.referrer
		? new URL(document.referrer).origin
		: window.location.origin;

document.querySelectorAll("[data-login-link]").forEach((link) => {
	link.href = new URL("/login", loginOrigin).href;
});

window.addEventListener("scroll", () => {
	if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
});

if (navToggle && navLinks) {
	navToggle.addEventListener("click", () => {
		const open = navLinks.classList.toggle("is-open");
		navToggle.setAttribute("aria-expanded", String(open));
	});

	navLinks.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			navLinks.classList.remove("is-open");
			navToggle.setAttribute("aria-expanded", "false");
		});
	});
}

if ("IntersectionObserver" in window) {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("in-view");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12 },
	);

	document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

/* Account deletion app screenshots */
const screenshotModal = document.querySelector("[data-screenshot-modal]");

if (screenshotModal) {
	const screenshotImage = screenshotModal.querySelector("[data-screenshot-image]");
	const screenshotTitle = screenshotModal.querySelector("[data-screenshot-title]");
	const closeButton = screenshotModal.querySelector("[data-close-screenshot]");

	document.querySelectorAll("[data-open-screenshot]").forEach((trigger) => {
		trigger.addEventListener("click", () => {
			const image = trigger.dataset.image;
			const title = trigger.dataset.title || "App screenshot";

			screenshotImage.src = image;
			screenshotImage.alt = title;
			screenshotTitle.textContent = title;

			if (typeof screenshotModal.showModal === "function") {
				screenshotModal.showModal();
			} else {
				screenshotModal.setAttribute("open", "");
			}
		});
	});

	closeButton.addEventListener("click", () => screenshotModal.close());

	screenshotModal.addEventListener("click", (event) => {
		const bounds = screenshotModal.getBoundingClientRect();
		const outside =
			event.clientX < bounds.left ||
			event.clientX > bounds.right ||
			event.clientY < bounds.top ||
			event.clientY > bounds.bottom;

		if (outside) screenshotModal.close();
	});
}

/* Account deletion request — preview only. Nothing is sent. */
const deleteForm = document.querySelector("[data-delete-form]");
const deleteSuccess = document.querySelector("[data-delete-success]");

if (deleteForm && deleteSuccess) {
	const emailInput = deleteForm.querySelector("#account-email");
	const emailOut = deleteSuccess.querySelector("[data-delete-email]");
	const resetButton = deleteSuccess.querySelector("[data-delete-reset]");

	const showError = (message) => {
		let error = deleteForm.querySelector(".form-error");
		if (!error) {
			error = document.createElement("p");
			error.className = "form-error";
			error.setAttribute("role", "alert");
			deleteForm.appendChild(error);
		}
		error.textContent = message;
	};

	const clearError = () => {
		const error = deleteForm.querySelector(".form-error");
		if (error) error.remove();
	};

	deleteForm.addEventListener("submit", (event) => {
		event.preventDefault();
		clearError();

		if (!deleteForm.checkValidity()) {
			if (!emailInput.value.trim()) {
				showError("Enter the email address on your account.");
			} else {
				showError(
					"Confirm that you understand the 30-day deletion, then try again.",
				);
			}
			deleteForm.reportValidity();
			return;
		}

		emailOut.textContent = emailInput.value.trim();
		deleteForm.hidden = true;
		deleteSuccess.hidden = false;
		deleteSuccess.focus();
		deleteSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
	});

	if (resetButton) {
		resetButton.addEventListener("click", () => {
			deleteForm.reset();
			deleteSuccess.hidden = true;
			deleteForm.hidden = false;
			emailInput.focus();
		});
	}
}
