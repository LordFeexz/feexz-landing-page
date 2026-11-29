const vertexSource = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * .5 + .5;
  gl_Position = vec4(aPosition, 0., 1.);
}`;

const fragmentSource = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uPortrait;
uniform float uTime;
uniform vec2 uPointer;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
             mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) {
  float value = 0., weight = .5;
  for (int i = 0; i < 4; i++) {
    value += noise(p) * weight;
    p = p * 2.03 + vec2(3.1, 7.2);
    weight *= .5;
  }
  return value;
}
vec4 over(vec4 front, vec4 back) {
  return front + back * (1. - front.a);
}
vec4 layer(vec3 color, float alpha) {
  return vec4(color * alpha, alpha);
}
float flame(vec2 p, float seed, float time, float turbulence) {
  float side = seed < 3. ? -1. : 1.;
  float lane = mod(seed, 3.);
  float height = .42 + lane * .105 + .05 * sin(time * 1.4 + seed * 2.);
  float rise = p.y / height;
  float taper = pow(max(0., 1. - rise), .8);
  float center = .5 + side * (.29 + lane * .035);
  float bend = sin(p.y * 10. - time * 2.1 + seed * 2.) * .045 * rise;
  bend += sin(p.y * 17. - time * 1.7 + seed) * .024;
  float width = (.075 - lane * .009) * taper + .003;
  float edge = abs(p.x - center - bend) / width;
  float field = (1. - edge) + (turbulence - .5) * 1.35;
  return smoothstep(.02, .72, field) * (1. - smoothstep(.86, 1., rise))
       * smoothstep(-.025, .055, p.y);
}
vec4 fire(vec2 p, float time) {
  if (p.y > .76) return vec4(0.);
  float density = 0.;
  float turbulence = fbm(vec2(p.x * 19., p.y * 12. - time * 1.8));
  for (int i = 0; i < 6; i++) {
    density = max(density, flame(p, float(i), time, turbulence));
  }
  vec3 violet = vec3(.40, .10, 1.);
  vec3 magenta = vec3(.94, .20, .91);
  vec3 hot = vec3(.83, 1., .20);
  vec3 color = mix(violet, magenta, smoothstep(.2, .85, density));
  color = mix(color, hot, smoothstep(.82, 1., density) * .85);
  return layer(color, density * .88);
}
vec4 sparks(vec2 p, float time, float foreground) {
  vec4 result = vec4(0.);
  for (int i = 0; i < 14; i++) {
    float seed = float(i);
    float duration = 2.7 + hash(vec2(seed, 4.)) * 3.;
    float progress = fract(time / duration + hash(vec2(seed, 9.)));
    float side = mod(seed, 2.) < 1. ? -1. : 1.;
    float x = .5 + side * (.16 + hash(vec2(seed, 7.)) * .29);
    x += sin(progress * 5. + seed) * .035;
    float y = .06 + progress * (.66 + hash(vec2(seed, 1.)) * .32);
    vec2 delta = (p - vec2(x, y)) * vec2(1., 1.5);
    float radius = .002 + hash(vec2(seed, 5.)) * .003;
    float core = 1. - smoothstep(radius * .3, radius, length(delta));
    float glow = exp(-length(delta) * 190.) * .25;
    float fade = sin(progress * 3.14159);
    float alpha = min(.9, (core + glow) * fade * foreground);
    vec3 color = mod(seed, 3.) < 1. ? vec3(.8, 1., .08) : vec3(.85, .45, 1.);
    result = over(layer(color, alpha), result);
  }
  return result;
}
void main() {
  vec2 p = vUv;
  float time = uTime;
  float breath = sin(time * 1.04719755);
  vec2 uv = p;

  // A continuous deformation field keeps neck, arms and jacket joined.
  float upperBody = smoothstep(.08, .72, uv.y);
  uv.x -= sin(time * .52359878) * .006 * upperBody;
  uv.y -= breath * .0035 * smoothstep(.08, .65, uv.y);
  float chest = exp(-pow((uv.y - .48) * 4., 2.));
  uv.x = .5 + (uv.x - .5) / (1. + breath * .009 * chest);
  float headWeight = smoothstep(.65, .78, uv.y);
  float angle = sin(time * .52359878 + .45) * .013 * headWeight;
  vec2 neck = vec2(.49, .73);
  vec2 head = uv - neck;
  uv = neck + mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * head;
  float hair = smoothstep(.90, .96, uv.y);
  uv.x += sin(time * 1.3 + uv.y * 14.) * .0025 * hair;
  uv -= uPointer * .008 * upperBody;

  vec4 portrait = texture2D(uPortrait, uv);
  float inBounds = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
  portrait.a *= inBounds;
  float shoulder = exp(-pow((p.y - .43) * 3.2, 2.));
  float rim = .035 * (1. + sin(time * 2. + p.y * 9.)) * shoulder;
  portrait.rgb += rim * vec3(.65, .20, 1.);

  float halo = exp(-length((p - vec2(.5, .39)) * vec2(3.2, 2.2)) * 2.);
  vec4 result = layer(vec3(.32, .05, .73), halo * .38);
  result = over(sparks(p, time, .5), result);
  result = over(fire(p, time), result);
  result = over(layer(portrait.rgb, portrait.a), result);
  // Keep the face and crossed arms clear; foreground flame stays at the flanks.
  float flank = smoothstep(.18, .38, abs(p.x - .5));
  vec4 frontFire = fire(p + vec2(0., .06), time + 1.7) * (.24 * flank);
  result = over(frontFire, result);
  result = over(sparks(p, time + 2., .8), result);
  gl_FragColor = result;
}`;

