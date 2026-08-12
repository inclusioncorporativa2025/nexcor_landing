// Fork of "Protean clouds" by nimitz — https://shadertoy.com/view/3l23Rh

const shaderBody = `
#define rot(a)         mat2(cos( a + vec4(0.0, 11.0, 33.0, 0.0) ))
#define linstep(m,M,x) clamp((x - m) / (M - m), 0.0, 1.0)
#define disp(t)        (2.0 * vec2(sin((t) * 0.22), cos((t) * 0.175)))

float prm1;
vec2 bsMo;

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

            C.xyz *= den * (vec3(0.005, 0.045, 0.075) + 1.5 * dif * vec3(0.033, 0.07, 0.03));
        }

        float fogC = exp(t * 0.2 - 2.2);
        C += vec4(0.06, 0.11, 0.11, 0.1) * clamp(fogC - fogT, 0.0, 1.0);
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
    C = pow(C, vec3(0.55, 0.65, 0.6)) * vec3(1.0, 0.97, 0.9);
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
