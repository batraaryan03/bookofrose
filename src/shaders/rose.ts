import { GLSL_NOISE } from './noise';
import { GLSL_SDF } from './sdf';

export const roseVertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const roseFragmentShader = `
precision highp float;

${GLSL_NOISE}
${GLSL_SDF}

uniform float uTime;
uniform vec2 uResolution;
uniform float uBloom;

varying vec2 vUv;

const int MAX_STEPS = 80;
const float GOLDEN_ANGLE = 2.39996;

float petalSDF(vec3 p, float angle, float curlAmt, float sz) {
  vec3 rp = rotateY(angle) * p;

  float localR = length(vec2(rp.x, rp.z));
  float localA = atan(rp.z, rp.x);
  float nr = localR / sz;

  float widthProfile = sin(clamp(nr, 0.0, 1.0) * PI) * 0.5;
  float radialDist = abs(localA) - widthProfile;
  radialDist = radialDist * localR;

  float curlY = curlAmt * nr * nr;
  float curlWave = cos(nr * PI * 0.8) * 0.08 * nr;
  float heightDist = rp.y - curlY - curlWave;

  float tipDist = nr - 1.0;

  float d = sqrt(radialDist * radialDist + heightDist * heightDist) - 0.01;
  d = max(d, tipDist * 0.4);

  float edgeSoft = 0.02 + curlAmt * 0.02;
  d = d - edgeSoft;

  return d;
}

float roseSDF(vec3 p) {
  float time = uTime;

  float breathe = 1.0 + sin(time * 0.4) * 0.015;
  p *= breathe;

  float bud = sphereSDF(p - vec3(0.0, 0.2, 0.0), 0.14);
  bud = smin(bud, sphereSDF(p - vec3(0.0, 0.28, 0.0), 0.10), 0.06);

  float d = bud;

  const int N = 14;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float angle = fi * GOLDEN_ANGLE + fi * 0.12;
    float layer = fi / float(N);

    float sz = mix(0.45, 0.28, layer);
    float curl = mix(0.7, 0.15, layer) + sin(time * 0.25 + fi * 0.7) * 0.04;
    float tilt = mix(0.5, 0.1, layer);

    vec3 offset = vec3(0.0, mix(0.02, 0.15, layer), 0.0);
    vec3 pp = p - offset;
    pp = rotateX(tilt) * pp;

    float pd = petalSDF(pp, angle, curl, sz);
    d = smin(d, pd, 0.06 + layer * 0.03);
  }

  float stemDist = length(p.xz) - 0.025;
  stemDist = max(stemDist, abs(p.y + 0.4) - 0.6);
  d = smin(d, stemDist, 0.04);

  return d;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(EPSILON, 0.0);
  return normalize(vec3(
    roseSDF(p + e.xyy) - roseSDF(p - e.xyy),
    roseSDF(p + e.yxy) - roseSDF(p - e.yxy),
    roseSDF(p + e.yyx) - roseSDF(p - e.yyx)
  ));
}

float ao(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float h = 0.01 + 0.1 * float(i);
    float d = roseSDF(p + n * h);
    occ += (h - d) * sca;
    sca *= 0.95;
  }
  return clamp(1.0 - 2.5 * occ, 0.0, 1.0);
}

vec3 shade(vec3 p, vec3 rd, vec3 n) {
  vec3 lightPink = vec3(0.85, 0.45, 0.6);
  vec3 deepRose = vec3(0.65, 0.25, 0.4);
  vec3 palePink = vec3(0.92, 0.72, 0.78);

  float hf = smoothstep(-0.2, 0.5, p.y);
  vec3 baseColor = mix(deepRose, mix(lightPink, palePink, hf * 0.5), 0.7);

  float nVal = snoise(p * 10.0) * 0.5 + 0.5;
  baseColor = mix(baseColor, palePink, nVal * 0.1);

  vec3 lightDir1 = normalize(vec3(2.0, 3.0, 2.5));
  vec3 lightColor1 = vec3(1.0, 0.95, 0.92);
  float diff1 = max(dot(n, lightDir1), 0.0);

  vec3 lightDir2 = normalize(vec3(-2.0, 0.0, -1.5));
  vec3 lightColor2 = vec3(0.5, 0.35, 0.55);
  float diff2 = max(dot(n, lightDir2), 0.0);

  vec3 viewDir = -rd;
  vec3 halfDir = normalize(lightDir1 + viewDir);
  float spec = pow(max(dot(n, halfDir), 0.0), 24.0);

  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);

  float ambientOcclusion = ao(p, n);

  vec3 ambient = baseColor * 0.12 * ambientOcclusion;
  vec3 diffuse = baseColor * (diff1 * lightColor1 * 0.7 + diff2 * lightColor2 * 0.3);
  vec3 specular = vec3(1.0, 0.95, 0.95) * spec * 0.25;
  vec3 rim = palePink * fresnel * 0.35;

  vec3 sssDir = -lightDir1;
  float sssDist = 0.0;
  float sssIntensity = 0.0;
  for (int i = 0; i < 6; i++) {
    sssDist += 0.03;
    float sd = roseSDF(p + sssDir * sssDist);
    if (sd > 0.01) {
      sssIntensity = smoothstep(0.0, 0.2, sd) * exp(-sssDist * 6.0);
      break;
    }
  }
  vec3 subsurface = vec3(1.0, 0.5, 0.6) * sssIntensity * max(dot(n, lightDir1), 0.0) * 0.5;

  return ambient + diffuse + specular + rim + subsurface;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;

  vec3 ro = vec3(0.0, 0.1, 4.5);
  vec3 target = vec3(0.0, 0.08, 0.0);
  vec3 forward = normalize(target - ro);
  vec3 right = normalize(cross(forward, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, forward);
  vec3 rd = normalize(uv.x * right + uv.y * up + 2.0 * forward);

  float t = 0.0;
  bool hit = false;
  for (int i = 0; i < MAX_STEPS; i++) {
    vec3 p = ro + rd * t;
    float d = roseSDF(p);
    if (abs(d) < EPSILON) {
      hit = true;
      break;
    }
    t += d;
    if (t > MAX_DIST) break;
  }

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    color = shade(p, rd, n);

    float fog = 1.0 - exp(-t * 0.05);
    color = mix(color, vec3(0.02, 0.02, 0.025), fog);
  } else {
    float vignette = 1.0 - length(uv) * 0.5;
    color = vec3(0.02, 0.02, 0.025) * vignette;
  }

  color = pow(color, vec3(1.0 / 2.2));

  float alpha = uBloom;
  gl_FragColor = vec4(color * alpha, alpha);
}
`;
