precision highp float;
varying vec2 uv;
uniform float time,aspect,intensity,palette,density;
uniform sampler2D noiseTex, atlas;

vec3 noise3(vec2 p) {
    return texture2D(noiseTex,(p+.5)/256.).rgb;
}

vec3 heat(float h) {
    h = clamp(h,0.,2.);
    vec3 c = vec3(1.75*h*h,.53*pow(h,3.),.097*pow(h,5.));
    if(palette>.5) c=vec3(1.67*h*h,.29*pow(h,3.),.054*pow(h,4.));
    if(palette>1.5) c=mix(vec3(.07,.36,1.1)*h*h,c,smoothstep(.45,1.48,h));
    return c;
}

void main() {
    vec2 p = vec2((uv.x-.5)*aspect,uv.y);
    float t = time;
    vec3 col = vec3(.004,.0018,.001);
    float line = .264+.135*noise3(p*8.).r;
    if(p.y<.478) {
        vec4 coal = texture2D(atlas,vec2(uv.x,uv.y*2.));
        float pulse = .94+.33*sin(t*(1.42+coal.g)+coal.g*14.);
        col += coal.b*(vec3(.023,.016,.014)*coal.a+heat(coal.r*1.35*pulse)*2.);
    }
    float rise = p.y-line;
    float height = .43+.10*density;
    for(int k=0;k<2;k++) {
        float layer = float(k);
        vec2 pos = vec2(p.x*8.+layer*17.,p.y*3.9-t*(1.54+layer*.48));
        vec3 curl = noise3(pos+vec2(.35*t,0.));
        pos.x += (curl.r-.5)*1.25 + .51*sin(p.y*12.-t*2.8+layer+curl.g*1.9);
        vec3 wisp = noise3(2.1*pos+curl.gb*1.5);
        vec3 fine = noise3(4.2*pos+wisp.rg*2.7);
        float fringe = noise3(9.*pos+fine.xy*1.6).g;
        float y = (p.y-.28)/height+.19*layer;
        float field = .42*curl.b+.32*wisp.r+.19*fine.b+.07*fringe-y*.56-.215;
        float flame = smoothstep(-.024,.051,field)*smoothstep(-.09,.08,rise+.025*layer);
        float energy = .45+2.4*max(0.,field)+.22*exp(-abs(field)*42.);
        col += heat(energy)*flame*(1.-.21*layer);
    }
    float lane = floor(p.x*11.);
    vec3 h = noise3(vec2(lane,42.));
    float age = fract(t*(.17+h.x*.17)+h.y);
    vec2 delta = vec2((fract(p.x*11.)-.5)/11.-sin(age*8.+h.y*20.)*.029,
                      (p.y-.28-age*.75)*.27);
    col += vec3(3.,1.4,.42)*exp(-dot(delta,delta)*180000.)*sin(age*3.14159);
    col += vec3(.23,.04,.007)*exp(-abs(rise)*6.);
    col *= .52+.48*smoothstep(0.,.22,p.y);
    gl_FragColor = vec4(pow(1.-exp(-col*intensity),vec3(.81)),1.);
}
