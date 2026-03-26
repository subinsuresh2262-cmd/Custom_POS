(() => {
	function remove_discount() {
		document.querySelectorAll(".add-discount-wrapper").forEach(el => el.remove());
	}

	function run() {
		remove_discount();

		// keep removing (POS re-renders)
		setInterval(remove_discount, 1000);

		// observe DOM changes
		const observer = new MutationObserver(remove_discount);
		observer.observe(document.body, { childList: true, subtree: true });

		console.log("POS discount removed");
	}

	// run only on POS page
	setTimeout(() => {
		if (window.location.pathname.includes("point-of-sale")) {
			run();
		}
	}, 1500);
})();
