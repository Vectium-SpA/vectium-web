/* eslint-disable */
// @ts-nocheck
// Una figura de metal que toma la forma de lo que la persona elige.
export const ESCENA = `
uniform vec3 uC[4],uRo,uTa;uniform vec2 uPos;uniform float uZ,uTi,uDia,uMor,uOnda;uniform int uA,uB;
#define S smoothstep
// isotipo oficial: triángulo con sus cuatro huecos, medido del SVG
float iso(vec3 p){vec2 q=vec2(abs(p.x),p.y);const vec2 n=vec2(.8222,.5692);
 float ext=max(dot(q-vec2(0.,1.),n),-1.-q.y);float h1=max(dot(q-vec2(0.,.595),n),.302-q.y);float h2=max(q.y-.034,dot(q-vec2(0.,-.574),vec2(.8222,-.5692)));
 vec2 w=q-vec2(.553,-.222);float h3=max(max(dot(w,n),-dot(w-vec2(0.,0.),vec2(.8222,-.5692))*1.-0.),0.);
 vec2 A=q-vec2(.553,-.222);float iz=dot(A,vec2(-.8222,.5692)),de=dot(A,vec2(.8222,.5692));float tri=max(max(iz,de),-.706-q.y);
 float ab=max(max(dot(q-vec2(.283,-1.),vec2(-.8222,.5692))*-1.,dot(q-vec2(.017,-1.),vec2(-.8222,-.5692))),q.y+.70);
 float d=max(max(max(ext,-h1),-h2),-tri);d=max(d,-max(max(-dot(q-vec2(.488,-.706),vec2(-.8222,.5692)),dot(q-vec2(.488,-.706),vec2(0.,1.))),-dot(q-vec2(.017,-1.),vec2(.8222,-.5692))*1.));
 vec2 e=vec2(d,abs(p.z)-.17);return length(max(e+.035,0.))+min(max(e.x+.035,e.y+.035),0.)-.035;}

float az(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+1.),f.x),f.y);}
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cil(vec3 p,float r,float h,float b){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h)+b;return length(max(d,0.))+min(max(d.x,d.y),0.)-b;}
float caj(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float r2d(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ext(float d,float z,float h,float r){vec2 e=vec2(d+r,abs(z)-h+r);return length(max(e,0.))+min(max(e.x,e.y),0.)-r;}
// 0 Vectium · 1 monedas · 2 campana de pedido · 3 caja · 4 factura · 5 pantalla · 6 mensaje · 7 barras
float fig(int i,vec3 p){float g=sin(uTi*.45)*.32;p.y-=.02*sin(uTi*.8);
 if(i==0){p.xz*=r2(g);return iso(p);}
 if(i==1){p.y+=.18;float y=clamp(floor(p.y/.235+.5),-3.,3.);vec3 q=p-vec3(.10*sin(y*2.3),y*.235,.07*cos(y*1.7));float d=cil(q,.60,.098,.035);d=max(d,-(abs(length(q.xz)-.45)-.025+S(.03,.09,.098-abs(q.y))*9.));return d;}
 if(i==2){vec3 q=p+vec3(0.,.36,0.);float d=max(length(q)-.80,-q.y);d=sm(d,length(p-vec3(0.,.53,0.))-.115,.10);float a=cil(p+vec3(0.,.43,0.),1.08,.045,.035);a=sm(a,cil(p+vec3(0.,.50,0.),.62,.05,.04),.08);return min(d-.012,a);}
 if(i==3){p.yz*=r2(-.22);p.xz*=r2(.72+g);p.y+=.12;float d=caj(p,vec3(.70,.62,.70),.045);d=max(d,-(max(abs(p.x)-.012,.58-p.y)));d=min(d,max(caj(p,vec3(.715,.635,.715),.045),abs(p.x)-.13));return d;}
 if(i==4){p.xz*=r2(-.42+g);p.yz*=r2(.12);p.z+=.10*sin(p.y*2.6+uTi*.9)+.04*sin(p.x*3.);float d=caj(p,vec3(.66,.93,.035),.03);float l=9.;for(int k=0;k<4;k++)l=min(l,r2d(p.xy-vec2(k==0?-.18:k==3?.20:0.,.52-float(k)*.32),vec2(k==0?.28:k==3?.26:.46,.045),.04));d=max(d,-max(l,abs(p.z)-.10+.055-.0)*1.);return min(d,ext(l,p.z,.052,.012))*.8;}
 if(i==5){p.xz*=r2(-.35+g);float d=ext(r2d(p.xy-vec2(0.,.10),vec2(1.02,.70),.10),p.z,.06,.03);d=max(d,-ext(r2d(p.xy-vec2(0.,.02),vec2(.92,.50),.05),p.z-.08,.045,.01));d=min(d,ext(r2d(p.xy-vec2(-.42,.10),vec2(.36,.26),.05),p.z-.05,.035,.012));for(int k=0;k<3;k++)d=min(d,ext(r2d(p.xy-vec2(.46,.26-float(k)*.17),vec2(.32,.042),.04),p.z-.05,.03,.01));for(int k=0;k<3;k++)d=min(d,length(vec3(p.xy-vec2(-.88+float(k)*.12,.665),p.z-.06))-.034);return min(d,min(caj(p-vec3(0.,-.72,0.),vec3(.12,.16,.045),.03),cil(p-vec3(0.,-.88,0.),.42,.03,.02)));}
 if(i==6){p.xz*=r2(-.30+g);vec2 q=p.xy-vec2(0.,.14);float d=r2d(q,vec2(.98,.62),.50);vec2 t=p.xy-vec2(-.52,-.62);t*=r2(.5);d=sm(d,max(abs(t.x)*.9+t.y*.42-.12,-t.y-.30),.12);float e=ext(d,p.z,.20,.11);for(int k=-1;k<2;k++)e=max(e,-(length(vec3(q-vec2(float(k)*.42,0.),p.z-.22))-.125));for(int k=-1;k<2;k++)e=min(e,length(vec3(q-vec2(float(k)*.42,.05*sin(uTi*3.-float(k)*.9)),p.z-.20))-.092);return e;}
 p.xz*=r2(-.45+g);float d=9.;for(int k=0;k<4;k++){float f=float(k),h=.26+.20*f+.05*sin(uTi*1.2+f*1.6);d=min(d,caj(p-vec3(-.72+f*.48,-.82+h,0.),vec3(.17,h,.17),.045));}return min(d,caj(p-vec3(0.,-.88,0.),vec3(1.02,.05,.32),.03));}
float map(vec3 p){if(uMor<.001)return fig(uA,p);if(uMor>.999)return fig(uB,p);return mix(fig(uA,p),fig(uB,p),uMor)+.15*4.*uMor*(1.-uMor)*(sin(p.x*4.+uTi*3.)*sin(p.y*3.8-uTi*2.4)*sin(p.z*4.3+uTi*2.));}
// cielo de estudio: horizonte encendido, un sol grande y bandas suaves de luz
vec3 cielo(vec3 d,float w){float y=d.y+.02;vec3 k=mix(uC[1]*mix(.80,1.,uDia),uC[0]*mix(1.15,1.,uDia),S(-.05,.50,y));k=mix(k,mix(uC[1],uC[2],.45),exp(-abs(y)*mix(7.,5.,w))*mix(.34,.6,uDia));vec3 s=normalize(vec3(.62,.16,-1.));float a=acos(clamp(dot(d,s),-1.,1.));k+=uC[3]*exp(-a*3.4)*mix(.42,.12,uDia);k=mix(k,mix(uC[2],uC[3],.18),S(.165+w*.25,.150-w*.1,a)*mix(.96,.5,w));
 float b=S(.08+w*.4,.0,abs(d.y-.55-.18*d.x))*S(1.,.2,abs(d.x-.1));k+=uC[2]*b*mix(.55,.5,uDia);k+=uC[2]*S(.07+w*.3,0.,abs(d.x+.72))*S(.95,.1,abs(d.y-.2))*.55;return k;}
vec3 nor(vec3 p){vec2 e=vec2(.0018,-.0018);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float marcha(vec3 o,vec3 d,float fin,int n){float b=dot(o,d),q=b*b-dot(o,o)+1.62*1.62;if(q<0.)return -1.;q=sqrt(q);float t=max(0.,-b-q);fin=min(fin,-b+q);for(int i=0;i<84;i++){if(i>=n)break;float h=map(o+d*t);if(h<.0014*(1.+t*.4))return t;t+=h*.88;if(t>fin)break;}return -1.;}
vec3 metal(vec3 p,vec3 d,vec3 n){vec3 r=reflect(d,n);float F=pow(1.-max(dot(n,-d),0.),4.);vec3 e=r.y<-.02?mix(cielo(vec3(r.x,-r.y,r.z),.25)*.42,uC[0],.35*(1.-uDia)):cielo(r,.06);e=mix(e,cielo(vec3(r.x,abs(r.y),r.z),.6),.22);vec3 ir=.5+.5*cos(6.283*(F*.9+n.y*.3+vec3(0.,.33,.62)));vec3 k=e*mix(vec3(.92,.95,1.),vec3(1.),F)*1.12+ir*uC[3]*.10*S(0.,.5,F);k+=uC[2]*pow(max(dot(r,normalize(vec3(-.4,.8,.5))),0.),30.)*.9;k=k*mix(1.85,1.,uDia)+(uC[1]*.30+uC[2]*.055)*(.45+.55*n.y)*(1.-uDia)+uC[2]*F*.30+uC[2]*pow(max(dot(n,normalize(vec3(-.75,.35,.55))),0.),3.)*.13;return k*(.62+.38*S(-1.2,-.3,p.y));}
void main(){vec2 u=((gl_FragCoord.xy*2.-uR)/uR.y-uPos)/uZ;vec3 f=normalize(uTa-uRo),x=normalize(cross(f,vec3(0,1,0))),y=cross(x,f),d=normalize(f*2.1+x*u.x+y*u.y);vec3 c;float ts=d.y<-.001?(-1.05-uRo.y)/d.y:80.;float t=marcha(uRo,d,min(ts,16.),84);
 if(t>0.){vec3 p=uRo+d*t;c=metal(p,d,nor(p));}
 else if(ts<70.){vec3 p=uRo+d*ts;float ab=exp(-ts*.13);vec2 ol=vec2(ru(p.xz*2.6+uTi*.3)-.5,ru(p.xz*2.6+vec2(7.,-uTi*.26))-.5)*.040+vec2(ru(p.xz*11.-uTi*.5)-.5,ru(p.xz*11.+vec2(uTi*.5,9.))-.5)*.014;float R=length(p.xz);ol+=p.xz/(R+.01)*(sin(R*11.-uTi*2.2)*exp(-R*.5)*.018+sin(R*9.-uOnda*16.)*exp(-pow((R-uOnda*7.)*1.1,2.))*.10*step(.001,uOnda)*(1.-uOnda));
  vec3 n=normalize(vec3(ol.x*ab,1.,ol.y*ab));vec3 r=reflect(d,n);r.y=abs(r.y);float t2=marcha(p+n*.01,r,9.,44);vec3 re=cielo(r,.05);if(t2>0.){vec3 q=p+r*t2;re=metal(q,r,nor(q));}float F=mix(.30,.97,pow(1.-max(dot(n,-d),0.),2.5));c=mix(uC[0]*mix(.55,1.,uDia),re,F)*mix(.94,1.,uDia);c=mix(c,mix(uC[1],uC[2],.25)*mix(1.,1.,uDia),1.-exp(-ts*.026));c=mix(c,cielo(d,0.),S(26.,68.,ts));}
 else c=cielo(d,0.);
 c*=1.-.32*S(.7,2.2,length((gl_FragCoord.xy*2.-uR)/uR.y*vec2(.7,1.)))*(1.-uDia);c=mix(c/(1.+max(c-.78,0.)*.8),min(c,1.),uDia);o=vec4(pow(max(c,0.),vec3(.94)),1);}`;
