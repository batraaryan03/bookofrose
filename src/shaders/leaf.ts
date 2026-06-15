export const leafVertexShader = `
precision highp float;

attribute vec3 instanceOffset;
attribute float instanceSpeed;
attribute float instanceSway;
attribute float instancePhase;

uniform float uTime;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vUv = uv;

  vec3 pos = position;

  pos.z += sin(pos.x * 2.0) * 0.08;

  float veinRidge = exp(-abs(pos.x) * 12.0) * 0.04;
  pos.z += veinRidge;

  float fallY = mod(instanceOffset.y - uTime * instanceSpeed * 0.1 + 7.0, 14.0) - 7.0;
  float swayX = sin(uTime * instanceSway * 0.25 + instancePhase) * 1.2;
  float swayZ = cos(uTime * instanceSway * 0.2 + instancePhase * 1.5) * 0.4;

  vec3 instancePos = vec3(
    instanceOffset.x * 10.0 - 5.0 + swayX,
    fallY,
    instanceOffset.z * 4.0 - 2.0 + swayZ
  );

  float tumbX = uTime * instanceSway * 0.4 + instancePhase;
  float tumbZ = uTime * instanceSway * 0.6 + instancePhase * 1.7;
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

  vAlpha = 0.12 + instanceSway * 0.06;

  vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const leafFragmentShader = `
precision highp float;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vec3 color1 = vec3(0.545, 0.369, 0.486);
  vec3 color2 = vec3(0.714, 0.416, 0.541);
  vec3 color = mix(color1, color2, vUv.y * 0.5 + 0.25);

  float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
  float tipFade = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
  float alpha = vAlpha * edgeFade * tipFade;

  float veinLine = smoothstep(0.02, 0.0, abs(vUv.x - 0.5)) * 0.15;
  alpha += veinLine * tipFade * vAlpha;

  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
`;
