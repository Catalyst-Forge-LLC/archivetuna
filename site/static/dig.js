// Dig into a layer: open one, and the others close. The page is complete without this file.
const layers = [...document.querySelectorAll('.stage .layer')];
for (const layer of layers) {
	const button = layer.querySelector('button');
	button.addEventListener('click', () => {
		const open = !layer.classList.contains('open');
		for (const other of layers) {
			const on = other === layer && open;
			other.classList.toggle('open', on);
			other.querySelector('button').setAttribute('aria-expanded', String(on));
		}
	});
}
