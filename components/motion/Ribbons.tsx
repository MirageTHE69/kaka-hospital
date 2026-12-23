"use client";

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/** Twisting silk ribbons: the "movement" motif. Drawn back to front with fold shading. */
const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;
vec3 pal(float i){
  if(i<.5)return vec3(.05,.78,.80);
  if(i<1.5)return vec3(1.,.42,.36);
  if(i<2.5)return vec3(.42,.27,.93);
  if(i<3.5)return vec3(1.,.70,.13);
  return vec3(.04,.40,.96);
}
void main(){
  vec2 u=gl_FragCoord.xy/r;float wide=step(1.,r.x/r.y);
  vec3 c=mix(vec3(1.),vec3(.86,.94,1.),smoothstep(0.,1.,u.y*.6+u.x*.5));
  for(float i=0.;i<5.;i++){
    float x=u.x*(1.5+.12*i),s=t*(.16+.025*i);
    float y=mix(.17,.46,wide)+(i-2.)*mix(.035,.055,wide)
      +mix(.4,1.,wide)*(.19*sin(x*1.7+s+i*.55)+.07*sin(x*3.9-s*1.3+i*1.4))
      +(u.x-.6)*.42*wide+(m.y-.5)*.05*(i-2.)*.5;
    float tw=sin(x*2.6-s*1.5+i*1.15+(m.x-.5)*.8);
    float w=(.022+.095*abs(tw))*mix(.6,1.,wide);
    float d=(u.y-y)/w;
    float e=2.2/(r.y*w);
    float a=1.-smoothstep(1.-e,1.+e,abs(d));
    float fold=.5+.5*d*clamp(tw*3.5,-1.,1.);
    vec3 k=pal(i);
    vec3 q=mix(k*.68,mix(k,vec3(1.),.45),smoothstep(0.,1.,fold));
    q+=.22*pow(max(0.,1.-abs(fold-.72)*3.2),3.);
    float shade=1.-smoothstep(1.,1.9,abs(d));
    float vis=mix(1.,smoothstep(.34,.66,u.x),wide);
    c*=1.-.10*shade*vis;
    c=mix(c,q,a*.95*vis);
  }
  gl_FragColor=vec4(c,1.);
}`;

export function Ribbons({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!cv || !gl) return; // the CSS gradient behind the canvas stays visible
    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(pr, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "r");
    const uT = gl.getUniformLocation(pr, "t");
    const uM = gl.getUniformLocation(pr, "m");

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let raf = 0;
    let visible = true;
    let time = 8;
    let last = 0;

    const draw = () => {
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, time);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (visible && !mq.matches) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else draw();
    };
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.max(1, Math.round(cv.clientWidth * d));
      cv.height = Math.max(1, Math.round(cv.clientHeight * d));
      gl.viewport(0, 0, cv.width, cv.height);
      draw();
    };
    const move = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      sync();
    });
    io.observe(cv);
    window.addEventListener("pointermove", move, { passive: true });
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
