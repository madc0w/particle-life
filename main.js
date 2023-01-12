const colors = ['#fff', '#f33', '#33f', '#3f3', '#f3f', '#ff3'];
const particles = [];
let canvas;

function onLoad() {
	canvas = document.getElementById('canvas');
	canvas.height = Math.min(innerHeight, innerWidth) * 0.82;
	canvas.width = canvas.height;

	for (let i = 0; i < 20; i++) {
		particles.push({
			color: colors[Math.floor(Math.random() * colors.length)],
			pos: {
				x: Math.floor(Math.random() * canvas.width),
				y: Math.floor(Math.random() * canvas.height),
			},
			size: 4,
		});
	}

	requestAnimationFrame(paint);
}

function paint() {
	// console.log('paint');
	const ctx = canvas.getContext('2d');
	ctx.fillStyle = 'black';
	ctx.fillRect(0, 0, canvas.width, canvas.height);

	for (const p of particles) {
		ctx.fillStyle = p.color;
		ctx.beginPath();
		ctx.arc(p.pos.x, p.pos.y, p.size, 0, 2 * Math.PI);
		ctx.fill();
	}

	requestAnimationFrame(paint);
}

function distSq(p1, p2) {
	const dx = p1.x - p2.x;
	const dy = p1.y - p2.y;
	return dx * dx + dy * dy;
}
