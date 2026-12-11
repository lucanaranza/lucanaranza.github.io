/* site.js — size the home hero so the launch photo, name and buttons fit on the first screen */
(function () {
	function sizeHero() {
		var banner = document.getElementById('banner');
		var namebar = document.getElementById('namebar');
		if (!banner || !namebar) return;
		var header = document.getElementById('header');
		var titleBar = document.getElementById('titleBar');
		var top = 0;
		if (header && header.offsetHeight > 0) top = header.offsetHeight;
		else if (titleBar && titleBar.offsetHeight > 0) top = titleBar.offsetHeight;
		var h = window.innerHeight - top - namebar.offsetHeight;
		banner.style.height = Math.max(h, 220) + 'px';
	}
	window.addEventListener('load', sizeHero);
	window.addEventListener('resize', sizeHero);
	document.addEventListener('DOMContentLoaded', sizeHero);
})();
