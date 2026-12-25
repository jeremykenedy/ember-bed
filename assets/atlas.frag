precision highp float;
varying vec2 uv;
uniform float time,aspect,intensity,palette,density;
uniform sampler2D noiseTex;

vec3 noise3(vec2 p) {
    vec2 f = fract(p);
    return texture2D(noiseTex,(floor(p)+f*f*(3.-2.*f)+.5)/256.).rgb;
}

vec3 heat(float h) {
    h = clamp(h,0.,2.);
    vec3 c = vec3(1.75*h*h,.53*pow(h,3.),.097*pow(h,5.));
    if(palette>.5) c=vec3(1.67*h*h,.29*pow(h,3.),.054*pow(h,4.));
    if(palette>1.5) c=mix(vec3(.07,.36,1.1)*h*h,c,smoothstep(.45,1.48,h));
    return c;
}

void main() {
    vec2 p = vec2((uv.x-.5)*1.777778,uv.y*.5);
    float grain = noise3(vec2(p.x*420.,p.y*245.)).b;
    vec3 broad = noise3(p*8.);
    float line = .24+.14*broad.r+.058*noise3(p*42.).g;
    float bed = 1.-smoothstep(line-.04,line+.015,p.y+.019*grain);
    {
        vec2 q = p*vec2(8.,18.) + noise3(p*27.).rg*.48 + noise3(p*102.).gb*.14;
        vec2 id = floor(q), f = fract(q), win = vec2(0.);
        float a = 9., b = 9.;
        for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
            vec2 g = vec2(float(i),float(j));
            vec2 r = g+.15+.7*noise3(id+g).rg-f;
            float z = dot(r,r);
            if(z<a) { b=a; a=z; win=id+g; }
            else b=min(b,z);
        }
        float edge = sqrt(b)-sqrt(a);
        float value = .64*exp(-edge*11.)+grain*.26+.4*broad.r;
        gl_FragColor = vec4(value*.7,noise3(win*19.).r,bed,grain);
    }
}
