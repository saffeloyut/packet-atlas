export function drawTopology(canvas, context) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const resolution = Math.min(window.devicePixelRatio || 1, 2);
  if (!width || !height) return;
  canvas.width = Math.round(width * resolution);
  canvas.height = Math.round(height * resolution);
  context.setTransform(canvas.width / 560, 0, 0, canvas.height / 338, 0, 0);

  const nodes = {
    client: [104, 173],
    switch: [231, 173],
    router: [325, 117],
    server: [456, 117],
    dns: [231, 68],
    proxy: [325, 260],
    hub: [452, 260],
  };

  function line(points, color, weight = 1, dash = []) {
    context.beginPath();
    context.moveTo(...points[0]);
    points.slice(1).forEach((point) => context.lineTo(...point));
    context.strokeStyle = color;
    context.lineWidth = weight;
    context.setLineDash(dash);
    context.stroke();
    context.setLineDash([]);
  }

  function circle(x, y, radius, fill, border) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = fill;
    context.fill();
    if (border) {
      context.strokeStyle = border;
      context.lineWidth = 1;
      context.stroke();
    }
  }

  function box(x, y, w, h, color, border) {
    context.beginPath();
    context.roundRect(x, y, w, h, 5);
    context.fillStyle = color;
    context.fill();
    if (border) {
      context.strokeStyle = border;
      context.lineWidth = 1;
      context.stroke();
    }
  }

  for (let x = 20; x < 560; x += 16) {
    for (let y = 10; y < 338; y += 16) {
      circle(x, y, .65, "#bba5ff38");
    }
  }

  const { client, switch: local, router, server, dns, proxy, hub } = nodes;
  line([dns, local], "#a991e6a8", 1.3, [4, 5]);
  line([router, proxy, hub], "#a991e6a8", 1.3, [4, 5]);
  line([local, [231, 260], proxy], "#a991e67a", 1.3, [4, 5]);
  line([server, [456, 196], [452, 196], hub], "#a991e67a", 1.3, [4, 5]);
  line([client, local, [275, 173], [310, 117], server], "#a78aff45", 9);
  line([client, local, [275, 173], [310, 117], server], "#c2aaff", 2);
  circle(172, 173, 4, "#eee8ff");
  circle(388, 117, 4, "#eee8ff");

  for (const [x, y] of [local, router, dns, proxy, hub]) {
    const active = x === local[0] && y === local[1] || x === router[0] && y === router[1];
    circle(x, y, active ? 12 : 9, "#352650", active ? "#b798ff" : "#795aa8");
    circle(x, y, active ? 4 : 2.8, active ? "#d7c7ff" : "#a48bcc");
  }

  box(81, 151, 46, 43, "#4a3580", "#b799ff");
  box(90, 160, 28, 17, "#211837", "#d0baff");
  line([[104, 178], [104, 184]], "#d0baff", 1.4);
  line([[98, 184], [110, 184]], "#d0baff", 1.4);

  box(433, 95, 46, 43, "#4a3580", "#b799ff");
  box(442, 104, 28, 10, "#211837", "#d0baff");
  box(442, 119, 28, 10, "#211837", "#d0baff");
  circle(447, 109, 1.6, "#d0baff");
  circle(447, 124, 1.6, "#d0baff");

  context.font = "600 15px ui-monospace, monospace";
  context.textAlign = "center";
  context.fillStyle = "#ebe2ff";
  context.fillText("Браузер", 104, 219);
  context.fillText("Веб-сервер", 456, 163);
  context.fillStyle = "#cec0ea";
  context.fillText("DNS", 231, 46);
  context.fillText("Шлюз", 325, 92);
  context.fillText("Прокси", 325, 289);

  box(351, 74, 59, 24, "#d9c9ff");
  context.fillStyle = "#281741";
  context.font = "700 13px ui-monospace, monospace";
  context.fillText("HTTP", 380, 90);
}