export interface CharacterFireScene {
	setPlaying: (playing: boolean) => void;
	destroy: () => void;
}

export async function createCharacterFireScene(
	canvas: HTMLCanvasElement,
	source: string,
	onReady: (ready: boolean) => void
): Promise<CharacterFireScene> {
	const gl = canvas.getContext('webgl', {
		alpha: true,
		premultipliedAlpha: true,
		antialias: false,
		depth: false,
		powerPreference: 'low-power'
	});
	if (!gl) throw new Error('WebGL is unavailable');
	const shaders: WebGLShader[] = [];
	let program: WebGLProgram | null = null;
	let buffer: WebGLBuffer | null = null;
	let texture: WebGLTexture | null = null;
	let frame = 0;
	let disposed = false;
	let playing = true;
	let visible = true;
	let elapsed = 0;
	let previous = 0;
	let pointerX = 0;
	let pointerY = 0;
	let targetX = 0;
	let targetY = 0;

	function release() {
		if (buffer) gl!.deleteBuffer(buffer);
		if (texture) gl!.deleteTexture(texture);
		if (program) gl!.deleteProgram(program);
		for (const shader of shaders) gl!.deleteShader(shader);
	}
	function compile(type: number, source: string) {
		const shader = gl!.createShader(type);
		if (!shader) throw new Error('Could not allocate a shader');
		shaders.push(shader);
		gl!.shaderSource(shader, source);
		gl!.compileShader(shader);
		if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
			throw new Error(gl!.getShaderInfoLog(shader) ?? 'Shader compilation failed');
		}
		return shader;
	}

	try {
		program = gl.createProgram();
		if (!program) throw new Error('Could not allocate a program');
		gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
		gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			throw new Error(gl.getProgramInfoLog(program) ?? 'Shader linking failed');
		}
		const image = new Image();
		image.src = source;
		await image.decode();
		gl.useProgram(program);
		buffer = gl.createBuffer();
		texture = gl.createTexture();
		if (!buffer || !texture) throw new Error('Could not allocate scene resources');
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
		const position = gl.getAttribLocation(program, 'aPosition');
		gl.enableVertexAttribArray(position);
		gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
		gl.bindTexture(gl.TEXTURE_2D, texture);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
		gl.uniform1i(gl.getUniformLocation(program, 'uPortrait'), 0);
	} catch (error) {
		release();
		throw error;
	}

	const timeLocation = gl.getUniformLocation(program!, 'uTime');
	const pointerLocation = gl.getUniformLocation(program!, 'uPointer');
	const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
	const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
	let ready = false;

	function render() {
		if (disposed || gl!.isContextLost()) return;
		const width = Math.min(
			540,
			Math.max(2, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.25)))
		);
		const height = Math.round(width * 1.5);
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
			gl!.viewport(0, 0, width, height);
		}
		gl!.uniform1f(timeLocation, elapsed);
		gl!.uniform2f(pointerLocation, pointerX, pointerY);
		gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
		if (!ready) {
			ready = true;
			onReady(true);
		}
	}
	function animate(now: number) {
		frame = 0;
		if (disposed || !playing || !visible || document.hidden || preference.matches) return;
		if (!previous) previous = now;
		const delta = Math.min((now - previous) / 1000, 0.05);
		previous = now;
		elapsed += delta;
		const follow = 1 - Math.exp(-delta * 5);
		pointerX += (targetX - pointerX) * follow;
		pointerY += (targetY - pointerY) * follow;
		render();
		frame = requestAnimationFrame(animate);
	}
	function sync() {
		if (disposed) return;
		cancelAnimationFrame(frame);
		frame = 0;
		previous = 0;
		if (preference.matches) {
			pointerX = pointerY = targetX = targetY = 0;
			elapsed = 0;
		}
		render();
		if (playing && visible && !document.hidden && !preference.matches && !gl!.isContextLost()) {
			frame = requestAnimationFrame(animate);
		}
	}
	function move(event: PointerEvent) {
		if (!finePointer.matches || preference.matches) return;
		const bounds = canvas.getBoundingClientRect();
		targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
		targetY = -((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
	}
	function leave() {
		targetX = targetY = 0;
	}
	function lost(event: Event) {
		event.preventDefault();
		disposed = true;
		cancelAnimationFrame(frame);
		ready = false;
		onReady(false);
	}
	const resize = new ResizeObserver(sync);
	const intersection = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		sync();
	});
	resize.observe(canvas);
	intersection.observe(canvas);
	preference.addEventListener('change', sync);
	document.addEventListener('visibilitychange', sync);
	canvas.addEventListener('pointermove', move);
	canvas.addEventListener('pointerleave', leave);
	canvas.addEventListener('webglcontextlost', lost);
	sync();

	return {
		setPlaying(next) {
			playing = next;
			sync();
		},
		destroy() {
			disposed = true;
			cancelAnimationFrame(frame);
			resize.disconnect();
			intersection.disconnect();
			preference.removeEventListener('change', sync);
			document.removeEventListener('visibilitychange', sync);
			canvas.removeEventListener('pointermove', move);
			canvas.removeEventListener('pointerleave', leave);
			canvas.removeEventListener('webglcontextlost', lost);
			release();
		}
	};
}
