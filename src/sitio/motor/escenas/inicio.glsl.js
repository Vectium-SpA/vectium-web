/* eslint-disable */
// @ts-nocheck
// El hangar: el logo de metal, los equipos con su pantalla y el agua. Todo por trazado de rayos.
export const COMUN = `
uniform vec3 uRo,uTa,uSc[6],uSr[6],uSu[6];uniform vec4 uSh[6],uSv[6];uniform float uSt[6];uniform int uSn;uniform vec2 uPos;uniform float uZ,uVer;uniform sampler2D uX1,uX2,uX4;
vec3 rayo(vec2 u){vec3 f=normalize(uTa-uRo),x=normalize(cross(f,vec3(0,1,0))),y=cross(x,f);u=(u-uPos)/uZ;return normalize(f*2.1+x*u.x+y*u.y);}
vec3 leer(float t,vec2 v,float l){if(t<1.5)return textureLod(uX1,v,l).rgb;if(t<2.5)return textureLod(uX2,v,l).rgb;return textureLod(uX4,v,l).rgb;}
vec3 leerN(float t,vec2 v){vec2 a=dFdx(v),b=dFdy(v);if(t<1.5)return textureGrad(uX1,v,a,b).rgb;if(t<2.5)return textureGrad(uX2,v,a,b).rgb;return textureGrad(uX4,v,a,b).rgb;}
float bor(vec4 h){return h.w>.2?.0:h.x<.45?.022:.034;}
float re2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
`;
export const EXTRA = `vec3 pantalla(vec2 f,vec3 c,float a){vec2 u=(vec2(f.x,uR.y-f.y)*2.-uR)/uR.y;vec3 d=rayo(u);float tm=1e5,al=0.;vec3 k=c;for(int i=0;i<uSn;i++){vec3 n=cross(uSr[i],uSu[i]);vec3 ce=uSc[i]+n*uSh[i].z-uRo;float dn=dot(d,n),t=dot(ce,n)/dn;vec3 q=d*t-ce;vec2 l=vec2(dot(q,uSr[i]),dot(q,uSu[i]));vec2 m=uSh[i].xy-bor(uSh[i]);vec2 v=l/m*.5+.5;vec2 w=mix(uSv[i].xy,uSv[i].zw,vec2(v.x,1.-v.y));vec3 x=leerN(uSt[i],w);float e=re2(l,m,max(uSh[i].w-bor(uSh[i]),.012)),fw=fwidth(e);if(uSt[i]>.5&&dn<0.&&t>0.&&t<tm&&e<fw){tm=t;k=x*uVer*1.12;al=smoothstep(fw*.5,-fw*.5,e);}}return mix(c,k,al*smoothstep(.25,.75,1.-a));}`;
export const ESCENA = `
uniform vec3 uC[4];uniform float uTi,uDia,uLuz,uNeo,uIso,uMor,uOnda,uTit;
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
float seg(vec3 p,vec3 a,vec3 b){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float neon(vec3 p){if(uIso<.5)return 9.;p.x=abs(p.x);const vec3 A=vec3(.375,.004,.0),B=vec3(0.,-.535,.0);return min(seg(p,vec3(0.,.004,.0),A),seg(p,A,B));}
int gS;
float losas(vec3 p){float d=9.;gS=-1;for(int i=0;i<uSn;i++){vec3 q=p-uSc[i];vec3 n=cross(uSr[i],uSu[i]);vec3 l=vec3(dot(q,uSr[i]),dot(q,uSu[i]),dot(q,n));vec4 h=uSh[i];vec2 e=vec2(re2(l.xy,h.xy,h.w),abs(l.z)-h.z);float k=length(max(e+.008,0.))+min(max(e.x+.008,e.y+.008),0.)-.008;if(k<d){d=k;gS=i;}}return d;}
float map(vec3 p){float w=0.;if(uMor>.001&&uMor<.999)w=.13*4.*uMor*(1.-uMor)*(sin(p.x*4.3+uTi*2.)*sin(p.y*4.-uTi*1.6)*sin(p.z*4.6+uTi*1.3));if(uIso>.5&&uMor<.001)return iso(p);if(uMor>.999)return losas(p);return mix(iso(p),losas(p),uMor)+w;}
float barras(vec3 o,vec3 d,float w){if(d.y<.015)return 0.;float t=(2.95-o.y)/d.y;vec2 q=o.xz+d.xz*t;float x=abs(mod(q.x+1.5,3.)-1.5),z=abs(mod(q.y,3.)-1.5);return S(.07+w,.05-w*.3,x)*S(1.22+w,1.16-w,z)*exp(-t*.085)/(1.+w*5.);}
vec3 sala(vec3 o,vec3 d,float w){vec3 k=mix(uC[1],uC[0],S(-.02,.55,abs(d.y)))*mix(.85,1.,uDia);k+=uC[1]*.42*exp(-abs(d.y)*8.)*(1.-uDia);if(d.y>.015){float t=(2.95-o.y)/d.y;vec2 q=o.xz+d.xz*t;float v=S(.10,.04,abs(mod(q.y+1.5,3.)-1.5))*.5;k+=uC[1]*v*exp(-t*.13)*mix(.7,-.18,uDia);}return k*mix(.16,1.,uLuz)+uC[2]*barras(o,d,w)*uLuz*mix(2.5,1.1,uDia);}
float marcha(vec3 o,vec3 d,float fin,int n,out float gl){float t=0.;gl=0.;for(int i=0;i<84;i++){if(i>=n)break;vec3 p=o+d*t;float h=map(p),m=neon(p);float s=clamp(h*.86,.006,1.2);gl+=min(s,.6)*(.0135/(m*m+.0014)+.034/(m*m+.08))*.40;if(h<.0012*(1.+t*.5))return t;t+=min(s,max(m*.6,.05));if(t>fin)break;}return -1.;}
// brillo de las pantallas sobre lo que las rodea: el color medio del video
vec3 bano(vec3 p,vec3 n){vec3 k=vec3(0);if(uVer<.01)return k;for(int i=0;i<uSn;i++){if(uSt[i]<.5)continue;vec3 z=cross(uSr[i],uSu[i]);vec3 v=uSc[i]+z*.1-p;float d2=dot(v,v);float f=max(0.,dot(z,-normalize(v))*.75+.25)*max(0.,dot(n,normalize(v))*.8+.2);k+=leer(uSt[i],mix(uSv[i].xy,uSv[i].zw,vec2(.5,.5)),7.5)*f*uSh[i].x*uSh[i].y/(d2*.55+.35);}return k*uVer;}
vec3 metal(vec3 p,vec3 d,vec3 n,bool cep2){vec3 r=reflect(d,n);float cep=cep2?ru(vec2(p.y*160.,p.x*3.+p.z*3.))*.5+ru(vec2(p.y*70.,p.x*2.))*.5:.5;r=normalize(r+vec3(0.,(cep-.5)*.05,0.));
 float F=pow(1.-max(dot(n,-d),0.),4.);vec3 e=sala(p,r,.34)*.62+sala(p,r,.05)*.55;if(r.y<0.)e=mix(e,uC[0]*.55+uC[1]*.12,.45*(1.-uDia));
 vec3 L=normalize(vec3(-.4,.85,.55));vec3 k=e*mix(1.75,1.,uDia)*mix(vec3(.90,.93,.97),vec3(1.),F)+uC[2]*(.055+.20*pow(max(dot(n,L),0.),1.5)+.10*abs(n.z))*uLuz*(1.-uDia*.3)+uC[2]*pow(max(dot(r,L),0.),14.)*.42*uLuz;k*=mix(1.05,.50+.10*cep,uDia);k=mix(k,k*vec3(.86,.93,1.04),uDia);
 float m=neon(p);k+=uC[3]*uNeo*(.018/(m*m+.018))*(.30+.70*max(0.,-n.z*sign(p.z)+.4));k*=S(-1.25,-.55,p.y)*.35+.65;return k+bano(p,n)*.16;}
vec3 nor(vec3 p){vec2 e=vec2(.0016,-.0016);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
// color del punto tocado; si es pantalla, v devuelve 1
vec3 cosa(vec3 p,vec3 d,float lod,out float v){v=0.;vec3 n=nor(p);map(p);int s=gS;if(uMor<.999||s<0)return metal(p,d,n,true);
 vec3 q=p-uSc[s],z=cross(uSr[s],uSu[s]);vec3 l=vec3(dot(q,uSr[s]),dot(q,uSu[s]),dot(q,z));vec4 h=uSh[s];
 if(l.z>h.z-.006&&uSt[s]>.5){float b=bor(h);vec2 m=h.xy-b;float e=re2(l.xy,m,max(h.w-b,.012));if(e<0.){v=1.;vec2 w=l.xy/m*.5+.5;vec3 k=leer(uSt[s],mix(uSv[s].xy,uSv[s].zw,vec2(w.x,1.-w.y)),lod)*uVer*1.15;return k+sala(p,reflect(d,n),.05)*.045;}return vec3(.012,.014,.018)+sala(p,reflect(d,n),.1)*.08;}
 vec3 k=metal(p,d,n,false);if(uSt[s]<-1.5&&l.z>h.z-.006){vec2 g=l.xy;vec2 c=g-vec2(0.,h.y*.22);if(re2(c,vec2(h.x*.86,h.y*.50),.02)<0.){vec2 u=(c/vec2(h.x*.86,h.y*.50)*.5+.5)*vec2(14.,6.);vec2 f=abs(fract(u)-.5);float te=S(.45,.40,max(f.x,f.y));if(u.y<1.&&u.x>4.&&u.x<9.)te=S(.45,.40,f.y);k=mix(k*.32,vec3(.018,.021,.028)+uC[2]*.02,te)+bano(p,n)*.05;}else{float t=re2(g+vec2(0.,h.y*.62),vec2(h.x*.36,h.y*.27),.03);k*=1.-.22*S(.012,.0,abs(t));}}return k;}
void main(){vec2 u=(gl_FragCoord.xy*2.-uR)/uR.y;vec3 d=rayo(u);
 float ts=d.y<-.001?(-1.03-uRo.y)/d.y:60.,g;float t=marcha(uRo,d,min(ts,26.),84,g);vec3 c;float gg=g,al=1.,nie;
 if(t>0.){float v;c=cosa(uRo+d*t,d,1.2,v);al=1.-v;if(v<.5)c=mix(c,uC[1]*mix(.42,1.,uDia)*mix(.3,1.,uLuz),1.-exp(-max(t-6.,0.)*.11));}
 else if(ts<60.){vec3 p=uRo+d*ts;float hu=ru(p.xz*1.3)*.6+ru(p.xz*3.7)*.4,mo=S(.30,.55,hu);float ab=exp(-ts*.16);
  vec2 ol=vec2(ru(p.xz*5.+uTi*.35)-.5,ru(p.xz*5.+vec2(7.,-uTi*.3))-.5)*.022+vec2(ru(p.xz*17.-uTi*.6)-.5,ru(p.xz*17.+vec2(uTi*.55,9.))-.5)*.008;float R=length(p.xz),an=sin(R*13.-uTi*5.)*exp(-R*.55)*uOnda;ol+=p.xz/(R+.01)*an*.045;
  vec3 n=normalize(vec3(ol.x*ab,1.,ol.y*ab));vec3 r=reflect(d,n);float g2,v2,t2=marcha(p+n*.01,r,10.,46,g2);vec3 re=t2>0.?cosa(p+r*t2,r,3.4+t2*.5,v2):sala(p,r,.10);re+=uC[3]*g2*uNeo*mix(1.3,.35,uDia);
  float F=mix(.13,.94,pow(1.-max(dot(n,-d),0.),3.))*mix(.62,1.,mo)*mix(1.,.6,uDia);vec3 ba=mix(uC[0]*1.2+uC[1]*.10*hu,mix(uC[0],uC[1],.55)*(.92+.08*hu),uDia)*mix(.25,1.,uLuz);c=mix(ba,re,clamp(F+.16,0.,1.));
  float so=1.;if(uSn==0)so=S(0.,.75,length(vec2(max(abs(p.x)-.85,0.),max(abs(p.z)-.1,0.))));c*=mix(mix(.35,.62,uDia),1.,so);if(uIso>.5){float m=length(vec2(max(abs(p.x)-.4,0.),p.z));c+=uC[3]*uNeo*.10/(m*m*2.+.45)*mix(1.,.28,uDia);}c+=bano(p,vec3(0,1,0))*mix(.10,.05,uDia);c=mix(c,uC[1]*mix(.42,1.,uDia)*mix(.3,1.,uLuz),1.-exp(-ts*mix(.030,.09,uDia)));}
 else c=sala(uRo,d,0.);
 if(al>.5){c+=uC[3]*gg*uNeo*(1.-uDia)+vec3(1.)*uNeo*S(1.3,3.4,gg)*.9*(1.-uDia);c=mix(c,uC[3]*1.05,clamp(gg*.62,0.,.92)*uDia*uNeo);}
 c*=1.-.35*S(.7,2.1,length(u*vec2(.7,1.)))*(1.-uDia)*al;c*=1.-uTit*al*(1.-uDia)*.80*S(-.15,.45,u.y);c=mix(c/(1.+max(c-.8,0.)*.75),min(c,1.),uDia);if(al>.5)c=pow(max(c,0.),vec3(.90));o=vec4(c,al);}`;
