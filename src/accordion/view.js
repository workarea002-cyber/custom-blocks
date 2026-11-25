document.addEventListener("DOMContentLoaded", () => {
	const accordions = document.querySelectorAll(
		".wp-block-custom-blocks-accordion",
	);

	// ResizeObserver to adjust height if content changes
	const resizeObserver = new ResizeObserver((entries) => {
		entries.forEach((entry) => {
			const content = entry.target;
			const item = content.closest(".show-text");

			// Only update if this accordion item is open
			if (item) {
				content.style.maxHeight = `${content.scrollHeight}px`;
			}
		});
	});

	accordions.forEach((accordion) => {
		const multiple = accordion.getAttribute("data-multiple") === "true";
		const items = accordion.querySelectorAll(
			".wp-block-custom-blocks-accordion-item",
		);
		// Keep navigation within this accordion
		const triggers = accordion.querySelectorAll(".accordion-trigger");

		items.forEach((item, index) => {
			const trigger = item.querySelector(".accordion-trigger");
			const content = item.querySelector(".accordion-content");

			if (!trigger || !content) return;

			// Observe all accordion contents
			resizeObserver.observe(content);

			// first open one
			if (index === 0) {
				item.classList.toggle("show-text");
				trigger.setAttribute("aria-expanded", "true");
				content.style.maxHeight = `${content.scrollHeight}px`;
			} else {
				trigger.setAttribute("aria-expanded", "false");
				content.style.maxHeight = "0px";
			}

			// Native buttons already handle click, Enter, and Space.
			trigger.addEventListener("click", () => {
				if (multiple) {
					toggleMultiAccordion(item, trigger, content);
				} else {
					toggleSingleAccordion(item, items, trigger, content);
				}
			});

			// keyboard event
			trigger.addEventListener("keydown", (event) => {
				if (event.key === "ArrowDown") {
					event.preventDefault();
					focusItem(index + 1);
				}

				if (event.key === "ArrowUp") {
					event.preventDefault();
					focusItem(index - 1);
				}
			});
		});

		function focusItem(targetIndex) {
			if (targetIndex >= 0 && targetIndex < triggers.length) {
				triggers[targetIndex].focus();
			}
		}
	});

	function toggleMultiAccordion(item, trigger, content) {
		const isOpen = trigger.getAttribute("aria-expanded") === "true";

		trigger.setAttribute("aria-expanded", String(!isOpen));
		item.classList.toggle("show-text", !isOpen);

		content.style.maxHeight = isOpen
			? "0px"
			: `${content.scrollHeight}px`;
	}


	function toggleSingleAccordion(item, items, trigger, content) {
		const isOpen = trigger.getAttribute("aria-expanded") === "true";

		trigger.setAttribute("aria-expanded", String(!isOpen));
		item.classList.toggle("show-text", !isOpen);

		items.forEach((newItem) => {
			if (newItem === item) return;

			const newTrigger = newItem.querySelector(".accordion-trigger");
			const newContent = newItem.querySelector(".accordion-content");

			if (!newTrigger || !newContent) return;

			newItem.classList.remove("show-text");
			newTrigger.setAttribute("aria-expanded", "false");
			newContent.style.maxHeight = "0px";
		});

		content.style.maxHeight = isOpen
			? "0px"
			: `${content.scrollHeight}px`;
	}
});
