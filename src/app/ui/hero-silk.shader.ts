export const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

/**
 * Seda de luz: ruido deformado sobre sí mismo (domain warping). El puntero no pinta nada:
 * solo arrastra y retuerce las coordenadas del ruido y acelera el flujo.
 */
export const FRAGMENT = `
precision highp float;

uniform vec2 resolution;
uniform float time;
uniform vec2 pointer;
uniform vec2 velocity;
uniform float energy;
uniform vec3 base;
uniform vec3 deep;
uniform vec3 mid;
uniform vec3 shine;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.57;
  for (int i = 0; i < 3; i++) {
    value += amplitude * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    amplitude *= 0.38;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 p = gl_FragCoord.xy / resolution.y;

  // Remolino amplio alrededor del puntero, proporcional a lo que se está moviendo.
  vec2 d = p - pointer;
  float reach = exp(-dot(d, d) * 1.6);
  float angle = energy * reach * 0.16;
  d = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * d;
  p = pointer + d - velocity * reach;

  // Estirado en diagonal para que las masas parezcan pliegues de tela.
  p = mat2(0.87, -0.5, 0.5, 0.87) * p;
  p *= vec2(1.35, 2.5);

  float t = time;
  vec2 q = vec2(
    fbm(p + vec2(0.0, t * 0.055)),
    fbm(p + vec2(5.2, 1.3) - vec2(t * 0.045, 0.0))
  );
  vec2 r = vec2(
    fbm(p + 1.7 * q + vec2(1.7, 9.2) + t * 0.065),
    fbm(p + 1.7 * q + vec2(8.3, 2.8) - t * 0.05)
  );
  float f = fbm(p + 1.9 * r);

  vec3 color = base;
  color = mix(color, deep, smoothstep(0.22, 0.62, f));
  color = mix(color, mid, smoothstep(0.38, 0.7, r.x) * smoothstep(0.25, 0.6, f));
  color = mix(color, shine, smoothstep(0.48, 0.78, r.y) * smoothstep(0.4, 0.7, f) * 0.7);
  // Brillo fino en la cresta de los pliegues.
  float fold = pow(1.0 - min(1.0, abs(f - 0.46) * 3.2), 5.0);
  color = mix(color, shine, fold * smoothstep(0.25, 0.7, q.y) * 0.42);

  // Calma la zona del texto (izquierda en escritorio) y funde el borde inferior.
  float wide = step(1.0, resolution.x / resolution.y);
  color = mix(color, base, (1.0 - smoothstep(0.1, 0.65, uv.x)) * 0.5 * wide + 0.25 * (1.0 - wide));
  color = mix(color, base, 1.0 - smoothstep(0.0, 0.22, uv.y));

  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(color, 1.0);
}
`;
