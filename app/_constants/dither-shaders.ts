export const DITHER_VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

export const DITHER_SIMULATION_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uPointer;
uniform float uAspect;
uniform float uRadius;
uniform float uIntensity;
uniform float uSpeed;
uniform float uDecay;
uniform float uTime;
void main() {
  vec2 drift = vec2(sin(vUv.y * 9.0 + uTime * 0.7), cos(vUv.x * 7.0 - uTime * 0.5)) * 0.001;
  vec2 uv = vUv - drift;
  float spread = (
    texture(uState, uv).r +
    texture(uState, uv + vec2(uTexel.x, 0.0)).r +
    texture(uState, uv - vec2(uTexel.x, 0.0)).r +
    texture(uState, uv + vec2(0.0, uTexel.y)).r +
    texture(uState, uv - vec2(0.0, uTexel.y)).r
  ) * 0.2;
  float dist = length((vUv - uPointer) * vec2(uAspect, 1.0));
  float brush = exp(-pow(dist / uRadius, 2.0)) * uIntensity * smoothstep(0.0, 0.01, uSpeed) * 0.5;
  outColor = vec4(max(0.0, min(0.95, spread + brush) - uDecay), 0.0, 0.0, 1.0);
}`;

export const DITHER_DISPLAY_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uState;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uExponent;
uniform float uCell;
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
void main() {
  float signal = pow(texture(uState, vUv).r, uExponent);
  float mask = signal < 0.01 ? 0.0 : step(bayer8(gl_FragCoord.xy / uCell), signal);
  float alpha = mask * uOpacity;
  outColor = vec4(uColor * alpha, alpha);
}`;
