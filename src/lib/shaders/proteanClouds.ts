// Fork of "Protean clouds" by nimitz — https://shadertoy.com/view/3l23Rh

const shaderBody = `
#define rot(a)         mat2(cos( a + vec4(0.0, 11.0, 33.0, 0.0) ))
#define linstep(m,M,x) clamp((x - m) / (M - m), 0.0, 1.0)
#define disp(t)        (2.0 * vec2(sin((t) * 0.22), cos((t) * 0.175)))

float prm1;
vec2 bsMo;

float hash1(vec3 p)
{
    return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

vec3 hash3(vec3 p)
{
    return vec3(
        hash1(p),
        hash1(p + 17.3),
        hash1(p + 31.7)
    );
}

float worleyEdge(vec3 p)
{
    vec3 cell = floor(p);
    vec3 f = fract(p);
    float md = 8.0;
    float md2 = 8.0;

    for (int k = 0; k <= 1; k++) {
        for (int j = 0; j <= 1; j++) {
            for (int i = 0; i <= 1; i++) {
                vec3 g = vec3(float(i), float(j), float(k));
                vec3 r = g + hash3(cell + g) - f;
                float d = dot(r, r);

                if (d < md) {
                    md2 = md;
                    md = d;
                } else if (d < md2) {
                    md2 = d;
                }
            }
        }
    }

    return md2 - md;
}

vec3 neuralSparks(vec3 pos, float den, float t)
{
    if (den < 0.14) return vec3(0.0);

    vec3 p = pos * 1.62 + vec3(0.0, t * 0.05, 0.0);
    vec3 cell = floor(p);

    if (hash1(cell) < 0.58) return vec3(0.0);

    float edge = worleyEdge(p);
    float nodeDist = length(fract(p) - hash3(cell));

    float link = smoothstep(0.03, 0.0, edge - 0.002);
    float node = exp(-nodeDist * nodeDist * 32.0);
    float nodeHalo = exp(-nodeDist * nodeDist * 12.0);

    float cellSeed = hash1(cell);
    float pulse = 0.5 + 0.5 * sin(t * (2.2 + cellSeed * 2.8) + cellSeed * 6.283);
    float burst = step(0.93, hash1(cell + floor(t * 0.28)));

    float signalPhase = fract(t * (0.22 + cellSeed * 0.32) + hash1(cell + 4.7));
    float signal = exp(-pow(edge * 17.0 - signalPhase * 0.72, 2.0) * 22.0);

    float intensity =
        link * (0.12 + signal * 0.95 + pulse * 0.12) +
        node * pulse * (0.22 + burst * 0.85) +
        nodeHalo * pulse * 0.08;

    vec3 teal = vec3(0.05, 0.74, 0.68);
    vec3 purple = vec3(0.51, 0.28, 0.84);
    vec3 pink = vec3(0.90, 0.13, 0.74);

    vec3 col = mix(teal, purple, smoothstep(0.0, 0.65, intensity));
    col = mix(col, pink, signal * 0.5 + burst * 0.28);

    float mask = den * den * smoothstep(0.12, 0.42, den);
    return col * intensity * mask * 0.34;
}

vec2 map(vec3 p)
{
    vec2 q = p.xy - disp(p.z);
    p.xy *= rot(sin(p.z + iTime) * (0.1 + prm1 * 0.05) + iTime * 0.09);

    float d = 0.0;
    float z = 1.0;
    float trk = z;
    float dspAmp = 0.1 + prm1 * 0.2;

    p *= 0.61;

    for (int i = 0; i < 5; i++) {
        p += dspAmp * sin(trk * (p.zxy * 0.75 + iTime * 0.8));
        d -= z * abs(dot(cos(p), sin(p.yzx)));
        p *= 1.93 * mat3(
            0.33338,  0.56034, -0.71817,
           -0.87887,  0.32651, -0.15323,
            0.15162,  0.69596,  0.61339
        );
        z *= 0.57;
        trk *= 1.4;
    }

    d = abs(d + prm1 * 3.0) + prm1 * 0.3 - 2.5 + bsMo.y;
    return vec2(d + 0.25, 0.0) + dot(q, q) * vec2(0.2, 1.0);
}

vec4 render(vec3 ro, vec3 rd, float time)
{
    vec4 rez = vec4(0.0);
    float t = 1.5;
    float fogT = 0.0;

    for (int i = 0; i < 88; i++) {
        if (rez.a >= 0.99) break;

        vec3 pos = ro + t * rd;
        vec2 mpv = map(pos);
        float den = clamp(mpv.x - 0.3, 0.0, 1.0) * 1.12;
        float dn = clamp(mpv.x + 2.0, 0.0, 3.0);
        vec4 C = vec4(0.0);

        if (mpv.x > 0.6) {
            C = vec4(
                sin(vec3(5.0, 0.4, 0.2) + mpv.y * 0.1 + sin(pos.z * 0.4) * 0.5 + 1.8) * 0.5 + 0.5,
                0.08
            );
            C *= den * den * den;
            C.rgb *= linstep(4.0, -2.5, mpv.x) * 2.3;

            float dif = clamp((den - map(pos + 0.5).x) / 5.0, 0.001, 1.0);

            C.xyz *= den * (vec3(0.02, 0.10, 0.16) + 1.5 * dif * vec3(0.04, 0.22, 0.28));
        }

        if (den > 0.14 && mpv.x > 0.52) {
            vec3 neural = neuralSparks(pos, den, time * 0.34);
            C.rgb += neural * (1.0 - rez.a);
            C.a = max(C.a, clamp(length(neural) * 0.72, 0.0, 0.12));
        }

        float fogC = exp(t * 0.2 - 2.2);
        C += vec4(0.03, 0.05, 0.12, 0.1) * clamp(fogC - fogT, 0.0, 1.0);
        fogT = fogC;

        rez += C * (1.0 - rez.a);
        t += clamp(0.5 - dn * dn * 0.05, 0.09, 0.3);
    }

    return rez;
}

float getsat(vec3 c)
{
    float mx = max(max(c.x, c.y), c.z);
    if (mx < 0.0001) return 0.0;
    return 1.0 - min(min(c.x, c.y), c.z) / mx;
}

vec3 iLerp(vec3 a, vec3 b, float x)
{
    vec3 ic = mix(a, b, x);
    float lgt = dot(vec3(1.0), ic);
    float sd = abs(getsat(ic) - mix(getsat(a), getsat(b), x));
    vec3 dir = normalize(ic * 3.0 - lgt);
    ic += 1.5 * dir * sd * lgt * dot(dir, normalize(ic + 0.0001));
    return ic;
}

void mainImage(out vec4 O, in vec2 u)
{
    vec2 R = iResolution.xy;
    vec2 q = u / R;
    vec2 p = (u - 0.5 * R) / R.y;

    bsMo = (iMouse.xy - 0.5 * R) / R.y;
    prm1 = smoothstep(-0.4, 0.4, sin(iTime * 0.3));

    float time = iTime * 3.0;
    float tgtDst = 3.5;
    float dspAmp = 0.85;

    vec3 P = vec3(sin(iTime) * 0.5, 0.0, time);
    P.xy += disp(P.z) * dspAmp;

    vec3 target = normalize(
        P - vec3(disp(time + tgtDst) * dspAmp, time + tgtDst)
    );
    vec3 rightdir = normalize(cross(target, vec3(0.0, 1.0, 0.0)));
    vec3 updir = normalize(cross(rightdir, target));
    vec3 rightdir2 = cross(updir, target);
    vec3 D = normalize(p.x * rightdir2 + p.y * updir - target);

    D.xy *= rot(bsMo.x - disp(time + 3.5).x * 0.2);
    P.x -= bsMo.x * 2.0;

    vec3 C = render(P, D, time).rgb;

    C = iLerp(C, C.bgr, min(prm1, 0.95));

    vec3 brandCool = vec3(0.10, 0.24, 0.83);
    vec3 brandMid  = vec3(0.51, 0.28, 0.84);
    vec3 brandWarm = vec3(0.90, 0.13, 0.74);
    vec3 brandTint = mix(mix(brandCool, brandMid, prm1), brandWarm, prm1 * 0.65);

    C = pow(C, vec3(0.52, 0.60, 0.72)) * mix(vec3(0.85, 0.88, 1.05), brandTint, 0.42);
    C = mix(C, C * brandTint * 1.15, 0.18 * prm1);
    C *= pow(16.0 * q.x * q.y * (1.0 - q.x) * (1.0 - q.y), 0.12) * 0.7 + 0.3;

    O = vec4(C, 1.0);
}
`;

export const proteanCloudsFragmentShaderWebGL2 = `#version 300 es
precision highp float;

uniform vec3 iResolution;
uniform float iTime;
uniform vec4 iMouse;

out vec4 fragColor;

${shaderBody}

void main() {
    mainImage(fragColor, gl_FragCoord.xy);
}
`;

export const proteanCloudsFragmentShaderWebGL1 = `
precision highp float;

uniform vec3 iResolution;
uniform float iTime;
uniform vec4 iMouse;

${shaderBody}

void main() {
    vec4 color;
    mainImage(color, gl_FragCoord.xy);
    gl_FragColor = color;
}
`;

export const proteanCloudsVertexShaderWebGL2 = `#version 300 es
in vec2 aPosition;

void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const proteanCloudsVertexShaderWebGL1 = `
attribute vec2 aPosition;

void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;
