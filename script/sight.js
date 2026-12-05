var Bodies = require("../src/factory/Bodies");
var Query = require("../src/collision/Query");
var Collision = require("../src/collision/Collision");

function num(x) {
  var v = Math.abs(x) < 1e-9 ? 0 : x;
  return v.toFixed(3);
}

function show(name, bodies, start, end) {
  var hits = Query.ray(bodies, start, end);
  if (!hits.length) {
    console.log(name + " 0");
    return;
  }
  var parts = [name, String(hits.length)];
  for (var i = 0; i < hits.length; i++) {
    var h = hits[i];
    var s = h.supports && h.supports[0];
    parts.push(h.body.label);
    parts.push(num(h.normal.x));
    parts.push(num(h.normal.y));
    parts.push(num(s ? s.x : 0));
    parts.push(num(s ? s.y : 0));
  }
  console.log(parts.join(" "));
}

var far = Bodies.rectangle(80, 0, 10, 80, { isStatic: true, label: "far" });
var near = Bodies.rectangle(0, 0, 10, 80, { isStatic: true, label: "near" });
show("aisle", [far, near], { x: -40, y: 0 }, { x: 120, y: 0 });

var drum = Bodies.circle(0, 0, 30, { isStatic: true, label: "drum" });
show("drum", [drum], { x: -80, y: 0 }, { x: 80, y: 0 });

var plank = Bodies.rectangle(0, 0, 120, 8, { isStatic: true, angle: Math.PI / 4, label: "plank" });
show("plank", [plank], { x: -80, y: 0 }, { x: 80, y: 0 });

var back = Bodies.rectangle(0, 0, 10, 80, { isStatic: true, label: "back" });
show("back", [back], { x: 40, y: 0 }, { x: -40, y: 0 });

var bar = Bodies.rectangle(0, 0, 40, 10, { isStatic: true, label: "bar" });
show("high", [bar], { x: -40, y: 30 }, { x: 40, y: 30 });

var stool = Bodies.circle(70, 0, 20, { isStatic: true, label: "stool" });
var plinth = Bodies.rectangle(100, 0, 40, 40, { isStatic: true, label: "plinth" });
var touch = Collision.collides(stool, plinth);
console.log(["touch", num(touch.normal.x), num(touch.normal.y), num(touch.depth)].join(" "));
