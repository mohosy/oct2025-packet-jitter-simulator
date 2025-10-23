const ui = document.getElementById('ui');
const out = document.getElementById('out');

ui.innerHTML =
  '<label>Packets <input id="count" type="range" min="20" max="400" value="140" /></label>' +
  '<label>Loss % <input id="loss" type="range" min="0" max="60" value="18" /></label>' +
  '<label>Jitter ms <input id="jitter" type="range" min="0" max="120" value="30" /></label>' +
  '<button id="run">Run Simulation</button>' +
  '<div class="canvas-wrap"><canvas id="canvas" width="960" height="320"></canvas></div>';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function simulate(total, lossPct, jitter) {
  const delivered = [];
  let lost = 0;
  for (let i = 0; i < total; i++) {
    const lostNow = Math.random() < lossPct / 100;
    if (lostNow) {
      lost++;
      continue;
    }
    const delay = 40 + Math.random() * jitter;
    delivered.push({ id: i + 1, delay });
  }
  return { delivered, lost };
}

function draw(delivered, total) {
  ctx.fillStyle = '#081728';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const barW = canvas.width / total;
  delivered.forEach((p) => {
    const x = (p.id - 1) * barW;
    const h = Math.min(canvas.height - 10, p.delay * 2);
    ctx.fillStyle = '#74d8ff';
    ctx.fillRect(x, canvas.height - h, Math.max(1, barW - 1), h);
  });
}

function run() {
  const total = +document.getElementById('count').value;
  const lossPct = +document.getElementById('loss').value;
  const jitter = +document.getElementById('jitter').value;

  const result = simulate(total, lossPct, jitter);
  draw(result.delivered, total);

  const delays = result.delivered.map((p) => p.delay);
  const avgDelay = delays.length
    ? delays.reduce((a, b) => a + b, 0) / delays.length
    : 0;

  out.textContent = [
    `Total packets: ${total}`,
    `Delivered: ${result.delivered.length}`,
    `Lost: ${result.lost}`,
    `Observed loss: ${((result.lost / total) * 100).toFixed(1)}%`,
    `Average delay: ${avgDelay.toFixed(1)} ms`,
  ].join('\n');
}

ui.addEventListener('click', (e) => {
  if (e.target.id === 'run') run();
});
ui.addEventListener('input', (e) => {
  if (['count', 'loss', 'jitter'].includes(e.target.id)) run();
});

run();
