export const birdVertexShader = `
precision highp float;

attribute vec3 instanceOffset;
attribute float instanceSpeed;
attribute float instanceSway;
attribute float instancePhase;
attribute float instanceScale;

uniform float uTime;

varying vec2 vUv;

void main() {
  vUv = uv;

  vec3 pos = position;

  float isRightWing = step(0.0, pos.x);
  float wingRoot = 0.0;

  float flapAngle = sin(uTime * 3.5 + instancePhase * 6.283) * 0.7;
  flapAngle *= isRightWing * 2.0 - 1.0;

  float distFromRoot = abs(pos.x);
  float flapAmount = distFromRoot * flapAngle;

  pos.y += sin(pos.x * 2.0) * 0.02;
  pos.z += flapAmount;

  float travelX = mod(instanceOffset.x * 12.0 + uTime * instanceSpeed * 0.5 + 8.0, 20.0) - 10.0;
  float travelY = instanceOffset.y * 4.0 - 2.0 + sin(uTime * 0.6 + instancePhase * 6.283) * 0.4;
  float travelZ = instanceOffset.z * 3.0 - 1.5 + cos(uTime * 0.4 + instancePhase * 6.283) * 0.2;

  vec3 instancePos = vec3(travelX, travelY, travelZ);

  float sc = instanceScale;
  pos *= sc;

  vec3 finalPos = pos + instancePos;

  vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const birdFragmentShader = `
precision highp float;

varying vec2 vUv;

void main() {
  vec3 color = vec3(0.12, 0.08, 0.1);

  float edgeFade = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);
  float tipFade = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
  float alpha = 0.18 * edgeFade * tipFade;

  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
`;
