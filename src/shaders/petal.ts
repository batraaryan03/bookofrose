export const petalVertexShader = `
precision highp float;

attribute vec3 instanceOffset;
attribute float instanceSpeed;
attribute float instanceSway;
attribute float instancePhase;

uniform float uTime;
uniform float uPixelRatio;

varying vec2 vUv;
varying float vAlpha;
varying float vHeight;

void main() {
  vUv = uv;

  vec3 pos = position;

  float curl = sin(pos.x * 3.14159) * 0.25;
  pos.z += curl * (1.0 - uv.y);

  pos.z += sin(pos.y * 10.0 + instancePhase) * 0.015;

  float fallY = mod(instanceOffset.y - uTime * instanceSpeed * 0.15 + 6.0, 12.0) - 6.0;
  float swayX = sin(uTime * instanceSway * 0.4 + instancePhase) * 0.8;
  float swayZ = cos(uTime * instanceSway * 0.3 + instancePhase * 1.3) * 0.3;

  vec3 instancePos = vec3(
    instanceOffset.x * 8.0 - 4.0 + swayX,
    fallY,
    instanceOffset.z * 4.0 - 2.0 + swayZ
  );

  float tumbX = uTime * instanceSway * 0.7 + instancePhase;
  float tumbZ = uTime * instanceSway * 0.5 + instancePhase * 2.0;
  float cx = cos(tumbX), sx = sin(tumbX);
  float cz = cos(tumbZ), sz = sin(tumbZ);
  vec3 rotated = vec3(
    pos.x * cz - pos.y * sz,
    pos.x * sz + pos.y * cz,
    pos.z
  );
  rotated = vec3(
    rotated.x,
    rotated.y * cx - rotated.z * sx,
    rotated.y * sx + rotated.z * cx
  );

  vec3 finalPos = rotated + instancePos;

  vAlpha = 0.3 + instanceSway * 0.1;
  vHeight = uv.y;

  vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const petalFragmentShader = `
precision highp float;

varying vec2 vUv;
varying float vAlpha;
varying float vHeight;

void main() {
  vec3 color1 = vec3(0.714, 0.416, 0.541);
  vec3 color2 = vec3(0.831, 0.627, 0.706);
  vec3 color = mix(color1, color2, vUv.y * 0.6 + 0.2);

  float edgeFade = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
  float tipFade = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
  float alpha = vAlpha * edgeFade * tipFade;

  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
`;
