import{s as cr,u as x,d as u,a as V,h as oi,f as Se,p as ci,i as p,J as Wt,K as qt,b as q,e as D,v as le,c as w,k as j,j as b,q as we,r as P,t as N,g as Z,l as Ir,m as di,o as ui,n as mi}from"../chunks/scheduler.BWtsWM2N.js";import{S as fr,i as dr,d as C,t as $,a as h,c as ge,m as T,b as E,e as R,g as $e}from"../chunks/index.CNoBcPJm.js";import{t as kt,D as or,e as pi,s as _i,Q as Ke,p as vi,b as je,a as Hr,r as Fr,C as hi}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BZM5yIkc.js";import{C as gi,a as $i}from"../chunks/CellMap.BxV9Jt2a.js";import{g as wi,D as xt,a as at}from"../chunks/Dropdown.Cs6wJHjF.js";import{D as bi}from"../chunks/DotPlot.zcrgJ2ZO.js";import{w as yi}from"../chunks/entry.A4mufpR3.js";import{A as qi,Q as Xe}from"../chunks/QueryViewer.DLzsR8kl.js";import{h as z,p as ki}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ci}from"../chunks/stores.B3R6wMJc.js";import{S as Ti}from"../chunks/Slider.BfxzKBzw.js";import{B as lr}from"../chunks/BigValue.UslTZH1r.js";import{S as Ei,R as Ri}from"../chunks/ReferenceLine.CMj-UvMe.js";const{document:Jt}=wi;function Lr(s){return Jt.title=s[0],{c:x,l:x,m:x,d:x}}function Di(s){let t,r=s[0]&&Lr(s);return{c(){r&&r.c(),t=Se()},l(e){const a=oi("svelte-1unrx3j",Jt.head);r&&r.l(a),t=Se(),a.forEach(u)},m(e,a){r&&r.m(Jt.head,null),V(Jt.head,t)},p(e,[a]){e[0]?r||(r=Lr(e),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null)},i:x,o:x,d(e){r&&r.d(e),u(t)}}}function ji(s,t,r){let{title:e}=t;return ci(()=>e&&(document.title=e)),s.$$set=a=>{"title"in a&&r(0,e=a.title)},[e]}class Si extends fr{constructor(t){super(),dr(this,t,ji,Di,cr,{title:0})}}function Mr(s,t,r){const e=s.slice();return e[6]=t[r],e[8]=r,e}function Vr(s,t,r){const e=s.slice();return e[6]=t[r],e[8]=r,e}function Pr(s){let t,r,e,a,n,l,c,v,m,_,y,o,f,g;function O(k,L){return k[4].votes===k[3].votes?Hi:Ii}let ne=O(s),B=ne(s),F=kt([s[0],s[1]]),H=[];for(let k=0;k<2;k+=1)H[k]=Nr(Vr(s,F,k));let Q=kt([s[0],s[1]]),A=[];for(let k=0;k<2;k+=1)A[k]=Ar(Mr(s,Q,k));return{c(){t=j("div"),r=j("p"),B.c(),e=b(),a=j("div");for(let k=0;k<2;k+=1)H[k].c();n=b(),l=j("div"),c=j("div"),v=b(),m=j("div"),_=b(),y=j("div"),f=b(),g=j("div");for(let k=0;k<2;k+=1)A[k].c();this.h()},l(k){t=D(k,"DIV",{class:!0});var L=le(t);r=D(L,"P",{class:!0});var S=le(r);B.l(S),S.forEach(u),e=w(L),a=D(L,"DIV",{class:!0});var U=le(a);for(let oe=0;oe<2;oe+=1)H[oe].l(U);U.forEach(u),n=w(L),l=D(L,"DIV",{class:!0,role:!0,"aria-label":!0});var ae=le(l);c=D(ae,"DIV",{class:!0,style:!0}),le(c).forEach(u),v=w(ae),m=D(ae,"DIV",{class:!0,style:!0}),le(m).forEach(u),_=w(ae),y=D(ae,"DIV",{class:!0}),le(y).forEach(u),ae.forEach(u),f=w(L),g=D(L,"DIV",{class:!0});var be=le(g);for(let oe=0;oe<2;oe+=1)A[oe].l(be);be.forEach(u),L.forEach(u),this.h()},h(){q(r,"class","font-semibold mb-2"),q(a,"class","flex justify-between items-end"),q(c,"class","rounded-l"),qt(c,"width",s[5](s[0])+"%"),qt(c,"background",s[0].colour),q(m,"class","rounded-r"),qt(m,"width",s[5](s[1])+"%"),qt(m,"background",s[1].colour),q(y,"class","absolute left-1/2 -top-1 -bottom-1 w-px bg-base-content"),q(l,"class","relative flex h-3 my-1 gap-0.5"),q(l,"role","img"),q(l,"aria-label",o=s[0].candidate+" "+s[5](s[0]).toFixed(1)+"%, "+s[1].candidate+" "+s[5](s[1]).toFixed(1)+"%"),q(g,"class","flex justify-between"),q(t,"class","my-4")},m(k,L){p(k,t,L),V(t,r),B.m(r,null),V(t,e),V(t,a);for(let S=0;S<2;S+=1)H[S]&&H[S].m(a,null);V(t,n),V(t,l),V(l,c),V(l,v),V(l,m),V(l,_),V(l,y),V(t,f),V(t,g);for(let S=0;S<2;S+=1)A[S]&&A[S].m(g,null)},p(k,L){if(ne===(ne=O(k))&&B?B.p(k,L):(B.d(1),B=ne(k),B&&(B.c(),B.m(r,null))),L&35){F=kt([k[0],k[1]]);let S;for(S=0;S<2;S+=1){const U=Vr(k,F,S);H[S]?H[S].p(U,L):(H[S]=Nr(U),H[S].c(),H[S].m(a,null))}for(;S<2;S+=1)H[S].d(1)}if(L&1&&qt(c,"width",k[5](k[0])+"%"),L&1&&qt(c,"background",k[0].colour),L&2&&qt(m,"width",k[5](k[1])+"%"),L&2&&qt(m,"background",k[1].colour),L&3&&o!==(o=k[0].candidate+" "+k[5](k[0]).toFixed(1)+"%, "+k[1].candidate+" "+k[5](k[1]).toFixed(1)+"%")&&q(l,"aria-label",o),L&3){Q=kt([k[0],k[1]]);let S;for(S=0;S<2;S+=1){const U=Mr(k,Q,S);A[S]?A[S].p(U,L):(A[S]=Ar(U),A[S].c(),A[S].m(g,null))}for(;S<2;S+=1)A[S].d(1)}},d(k){k&&u(t),B.d(),Wt(H,k),Wt(A,k)}}}function Ii(s){let t=s[4].candidate+"",r,e,a=s[4].party+"",n,l,c=(s[4].votes-s[3].votes).toLocaleString()+"",v,m;return{c(){r=N(t),e=N(" ("),n=N(a),l=N(") leads by "),v=N(c),m=N(" votes.")},l(_){r=P(_,t),e=P(_," ("),n=P(_,a),l=P(_,") leads by "),v=P(_,c),m=P(_," votes.")},m(_,y){p(_,r,y),p(_,e,y),p(_,n,y),p(_,l,y),p(_,v,y),p(_,m,y)},p(_,y){y&16&&t!==(t=_[4].candidate+"")&&we(r,t),y&16&&a!==(a=_[4].party+"")&&we(n,a),y&24&&c!==(c=(_[4].votes-_[3].votes).toLocaleString()+"")&&we(v,c)},d(_){_&&(u(r),u(e),u(n),u(l),u(v),u(m))}}}function Hi(s){let t,r=s[4].votes.toLocaleString()+"",e,a;return{c(){t=N("Tied on "),e=N(r),a=N(" votes each.")},l(n){t=P(n,"Tied on "),e=P(n,r),a=P(n," votes each.")},m(n,l){p(n,t,l),p(n,e,l),p(n,a,l)},p(n,l){l&16&&r!==(r=n[4].votes.toLocaleString()+"")&&we(e,r)},d(n){n&&(u(t),u(e),u(a))}}}function Nr(s){let t,r,e=s[5](s[6]).toFixed(1)+"",a,n,l,c,v=s[6].votes.toLocaleString()+"",m,_;return{c(){t=j("div"),r=j("div"),a=N(e),n=N("%"),l=b(),c=j("div"),m=N(v),_=b(),this.h()},l(y){t=D(y,"DIV",{class:!0});var o=le(t);r=D(o,"DIV",{class:!0});var f=le(r);a=P(f,e),n=P(f,"%"),f.forEach(u),l=w(o),c=D(o,"DIV",{class:!0});var g=le(c);m=P(g,v),g.forEach(u),_=w(o),o.forEach(u),this.h()},h(){q(r,"class","text-xl font-semibold"),q(c,"class","text-base-content-muted"),q(t,"class",s[8]?"text-right":"")},m(y,o){p(y,t,o),V(t,r),V(r,a),V(r,n),V(t,l),V(t,c),V(c,m),V(t,_)},p(y,o){o&3&&e!==(e=y[5](y[6]).toFixed(1)+"")&&we(a,e),o&3&&v!==(v=y[6].votes.toLocaleString()+"")&&we(m,v)},d(y){y&&u(t)}}}function Ar(s){let t,r,e=s[6].candidate+"",a,n,l,c=s[6].party+"",v,m;return{c(){t=j("div"),r=j("div"),a=N(e),n=b(),l=j("div"),v=N(c),m=b(),this.h()},l(_){t=D(_,"DIV",{class:!0});var y=le(t);r=D(y,"DIV",{class:!0});var o=le(r);a=P(o,e),o.forEach(u),n=w(y),l=D(y,"DIV",{class:!0});var f=le(l);v=P(f,c),f.forEach(u),m=w(y),y.forEach(u),this.h()},h(){q(r,"class","font-semibold"),q(l,"class","text-base-content-muted"),q(t,"class",s[8]?"text-right":"")},m(_,y){p(_,t,y),V(t,r),V(r,a),V(t,n),V(t,l),V(l,v),V(t,m)},p(_,y){y&3&&e!==(e=_[6].candidate+"")&&we(a,e),y&3&&c!==(c=_[6].party+"")&&we(v,c)},d(_){_&&u(t)}}}function Fi(s){let t,r=s[2]&&Pr(s);return{c(){r&&r.c(),t=Se()},l(e){r&&r.l(e),t=Se()},m(e,a){r&&r.m(e,a),p(e,t,a)},p(e,[a]){e[2]?r?r.p(e,a):(r=Pr(e),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null)},i:x,o:x,d(e){e&&u(t),r&&r.d(e)}}}function Li(s,t,r){let e,a,n,{a:l}=t,{b:c}=t;const v=m=>100*m.votes/m.tcp_votes;return s.$$set=m=>{"a"in m&&r(0,l=m.a),"b"in m&&r(1,c=m.b)},s.$$.update=()=>{s.$$.dirty&3&&r(2,e=(l==null?void 0:l.votes)!=null&&(c==null?void 0:c.votes)!=null),s.$$.dirty&7&&r(4,[a,n]=e&&l.votes<c.votes?[c,l]:[l,c],a,(r(3,n),r(2,e),r(0,l),r(1,c)))},[l,c,e,n,a,v]}class Mi extends fr{constructor(t){super(),dr(this,t,Li,Fi,cr,{a:0,b:1})}}function xr(s,t,r){const e=s.slice();return e[79]=t[r],e}function Or(s,t,r){const e=s.slice();return e[79]=t[r],e}function Vi(s){var a;let t,r=(M.title??((a=M.og)==null?void 0:a.title))+"",e;return{c(){t=j("h1"),e=N(r),this.h()},l(n){t=D(n,"H1",{class:!0});var l=le(t);e=P(l,r),l.forEach(u),this.h()},h(){q(t,"class","title")},m(n,l){p(n,t,l),V(t,e)},p:x,d(n){n&&u(t)}}}function Pi(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:x,p:x,d:x}}function Ni(s){var l;let t,r,e,a,n;return document.title=t=M.title??((l=M.og)==null?void 0:l.title),{c(){r=b(),e=j("meta"),a=b(),n=j("meta"),this.h()},l(c){r=w(c),e=D(c,"META",{property:!0,content:!0}),a=w(c),n=D(c,"META",{name:!0,content:!0}),this.h()},h(){var c,v;q(e,"property","og:title"),q(e,"content",((c=M.og)==null?void 0:c.title)??M.title),q(n,"name","twitter:title"),q(n,"content",((v=M.og)==null?void 0:v.title)??M.title)},m(c,v){p(c,r,v),p(c,e,v),p(c,a,v),p(c,n,v)},p(c,v){var m;v&0&&t!==(t=M.title??((m=M.og)==null?void 0:m.title))&&(document.title=t)},d(c){c&&(u(r),u(e),u(a),u(n))}}}function Ai(s){var n,l;let t,r,e=(M.description||((n=M.og)==null?void 0:n.description))&&xi(),a=((l=M.og)==null?void 0:l.image)&&Oi();return{c(){e&&e.c(),t=b(),a&&a.c(),r=Se()},l(c){e&&e.l(c),t=w(c),a&&a.l(c),r=Se()},m(c,v){e&&e.m(c,v),p(c,t,v),a&&a.m(c,v),p(c,r,v)},p(c,v){var m,_;(M.description||(m=M.og)!=null&&m.description)&&e.p(c,v),(_=M.og)!=null&&_.image&&a.p(c,v)},d(c){c&&(u(t),u(r)),e&&e.d(c),a&&a.d(c)}}}function xi(s){let t,r,e,a,n;return{c(){t=j("meta"),r=b(),e=j("meta"),a=b(),n=j("meta"),this.h()},l(l){t=D(l,"META",{name:!0,content:!0}),r=w(l),e=D(l,"META",{property:!0,content:!0}),a=w(l),n=D(l,"META",{name:!0,content:!0}),this.h()},h(){var l,c,v;q(t,"name","description"),q(t,"content",M.description??((l=M.og)==null?void 0:l.description)),q(e,"property","og:description"),q(e,"content",((c=M.og)==null?void 0:c.description)??M.description),q(n,"name","twitter:description"),q(n,"content",((v=M.og)==null?void 0:v.description)??M.description)},m(l,c){p(l,t,c),p(l,r,c),p(l,e,c),p(l,a,c),p(l,n,c)},p:x,d(l){l&&(u(t),u(r),u(e),u(a),u(n))}}}function Oi(s){let t,r,e;return{c(){t=j("meta"),r=b(),e=j("meta"),this.h()},l(a){t=D(a,"META",{property:!0,content:!0}),r=w(a),e=D(a,"META",{name:!0,content:!0}),this.h()},h(){var a,n;q(t,"property","og:image"),q(t,"content",Hr((a=M.og)==null?void 0:a.image)),q(e,"name","twitter:image"),q(e,"content",Hr((n=M.og)==null?void 0:n.image))},m(a,n){p(a,t,n),p(a,r,n),p(a,e,n)},p:x,d(a){a&&(u(t),u(r),u(e))}}}function Br(s){let t,r;return t=new Xe({props:{queryID:"freshness",queryResult:s[1]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&2&&(n.queryResult=e[1]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Ur(s){var g,O,ne,B;let t,r,e=s[12]((g=s[1][0])==null?void 0:g.results_updated)+"",a,n,l=((O=s[1][0])==null?void 0:O.districts)+"",c,v,m=s[12]((ne=s[1][0])==null?void 0:ne.oldest_district_update)+"",_,y,o,f=((B=s[1][0])==null?void 0:B.tcp_districts)&&zr(s);return{c(){t=j("b"),r=N("VEC results as at "),a=N(e),n=N(", the latest update across "),c=N(l),v=N(" districts' first preferences (oldest "),_=N(m),y=N(")"),f&&f.c(),o=N(".")},l(F){t=D(F,"B",{});var H=le(t);r=P(H,"VEC results as at "),a=P(H,e),H.forEach(u),n=P(F,", the latest update across "),c=P(F,l),v=P(F," districts' first preferences (oldest "),_=P(F,m),y=P(F,")"),f&&f.l(F),o=P(F,".")},m(F,H){p(F,t,H),V(t,r),V(t,a),p(F,n,H),p(F,c,H),p(F,v,H),p(F,_,H),p(F,y,H),f&&f.m(F,H),p(F,o,H)},p(F,H){var Q,A,k,L;H[0]&2&&e!==(e=F[12]((Q=F[1][0])==null?void 0:Q.results_updated)+"")&&we(a,e),H[0]&2&&l!==(l=((A=F[1][0])==null?void 0:A.districts)+"")&&we(c,l),H[0]&2&&m!==(m=F[12]((k=F[1][0])==null?void 0:k.oldest_district_update)+"")&&we(_,m),(L=F[1][0])!=null&&L.tcp_districts?f?f.p(F,H):(f=zr(F),f.c(),f.m(o.parentNode,o)):f&&(f.d(1),f=null)},d(F){F&&(u(t),u(n),u(c),u(v),u(_),u(y),u(o)),f&&f.d(F)}}}function zr(s){let t,r=s[1][0].tcp_districts+"",e,a,n=s[12](s[1][0].oldest_tcp_update)+"",l,c;return{c(){t=N(", and "),e=N(r),a=N(" districts' 2CP counts (oldest "),l=N(n),c=N(")")},l(v){t=P(v,", and "),e=P(v,r),a=P(v," districts' 2CP counts (oldest "),l=P(v,n),c=P(v,")")},m(v,m){p(v,t,m),p(v,e,m),p(v,a,m),p(v,l,m),p(v,c,m)},p(v,m){m[0]&2&&r!==(r=v[1][0].tcp_districts+"")&&we(e,r),m[0]&2&&n!==(n=v[12](v[1][0].oldest_tcp_update)+"")&&we(l,n)},d(v){v&&(u(t),u(e),u(a),u(l),u(c))}}}function Qr(s){let t,r=s[1][0].declared+"",e,a;return{c(){t=N("Declared: "),e=N(r),a=N(" districts, whose pages show no update time.")},l(n){t=P(n,"Declared: "),e=P(n,r),a=P(n," districts, whose pages show no update time.")},m(n,l){p(n,t,l),p(n,e,l),p(n,a,l)},p(n,l){l[0]&2&&r!==(r=n[1][0].declared+"")&&we(e,r)},d(n){n&&(u(t),u(e),u(a))}}}function Bi(s){var y,o;let t,r,e=s[12]((y=s[1][0])==null?void 0:y.checked)+"",a,n,l,c="CC BY 4.0",v,m=(!s[1][0]||s[1][0].results_updated)&&Ur(s),_=((o=s[1][0])==null?void 0:o.declared)&&Qr(s);return{c(){m&&m.c(),t=b(),_&&_.c(),r=N(" Last checked "),a=N(e),n=N("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),l=j("a"),l.textContent=c,v=N("."),this.h()},l(f){m&&m.l(f),t=w(f),_&&_.l(f),r=P(f," Last checked "),a=P(f,e),n=P(f,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),l=D(f,"A",{href:!0,"data-svelte-h":!0}),Z(l)!=="svelte-1p77iu5"&&(l.textContent=c),v=P(f,"."),this.h()},h(){q(l,"href","https://www.vec.vic.gov.au/Legal")},m(f,g){m&&m.m(f,g),p(f,t,g),_&&_.m(f,g),p(f,r,g),p(f,a,g),p(f,n,g),p(f,l,g),p(f,v,g)},p(f,g){var O,ne;!f[1][0]||f[1][0].results_updated?m?m.p(f,g):(m=Ur(f),m.c(),m.m(t.parentNode,t)):m&&(m.d(1),m=null),(O=f[1][0])!=null&&O.declared?_?_.p(f,g):(_=Qr(f),_.c(),_.m(r.parentNode,r)):_&&(_.d(1),_=null),g[0]&2&&e!==(e=f[12]((ne=f[1][0])==null?void 0:ne.checked)+"")&&we(a,e)},d(f){f&&(u(t),u(r),u(a),u(n),u(l),u(v)),m&&m.d(f),_&&_.d(f)}}}function Zr(s){let t,r;return t=new Xe({props:{queryID:"info",queryResult:s[2]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&4&&(n.queryResult=e[2]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Gr(s){let t,r='<strong class="markdown">Declared.</strong> The VEC has declared this district&#39;s result.';return{c(){t=j("p"),t.innerHTML=r,this.h()},l(e){t=D(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1y2qlpn"&&(t.innerHTML=r),this.h()},h(){q(t,"class","markdown")},m(e,a){p(e,t,a)},d(e){e&&u(t)}}}function Kr(s){let t,r;return t=new Xe({props:{queryID:"tcp",queryResult:s[3]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&8&&(n.queryResult=e[3]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Xr(s){let t,r;return t=new Xe({props:{queryID:"tcp_total",queryResult:s[4]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&16&&(n.queryResult=e[4]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Ui(s){let t,r="No 2CP results for this district: the VEC hasn't published its 2CP count.";return{c(){t=j("p"),t.textContent=r,this.h()},l(e){t=D(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1jlptdv"&&(t.textContent=r),this.h()},h(){q(t,"class","markdown")},m(e,a){p(e,t,a)},p:x,i:x,o:x,d(e){e&&u(t)}}}function zi(s){let t,r="The VEC has published a 2CP count for this district, but no 2CP votes are counted yet.";return{c(){t=j("p"),t.textContent=r,this.h()},l(e){t=D(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-xjg065"&&(t.textContent=r),this.h()},h(){q(t,"class","markdown")},m(e,a){p(e,t,a)},p:x,i:x,o:x,d(e){e&&u(t)}}}function Qi(s){let t,r;return t=new Mi({props:{a:s[4][0],b:s[4][1]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&16&&(n.a=e[4][0]),a[0]&16&&(n.b=e[4][1]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Yr(s){let t,r;return t=new Xe({props:{queryID:"candidates",queryResult:s[5]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&32&&(n.queryResult=e[5]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Zi(s){let t,r,e,a,n,l,c,v,m,_,y,o;return t=new je({props:{id:"candidate"}}),e=new je({props:{id:"party"}}),n=new je({props:{id:"votes",fmt:"num0"}}),c=new je({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),m=new je({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),y=new je({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){R(t.$$.fragment),r=b(),R(e.$$.fragment),a=b(),R(n.$$.fragment),l=b(),R(c.$$.fragment),v=b(),R(m.$$.fragment),_=b(),R(y.$$.fragment)},l(f){E(t.$$.fragment,f),r=w(f),E(e.$$.fragment,f),a=w(f),E(n.$$.fragment,f),l=w(f),E(c.$$.fragment,f),v=w(f),E(m.$$.fragment,f),_=w(f),E(y.$$.fragment,f)},m(f,g){T(t,f,g),p(f,r,g),T(e,f,g),p(f,a,g),T(n,f,g),p(f,l,g),T(c,f,g),p(f,v,g),T(m,f,g),p(f,_,g),T(y,f,g),o=!0},p:x,i(f){o||(h(t.$$.fragment,f),h(e.$$.fragment,f),h(n.$$.fragment,f),h(c.$$.fragment,f),h(m.$$.fragment,f),h(y.$$.fragment,f),o=!0)},o(f){$(t.$$.fragment,f),$(e.$$.fragment,f),$(n.$$.fragment,f),$(c.$$.fragment,f),$(m.$$.fragment,f),$(y.$$.fragment,f),o=!1},d(f){f&&(u(r),u(a),u(l),u(v),u(_)),C(t,f),C(e,f),C(n,f),C(c,f),C(m,f),C(y,f)}}}function Jr(s){let t,r;return t=new Xe({props:{queryID:"election_day",queryResult:s[6]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&64&&(n.queryResult=e[6]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Gi(s){let t,r,e,a;return t=new at({props:{value:"centre",valueLabel:"Centre areas"}}),e=new at({props:{value:"point",valueLabel:"Centre points"}}),{c(){R(t.$$.fragment),r=b(),R(e.$$.fragment)},l(n){E(t.$$.fragment,n),r=w(n),E(e.$$.fragment,n)},m(n,l){T(t,n,l),p(n,r,l),T(e,n,l),a=!0},p:x,i(n){a||(h(t.$$.fragment,n),h(e.$$.fragment,n),a=!0)},o(n){$(t.$$.fragment,n),$(e.$$.fragment,n),a=!1},d(n){n&&u(r),C(t,n),C(e,n)}}}function Ki(s){let t,r,e,a,n,l;return t=new at({props:{value:"%",valueLabel:"Leading candidate"}}),e=new at({props:{value:"+",valueLabel:"Biggest gain"}}),n=new at({props:{value:"-",valueLabel:"Biggest loss"}}),{c(){R(t.$$.fragment),r=b(),R(e.$$.fragment),a=b(),R(n.$$.fragment)},l(c){E(t.$$.fragment,c),r=w(c),E(e.$$.fragment,c),a=w(c),E(n.$$.fragment,c)},m(c,v){T(t,c,v),p(c,r,v),T(e,c,v),p(c,a,v),T(n,c,v),l=!0},p:x,i(c){l||(h(t.$$.fragment,c),h(e.$$.fragment,c),h(n.$$.fragment,c),l=!0)},o(c){$(t.$$.fragment,c),$(e.$$.fragment,c),$(n.$$.fragment,c),l=!1},d(c){c&&(u(r),u(a)),C(t,c),C(e,c),C(n,c)}}}function Wr(s){let t,r;return t=new $i({props:{data:s[6],tcpData:s[3],level:s[0].map_level.value,district:s[2][0].district,party:s[0].map_party.value,swing:s[0].swing,maxOpacity:s[0].max_opacity,height:480}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&64&&(n.data=e[6]),a[0]&8&&(n.tcpData=e[3]),a[0]&1&&(n.level=e[0].map_level.value),a[0]&4&&(n.district=e[2][0].district),a[0]&1&&(n.party=e[0].map_party.value),a[0]&1&&(n.swing=e[0].swing),a[0]&1&&(n.maxOpacity=e[0].max_opacity),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function ei(s){let t,r;return t=new Xe({props:{queryID:"centres",queryResult:s[7]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&128&&(n.queryResult=e[7]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Xi(s){let t,r;return t=new at({props:{value:"%",valueLabel:"Any (A–Z)"}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p:x,i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Yi(s){let t,r,e,a;return t=new at({props:{value:"share",valueLabel:"Share (%)"}}),e=new at({props:{value:"votes",valueLabel:"Votes"}}),{c(){R(t.$$.fragment),r=b(),R(e.$$.fragment)},l(n){E(t.$$.fragment,n),r=w(n),E(e.$$.fragment,n)},m(n,l){T(t,n,l),p(n,r,l),T(e,n,l),a=!0},p:x,i(n){a||(h(t.$$.fragment,n),h(e.$$.fragment,n),a=!0)},o(n){$(t.$$.fragment,n),$(e.$$.fragment,n),a=!1},d(n){n&&u(r),C(t,n),C(e,n)}}}function ti(s){let t,r;return t=new Xe({props:{queryID:"against",queryResult:s[8]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&256&&(n.queryResult=e[8]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Ji(s){let t,r;return t=new at({props:{value:"own",valueLabel:"Own 2022 share"}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p:x,i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function ri(s){let t,r;return t=new Xe({props:{queryID:"swing_points",queryResult:s[9]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&512&&(n.queryResult=e[9]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function Wi(s){let t,r;return t=new Ri({props:{y:"0"}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p:x,i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function ii(s){let t,r;return t=new Xe({props:{queryID:"venues",queryResult:s[10]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&1024&&(n.queryResult=e[10]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function si(s){let t,r;return t=new je({props:{id:s[79].candidate,title:s[79].candidate,contentType:"html",align:"right"}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&32&&(n.id=e[79].candidate),a[0]&32&&(n.title=e[79].candidate),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function es(s){let t,r,e,a,n,l,c,v;t=new je({props:{id:"venue"}}),e=new je({props:{id:"section",title:"Vote type"}}),n=new je({props:{id:"formal",title:"Formal votes",fmt:"num0"}});let m=kt(s[5]),_=[];for(let o=0;o<m.length;o+=1)_[o]=si(Or(s,m,o));const y=o=>$(_[o],1,1,()=>{_[o]=null});return{c(){R(t.$$.fragment),r=b(),R(e.$$.fragment),a=b(),R(n.$$.fragment),l=b();for(let o=0;o<_.length;o+=1)_[o].c();c=Se()},l(o){E(t.$$.fragment,o),r=w(o),E(e.$$.fragment,o),a=w(o),E(n.$$.fragment,o),l=w(o);for(let f=0;f<_.length;f+=1)_[f].l(o);c=Se()},m(o,f){T(t,o,f),p(o,r,f),T(e,o,f),p(o,a,f),T(n,o,f),p(o,l,f);for(let g=0;g<_.length;g+=1)_[g]&&_[g].m(o,f);p(o,c,f),v=!0},p(o,f){if(f[0]&32){m=kt(o[5]);let g;for(g=0;g<m.length;g+=1){const O=Or(o,m,g);_[g]?(_[g].p(O,f),h(_[g],1)):(_[g]=si(O),_[g].c(),h(_[g],1),_[g].m(c.parentNode,c))}for($e(),g=m.length;g<_.length;g+=1)y(g);ge()}},i(o){if(!v){h(t.$$.fragment,o),h(e.$$.fragment,o),h(n.$$.fragment,o);for(let f=0;f<m.length;f+=1)h(_[f]);v=!0}},o(o){$(t.$$.fragment,o),$(e.$$.fragment,o),$(n.$$.fragment,o),_=_.filter(Boolean);for(let f=0;f<_.length;f+=1)$(_[f]);v=!1},d(o){o&&(u(r),u(a),u(l),u(c)),C(t,o),C(e,o),C(n,o),Wt(_,o)}}}function ts(s){let t,r="No 2CP votes counted for this district yet.";return{c(){t=j("p"),t.textContent=r,this.h()},l(e){t=D(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1l6acf0"&&(t.textContent=r),this.h()},h(){q(t,"class","markdown")},m(e,a){p(e,t,a)},p:x,i:x,o:x,d(e){e&&u(t)}}}function rs(s){let t,r="Every voting centre and vote type with 2CP votes counted, with each of the two candidates' share of 2CP votes.",e,a,n,l,c=s[11]&&ni(s);return n=new or({props:{data:s[11],search:"true",rows:"20",wrapTitles:"true",$$slots:{default:[is]},$$scope:{ctx:s}}}),{c(){t=j("p"),t.textContent=r,e=b(),c&&c.c(),a=b(),R(n.$$.fragment),this.h()},l(v){t=D(v,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1axb7bo"&&(t.textContent=r),e=w(v),c&&c.l(v),a=w(v),E(n.$$.fragment,v),this.h()},h(){q(t,"class","markdown")},m(v,m){p(v,t,m),p(v,e,m),c&&c.m(v,m),p(v,a,m),T(n,v,m),l=!0},p(v,m){v[11]?c?(c.p(v,m),m[0]&2048&&h(c,1)):(c=ni(v),c.c(),h(c,1),c.m(a.parentNode,a)):c&&($e(),$(c,1,1,()=>{c=null}),ge());const _={};m[0]&2048&&(_.data=v[11]),m[0]&16|m[2]&4194304&&(_.$$scope={dirty:m,ctx:v}),n.$set(_)},i(v){l||(h(c),h(n.$$.fragment,v),l=!0)},o(v){$(c),$(n.$$.fragment,v),l=!1},d(v){v&&(u(t),u(e),u(a)),c&&c.d(v),C(n,v)}}}function ni(s){let t,r;return t=new Xe({props:{queryID:"tcp_venues",queryResult:s[11]}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&2048&&(n.queryResult=e[11]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function ai(s){let t,r;return t=new je({props:{id:s[79].candidate,title:s[79].candidate,contentType:"html",align:"right"}}),{c(){R(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,a){T(t,e,a),r=!0},p(e,a){const n={};a[0]&16&&(n.id=e[79].candidate),a[0]&16&&(n.title=e[79].candidate),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){C(t,e)}}}function is(s){let t,r,e,a,n,l,c,v;t=new je({props:{id:"venue"}}),e=new je({props:{id:"section",title:"Vote type"}}),n=new je({props:{id:"tcp_votes",title:"2CP votes",fmt:"num0"}});let m=kt(s[4]),_=[];for(let o=0;o<m.length;o+=1)_[o]=ai(xr(s,m,o));const y=o=>$(_[o],1,1,()=>{_[o]=null});return{c(){R(t.$$.fragment),r=b(),R(e.$$.fragment),a=b(),R(n.$$.fragment),l=b();for(let o=0;o<_.length;o+=1)_[o].c();c=Se()},l(o){E(t.$$.fragment,o),r=w(o),E(e.$$.fragment,o),a=w(o),E(n.$$.fragment,o),l=w(o);for(let f=0;f<_.length;f+=1)_[f].l(o);c=Se()},m(o,f){T(t,o,f),p(o,r,f),T(e,o,f),p(o,a,f),T(n,o,f),p(o,l,f);for(let g=0;g<_.length;g+=1)_[g]&&_[g].m(o,f);p(o,c,f),v=!0},p(o,f){if(f[0]&16){m=kt(o[4]);let g;for(g=0;g<m.length;g+=1){const O=xr(o,m,g);_[g]?(_[g].p(O,f),h(_[g],1)):(_[g]=ai(O),_[g].c(),h(_[g],1),_[g].m(c.parentNode,c))}for($e(),g=m.length;g<_.length;g+=1)y(g);ge()}},i(o){if(!v){h(t.$$.fragment,o),h(e.$$.fragment,o),h(n.$$.fragment,o);for(let f=0;f<m.length;f+=1)h(_[f]);v=!0}},o(o){$(t.$$.fragment,o),$(e.$$.fragment,o),$(n.$$.fragment,o),_=_.filter(Boolean);for(let f=0;f<_.length;f+=1)$(_[f]);v=!1},d(o){o&&(u(r),u(a),u(l),u(c)),C(t,o),C(e,o),C(n,o),Wt(_,o)}}}function ss(s){var wr,br,yr,qr;let t,r,e,a,n,l,c,v,m,_,y,o=((wr=s[2][0])==null?void 0:wr.district)+"",f,g,O,ne,B,F='Legislative Assembly results for one district: the two-candidate-preferred count, then first preferences. See <a href="/vic-election-2026/districts/" class="markdown">every district</a>.',H,Q,A,k,L,S,U,ae,be,oe,Ie,Et='<a href="#two-candidate-preferred">Two-candidate preferred</a>',Me,de,lt="The two-candidate-preferred (2CP) count sorts every formal ballot to whichever of two candidates it numbers higher. The VEC picks the two it expects to finish first and second. It's an early indication, not the result: the result comes from the full distribution of preferences, and the VEC notes the two can differ slightly. Shares are of the two candidates' votes; miss-sorts, which the VEC reports separately, are left out, as in the VEC's own shares. Districts where the VEC hasn't published a 2CP count have no 2CP results here.",ot,ue,me,ke,ce,ct='<a href="#first-preferences">First preferences</a>',ft,Ve,Rt='Share is of formal votes; swing is the change in share, in percentage points, since 2022 (parties by registered name, independents by name). See <a href="/vic-election-2026/statewide/first-preferences/" class="markdown">first preferences</a> for how the totals and swings are worked out.',Pe,Ce,Te,dt,He,Dt='<a href="#map">Map</a>',Ne,pe,ut='Each election-day voting centre&#39;s catchment: the part of the district closer to it than to any other centre (see the <a href="/vic-election-2026/statewide/map/" class="markdown">maps</a>), or, with &quot;Show&quot; set to centre points, each centre as a dot at its location, its area in proportion to its formal votes. Shaded by the leading candidate&#39;s party, or the chosen party&#39;s share or, with &quot;Swing&quot;, its change in share since 2022; &quot;Biggest gain&quot; and &quot;Biggest loss&quot; shade by the party whose share rose or fell most.',mt,Ye,fe,_e,Qe,Ee,Ct,Ze,Tt,ye,Ae,xe,Fe,jt='<a href="#competition">Competition</a>',pt,ve,Je='Every candidate&#39;s share or vote count at each election-day voting centre with at least 200 formal votes, alphabetically, or best first for the party chosen under &quot;Best for&quot; (see <a href="/vic-election-2026/statewide/competition/" class="markdown">competition</a>).',We,et,Oe,_t,he,Be,Re,vt,Le,St='<a href="#swing">Swing</a>',It,I,Ot='Each point is a candidate&#39;s swing since 2022, in percentage points of formal votes, at one election-day voting centre, against their party&#39;s 2022 share or another party&#39;s 2026 share (see the <a href="/vic-election-2026/statewide/swing/" class="markdown">swings</a> for how to read it). Only candidates with a 2022 comparison are shown, at centres with at least 200 formal votes in both years.',Bt,Ht,ht,Ut,Ft,gt,zt,tt,ur='<a href="#voting-centres">Voting centres</a>',Qt,rt,mr='<a href="#first-preferences-1">First preferences</a>',Zt,$t,pr="Every voting centre and vote type with formal votes counted, with each candidate's share, candidates in order of district votes.",Gt,Lt,wt,Kt,it,_r='<a href="#two-candidate-preferred-1">Two-candidate preferred</a>',Xt,Ue,ze,Mt,Vt,st=typeof M<"u"&&(M.title||((br=M.og)==null?void 0:br.title))&&M.hide_title!==!0&&Vi();function fi(i,d){var De;return typeof M<"u"&&(M.title||(De=M.og)!=null&&De.title)?Ni:Pi}let Pt=fi()(s),nt=typeof M=="object"&&Ai(),G=s[1]&&Br(s);c=new qi({props:{status:"info",$$slots:{default:[Bi]},$$scope:{ctx:s}}});let K=s[2]&&Zr(s);O=new Si({props:{title:(yr=s[2][0])==null?void 0:yr.district}});let qe=((qr=s[2][0])==null?void 0:qr.declared)&&Gr();A=new lr({props:{data:s[2],value:"formal",title:"Formal votes counted",fmt:"num0"}}),L=new lr({props:{data:s[2],value:"informal_rate",title:"Informal",fmt:"pct1"}}),U=new lr({props:{data:s[2],value:"reporting",title:"Counts reporting",fmt:"pct1"}});let X=s[3]&&Kr(s),Y=s[4]&&Xr(s);const vr=[Qi,zi,Ui],bt=[];function hr(i,d){var De;return((De=i[4][0])==null?void 0:De.tcp_votes)>0?0:i[4].length?1:2}ue=hr(s),me=bt[ue]=vr[ue](s);let J=s[5]&&Yr(s);Te=new or({props:{data:s[5],rows:"50",$$slots:{default:[Zi]},$$scope:{ctx:s}}});let W=s[6]&&Jr(s);_e=new xt({props:{name:"map_level",title:"Show",defaultValue:"centre",$$slots:{default:[Gi]},$$scope:{ctx:s}}}),Ee=new xt({props:{name:"map_party",data:s[5],value:"party",title:"Party",defaultValue:"%",$$slots:{default:[Ki]},$$scope:{ctx:s}}}),Ze=new gi({props:{name:"swing",title:"Swing"}}),ye=new Ti({props:{name:"max_opacity",title:"Opacity",min:"10",max:"100",step:"5",defaultValue:"100",showMaxMin:"false",size:"small"}});let ee=s[2][0]&&Wr(s),te=s[7]&&ei(s);Oe=new xt({props:{name:"best_for",data:s[5],value:"party",title:"Best for",defaultValue:"%",$$slots:{default:[Xi]},$$scope:{ctx:s}}}),he=new xt({props:{name:"measure",title:"Measure",defaultValue:"share",$$slots:{default:[Yi]},$$scope:{ctx:s}}}),Re=new bi({props:{data:s[7],party:s[0].best_for.value,measure:s[0].measure.value}});let re=s[8]&&ti(s);ht=new xt({props:{name:"swing_x",data:s[8],value:"value",label:"label",title:"X axis",defaultValue:"own",$$slots:{default:[Ji]},$$scope:{ctx:s}}});let ie=s[9]&&ri(s);gt=new Ei({props:{data:s[9],x:"x",y:"swing",series:"party",seriesColors:Object.fromEntries(s[5].map(li)),tooltipTitle:"tooltip",seriesOptions:{tooltip:{formatter:ns}},outlineColor:"#888",outlineWidth:"0.5",xFmt:"0.0",yFmt:"+0.0;-0.0;0.0",xMin:"0",xAxisTitle:s[0].swing_x.value==="own"?"2022 share (%)":`${s[0].swing_x.label} (%)`,yAxisTitle:"Swing (points)",chartAreaHeight:"400",emptySet:"pass",emptyMessage:"No centre here has a 2022 comparison.",$$slots:{default:[Wi]},$$scope:{ctx:s}}});let se=s[10]&&ii(s);wt=new or({props:{data:s[10],search:"true",rows:"50",wrapTitles:"true",$$slots:{default:[es]},$$scope:{ctx:s}}});const gr=[rs,ts],yt=[];function $r(i,d){var De;return((De=i[4][0])==null?void 0:De.tcp_votes)>0?0:1}return Ue=$r(s),ze=yt[Ue]=gr[Ue](s),{c(){st&&st.c(),t=b(),Pt.c(),r=j("meta"),e=j("meta"),nt&&nt.c(),a=Se(),n=b(),G&&G.c(),l=b(),R(c.$$.fragment),v=b(),K&&K.c(),m=b(),_=j("h1"),y=j("a"),f=N(o),g=b(),R(O.$$.fragment),ne=b(),B=j("p"),B.innerHTML=F,H=b(),qe&&qe.c(),Q=b(),R(A.$$.fragment),k=b(),R(L.$$.fragment),S=b(),R(U.$$.fragment),ae=b(),X&&X.c(),be=b(),Y&&Y.c(),oe=b(),Ie=j("h2"),Ie.innerHTML=Et,Me=b(),de=j("p"),de.textContent=lt,ot=b(),me.c(),ke=b(),ce=j("h2"),ce.innerHTML=ct,ft=b(),Ve=j("p"),Ve.innerHTML=Rt,Pe=b(),J&&J.c(),Ce=b(),R(Te.$$.fragment),dt=b(),He=j("h2"),He.innerHTML=Dt,Ne=b(),pe=j("p"),pe.innerHTML=ut,mt=b(),W&&W.c(),Ye=b(),fe=j("div"),R(_e.$$.fragment),Qe=b(),R(Ee.$$.fragment),Ct=b(),R(Ze.$$.fragment),Tt=b(),R(ye.$$.fragment),Ae=b(),ee&&ee.c(),xe=b(),Fe=j("h2"),Fe.innerHTML=jt,pt=b(),ve=j("p"),ve.innerHTML=Je,We=b(),te&&te.c(),et=b(),R(Oe.$$.fragment),_t=b(),R(he.$$.fragment),Be=b(),R(Re.$$.fragment),vt=b(),Le=j("h2"),Le.innerHTML=St,It=b(),I=j("p"),I.innerHTML=Ot,Bt=b(),re&&re.c(),Ht=b(),R(ht.$$.fragment),Ut=b(),ie&&ie.c(),Ft=b(),R(gt.$$.fragment),zt=b(),tt=j("h2"),tt.innerHTML=ur,Qt=b(),rt=j("h3"),rt.innerHTML=mr,Zt=b(),$t=j("p"),$t.textContent=pr,Gt=b(),se&&se.c(),Lt=b(),R(wt.$$.fragment),Kt=b(),it=j("h3"),it.innerHTML=_r,Xt=b(),ze.c(),Mt=Se(),this.h()},l(i){st&&st.l(i),t=w(i);const d=oi("svelte-2igo1p",document.head);Pt.l(d),r=D(d,"META",{name:!0,content:!0}),e=D(d,"META",{name:!0,content:!0}),nt&&nt.l(d),a=Se(),d.forEach(u),n=w(i),G&&G.l(i),l=w(i),E(c.$$.fragment,i),v=w(i),K&&K.l(i),m=w(i),_=D(i,"H1",{class:!0,id:!0});var De=le(_);y=D(De,"A",{href:!0});var Nt=le(y);f=P(Nt,o),Nt.forEach(u),De.forEach(u),g=w(i),E(O.$$.fragment,i),ne=w(i),B=D(i,"P",{class:!0,"data-svelte-h":!0}),Z(B)!=="svelte-zx3vjj"&&(B.innerHTML=F),H=w(i),qe&&qe.l(i),Q=w(i),E(A.$$.fragment,i),k=w(i),E(L.$$.fragment,i),S=w(i),E(U.$$.fragment,i),ae=w(i),X&&X.l(i),be=w(i),Y&&Y.l(i),oe=w(i),Ie=D(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(Ie)!=="svelte-bm29wn"&&(Ie.innerHTML=Et),Me=w(i),de=D(i,"P",{class:!0,"data-svelte-h":!0}),Z(de)!=="svelte-x24e10"&&(de.textContent=lt),ot=w(i),me.l(i),ke=w(i),ce=D(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(ce)!=="svelte-w5oomi"&&(ce.innerHTML=ct),ft=w(i),Ve=D(i,"P",{class:!0,"data-svelte-h":!0}),Z(Ve)!=="svelte-107ov4d"&&(Ve.innerHTML=Rt),Pe=w(i),J&&J.l(i),Ce=w(i),E(Te.$$.fragment,i),dt=w(i),He=D(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(He)!=="svelte-kjjb9a"&&(He.innerHTML=Dt),Ne=w(i),pe=D(i,"P",{class:!0,"data-svelte-h":!0}),Z(pe)!=="svelte-xn0f9d"&&(pe.innerHTML=ut),mt=w(i),W&&W.l(i),Ye=w(i),fe=D(i,"DIV",{class:!0});var Ge=le(fe);E(_e.$$.fragment,Ge),Qe=w(Ge),E(Ee.$$.fragment,Ge),Ct=w(Ge),E(Ze.$$.fragment,Ge),Tt=w(Ge),E(ye.$$.fragment,Ge),Ge.forEach(u),Ae=w(i),ee&&ee.l(i),xe=w(i),Fe=D(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(Fe)!=="svelte-wuf7nh"&&(Fe.innerHTML=jt),pt=w(i),ve=D(i,"P",{class:!0,"data-svelte-h":!0}),Z(ve)!=="svelte-mwnj4w"&&(ve.innerHTML=Je),We=w(i),te&&te.l(i),et=w(i),E(Oe.$$.fragment,i),_t=w(i),E(he.$$.fragment,i),Be=w(i),E(Re.$$.fragment,i),vt=w(i),Le=D(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(Le)!=="svelte-tvxx4m"&&(Le.innerHTML=St),It=w(i),I=D(i,"P",{class:!0,"data-svelte-h":!0}),Z(I)!=="svelte-5fh8d9"&&(I.innerHTML=Ot),Bt=w(i),re&&re.l(i),Ht=w(i),E(ht.$$.fragment,i),Ut=w(i),ie&&ie.l(i),Ft=w(i),E(gt.$$.fragment,i),zt=w(i),tt=D(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(tt)!=="svelte-1xm0bpp"&&(tt.innerHTML=ur),Qt=w(i),rt=D(i,"H3",{class:!0,id:!0,"data-svelte-h":!0}),Z(rt)!=="svelte-160aio0"&&(rt.innerHTML=mr),Zt=w(i),$t=D(i,"P",{class:!0,"data-svelte-h":!0}),Z($t)!=="svelte-iiiq3c"&&($t.textContent=pr),Gt=w(i),se&&se.l(i),Lt=w(i),E(wt.$$.fragment,i),Kt=w(i),it=D(i,"H3",{class:!0,id:!0,"data-svelte-h":!0}),Z(it)!=="svelte-obgy15"&&(it.innerHTML=_r),Xt=w(i),ze.l(i),Mt=Se(),this.h()},h(){q(r,"name","twitter:card"),q(r,"content","summary_large_image"),q(e,"name","twitter:site"),q(e,"content","@evidence_dev"),q(y,"href","#info0district"),q(_,"class","markdown"),q(_,"id","info0district"),q(B,"class","markdown"),q(Ie,"class","markdown"),q(Ie,"id","two-candidate-preferred"),q(de,"class","markdown"),q(ce,"class","markdown"),q(ce,"id","first-preferences"),q(Ve,"class","markdown"),q(He,"class","markdown"),q(He,"id","map"),q(pe,"class","markdown"),q(fe,"class","flex flex-wrap items-center [&_.mb-10]:mb-4 [&_.w-40]:w-24 [&_.min-w-40]:min-w-0"),q(Fe,"class","markdown"),q(Fe,"id","competition"),q(ve,"class","markdown"),q(Le,"class","markdown"),q(Le,"id","swing"),q(I,"class","markdown"),q(tt,"class","markdown"),q(tt,"id","voting-centres"),q(rt,"class","markdown"),q(rt,"id","first-preferences-1"),q($t,"class","markdown"),q(it,"class","markdown"),q(it,"id","two-candidate-preferred-1")},m(i,d){st&&st.m(i,d),p(i,t,d),Pt.m(document.head,null),V(document.head,r),V(document.head,e),nt&&nt.m(document.head,null),V(document.head,a),p(i,n,d),G&&G.m(i,d),p(i,l,d),T(c,i,d),p(i,v,d),K&&K.m(i,d),p(i,m,d),p(i,_,d),V(_,y),V(y,f),p(i,g,d),T(O,i,d),p(i,ne,d),p(i,B,d),p(i,H,d),qe&&qe.m(i,d),p(i,Q,d),T(A,i,d),p(i,k,d),T(L,i,d),p(i,S,d),T(U,i,d),p(i,ae,d),X&&X.m(i,d),p(i,be,d),Y&&Y.m(i,d),p(i,oe,d),p(i,Ie,d),p(i,Me,d),p(i,de,d),p(i,ot,d),bt[ue].m(i,d),p(i,ke,d),p(i,ce,d),p(i,ft,d),p(i,Ve,d),p(i,Pe,d),J&&J.m(i,d),p(i,Ce,d),T(Te,i,d),p(i,dt,d),p(i,He,d),p(i,Ne,d),p(i,pe,d),p(i,mt,d),W&&W.m(i,d),p(i,Ye,d),p(i,fe,d),T(_e,fe,null),V(fe,Qe),T(Ee,fe,null),V(fe,Ct),T(Ze,fe,null),V(fe,Tt),T(ye,fe,null),p(i,Ae,d),ee&&ee.m(i,d),p(i,xe,d),p(i,Fe,d),p(i,pt,d),p(i,ve,d),p(i,We,d),te&&te.m(i,d),p(i,et,d),T(Oe,i,d),p(i,_t,d),T(he,i,d),p(i,Be,d),T(Re,i,d),p(i,vt,d),p(i,Le,d),p(i,It,d),p(i,I,d),p(i,Bt,d),re&&re.m(i,d),p(i,Ht,d),T(ht,i,d),p(i,Ut,d),ie&&ie.m(i,d),p(i,Ft,d),T(gt,i,d),p(i,zt,d),p(i,tt,d),p(i,Qt,d),p(i,rt,d),p(i,Zt,d),p(i,$t,d),p(i,Gt,d),se&&se.m(i,d),p(i,Lt,d),T(wt,i,d),p(i,Kt,d),p(i,it,d),p(i,Xt,d),yt[Ue].m(i,d),p(i,Mt,d),Vt=!0},p(i,d){var Rr,Dr,jr,Sr;typeof M<"u"&&(M.title||(Rr=M.og)!=null&&Rr.title)&&M.hide_title!==!0&&st.p(i,d),Pt.p(i,d),typeof M=="object"&&nt.p(i,d),i[1]?G?(G.p(i,d),d[0]&2&&h(G,1)):(G=Br(i),G.c(),h(G,1),G.m(l.parentNode,l)):G&&($e(),$(G,1,1,()=>{G=null}),ge());const De={};d[0]&2|d[2]&4194304&&(De.$$scope={dirty:d,ctx:i}),c.$set(De),i[2]?K?(K.p(i,d),d[0]&4&&h(K,1)):(K=Zr(i),K.c(),h(K,1),K.m(m.parentNode,m)):K&&($e(),$(K,1,1,()=>{K=null}),ge()),(!Vt||d[0]&4)&&o!==(o=((Dr=i[2][0])==null?void 0:Dr.district)+"")&&we(f,o);const Nt={};d[0]&4&&(Nt.title=(jr=i[2][0])==null?void 0:jr.district),O.$set(Nt),(Sr=i[2][0])!=null&&Sr.declared?qe||(qe=Gr(),qe.c(),qe.m(Q.parentNode,Q)):qe&&(qe.d(1),qe=null);const Ge={};d[0]&4&&(Ge.data=i[2]),A.$set(Ge);const kr={};d[0]&4&&(kr.data=i[2]),L.$set(kr);const Cr={};d[0]&4&&(Cr.data=i[2]),U.$set(Cr),i[3]?X?(X.p(i,d),d[0]&8&&h(X,1)):(X=Kr(i),X.c(),h(X,1),X.m(be.parentNode,be)):X&&($e(),$(X,1,1,()=>{X=null}),ge()),i[4]?Y?(Y.p(i,d),d[0]&16&&h(Y,1)):(Y=Xr(i),Y.c(),h(Y,1),Y.m(oe.parentNode,oe)):Y&&($e(),$(Y,1,1,()=>{Y=null}),ge());let er=ue;ue=hr(i),ue===er?bt[ue].p(i,d):($e(),$(bt[er],1,1,()=>{bt[er]=null}),ge(),me=bt[ue],me?me.p(i,d):(me=bt[ue]=vr[ue](i),me.c()),h(me,1),me.m(ke.parentNode,ke)),i[5]?J?(J.p(i,d),d[0]&32&&h(J,1)):(J=Yr(i),J.c(),h(J,1),J.m(Ce.parentNode,Ce)):J&&($e(),$(J,1,1,()=>{J=null}),ge());const tr={};d[0]&32&&(tr.data=i[5]),d[2]&4194304&&(tr.$$scope={dirty:d,ctx:i}),Te.$set(tr),i[6]?W?(W.p(i,d),d[0]&64&&h(W,1)):(W=Jr(i),W.c(),h(W,1),W.m(Ye.parentNode,Ye)):W&&($e(),$(W,1,1,()=>{W=null}),ge());const Tr={};d[2]&4194304&&(Tr.$$scope={dirty:d,ctx:i}),_e.$set(Tr);const rr={};d[0]&32&&(rr.data=i[5]),d[2]&4194304&&(rr.$$scope={dirty:d,ctx:i}),Ee.$set(rr),i[2][0]?ee?(ee.p(i,d),d[0]&4&&h(ee,1)):(ee=Wr(i),ee.c(),h(ee,1),ee.m(xe.parentNode,xe)):ee&&($e(),$(ee,1,1,()=>{ee=null}),ge()),i[7]?te?(te.p(i,d),d[0]&128&&h(te,1)):(te=ei(i),te.c(),h(te,1),te.m(et.parentNode,et)):te&&($e(),$(te,1,1,()=>{te=null}),ge());const ir={};d[0]&32&&(ir.data=i[5]),d[2]&4194304&&(ir.$$scope={dirty:d,ctx:i}),Oe.$set(ir);const Er={};d[2]&4194304&&(Er.$$scope={dirty:d,ctx:i}),he.$set(Er);const Yt={};d[0]&128&&(Yt.data=i[7]),d[0]&1&&(Yt.party=i[0].best_for.value),d[0]&1&&(Yt.measure=i[0].measure.value),Re.$set(Yt),i[8]?re?(re.p(i,d),d[0]&256&&h(re,1)):(re=ti(i),re.c(),h(re,1),re.m(Ht.parentNode,Ht)):re&&($e(),$(re,1,1,()=>{re=null}),ge());const sr={};d[0]&256&&(sr.data=i[8]),d[2]&4194304&&(sr.$$scope={dirty:d,ctx:i}),ht.$set(sr),i[9]?ie?(ie.p(i,d),d[0]&512&&h(ie,1)):(ie=ri(i),ie.c(),h(ie,1),ie.m(Ft.parentNode,Ft)):ie&&($e(),$(ie,1,1,()=>{ie=null}),ge());const At={};d[0]&512&&(At.data=i[9]),d[0]&32&&(At.seriesColors=Object.fromEntries(i[5].map(li))),d[0]&1&&(At.xAxisTitle=i[0].swing_x.value==="own"?"2022 share (%)":`${i[0].swing_x.label} (%)`),d[2]&4194304&&(At.$$scope={dirty:d,ctx:i}),gt.$set(At),i[10]?se?(se.p(i,d),d[0]&1024&&h(se,1)):(se=ii(i),se.c(),h(se,1),se.m(Lt.parentNode,Lt)):se&&($e(),$(se,1,1,()=>{se=null}),ge());const nr={};d[0]&1024&&(nr.data=i[10]),d[0]&32|d[2]&4194304&&(nr.$$scope={dirty:d,ctx:i}),wt.$set(nr);let ar=Ue;Ue=$r(i),Ue===ar?yt[Ue].p(i,d):($e(),$(yt[ar],1,1,()=>{yt[ar]=null}),ge(),ze=yt[Ue],ze?ze.p(i,d):(ze=yt[Ue]=gr[Ue](i),ze.c()),h(ze,1),ze.m(Mt.parentNode,Mt))},i(i){Vt||(h(G),h(c.$$.fragment,i),h(K),h(O.$$.fragment,i),h(A.$$.fragment,i),h(L.$$.fragment,i),h(U.$$.fragment,i),h(X),h(Y),h(me),h(J),h(Te.$$.fragment,i),h(W),h(_e.$$.fragment,i),h(Ee.$$.fragment,i),h(Ze.$$.fragment,i),h(ye.$$.fragment,i),h(ee),h(te),h(Oe.$$.fragment,i),h(he.$$.fragment,i),h(Re.$$.fragment,i),h(re),h(ht.$$.fragment,i),h(ie),h(gt.$$.fragment,i),h(se),h(wt.$$.fragment,i),h(ze),Vt=!0)},o(i){$(G),$(c.$$.fragment,i),$(K),$(O.$$.fragment,i),$(A.$$.fragment,i),$(L.$$.fragment,i),$(U.$$.fragment,i),$(X),$(Y),$(me),$(J),$(Te.$$.fragment,i),$(W),$(_e.$$.fragment,i),$(Ee.$$.fragment,i),$(Ze.$$.fragment,i),$(ye.$$.fragment,i),$(ee),$(te),$(Oe.$$.fragment,i),$(he.$$.fragment,i),$(Re.$$.fragment,i),$(re),$(ht.$$.fragment,i),$(ie),$(gt.$$.fragment,i),$(se),$(wt.$$.fragment,i),$(ze),Vt=!1},d(i){i&&(u(t),u(n),u(l),u(v),u(m),u(_),u(g),u(ne),u(B),u(H),u(Q),u(k),u(S),u(ae),u(be),u(oe),u(Ie),u(Me),u(de),u(ot),u(ke),u(ce),u(ft),u(Ve),u(Pe),u(Ce),u(dt),u(He),u(Ne),u(pe),u(mt),u(Ye),u(fe),u(Ae),u(xe),u(Fe),u(pt),u(ve),u(We),u(et),u(_t),u(Be),u(vt),u(Le),u(It),u(I),u(Bt),u(Ht),u(Ut),u(Ft),u(zt),u(tt),u(Qt),u(rt),u(Zt),u($t),u(Gt),u(Lt),u(Kt),u(it),u(Xt),u(Mt)),st&&st.d(i),Pt.d(i),u(r),u(e),nt&&nt.d(i),u(a),G&&G.d(i),C(c,i),K&&K.d(i),C(O,i),qe&&qe.d(i),C(A,i),C(L,i),C(U,i),X&&X.d(i),Y&&Y.d(i),bt[ue].d(i),J&&J.d(i),C(Te,i),W&&W.d(i),C(_e),C(Ee),C(Ze),C(ye),ee&&ee.d(i),te&&te.d(i),C(Oe,i),C(he,i),C(Re,i),re&&re.d(i),C(ht,i),ie&&ie.d(i),C(gt,i),se&&se.d(i),C(wt,i),yt[Ue].d(i)}}}const M={},li=s=>[s.party,s.colour],ns=s=>s.value[2];function as(s,t,r){let e,a;Ir(s,Ci,I=>r(60,e=I)),Ir(s,Fr,I=>r(64,a=I));let{data:n}=t,{data:l={},customFormattingSettings:c,__db:v,inputs:m}=n;di(Fr,a="0fd232867cd33b74323776af294bfd95",a);let _=pi(yi(m));ui(_.subscribe(I=>r(0,m=I))),mi(hi,{getCustomFormats:()=>c.customFormats||[]});const y=(I,Ot)=>ki(v.query,I,{query_name:Ot});_i(y);let o=e.params;ci(()=>!0);let f={initialData:void 0,initialError:void 0},g=z`select * from vec.freshness`,O="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?f.initialError=l.freshness_data:f.initialData=l.freshness_data,l.freshness_columns&&(f.knownColumns=l.freshness_columns));let ne,B=!1;const F=Ke.createReactive({callback:I=>{r(1,ne=I)},execFn:y},{id:"freshness",...f});F(O,{noResolve:g,...f}),globalThis[Symbol.for("freshness")]={get value(){return ne}};let H={initialData:void 0,initialError:void 0},Q=z`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`,A=`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`;l.info_data&&(l.info_data instanceof Error?H.initialError=l.info_data:H.initialData=l.info_data,l.info_columns&&(H.knownColumns=l.info_columns));let k,L=!1;const S=Ke.createReactive({callback:I=>{r(2,k=I)},execFn:y},{id:"info",...H});S(A,{noResolve:Q,...H}),globalThis[Symbol.for("info")]={get value(){return k}};let U={initialData:void 0,initialError:void 0},ae=z`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`,be=`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`;l.tcp_data&&(l.tcp_data instanceof Error?U.initialError=l.tcp_data:U.initialData=l.tcp_data,l.tcp_columns&&(U.knownColumns=l.tcp_columns));let oe,Ie=!1;const Et=Ke.createReactive({callback:I=>{r(3,oe=I)},execFn:y},{id:"tcp",...U});Et(be,{noResolve:ae,...U}),globalThis[Symbol.for("tcp")]={get value(){return oe}};let Me={initialData:void 0,initialError:void 0},de=z`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`,lt=`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`;l.tcp_total_data&&(l.tcp_total_data instanceof Error?Me.initialError=l.tcp_total_data:Me.initialData=l.tcp_total_data,l.tcp_total_columns&&(Me.knownColumns=l.tcp_total_columns));let ot,ue=!1;const me=Ke.createReactive({callback:I=>{r(4,ot=I)},execFn:y},{id:"tcp_total",...Me});me(lt,{noResolve:de,...Me}),globalThis[Symbol.for("tcp_total")]={get value(){return ot}};let ke={initialData:void 0,initialError:void 0},ce=z`select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`,ct=`select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`;l.candidates_data&&(l.candidates_data instanceof Error?ke.initialError=l.candidates_data:ke.initialData=l.candidates_data,l.candidates_columns&&(ke.knownColumns=l.candidates_columns));let ft,Ve=!1;const Rt=Ke.createReactive({callback:I=>{r(5,ft=I)},execFn:y},{id:"candidates",...ke});Rt(ct,{noResolve:ce,...ke}),globalThis[Symbol.for("candidates")]={get value(){return ft}};let Pe={initialData:void 0,initialError:void 0},Ce=z`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`,Te=`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`;l.election_day_data&&(l.election_day_data instanceof Error?Pe.initialError=l.election_day_data:Pe.initialData=l.election_day_data,l.election_day_columns&&(Pe.knownColumns=l.election_day_columns));let dt,He=!1;const Dt=Ke.createReactive({callback:I=>{r(6,dt=I)},execFn:y},{id:"election_day",...Pe});Dt(Te,{noResolve:Ce,...Pe}),globalThis[Symbol.for("election_day")]={get value(){return dt}};let Ne={initialData:void 0,initialError:void 0},pe=z`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`,ut=`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`;l.centres_data&&(l.centres_data instanceof Error?Ne.initialError=l.centres_data:Ne.initialData=l.centres_data,l.centres_columns&&(Ne.knownColumns=l.centres_columns));let mt,Ye=!1;const fe=Ke.createReactive({callback:I=>{r(7,mt=I)},execFn:y},{id:"centres",...Ne});fe(ut,{noResolve:pe,...Ne}),globalThis[Symbol.for("centres")]={get value(){return mt}};let _e={initialData:void 0,initialError:void 0},Qe=z`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
from (select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`,Ee=`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
from (select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`;l.against_data&&(l.against_data instanceof Error?_e.initialError=l.against_data:_e.initialData=l.against_data,l.against_columns&&(_e.knownColumns=l.against_columns));let Ct,Ze=!1;const Tt=Ke.createReactive({callback:I=>{r(8,Ct=I)},execFn:y},{id:"against",..._e});Tt(Ee,{noResolve:Qe,..._e}),globalThis[Symbol.for("against")]={get value(){return Ct}};let ye={initialData:void 0,initialError:void 0},Ae=z`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
    where formal >= 200 and prior_formal >= 200
),
other as (
    select venue, sum(share) as other_share
    from shares
    where party = '${m.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${m.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${m.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${m.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${m.swing_x.value}' = 'own' or party <> '${m.swing_x.value}')
order by party, tooltip`,xe=`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
    where formal >= 200 and prior_formal >= 200
),
other as (
    select venue, sum(share) as other_share
    from shares
    where party = '${m.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${m.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${m.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${m.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${m.swing_x.value}' = 'own' or party <> '${m.swing_x.value}')
order by party, tooltip`;l.swing_points_data&&(l.swing_points_data instanceof Error?ye.initialError=l.swing_points_data:ye.initialData=l.swing_points_data,l.swing_points_columns&&(ye.knownColumns=l.swing_points_columns));let Fe,jt=!1;const pt=Ke.createReactive({callback:I=>{r(9,Fe=I)},execFn:y},{id:"swing_points",...ye});pt(xe,{noResolve:Ae,...ye}),globalThis[Symbol.for("swing_points")]={get value(){return Fe}};let ve={initialData:void 0,initialError:void 0},Je=z`select * from (
    pivot (
        select
            venue,
            section,
            formal,
            candidate,
            '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
                || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
                || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
                || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
                || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
        from vec.results
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`,We=`select * from (
    pivot (
        select
            venue,
            section,
            formal,
            candidate,
            '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
                || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
                || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
                || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
                || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
        from vec.results
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`;l.venues_data&&(l.venues_data instanceof Error?ve.initialError=l.venues_data:ve.initialData=l.venues_data,l.venues_columns&&(ve.knownColumns=l.venues_columns));let et,Oe=!1;const _t=Ke.createReactive({callback:I=>{r(10,et=I)},execFn:y},{id:"venues",...ve});_t(We,{noResolve:Je,...ve}),globalThis[Symbol.for("venues")]={get value(){return et}};let he={initialData:void 0,initialError:void 0},Be=z`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`,Re=`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`;l.tcp_venues_data&&(l.tcp_venues_data instanceof Error?he.initialError=l.tcp_venues_data:he.initialData=l.tcp_venues_data,l.tcp_venues_columns&&(he.knownColumns=l.tcp_venues_columns));let vt,Le=!1;const St=Ke.createReactive({callback:I=>{r(11,vt=I)},execFn:y},{id:"tcp_venues",...he});St(Re,{noResolve:Be,...he}),globalThis[Symbol.for("tcp_venues")]={get value(){return vt}};const It=I=>I?new Date(I).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return s.$$set=I=>{"data"in I&&r(13,n=I.data)},s.$$.update=()=>{s.$$.dirty[0]&8192&&r(14,{data:l={},customFormattingSettings:c,__db:v}=n,l),s.$$.dirty[0]&16384&&vi.set(Object.keys(l).length>0),s.$$.dirty[1]&536870912&&r(15,o=e.params),s.$$.dirty[0]&983040&&(g||!B?g||(F(O,{noResolve:g,...f}),r(19,B=!0)):F(O,{noResolve:g})),s.$$.dirty[0]&32768&&r(21,Q=z`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`),s.$$.dirty[0]&32768&&r(22,A=`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`),s.$$.dirty[0]&15728640&&(Q||!L?Q||(S(A,{noResolve:Q,...H}),r(23,L=!0)):S(A,{noResolve:Q})),s.$$.dirty[0]&32768&&r(25,ae=z`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&32768&&r(26,be=`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&251658240&&(ae||!Ie?ae||(Et(be,{noResolve:ae,...U}),r(27,Ie=!0)):Et(be,{noResolve:ae})),s.$$.dirty[0]&32768&&r(29,de=z`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`),s.$$.dirty[0]&32768&&r(30,lt=`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(de||!ue?de||(me(lt,{noResolve:de,...Me}),r(31,ue=!0)):me(lt,{noResolve:de})),s.$$.dirty[0]&32768&&r(33,ce=z`select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`),s.$$.dirty[0]&32768&&r(34,ct=`select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`),s.$$.dirty[1]&30&&(ce||!Ve?ce||(Rt(ct,{noResolve:ce,...ke}),r(35,Ve=!0)):Rt(ct,{noResolve:ce})),s.$$.dirty[0]&32768&&r(37,Ce=z`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&32768&&r(38,Te=`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[1]&480&&(Ce||!He?Ce||(Dt(Te,{noResolve:Ce,...Pe}),r(39,He=!0)):Dt(Te,{noResolve:Ce})),s.$$.dirty[0]&32768&&r(41,pe=z`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`),s.$$.dirty[0]&32768&&r(42,ut=`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`),s.$$.dirty[1]&7680&&(pe||!Ye?pe||(fe(ut,{noResolve:pe,...Ne}),r(43,Ye=!0)):fe(ut,{noResolve:pe})),s.$$.dirty[0]&32768&&r(45,Qe=z`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
from (select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`),s.$$.dirty[0]&32768&&r(46,Ee=`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
from (select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`),s.$$.dirty[1]&122880&&(Qe||!Ze?Qe||(Tt(Ee,{noResolve:Qe,..._e}),r(47,Ze=!0)):Tt(Ee,{noResolve:Qe})),s.$$.dirty[0]&32769&&r(49,Ae=z`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
    where formal >= 200 and prior_formal >= 200
),
other as (
    select venue, sum(share) as other_share
    from shares
    where party = '${m.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${m.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${m.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${m.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${m.swing_x.value}' = 'own' or party <> '${m.swing_x.value}')
order by party, tooltip`),s.$$.dirty[0]&32769&&r(50,xe=`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district)))
    where formal >= 200 and prior_formal >= 200
),
other as (
    select venue, sum(share) as other_share
    from shares
    where party = '${m.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${m.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${m.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${m.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${m.swing_x.value}' = 'own' or party <> '${m.swing_x.value}')
order by party, tooltip`),s.$$.dirty[1]&1966080&&(Ae||!jt?Ae||(pt(xe,{noResolve:Ae,...ye}),r(51,jt=!0)):pt(xe,{noResolve:Ae})),s.$$.dirty[0]&32768&&r(53,Je=z`select * from (
    pivot (
        select
            venue,
            section,
            formal,
            candidate,
            '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
                || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
                || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
                || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
                || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
        from vec.results
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`),s.$$.dirty[0]&32768&&r(54,We=`select * from (
    pivot (
        select
            venue,
            section,
            formal,
            candidate,
            '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
                || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
                || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
                || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
                || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
        from vec.results
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`),s.$$.dirty[1]&31457280&&(Je||!Oe?Je||(_t(We,{noResolve:Je,...ve}),r(55,Oe=!0)):_t(We,{noResolve:Je})),s.$$.dirty[0]&32768&&r(57,Be=z`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`),s.$$.dirty[0]&32768&&r(58,Re=`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`),s.$$.dirty[1]&503316480&&(Be||!Le?Be||(St(Re,{noResolve:Be,...he}),r(59,Le=!0)):St(Re,{noResolve:Be}))},r(17,g=z`select * from vec.freshness`),r(18,O="select * from vec.freshness"),[m,ne,k,oe,ot,ft,dt,mt,Ct,Fe,et,vt,It,n,l,o,f,g,O,B,H,Q,A,L,U,ae,be,Ie,Me,de,lt,ue,ke,ce,ct,Ve,Pe,Ce,Te,He,Ne,pe,ut,Ye,_e,Qe,Ee,Ze,ye,Ae,xe,jt,ve,Je,We,Oe,he,Be,Re,Le,e]}class bs extends fr{constructor(t){super(),dr(this,t,as,ss,cr,{data:13},null,[-1,-1,-1])}}export{bs as component};
