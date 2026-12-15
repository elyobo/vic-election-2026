import{s as cr,u as x,d,a as A,h as ci,f as Se,p as fi,i as m,J as Wt,K as qt,b as q,e as S,v as le,c as b,k as I,j as y,q as we,r as V,t as P,g as Z,l as Ir,m as ui,o as mi,n as pi}from"../chunks/scheduler.BWtsWM2N.js";import{S as fr,i as dr,d as E,t as $,a as h,c as ge,m as R,b as D,e as j,g as $e}from"../chunks/index.CNoBcPJm.js";import{t as kt,D as or,e as _i,s as vi,Q as Ke,p as hi,b as je,a as Hr,r as Fr,C as gi}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.dOERMqaJ.js";import{C as $i,a as wi}from"../chunks/CellMap.DCuNlvTE.js";import{g as bi,D as Ot,a as at}from"../chunks/Dropdown.C_e2lTe1.js";import{D as yi}from"../chunks/DotPlot.BKzk6Co3.js";import{w as qi}from"../chunks/entry.v3ytE-Dz.js";import{A as ki,Q as Xe}from"../chunks/QueryViewer.DHx1NTS3.js";import{h as Q,p as Ci}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ti}from"../chunks/stores.Bk18RQnz.js";import{S as Ei}from"../chunks/Slider.BuQN83ws.js";import{B as lr}from"../chunks/BigValue.C2Fz36dc.js";import{S as Ri,R as Di}from"../chunks/ReferenceLine.DFSvZYO4.js";const{document:Jt}=bi;function Lr(s){return Jt.title=s[0],{c:x,l:x,m:x,d:x}}function ji(s){let t,r=s[0]&&Lr(s);return{c(){r&&r.c(),t=Se()},l(e){const a=ci("svelte-1unrx3j",Jt.head);r&&r.l(a),t=Se(),a.forEach(d)},m(e,a){r&&r.m(Jt.head,null),A(Jt.head,t)},p(e,[a]){e[0]?r||(r=Lr(e),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null)},i:x,o:x,d(e){r&&r.d(e),d(t)}}}function Si(s,t,r){let{title:e}=t;return fi(()=>e&&(document.title=e)),s.$$set=a=>{"title"in a&&r(0,e=a.title)},[e]}class Ii extends fr{constructor(t){super(),dr(this,t,Si,ji,cr,{title:0})}}function Mr(s,t,r){const e=s.slice();return e[6]=t[r],e[8]=r,e}function Vr(s,t,r){const e=s.slice();return e[6]=t[r],e[8]=r,e}function Pr(s){let t,r,e,a,n,l,c,v,_,p,g,o,u,w;function B(C,M){return C[4].votes===C[3].votes?Fi:Hi}let ne=B(s),k=ne(s),T=kt([s[0],s[1]]),F=[];for(let C=0;C<2;C+=1)F[C]=Nr(Vr(s,T,C));let z=kt([s[0],s[1]]),O=[];for(let C=0;C<2;C+=1)O[C]=Ar(Mr(s,z,C));return{c(){t=I("div"),r=I("p"),k.c(),e=y(),a=I("div");for(let C=0;C<2;C+=1)F[C].c();n=y(),l=I("div"),c=I("div"),v=y(),_=I("div"),p=y(),g=I("div"),u=y(),w=I("div");for(let C=0;C<2;C+=1)O[C].c();this.h()},l(C){t=S(C,"DIV",{class:!0});var M=le(t);r=S(M,"P",{class:!0});var H=le(r);k.l(H),H.forEach(d),e=b(M),a=S(M,"DIV",{class:!0});var U=le(a);for(let oe=0;oe<2;oe+=1)F[oe].l(U);U.forEach(d),n=b(M),l=S(M,"DIV",{class:!0,role:!0,"aria-label":!0});var ae=le(l);c=S(ae,"DIV",{class:!0,style:!0}),le(c).forEach(d),v=b(ae),_=S(ae,"DIV",{class:!0,style:!0}),le(_).forEach(d),p=b(ae),g=S(ae,"DIV",{class:!0}),le(g).forEach(d),ae.forEach(d),u=b(M),w=S(M,"DIV",{class:!0});var be=le(w);for(let oe=0;oe<2;oe+=1)O[oe].l(be);be.forEach(d),M.forEach(d),this.h()},h(){q(r,"class","font-semibold mb-2"),q(a,"class","flex justify-between items-end"),q(c,"class","rounded-l"),qt(c,"width",s[5](s[0])+"%"),qt(c,"background",s[0].colour),q(_,"class","rounded-r"),qt(_,"width",s[5](s[1])+"%"),qt(_,"background",s[1].colour),q(g,"class","absolute left-1/2 -top-1 -bottom-1 w-px bg-base-content"),q(l,"class","relative flex h-3 my-1 gap-0.5"),q(l,"role","img"),q(l,"aria-label",o=s[0].candidate+" "+s[5](s[0]).toFixed(1)+"%, "+s[1].candidate+" "+s[5](s[1]).toFixed(1)+"%"),q(w,"class","flex justify-between"),q(t,"class","my-4")},m(C,M){m(C,t,M),A(t,r),k.m(r,null),A(t,e),A(t,a);for(let H=0;H<2;H+=1)F[H]&&F[H].m(a,null);A(t,n),A(t,l),A(l,c),A(l,v),A(l,_),A(l,p),A(l,g),A(t,u),A(t,w);for(let H=0;H<2;H+=1)O[H]&&O[H].m(w,null)},p(C,M){if(ne===(ne=B(C))&&k?k.p(C,M):(k.d(1),k=ne(C),k&&(k.c(),k.m(r,null))),M&35){T=kt([C[0],C[1]]);let H;for(H=0;H<2;H+=1){const U=Vr(C,T,H);F[H]?F[H].p(U,M):(F[H]=Nr(U),F[H].c(),F[H].m(a,null))}for(;H<2;H+=1)F[H].d(1)}if(M&1&&qt(c,"width",C[5](C[0])+"%"),M&1&&qt(c,"background",C[0].colour),M&2&&qt(_,"width",C[5](C[1])+"%"),M&2&&qt(_,"background",C[1].colour),M&3&&o!==(o=C[0].candidate+" "+C[5](C[0]).toFixed(1)+"%, "+C[1].candidate+" "+C[5](C[1]).toFixed(1)+"%")&&q(l,"aria-label",o),M&3){z=kt([C[0],C[1]]);let H;for(H=0;H<2;H+=1){const U=Mr(C,z,H);O[H]?O[H].p(U,M):(O[H]=Ar(U),O[H].c(),O[H].m(w,null))}for(;H<2;H+=1)O[H].d(1)}},d(C){C&&d(t),k.d(),Wt(F,C),Wt(O,C)}}}function Hi(s){let t=s[4].candidate+"",r,e,a=s[4].party+"",n,l,c=(s[4].votes-s[3].votes).toLocaleString()+"",v,_;return{c(){r=P(t),e=P(" ("),n=P(a),l=P(") leads by "),v=P(c),_=P(" votes.")},l(p){r=V(p,t),e=V(p," ("),n=V(p,a),l=V(p,") leads by "),v=V(p,c),_=V(p," votes.")},m(p,g){m(p,r,g),m(p,e,g),m(p,n,g),m(p,l,g),m(p,v,g),m(p,_,g)},p(p,g){g&16&&t!==(t=p[4].candidate+"")&&we(r,t),g&16&&a!==(a=p[4].party+"")&&we(n,a),g&24&&c!==(c=(p[4].votes-p[3].votes).toLocaleString()+"")&&we(v,c)},d(p){p&&(d(r),d(e),d(n),d(l),d(v),d(_))}}}function Fi(s){let t,r=s[4].votes.toLocaleString()+"",e,a;return{c(){t=P("Tied on "),e=P(r),a=P(" votes each.")},l(n){t=V(n,"Tied on "),e=V(n,r),a=V(n," votes each.")},m(n,l){m(n,t,l),m(n,e,l),m(n,a,l)},p(n,l){l&16&&r!==(r=n[4].votes.toLocaleString()+"")&&we(e,r)},d(n){n&&(d(t),d(e),d(a))}}}function Nr(s){let t,r,e=s[5](s[6]).toFixed(1)+"",a,n,l,c,v=s[6].votes.toLocaleString()+"",_,p;return{c(){t=I("div"),r=I("div"),a=P(e),n=P("%"),l=y(),c=I("div"),_=P(v),p=y(),this.h()},l(g){t=S(g,"DIV",{class:!0});var o=le(t);r=S(o,"DIV",{class:!0});var u=le(r);a=V(u,e),n=V(u,"%"),u.forEach(d),l=b(o),c=S(o,"DIV",{class:!0});var w=le(c);_=V(w,v),w.forEach(d),p=b(o),o.forEach(d),this.h()},h(){q(r,"class","text-xl font-semibold"),q(c,"class","text-base-content-muted"),q(t,"class",s[8]?"text-right":"")},m(g,o){m(g,t,o),A(t,r),A(r,a),A(r,n),A(t,l),A(t,c),A(c,_),A(t,p)},p(g,o){o&3&&e!==(e=g[5](g[6]).toFixed(1)+"")&&we(a,e),o&3&&v!==(v=g[6].votes.toLocaleString()+"")&&we(_,v)},d(g){g&&d(t)}}}function Ar(s){let t,r,e=s[6].candidate+"",a,n,l,c=s[6].party+"",v,_;return{c(){t=I("div"),r=I("div"),a=P(e),n=y(),l=I("div"),v=P(c),_=y(),this.h()},l(p){t=S(p,"DIV",{class:!0});var g=le(t);r=S(g,"DIV",{class:!0});var o=le(r);a=V(o,e),o.forEach(d),n=b(g),l=S(g,"DIV",{class:!0});var u=le(l);v=V(u,c),u.forEach(d),_=b(g),g.forEach(d),this.h()},h(){q(r,"class","font-semibold"),q(l,"class","text-base-content-muted"),q(t,"class",s[8]?"text-right":"")},m(p,g){m(p,t,g),A(t,r),A(r,a),A(t,n),A(t,l),A(l,v),A(t,_)},p(p,g){g&3&&e!==(e=p[6].candidate+"")&&we(a,e),g&3&&c!==(c=p[6].party+"")&&we(v,c)},d(p){p&&d(t)}}}function Li(s){let t,r=s[2]&&Pr(s);return{c(){r&&r.c(),t=Se()},l(e){r&&r.l(e),t=Se()},m(e,a){r&&r.m(e,a),m(e,t,a)},p(e,[a]){e[2]?r?r.p(e,a):(r=Pr(e),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null)},i:x,o:x,d(e){e&&d(t),r&&r.d(e)}}}function Mi(s,t,r){let e,a,n,{a:l}=t,{b:c}=t;const v=_=>100*_.votes/_.tcp_votes;return s.$$set=_=>{"a"in _&&r(0,l=_.a),"b"in _&&r(1,c=_.b)},s.$$.update=()=>{s.$$.dirty&3&&r(2,e=(l==null?void 0:l.votes)!=null&&(c==null?void 0:c.votes)!=null),s.$$.dirty&7&&r(4,[a,n]=e&&l.votes<c.votes?[c,l]:[l,c],a,(r(3,n),r(2,e),r(0,l),r(1,c)))},[l,c,e,n,a,v]}class Vi extends fr{constructor(t){super(),dr(this,t,Mi,Li,cr,{a:0,b:1})}}function Or(s,t,r){const e=s.slice();return e[79]=t[r],e}function xr(s,t,r){const e=s.slice();return e[79]=t[r],e}function Pi(s){var a;let t,r=(N.title??((a=N.og)==null?void 0:a.title))+"",e;return{c(){t=I("h1"),e=P(r),this.h()},l(n){t=S(n,"H1",{class:!0});var l=le(t);e=V(l,r),l.forEach(d),this.h()},h(){q(t,"class","title")},m(n,l){m(n,t,l),A(t,e)},p:x,d(n){n&&d(t)}}}function Ni(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:x,p:x,d:x}}function Ai(s){var l;let t,r,e,a,n;return document.title=t=N.title??((l=N.og)==null?void 0:l.title),{c(){r=y(),e=I("meta"),a=y(),n=I("meta"),this.h()},l(c){r=b(c),e=S(c,"META",{property:!0,content:!0}),a=b(c),n=S(c,"META",{name:!0,content:!0}),this.h()},h(){var c,v;q(e,"property","og:title"),q(e,"content",((c=N.og)==null?void 0:c.title)??N.title),q(n,"name","twitter:title"),q(n,"content",((v=N.og)==null?void 0:v.title)??N.title)},m(c,v){m(c,r,v),m(c,e,v),m(c,a,v),m(c,n,v)},p(c,v){var _;v&0&&t!==(t=N.title??((_=N.og)==null?void 0:_.title))&&(document.title=t)},d(c){c&&(d(r),d(e),d(a),d(n))}}}function Oi(s){var n,l;let t,r,e=(N.description||((n=N.og)==null?void 0:n.description))&&xi(),a=((l=N.og)==null?void 0:l.image)&&Bi();return{c(){e&&e.c(),t=y(),a&&a.c(),r=Se()},l(c){e&&e.l(c),t=b(c),a&&a.l(c),r=Se()},m(c,v){e&&e.m(c,v),m(c,t,v),a&&a.m(c,v),m(c,r,v)},p(c,v){var _,p;(N.description||(_=N.og)!=null&&_.description)&&e.p(c,v),(p=N.og)!=null&&p.image&&a.p(c,v)},d(c){c&&(d(t),d(r)),e&&e.d(c),a&&a.d(c)}}}function xi(s){let t,r,e,a,n;return{c(){t=I("meta"),r=y(),e=I("meta"),a=y(),n=I("meta"),this.h()},l(l){t=S(l,"META",{name:!0,content:!0}),r=b(l),e=S(l,"META",{property:!0,content:!0}),a=b(l),n=S(l,"META",{name:!0,content:!0}),this.h()},h(){var l,c,v;q(t,"name","description"),q(t,"content",N.description??((l=N.og)==null?void 0:l.description)),q(e,"property","og:description"),q(e,"content",((c=N.og)==null?void 0:c.description)??N.description),q(n,"name","twitter:description"),q(n,"content",((v=N.og)==null?void 0:v.description)??N.description)},m(l,c){m(l,t,c),m(l,r,c),m(l,e,c),m(l,a,c),m(l,n,c)},p:x,d(l){l&&(d(t),d(r),d(e),d(a),d(n))}}}function Bi(s){let t,r,e;return{c(){t=I("meta"),r=y(),e=I("meta"),this.h()},l(a){t=S(a,"META",{property:!0,content:!0}),r=b(a),e=S(a,"META",{name:!0,content:!0}),this.h()},h(){var a,n;q(t,"property","og:image"),q(t,"content",Hr((a=N.og)==null?void 0:a.image)),q(e,"name","twitter:image"),q(e,"content",Hr((n=N.og)==null?void 0:n.image))},m(a,n){m(a,t,n),m(a,r,n),m(a,e,n)},p:x,d(a){a&&(d(t),d(r),d(e))}}}function Br(s){let t,r;return t=new Xe({props:{queryID:"freshness",queryResult:s[1]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&2&&(n.queryResult=e[1]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Ur(s){var w,B,ne,k;let t,r,e=s[12]((w=s[1][0])==null?void 0:w.results_updated)+"",a,n,l=((B=s[1][0])==null?void 0:B.districts)+"",c,v,_=s[12]((ne=s[1][0])==null?void 0:ne.oldest_district_update)+"",p,g,o,u=((k=s[1][0])==null?void 0:k.tcp_districts)&&zr(s);return{c(){t=I("b"),r=P("VEC results as at "),a=P(e),n=P(", the latest update across "),c=P(l),v=P(" districts' first preferences (oldest "),p=P(_),g=P(")"),u&&u.c(),o=P(".")},l(T){t=S(T,"B",{});var F=le(t);r=V(F,"VEC results as at "),a=V(F,e),F.forEach(d),n=V(T,", the latest update across "),c=V(T,l),v=V(T," districts' first preferences (oldest "),p=V(T,_),g=V(T,")"),u&&u.l(T),o=V(T,".")},m(T,F){m(T,t,F),A(t,r),A(t,a),m(T,n,F),m(T,c,F),m(T,v,F),m(T,p,F),m(T,g,F),u&&u.m(T,F),m(T,o,F)},p(T,F){var z,O,C,M;F[0]&2&&e!==(e=T[12]((z=T[1][0])==null?void 0:z.results_updated)+"")&&we(a,e),F[0]&2&&l!==(l=((O=T[1][0])==null?void 0:O.districts)+"")&&we(c,l),F[0]&2&&_!==(_=T[12]((C=T[1][0])==null?void 0:C.oldest_district_update)+"")&&we(p,_),(M=T[1][0])!=null&&M.tcp_districts?u?u.p(T,F):(u=zr(T),u.c(),u.m(o.parentNode,o)):u&&(u.d(1),u=null)},d(T){T&&(d(t),d(n),d(c),d(v),d(p),d(g),d(o)),u&&u.d(T)}}}function zr(s){let t,r=s[1][0].tcp_districts+"",e,a,n=s[12](s[1][0].oldest_tcp_update)+"",l,c;return{c(){t=P(", and "),e=P(r),a=P(" districts' 2CP counts (oldest "),l=P(n),c=P(")")},l(v){t=V(v,", and "),e=V(v,r),a=V(v," districts' 2CP counts (oldest "),l=V(v,n),c=V(v,")")},m(v,_){m(v,t,_),m(v,e,_),m(v,a,_),m(v,l,_),m(v,c,_)},p(v,_){_[0]&2&&r!==(r=v[1][0].tcp_districts+"")&&we(e,r),_[0]&2&&n!==(n=v[12](v[1][0].oldest_tcp_update)+"")&&we(l,n)},d(v){v&&(d(t),d(e),d(a),d(l),d(c))}}}function Qr(s){let t,r=s[1][0].declared+"",e,a;return{c(){t=P("Declared: "),e=P(r),a=P(" districts, whose pages show no update time.")},l(n){t=V(n,"Declared: "),e=V(n,r),a=V(n," districts, whose pages show no update time.")},m(n,l){m(n,t,l),m(n,e,l),m(n,a,l)},p(n,l){l[0]&2&&r!==(r=n[1][0].declared+"")&&we(e,r)},d(n){n&&(d(t),d(e),d(a))}}}function Zr(s){let t;return{c(){t=P("Counts are provisional.")},l(r){t=V(r,"Counts are provisional.")},m(r,e){m(r,t,e)},d(r){r&&d(t)}}}function Ui(s){var u,w,B,ne;let t,r,e=s[12]((u=s[1][0])==null?void 0:u.checked)+"",a,n,l,c,v="CC BY 4.0",_,p=(!s[1][0]||s[1][0].results_updated)&&Ur(s),g=((w=s[1][0])==null?void 0:w.declared)&&Qr(s),o=(((B=s[1][0])==null?void 0:B.districts)||((ne=s[1][0])==null?void 0:ne.tcp_districts))&&Zr();return{c(){p&&p.c(),t=y(),g&&g.c(),r=P(" Site updated from the VEC "),a=P(e),n=P(". "),o&&o.c(),l=P(" Results © Victorian Electoral Commission, "),c=I("a"),c.textContent=v,_=P("."),this.h()},l(k){p&&p.l(k),t=b(k),g&&g.l(k),r=V(k," Site updated from the VEC "),a=V(k,e),n=V(k,". "),o&&o.l(k),l=V(k," Results © Victorian Electoral Commission, "),c=S(k,"A",{href:!0,"data-svelte-h":!0}),Z(c)!=="svelte-1p77iu5"&&(c.textContent=v),_=V(k,"."),this.h()},h(){q(c,"href","https://www.vec.vic.gov.au/Legal")},m(k,T){p&&p.m(k,T),m(k,t,T),g&&g.m(k,T),m(k,r,T),m(k,a,T),m(k,n,T),o&&o.m(k,T),m(k,l,T),m(k,c,T),m(k,_,T)},p(k,T){var F,z,O,C;!k[1][0]||k[1][0].results_updated?p?p.p(k,T):(p=Ur(k),p.c(),p.m(t.parentNode,t)):p&&(p.d(1),p=null),(F=k[1][0])!=null&&F.declared?g?g.p(k,T):(g=Qr(k),g.c(),g.m(r.parentNode,r)):g&&(g.d(1),g=null),T[0]&2&&e!==(e=k[12]((z=k[1][0])==null?void 0:z.checked)+"")&&we(a,e),(O=k[1][0])!=null&&O.districts||(C=k[1][0])!=null&&C.tcp_districts?o||(o=Zr(),o.c(),o.m(l.parentNode,l)):o&&(o.d(1),o=null)},d(k){k&&(d(t),d(r),d(a),d(n),d(l),d(c),d(_)),p&&p.d(k),g&&g.d(k),o&&o.d(k)}}}function Gr(s){let t,r;return t=new Xe({props:{queryID:"info",queryResult:s[2]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&4&&(n.queryResult=e[2]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Kr(s){let t,r='<strong class="markdown">Declared.</strong> The VEC has declared this district&#39;s result.';return{c(){t=I("p"),t.innerHTML=r,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1y2qlpn"&&(t.innerHTML=r),this.h()},h(){q(t,"class","markdown")},m(e,a){m(e,t,a)},d(e){e&&d(t)}}}function Xr(s){let t,r;return t=new Xe({props:{queryID:"tcp",queryResult:s[3]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&8&&(n.queryResult=e[3]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Yr(s){let t,r;return t=new Xe({props:{queryID:"tcp_total",queryResult:s[4]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&16&&(n.queryResult=e[4]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function zi(s){let t,r="No 2CP results for this district: the VEC hasn't published its 2CP count.";return{c(){t=I("p"),t.textContent=r,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1jlptdv"&&(t.textContent=r),this.h()},h(){q(t,"class","markdown")},m(e,a){m(e,t,a)},p:x,i:x,o:x,d(e){e&&d(t)}}}function Qi(s){let t,r="The VEC has published a 2CP count for this district, but no 2CP votes are counted yet.";return{c(){t=I("p"),t.textContent=r,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-xjg065"&&(t.textContent=r),this.h()},h(){q(t,"class","markdown")},m(e,a){m(e,t,a)},p:x,i:x,o:x,d(e){e&&d(t)}}}function Zi(s){let t,r;return t=new Vi({props:{a:s[4][0],b:s[4][1]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&16&&(n.a=e[4][0]),a[0]&16&&(n.b=e[4][1]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Jr(s){let t,r;return t=new Xe({props:{queryID:"candidates",queryResult:s[5]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&32&&(n.queryResult=e[5]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Gi(s){let t,r,e,a,n,l,c,v,_,p,g,o;return t=new je({props:{id:"candidate"}}),e=new je({props:{id:"party"}}),n=new je({props:{id:"votes",fmt:"num0"}}),c=new je({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),_=new je({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),g=new je({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){j(t.$$.fragment),r=y(),j(e.$$.fragment),a=y(),j(n.$$.fragment),l=y(),j(c.$$.fragment),v=y(),j(_.$$.fragment),p=y(),j(g.$$.fragment)},l(u){D(t.$$.fragment,u),r=b(u),D(e.$$.fragment,u),a=b(u),D(n.$$.fragment,u),l=b(u),D(c.$$.fragment,u),v=b(u),D(_.$$.fragment,u),p=b(u),D(g.$$.fragment,u)},m(u,w){R(t,u,w),m(u,r,w),R(e,u,w),m(u,a,w),R(n,u,w),m(u,l,w),R(c,u,w),m(u,v,w),R(_,u,w),m(u,p,w),R(g,u,w),o=!0},p:x,i(u){o||(h(t.$$.fragment,u),h(e.$$.fragment,u),h(n.$$.fragment,u),h(c.$$.fragment,u),h(_.$$.fragment,u),h(g.$$.fragment,u),o=!0)},o(u){$(t.$$.fragment,u),$(e.$$.fragment,u),$(n.$$.fragment,u),$(c.$$.fragment,u),$(_.$$.fragment,u),$(g.$$.fragment,u),o=!1},d(u){u&&(d(r),d(a),d(l),d(v),d(p)),E(t,u),E(e,u),E(n,u),E(c,u),E(_,u),E(g,u)}}}function Wr(s){let t,r;return t=new Xe({props:{queryID:"election_day",queryResult:s[6]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&64&&(n.queryResult=e[6]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Ki(s){let t,r,e,a;return t=new at({props:{value:"centre",valueLabel:"Centre areas"}}),e=new at({props:{value:"point",valueLabel:"Centre points"}}),{c(){j(t.$$.fragment),r=y(),j(e.$$.fragment)},l(n){D(t.$$.fragment,n),r=b(n),D(e.$$.fragment,n)},m(n,l){R(t,n,l),m(n,r,l),R(e,n,l),a=!0},p:x,i(n){a||(h(t.$$.fragment,n),h(e.$$.fragment,n),a=!0)},o(n){$(t.$$.fragment,n),$(e.$$.fragment,n),a=!1},d(n){n&&d(r),E(t,n),E(e,n)}}}function Xi(s){let t,r,e,a,n,l;return t=new at({props:{value:"%",valueLabel:"Leading candidate"}}),e=new at({props:{value:"+",valueLabel:"Biggest gain"}}),n=new at({props:{value:"-",valueLabel:"Biggest loss"}}),{c(){j(t.$$.fragment),r=y(),j(e.$$.fragment),a=y(),j(n.$$.fragment)},l(c){D(t.$$.fragment,c),r=b(c),D(e.$$.fragment,c),a=b(c),D(n.$$.fragment,c)},m(c,v){R(t,c,v),m(c,r,v),R(e,c,v),m(c,a,v),R(n,c,v),l=!0},p:x,i(c){l||(h(t.$$.fragment,c),h(e.$$.fragment,c),h(n.$$.fragment,c),l=!0)},o(c){$(t.$$.fragment,c),$(e.$$.fragment,c),$(n.$$.fragment,c),l=!1},d(c){c&&(d(r),d(a)),E(t,c),E(e,c),E(n,c)}}}function ei(s){let t,r;return t=new wi({props:{data:s[6],tcpData:s[3],level:s[0].map_level.value,district:s[2][0].district,party:s[0].map_party.value,swing:s[0].swing,maxOpacity:s[0].max_opacity,height:480}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&64&&(n.data=e[6]),a[0]&8&&(n.tcpData=e[3]),a[0]&1&&(n.level=e[0].map_level.value),a[0]&4&&(n.district=e[2][0].district),a[0]&1&&(n.party=e[0].map_party.value),a[0]&1&&(n.swing=e[0].swing),a[0]&1&&(n.maxOpacity=e[0].max_opacity),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function ti(s){let t,r;return t=new Xe({props:{queryID:"centres",queryResult:s[7]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&128&&(n.queryResult=e[7]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Yi(s){let t,r;return t=new at({props:{value:"%",valueLabel:"Any (A–Z)"}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p:x,i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Ji(s){let t,r,e,a;return t=new at({props:{value:"share",valueLabel:"Share (%)"}}),e=new at({props:{value:"votes",valueLabel:"Votes"}}),{c(){j(t.$$.fragment),r=y(),j(e.$$.fragment)},l(n){D(t.$$.fragment,n),r=b(n),D(e.$$.fragment,n)},m(n,l){R(t,n,l),m(n,r,l),R(e,n,l),a=!0},p:x,i(n){a||(h(t.$$.fragment,n),h(e.$$.fragment,n),a=!0)},o(n){$(t.$$.fragment,n),$(e.$$.fragment,n),a=!1},d(n){n&&d(r),E(t,n),E(e,n)}}}function ri(s){let t,r;return t=new Xe({props:{queryID:"against",queryResult:s[8]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&256&&(n.queryResult=e[8]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function Wi(s){let t,r;return t=new at({props:{value:"own",valueLabel:"Own 2022 share"}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p:x,i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function ii(s){let t,r;return t=new Xe({props:{queryID:"swing_points",queryResult:s[9]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&512&&(n.queryResult=e[9]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function es(s){let t,r;return t=new Di({props:{y:"0"}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p:x,i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function si(s){let t,r;return t=new Xe({props:{queryID:"venues",queryResult:s[10]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&1024&&(n.queryResult=e[10]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function ni(s){let t,r;return t=new je({props:{id:s[79].candidate,title:s[79].candidate,contentType:"html",align:"right"}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&32&&(n.id=e[79].candidate),a[0]&32&&(n.title=e[79].candidate),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function ts(s){let t,r,e,a,n,l,c,v;t=new je({props:{id:"venue"}}),e=new je({props:{id:"section",title:"Vote type"}}),n=new je({props:{id:"formal",title:"Formal votes",fmt:"num0"}});let _=kt(s[5]),p=[];for(let o=0;o<_.length;o+=1)p[o]=ni(xr(s,_,o));const g=o=>$(p[o],1,1,()=>{p[o]=null});return{c(){j(t.$$.fragment),r=y(),j(e.$$.fragment),a=y(),j(n.$$.fragment),l=y();for(let o=0;o<p.length;o+=1)p[o].c();c=Se()},l(o){D(t.$$.fragment,o),r=b(o),D(e.$$.fragment,o),a=b(o),D(n.$$.fragment,o),l=b(o);for(let u=0;u<p.length;u+=1)p[u].l(o);c=Se()},m(o,u){R(t,o,u),m(o,r,u),R(e,o,u),m(o,a,u),R(n,o,u),m(o,l,u);for(let w=0;w<p.length;w+=1)p[w]&&p[w].m(o,u);m(o,c,u),v=!0},p(o,u){if(u[0]&32){_=kt(o[5]);let w;for(w=0;w<_.length;w+=1){const B=xr(o,_,w);p[w]?(p[w].p(B,u),h(p[w],1)):(p[w]=ni(B),p[w].c(),h(p[w],1),p[w].m(c.parentNode,c))}for($e(),w=_.length;w<p.length;w+=1)g(w);ge()}},i(o){if(!v){h(t.$$.fragment,o),h(e.$$.fragment,o),h(n.$$.fragment,o);for(let u=0;u<_.length;u+=1)h(p[u]);v=!0}},o(o){$(t.$$.fragment,o),$(e.$$.fragment,o),$(n.$$.fragment,o),p=p.filter(Boolean);for(let u=0;u<p.length;u+=1)$(p[u]);v=!1},d(o){o&&(d(r),d(a),d(l),d(c)),E(t,o),E(e,o),E(n,o),Wt(p,o)}}}function rs(s){let t,r="No 2CP votes counted for this district yet.";return{c(){t=I("p"),t.textContent=r,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1l6acf0"&&(t.textContent=r),this.h()},h(){q(t,"class","markdown")},m(e,a){m(e,t,a)},p:x,i:x,o:x,d(e){e&&d(t)}}}function is(s){let t,r="Every voting centre and vote type with 2CP votes counted, with each of the two candidates' share of 2CP votes.",e,a,n,l,c=s[11]&&ai(s);return n=new or({props:{data:s[11],search:"true",rows:"20",wrapTitles:"true",$$slots:{default:[ss]},$$scope:{ctx:s}}}),{c(){t=I("p"),t.textContent=r,e=y(),c&&c.c(),a=y(),j(n.$$.fragment),this.h()},l(v){t=S(v,"P",{class:!0,"data-svelte-h":!0}),Z(t)!=="svelte-1axb7bo"&&(t.textContent=r),e=b(v),c&&c.l(v),a=b(v),D(n.$$.fragment,v),this.h()},h(){q(t,"class","markdown")},m(v,_){m(v,t,_),m(v,e,_),c&&c.m(v,_),m(v,a,_),R(n,v,_),l=!0},p(v,_){v[11]?c?(c.p(v,_),_[0]&2048&&h(c,1)):(c=ai(v),c.c(),h(c,1),c.m(a.parentNode,a)):c&&($e(),$(c,1,1,()=>{c=null}),ge());const p={};_[0]&2048&&(p.data=v[11]),_[0]&16|_[2]&4194304&&(p.$$scope={dirty:_,ctx:v}),n.$set(p)},i(v){l||(h(c),h(n.$$.fragment,v),l=!0)},o(v){$(c),$(n.$$.fragment,v),l=!1},d(v){v&&(d(t),d(e),d(a)),c&&c.d(v),E(n,v)}}}function ai(s){let t,r;return t=new Xe({props:{queryID:"tcp_venues",queryResult:s[11]}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&2048&&(n.queryResult=e[11]),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function li(s){let t,r;return t=new je({props:{id:s[79].candidate,title:s[79].candidate,contentType:"html",align:"right"}}),{c(){j(t.$$.fragment)},l(e){D(t.$$.fragment,e)},m(e,a){R(t,e,a),r=!0},p(e,a){const n={};a[0]&16&&(n.id=e[79].candidate),a[0]&16&&(n.title=e[79].candidate),t.$set(n)},i(e){r||(h(t.$$.fragment,e),r=!0)},o(e){$(t.$$.fragment,e),r=!1},d(e){E(t,e)}}}function ss(s){let t,r,e,a,n,l,c,v;t=new je({props:{id:"venue"}}),e=new je({props:{id:"section",title:"Vote type"}}),n=new je({props:{id:"tcp_votes",title:"2CP votes",fmt:"num0"}});let _=kt(s[4]),p=[];for(let o=0;o<_.length;o+=1)p[o]=li(Or(s,_,o));const g=o=>$(p[o],1,1,()=>{p[o]=null});return{c(){j(t.$$.fragment),r=y(),j(e.$$.fragment),a=y(),j(n.$$.fragment),l=y();for(let o=0;o<p.length;o+=1)p[o].c();c=Se()},l(o){D(t.$$.fragment,o),r=b(o),D(e.$$.fragment,o),a=b(o),D(n.$$.fragment,o),l=b(o);for(let u=0;u<p.length;u+=1)p[u].l(o);c=Se()},m(o,u){R(t,o,u),m(o,r,u),R(e,o,u),m(o,a,u),R(n,o,u),m(o,l,u);for(let w=0;w<p.length;w+=1)p[w]&&p[w].m(o,u);m(o,c,u),v=!0},p(o,u){if(u[0]&16){_=kt(o[4]);let w;for(w=0;w<_.length;w+=1){const B=Or(o,_,w);p[w]?(p[w].p(B,u),h(p[w],1)):(p[w]=li(B),p[w].c(),h(p[w],1),p[w].m(c.parentNode,c))}for($e(),w=_.length;w<p.length;w+=1)g(w);ge()}},i(o){if(!v){h(t.$$.fragment,o),h(e.$$.fragment,o),h(n.$$.fragment,o);for(let u=0;u<_.length;u+=1)h(p[u]);v=!0}},o(o){$(t.$$.fragment,o),$(e.$$.fragment,o),$(n.$$.fragment,o),p=p.filter(Boolean);for(let u=0;u<p.length;u+=1)$(p[u]);v=!1},d(o){o&&(d(r),d(a),d(l),d(c)),E(t,o),E(e,o),E(n,o),Wt(p,o)}}}function ns(s){var wr,br,yr,qr;let t,r,e,a,n,l,c,v,_,p,g,o=((wr=s[2][0])==null?void 0:wr.district)+"",u,w,B,ne,k,T='Legislative Assembly results for one district: the two-candidate-preferred count, then first preferences. See <a href="/vic-election-2026/districts/" class="markdown">every district</a>.',F,z,O,C,M,H,U,ae,be,oe,Ie,Et='<a href="#two-candidate-preferred">Two-candidate preferred</a>',Me,de,lt="The two-candidate-preferred (2CP) count sorts every formal ballot to whichever of two candidates it numbers higher. The VEC picks the two it expects to finish first and second. It's an early indication, not the result: the result comes from the full distribution of preferences, and the VEC notes the two can differ slightly. Shares are of the two candidates' votes; miss-sorts, which the VEC reports separately, are left out, as in the VEC's own shares. Districts where the VEC hasn't published a 2CP count have no 2CP results here.",ot,ue,me,ke,ce,ct='<a href="#first-preferences">First preferences</a>',ft,Ve,Rt='Share is of formal votes; swing is the change in share, in percentage points, since 2022 (parties by registered name, independents by name). See <a href="/vic-election-2026/statewide/first-preferences/" class="markdown">first preferences</a> for how the totals and swings are worked out.',Pe,Ce,Te,dt,He,Dt='<a href="#map">Map</a>',Ne,pe,ut='Each election-day voting centre&#39;s catchment: the part of the district closer to it than to any other centre (see the <a href="/vic-election-2026/statewide/map/" class="markdown">maps</a>), or, with &quot;Show&quot; set to centre points, each centre as a dot at its location, its area in proportion to its formal votes. Shaded by the leading candidate&#39;s party, or the chosen party&#39;s share or, with &quot;Swing&quot;, its change in share since 2022; &quot;Biggest gain&quot; and &quot;Biggest loss&quot; shade by the party whose share rose or fell most.',mt,Ye,fe,_e,Qe,Ee,Ct,Ze,Tt,ye,Ae,Oe,Fe,jt='<a href="#competition">Competition</a>',pt,ve,Je='Every candidate&#39;s share or vote count at each election-day voting centre with at least 200 formal votes, alphabetically, or best first for the party chosen under &quot;Best for&quot; (see <a href="/vic-election-2026/statewide/competition/" class="markdown">competition</a>).',We,et,xe,_t,he,Be,Re,vt,Le,St='<a href="#swing">Swing</a>',It,L,xt='Each point is a candidate&#39;s swing since 2022, in percentage points of formal votes, at one election-day voting centre, against their party&#39;s 2022 share or another party&#39;s 2026 share (see the <a href="/vic-election-2026/statewide/swing/" class="markdown">swings</a> for how to read it). Only candidates with a 2022 comparison are shown, at centres with at least 200 formal votes in both years.',Bt,Ht,ht,Ut,Ft,gt,zt,tt,ur='<a href="#voting-centres">Voting centres</a>',Qt,rt,mr='<a href="#first-preferences-1">First preferences</a>',Zt,$t,pr="Every voting centre and vote type with formal votes counted, with each candidate's share, candidates in order of district votes.",Gt,Lt,wt,Kt,it,_r='<a href="#two-candidate-preferred-1">Two-candidate preferred</a>',Xt,Ue,ze,Mt,Vt,st=typeof N<"u"&&(N.title||((br=N.og)==null?void 0:br.title))&&N.hide_title!==!0&&Pi();function di(i,f){var De;return typeof N<"u"&&(N.title||(De=N.og)!=null&&De.title)?Ai:Ni}let Pt=di()(s),nt=typeof N=="object"&&Oi(),G=s[1]&&Br(s);c=new ki({props:{status:"info",$$slots:{default:[Ui]},$$scope:{ctx:s}}});let K=s[2]&&Gr(s);B=new Ii({props:{title:(yr=s[2][0])==null?void 0:yr.district}});let qe=((qr=s[2][0])==null?void 0:qr.declared)&&Kr();O=new lr({props:{data:s[2],value:"formal",title:"Formal votes counted",fmt:"num0"}}),M=new lr({props:{data:s[2],value:"informal_rate",title:"Informal",fmt:"pct1"}}),U=new lr({props:{data:s[2],value:"reporting",title:"Counts reporting",fmt:"pct1"}});let X=s[3]&&Xr(s),Y=s[4]&&Yr(s);const vr=[Zi,Qi,zi],bt=[];function hr(i,f){var De;return((De=i[4][0])==null?void 0:De.tcp_votes)>0?0:i[4].length?1:2}ue=hr(s),me=bt[ue]=vr[ue](s);let J=s[5]&&Jr(s);Te=new or({props:{data:s[5],rows:"50",$$slots:{default:[Gi]},$$scope:{ctx:s}}});let W=s[6]&&Wr(s);_e=new Ot({props:{name:"map_level",title:"Show",defaultValue:"centre",$$slots:{default:[Ki]},$$scope:{ctx:s}}}),Ee=new Ot({props:{name:"map_party",data:s[5],value:"party",title:"Party",defaultValue:"%",$$slots:{default:[Xi]},$$scope:{ctx:s}}}),Ze=new $i({props:{name:"swing",title:"Swing"}}),ye=new Ei({props:{name:"max_opacity",title:"Opacity",min:"10",max:"100",step:"5",defaultValue:"100",showMaxMin:"false",size:"small"}});let ee=s[2][0]&&ei(s),te=s[7]&&ti(s);xe=new Ot({props:{name:"best_for",data:s[5],value:"party",title:"Best for",defaultValue:"%",$$slots:{default:[Yi]},$$scope:{ctx:s}}}),he=new Ot({props:{name:"measure",title:"Measure",defaultValue:"share",$$slots:{default:[Ji]},$$scope:{ctx:s}}}),Re=new yi({props:{data:s[7],party:s[0].best_for.value,measure:s[0].measure.value}});let re=s[8]&&ri(s);ht=new Ot({props:{name:"swing_x",data:s[8],value:"value",label:"label",title:"X axis",defaultValue:"own",$$slots:{default:[Wi]},$$scope:{ctx:s}}});let ie=s[9]&&ii(s);gt=new Ri({props:{data:s[9],x:"x",y:"swing",series:"party",seriesColors:Object.fromEntries(s[5].map(oi)),tooltipTitle:"tooltip",seriesOptions:{tooltip:{formatter:as}},outlineColor:"#888",outlineWidth:"0.5",xFmt:"0.0",yFmt:"+0.0;-0.0;0.0",xMin:"0",xAxisTitle:s[0].swing_x.value==="own"?"2022 share (%)":`${s[0].swing_x.label} (%)`,yAxisTitle:"Swing (points)",chartAreaHeight:"400",emptySet:"pass",emptyMessage:"No centre here has a 2022 comparison.",$$slots:{default:[es]},$$scope:{ctx:s}}});let se=s[10]&&si(s);wt=new or({props:{data:s[10],search:"true",rows:"50",wrapTitles:"true",$$slots:{default:[ts]},$$scope:{ctx:s}}});const gr=[is,rs],yt=[];function $r(i,f){var De;return((De=i[4][0])==null?void 0:De.tcp_votes)>0?0:1}return Ue=$r(s),ze=yt[Ue]=gr[Ue](s),{c(){st&&st.c(),t=y(),Pt.c(),r=I("meta"),e=I("meta"),nt&&nt.c(),a=Se(),n=y(),G&&G.c(),l=y(),j(c.$$.fragment),v=y(),K&&K.c(),_=y(),p=I("h1"),g=I("a"),u=P(o),w=y(),j(B.$$.fragment),ne=y(),k=I("p"),k.innerHTML=T,F=y(),qe&&qe.c(),z=y(),j(O.$$.fragment),C=y(),j(M.$$.fragment),H=y(),j(U.$$.fragment),ae=y(),X&&X.c(),be=y(),Y&&Y.c(),oe=y(),Ie=I("h2"),Ie.innerHTML=Et,Me=y(),de=I("p"),de.textContent=lt,ot=y(),me.c(),ke=y(),ce=I("h2"),ce.innerHTML=ct,ft=y(),Ve=I("p"),Ve.innerHTML=Rt,Pe=y(),J&&J.c(),Ce=y(),j(Te.$$.fragment),dt=y(),He=I("h2"),He.innerHTML=Dt,Ne=y(),pe=I("p"),pe.innerHTML=ut,mt=y(),W&&W.c(),Ye=y(),fe=I("div"),j(_e.$$.fragment),Qe=y(),j(Ee.$$.fragment),Ct=y(),j(Ze.$$.fragment),Tt=y(),j(ye.$$.fragment),Ae=y(),ee&&ee.c(),Oe=y(),Fe=I("h2"),Fe.innerHTML=jt,pt=y(),ve=I("p"),ve.innerHTML=Je,We=y(),te&&te.c(),et=y(),j(xe.$$.fragment),_t=y(),j(he.$$.fragment),Be=y(),j(Re.$$.fragment),vt=y(),Le=I("h2"),Le.innerHTML=St,It=y(),L=I("p"),L.innerHTML=xt,Bt=y(),re&&re.c(),Ht=y(),j(ht.$$.fragment),Ut=y(),ie&&ie.c(),Ft=y(),j(gt.$$.fragment),zt=y(),tt=I("h2"),tt.innerHTML=ur,Qt=y(),rt=I("h3"),rt.innerHTML=mr,Zt=y(),$t=I("p"),$t.textContent=pr,Gt=y(),se&&se.c(),Lt=y(),j(wt.$$.fragment),Kt=y(),it=I("h3"),it.innerHTML=_r,Xt=y(),ze.c(),Mt=Se(),this.h()},l(i){st&&st.l(i),t=b(i);const f=ci("svelte-2igo1p",document.head);Pt.l(f),r=S(f,"META",{name:!0,content:!0}),e=S(f,"META",{name:!0,content:!0}),nt&&nt.l(f),a=Se(),f.forEach(d),n=b(i),G&&G.l(i),l=b(i),D(c.$$.fragment,i),v=b(i),K&&K.l(i),_=b(i),p=S(i,"H1",{class:!0,id:!0});var De=le(p);g=S(De,"A",{href:!0});var Nt=le(g);u=V(Nt,o),Nt.forEach(d),De.forEach(d),w=b(i),D(B.$$.fragment,i),ne=b(i),k=S(i,"P",{class:!0,"data-svelte-h":!0}),Z(k)!=="svelte-zx3vjj"&&(k.innerHTML=T),F=b(i),qe&&qe.l(i),z=b(i),D(O.$$.fragment,i),C=b(i),D(M.$$.fragment,i),H=b(i),D(U.$$.fragment,i),ae=b(i),X&&X.l(i),be=b(i),Y&&Y.l(i),oe=b(i),Ie=S(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(Ie)!=="svelte-bm29wn"&&(Ie.innerHTML=Et),Me=b(i),de=S(i,"P",{class:!0,"data-svelte-h":!0}),Z(de)!=="svelte-x24e10"&&(de.textContent=lt),ot=b(i),me.l(i),ke=b(i),ce=S(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(ce)!=="svelte-w5oomi"&&(ce.innerHTML=ct),ft=b(i),Ve=S(i,"P",{class:!0,"data-svelte-h":!0}),Z(Ve)!=="svelte-107ov4d"&&(Ve.innerHTML=Rt),Pe=b(i),J&&J.l(i),Ce=b(i),D(Te.$$.fragment,i),dt=b(i),He=S(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(He)!=="svelte-kjjb9a"&&(He.innerHTML=Dt),Ne=b(i),pe=S(i,"P",{class:!0,"data-svelte-h":!0}),Z(pe)!=="svelte-xn0f9d"&&(pe.innerHTML=ut),mt=b(i),W&&W.l(i),Ye=b(i),fe=S(i,"DIV",{class:!0});var Ge=le(fe);D(_e.$$.fragment,Ge),Qe=b(Ge),D(Ee.$$.fragment,Ge),Ct=b(Ge),D(Ze.$$.fragment,Ge),Tt=b(Ge),D(ye.$$.fragment,Ge),Ge.forEach(d),Ae=b(i),ee&&ee.l(i),Oe=b(i),Fe=S(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(Fe)!=="svelte-wuf7nh"&&(Fe.innerHTML=jt),pt=b(i),ve=S(i,"P",{class:!0,"data-svelte-h":!0}),Z(ve)!=="svelte-mwnj4w"&&(ve.innerHTML=Je),We=b(i),te&&te.l(i),et=b(i),D(xe.$$.fragment,i),_t=b(i),D(he.$$.fragment,i),Be=b(i),D(Re.$$.fragment,i),vt=b(i),Le=S(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(Le)!=="svelte-tvxx4m"&&(Le.innerHTML=St),It=b(i),L=S(i,"P",{class:!0,"data-svelte-h":!0}),Z(L)!=="svelte-5fh8d9"&&(L.innerHTML=xt),Bt=b(i),re&&re.l(i),Ht=b(i),D(ht.$$.fragment,i),Ut=b(i),ie&&ie.l(i),Ft=b(i),D(gt.$$.fragment,i),zt=b(i),tt=S(i,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Z(tt)!=="svelte-1xm0bpp"&&(tt.innerHTML=ur),Qt=b(i),rt=S(i,"H3",{class:!0,id:!0,"data-svelte-h":!0}),Z(rt)!=="svelte-160aio0"&&(rt.innerHTML=mr),Zt=b(i),$t=S(i,"P",{class:!0,"data-svelte-h":!0}),Z($t)!=="svelte-iiiq3c"&&($t.textContent=pr),Gt=b(i),se&&se.l(i),Lt=b(i),D(wt.$$.fragment,i),Kt=b(i),it=S(i,"H3",{class:!0,id:!0,"data-svelte-h":!0}),Z(it)!=="svelte-obgy15"&&(it.innerHTML=_r),Xt=b(i),ze.l(i),Mt=Se(),this.h()},h(){q(r,"name","twitter:card"),q(r,"content","summary_large_image"),q(e,"name","twitter:site"),q(e,"content","@evidence_dev"),q(g,"href","#info0district"),q(p,"class","markdown"),q(p,"id","info0district"),q(k,"class","markdown"),q(Ie,"class","markdown"),q(Ie,"id","two-candidate-preferred"),q(de,"class","markdown"),q(ce,"class","markdown"),q(ce,"id","first-preferences"),q(Ve,"class","markdown"),q(He,"class","markdown"),q(He,"id","map"),q(pe,"class","markdown"),q(fe,"class","flex flex-wrap items-center [&_.mb-10]:mb-4 [&_.w-40]:w-24 [&_.min-w-40]:min-w-0"),q(Fe,"class","markdown"),q(Fe,"id","competition"),q(ve,"class","markdown"),q(Le,"class","markdown"),q(Le,"id","swing"),q(L,"class","markdown"),q(tt,"class","markdown"),q(tt,"id","voting-centres"),q(rt,"class","markdown"),q(rt,"id","first-preferences-1"),q($t,"class","markdown"),q(it,"class","markdown"),q(it,"id","two-candidate-preferred-1")},m(i,f){st&&st.m(i,f),m(i,t,f),Pt.m(document.head,null),A(document.head,r),A(document.head,e),nt&&nt.m(document.head,null),A(document.head,a),m(i,n,f),G&&G.m(i,f),m(i,l,f),R(c,i,f),m(i,v,f),K&&K.m(i,f),m(i,_,f),m(i,p,f),A(p,g),A(g,u),m(i,w,f),R(B,i,f),m(i,ne,f),m(i,k,f),m(i,F,f),qe&&qe.m(i,f),m(i,z,f),R(O,i,f),m(i,C,f),R(M,i,f),m(i,H,f),R(U,i,f),m(i,ae,f),X&&X.m(i,f),m(i,be,f),Y&&Y.m(i,f),m(i,oe,f),m(i,Ie,f),m(i,Me,f),m(i,de,f),m(i,ot,f),bt[ue].m(i,f),m(i,ke,f),m(i,ce,f),m(i,ft,f),m(i,Ve,f),m(i,Pe,f),J&&J.m(i,f),m(i,Ce,f),R(Te,i,f),m(i,dt,f),m(i,He,f),m(i,Ne,f),m(i,pe,f),m(i,mt,f),W&&W.m(i,f),m(i,Ye,f),m(i,fe,f),R(_e,fe,null),A(fe,Qe),R(Ee,fe,null),A(fe,Ct),R(Ze,fe,null),A(fe,Tt),R(ye,fe,null),m(i,Ae,f),ee&&ee.m(i,f),m(i,Oe,f),m(i,Fe,f),m(i,pt,f),m(i,ve,f),m(i,We,f),te&&te.m(i,f),m(i,et,f),R(xe,i,f),m(i,_t,f),R(he,i,f),m(i,Be,f),R(Re,i,f),m(i,vt,f),m(i,Le,f),m(i,It,f),m(i,L,f),m(i,Bt,f),re&&re.m(i,f),m(i,Ht,f),R(ht,i,f),m(i,Ut,f),ie&&ie.m(i,f),m(i,Ft,f),R(gt,i,f),m(i,zt,f),m(i,tt,f),m(i,Qt,f),m(i,rt,f),m(i,Zt,f),m(i,$t,f),m(i,Gt,f),se&&se.m(i,f),m(i,Lt,f),R(wt,i,f),m(i,Kt,f),m(i,it,f),m(i,Xt,f),yt[Ue].m(i,f),m(i,Mt,f),Vt=!0},p(i,f){var Rr,Dr,jr,Sr;typeof N<"u"&&(N.title||(Rr=N.og)!=null&&Rr.title)&&N.hide_title!==!0&&st.p(i,f),Pt.p(i,f),typeof N=="object"&&nt.p(i,f),i[1]?G?(G.p(i,f),f[0]&2&&h(G,1)):(G=Br(i),G.c(),h(G,1),G.m(l.parentNode,l)):G&&($e(),$(G,1,1,()=>{G=null}),ge());const De={};f[0]&2|f[2]&4194304&&(De.$$scope={dirty:f,ctx:i}),c.$set(De),i[2]?K?(K.p(i,f),f[0]&4&&h(K,1)):(K=Gr(i),K.c(),h(K,1),K.m(_.parentNode,_)):K&&($e(),$(K,1,1,()=>{K=null}),ge()),(!Vt||f[0]&4)&&o!==(o=((Dr=i[2][0])==null?void 0:Dr.district)+"")&&we(u,o);const Nt={};f[0]&4&&(Nt.title=(jr=i[2][0])==null?void 0:jr.district),B.$set(Nt),(Sr=i[2][0])!=null&&Sr.declared?qe||(qe=Kr(),qe.c(),qe.m(z.parentNode,z)):qe&&(qe.d(1),qe=null);const Ge={};f[0]&4&&(Ge.data=i[2]),O.$set(Ge);const kr={};f[0]&4&&(kr.data=i[2]),M.$set(kr);const Cr={};f[0]&4&&(Cr.data=i[2]),U.$set(Cr),i[3]?X?(X.p(i,f),f[0]&8&&h(X,1)):(X=Xr(i),X.c(),h(X,1),X.m(be.parentNode,be)):X&&($e(),$(X,1,1,()=>{X=null}),ge()),i[4]?Y?(Y.p(i,f),f[0]&16&&h(Y,1)):(Y=Yr(i),Y.c(),h(Y,1),Y.m(oe.parentNode,oe)):Y&&($e(),$(Y,1,1,()=>{Y=null}),ge());let er=ue;ue=hr(i),ue===er?bt[ue].p(i,f):($e(),$(bt[er],1,1,()=>{bt[er]=null}),ge(),me=bt[ue],me?me.p(i,f):(me=bt[ue]=vr[ue](i),me.c()),h(me,1),me.m(ke.parentNode,ke)),i[5]?J?(J.p(i,f),f[0]&32&&h(J,1)):(J=Jr(i),J.c(),h(J,1),J.m(Ce.parentNode,Ce)):J&&($e(),$(J,1,1,()=>{J=null}),ge());const tr={};f[0]&32&&(tr.data=i[5]),f[2]&4194304&&(tr.$$scope={dirty:f,ctx:i}),Te.$set(tr),i[6]?W?(W.p(i,f),f[0]&64&&h(W,1)):(W=Wr(i),W.c(),h(W,1),W.m(Ye.parentNode,Ye)):W&&($e(),$(W,1,1,()=>{W=null}),ge());const Tr={};f[2]&4194304&&(Tr.$$scope={dirty:f,ctx:i}),_e.$set(Tr);const rr={};f[0]&32&&(rr.data=i[5]),f[2]&4194304&&(rr.$$scope={dirty:f,ctx:i}),Ee.$set(rr),i[2][0]?ee?(ee.p(i,f),f[0]&4&&h(ee,1)):(ee=ei(i),ee.c(),h(ee,1),ee.m(Oe.parentNode,Oe)):ee&&($e(),$(ee,1,1,()=>{ee=null}),ge()),i[7]?te?(te.p(i,f),f[0]&128&&h(te,1)):(te=ti(i),te.c(),h(te,1),te.m(et.parentNode,et)):te&&($e(),$(te,1,1,()=>{te=null}),ge());const ir={};f[0]&32&&(ir.data=i[5]),f[2]&4194304&&(ir.$$scope={dirty:f,ctx:i}),xe.$set(ir);const Er={};f[2]&4194304&&(Er.$$scope={dirty:f,ctx:i}),he.$set(Er);const Yt={};f[0]&128&&(Yt.data=i[7]),f[0]&1&&(Yt.party=i[0].best_for.value),f[0]&1&&(Yt.measure=i[0].measure.value),Re.$set(Yt),i[8]?re?(re.p(i,f),f[0]&256&&h(re,1)):(re=ri(i),re.c(),h(re,1),re.m(Ht.parentNode,Ht)):re&&($e(),$(re,1,1,()=>{re=null}),ge());const sr={};f[0]&256&&(sr.data=i[8]),f[2]&4194304&&(sr.$$scope={dirty:f,ctx:i}),ht.$set(sr),i[9]?ie?(ie.p(i,f),f[0]&512&&h(ie,1)):(ie=ii(i),ie.c(),h(ie,1),ie.m(Ft.parentNode,Ft)):ie&&($e(),$(ie,1,1,()=>{ie=null}),ge());const At={};f[0]&512&&(At.data=i[9]),f[0]&32&&(At.seriesColors=Object.fromEntries(i[5].map(oi))),f[0]&1&&(At.xAxisTitle=i[0].swing_x.value==="own"?"2022 share (%)":`${i[0].swing_x.label} (%)`),f[2]&4194304&&(At.$$scope={dirty:f,ctx:i}),gt.$set(At),i[10]?se?(se.p(i,f),f[0]&1024&&h(se,1)):(se=si(i),se.c(),h(se,1),se.m(Lt.parentNode,Lt)):se&&($e(),$(se,1,1,()=>{se=null}),ge());const nr={};f[0]&1024&&(nr.data=i[10]),f[0]&32|f[2]&4194304&&(nr.$$scope={dirty:f,ctx:i}),wt.$set(nr);let ar=Ue;Ue=$r(i),Ue===ar?yt[Ue].p(i,f):($e(),$(yt[ar],1,1,()=>{yt[ar]=null}),ge(),ze=yt[Ue],ze?ze.p(i,f):(ze=yt[Ue]=gr[Ue](i),ze.c()),h(ze,1),ze.m(Mt.parentNode,Mt))},i(i){Vt||(h(G),h(c.$$.fragment,i),h(K),h(B.$$.fragment,i),h(O.$$.fragment,i),h(M.$$.fragment,i),h(U.$$.fragment,i),h(X),h(Y),h(me),h(J),h(Te.$$.fragment,i),h(W),h(_e.$$.fragment,i),h(Ee.$$.fragment,i),h(Ze.$$.fragment,i),h(ye.$$.fragment,i),h(ee),h(te),h(xe.$$.fragment,i),h(he.$$.fragment,i),h(Re.$$.fragment,i),h(re),h(ht.$$.fragment,i),h(ie),h(gt.$$.fragment,i),h(se),h(wt.$$.fragment,i),h(ze),Vt=!0)},o(i){$(G),$(c.$$.fragment,i),$(K),$(B.$$.fragment,i),$(O.$$.fragment,i),$(M.$$.fragment,i),$(U.$$.fragment,i),$(X),$(Y),$(me),$(J),$(Te.$$.fragment,i),$(W),$(_e.$$.fragment,i),$(Ee.$$.fragment,i),$(Ze.$$.fragment,i),$(ye.$$.fragment,i),$(ee),$(te),$(xe.$$.fragment,i),$(he.$$.fragment,i),$(Re.$$.fragment,i),$(re),$(ht.$$.fragment,i),$(ie),$(gt.$$.fragment,i),$(se),$(wt.$$.fragment,i),$(ze),Vt=!1},d(i){i&&(d(t),d(n),d(l),d(v),d(_),d(p),d(w),d(ne),d(k),d(F),d(z),d(C),d(H),d(ae),d(be),d(oe),d(Ie),d(Me),d(de),d(ot),d(ke),d(ce),d(ft),d(Ve),d(Pe),d(Ce),d(dt),d(He),d(Ne),d(pe),d(mt),d(Ye),d(fe),d(Ae),d(Oe),d(Fe),d(pt),d(ve),d(We),d(et),d(_t),d(Be),d(vt),d(Le),d(It),d(L),d(Bt),d(Ht),d(Ut),d(Ft),d(zt),d(tt),d(Qt),d(rt),d(Zt),d($t),d(Gt),d(Lt),d(Kt),d(it),d(Xt),d(Mt)),st&&st.d(i),Pt.d(i),d(r),d(e),nt&&nt.d(i),d(a),G&&G.d(i),E(c,i),K&&K.d(i),E(B,i),qe&&qe.d(i),E(O,i),E(M,i),E(U,i),X&&X.d(i),Y&&Y.d(i),bt[ue].d(i),J&&J.d(i),E(Te,i),W&&W.d(i),E(_e),E(Ee),E(Ze),E(ye),ee&&ee.d(i),te&&te.d(i),E(xe,i),E(he,i),E(Re,i),re&&re.d(i),E(ht,i),ie&&ie.d(i),E(gt,i),se&&se.d(i),E(wt,i),yt[Ue].d(i)}}}const N={},oi=s=>[s.party,s.colour],as=s=>s.value[2];function ls(s,t,r){let e,a;Ir(s,Ti,L=>r(60,e=L)),Ir(s,Fr,L=>r(64,a=L));let{data:n}=t,{data:l={},customFormattingSettings:c,__db:v,inputs:_}=n;ui(Fr,a="0fd232867cd33b74323776af294bfd95",a);let p=_i(qi(_));mi(p.subscribe(L=>r(0,_=L))),pi(gi,{getCustomFormats:()=>c.customFormats||[]});const g=(L,xt)=>Ci(v.query,L,{query_name:xt});vi(g);let o=e.params;fi(()=>!0);let u={initialData:void 0,initialError:void 0},w=Q`select * from vec.freshness`,B="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?u.initialError=l.freshness_data:u.initialData=l.freshness_data,l.freshness_columns&&(u.knownColumns=l.freshness_columns));let ne,k=!1;const T=Ke.createReactive({callback:L=>{r(1,ne=L)},execFn:g},{id:"freshness",...u});T(B,{noResolve:w,...u}),globalThis[Symbol.for("freshness")]={get value(){return ne}};let F={initialData:void 0,initialError:void 0},z=Q`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`,O=`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`;l.info_data&&(l.info_data instanceof Error?F.initialError=l.info_data:F.initialData=l.info_data,l.info_columns&&(F.knownColumns=l.info_columns));let C,M=!1;const H=Ke.createReactive({callback:L=>{r(2,C=L)},execFn:g},{id:"info",...F});H(O,{noResolve:z,...F}),globalThis[Symbol.for("info")]={get value(){return C}};let U={initialData:void 0,initialError:void 0},ae=Q`select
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
join vec.district_quality q on q.district = r.district))`;l.tcp_data&&(l.tcp_data instanceof Error?U.initialError=l.tcp_data:U.initialData=l.tcp_data,l.tcp_columns&&(U.knownColumns=l.tcp_columns));let oe,Ie=!1;const Et=Ke.createReactive({callback:L=>{r(3,oe=L)},execFn:g},{id:"tcp",...U});Et(be,{noResolve:ae,...U}),globalThis[Symbol.for("tcp")]={get value(){return oe}};let Me={initialData:void 0,initialError:void 0},de=Q`select * from (select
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
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`;l.tcp_total_data&&(l.tcp_total_data instanceof Error?Me.initialError=l.tcp_total_data:Me.initialData=l.tcp_total_data,l.tcp_total_columns&&(Me.knownColumns=l.tcp_total_columns));let ot,ue=!1;const me=Ke.createReactive({callback:L=>{r(4,ot=L)},execFn:g},{id:"tcp_total",...Me});me(lt,{noResolve:de,...Me}),globalThis[Symbol.for("tcp_total")]={get value(){return ot}};let ke={initialData:void 0,initialError:void 0},ce=Q`select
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
order by votes desc`;l.candidates_data&&(l.candidates_data instanceof Error?ke.initialError=l.candidates_data:ke.initialData=l.candidates_data,l.candidates_columns&&(ke.knownColumns=l.candidates_columns));let ft,Ve=!1;const Rt=Ke.createReactive({callback:L=>{r(5,ft=L)},execFn:g},{id:"candidates",...ke});Rt(ct,{noResolve:ce,...ke}),globalThis[Symbol.for("candidates")]={get value(){return ft}};let Pe={initialData:void 0,initialError:void 0},Ce=Q`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`,Te=`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`;l.election_day_data&&(l.election_day_data instanceof Error?Pe.initialError=l.election_day_data:Pe.initialData=l.election_day_data,l.election_day_columns&&(Pe.knownColumns=l.election_day_columns));let dt,He=!1;const Dt=Ke.createReactive({callback:L=>{r(6,dt=L)},execFn:g},{id:"election_day",...Pe});Dt(Te,{noResolve:Ce,...Pe}),globalThis[Symbol.for("election_day")]={get value(){return dt}};let Ne={initialData:void 0,initialError:void 0},pe=Q`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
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
where formal >= 200`;l.centres_data&&(l.centres_data instanceof Error?Ne.initialError=l.centres_data:Ne.initialData=l.centres_data,l.centres_columns&&(Ne.knownColumns=l.centres_columns));let mt,Ye=!1;const fe=Ke.createReactive({callback:L=>{r(7,mt=L)},execFn:g},{id:"centres",...Ne});fe(ut,{noResolve:pe,...Ne}),globalThis[Symbol.for("centres")]={get value(){return mt}};let _e={initialData:void 0,initialError:void 0},Qe=Q`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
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
order by 2`;l.against_data&&(l.against_data instanceof Error?_e.initialError=l.against_data:_e.initialData=l.against_data,l.against_columns&&(_e.knownColumns=l.against_columns));let Ct,Ze=!1;const Tt=Ke.createReactive({callback:L=>{r(8,Ct=L)},execFn:g},{id:"against",..._e});Tt(Ee,{noResolve:Qe,..._e}),globalThis[Symbol.for("against")]={get value(){return Ct}};let ye={initialData:void 0,initialError:void 0},Ae=Q`with shares as (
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
    where party = '${_.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${_.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${_.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${_.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${_.swing_x.value}' = 'own' or party <> '${_.swing_x.value}')
order by party, tooltip`,Oe=`with shares as (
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
    where party = '${_.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${_.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${_.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${_.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${_.swing_x.value}' = 'own' or party <> '${_.swing_x.value}')
order by party, tooltip`;l.swing_points_data&&(l.swing_points_data instanceof Error?ye.initialError=l.swing_points_data:ye.initialData=l.swing_points_data,l.swing_points_columns&&(ye.knownColumns=l.swing_points_columns));let Fe,jt=!1;const pt=Ke.createReactive({callback:L=>{r(9,Fe=L)},execFn:g},{id:"swing_points",...ye});pt(Oe,{noResolve:Ae,...ye}),globalThis[Symbol.for("swing_points")]={get value(){return Fe}};let ve={initialData:void 0,initialError:void 0},Je=Q`select * from (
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
order by formal desc`;l.venues_data&&(l.venues_data instanceof Error?ve.initialError=l.venues_data:ve.initialData=l.venues_data,l.venues_columns&&(ve.knownColumns=l.venues_columns));let et,xe=!1;const _t=Ke.createReactive({callback:L=>{r(10,et=L)},execFn:g},{id:"venues",...ve});_t(We,{noResolve:Je,...ve}),globalThis[Symbol.for("venues")]={get value(){return et}};let he={initialData:void 0,initialError:void 0},Be=Q`select * from (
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
order by tcp_votes desc`;l.tcp_venues_data&&(l.tcp_venues_data instanceof Error?he.initialError=l.tcp_venues_data:he.initialData=l.tcp_venues_data,l.tcp_venues_columns&&(he.knownColumns=l.tcp_venues_columns));let vt,Le=!1;const St=Ke.createReactive({callback:L=>{r(11,vt=L)},execFn:g},{id:"tcp_venues",...he});St(Re,{noResolve:Be,...he}),globalThis[Symbol.for("tcp_venues")]={get value(){return vt}};const It=L=>L?new Date(L).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return s.$$set=L=>{"data"in L&&r(13,n=L.data)},s.$$.update=()=>{s.$$.dirty[0]&8192&&r(14,{data:l={},customFormattingSettings:c,__db:v}=n,l),s.$$.dirty[0]&16384&&hi.set(Object.keys(l).length>0),s.$$.dirty[1]&536870912&&r(15,o=e.params),s.$$.dirty[0]&983040&&(w||!k?w||(T(B,{noResolve:w,...u}),r(19,k=!0)):T(B,{noResolve:w})),s.$$.dirty[0]&32768&&r(21,z=Q`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`),s.$$.dirty[0]&32768&&r(22,O=`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district`),s.$$.dirty[0]&15728640&&(z||!M?z||(H(O,{noResolve:z,...F}),r(23,M=!0)):H(O,{noResolve:z})),s.$$.dirty[0]&32768&&r(25,ae=Q`select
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
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&251658240&&(ae||!Ie?ae||(Et(be,{noResolve:ae,...U}),r(27,Ie=!0)):Et(be,{noResolve:ae})),s.$$.dirty[0]&32768&&r(29,de=Q`select * from (select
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
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(de||!ue?de||(me(lt,{noResolve:de,...Me}),r(31,ue=!0)):me(lt,{noResolve:de})),s.$$.dirty[0]&32768&&r(33,ce=Q`select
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
order by votes desc`),s.$$.dirty[1]&30&&(ce||!Ve?ce||(Rt(ct,{noResolve:ce,...ke}),r(35,Ve=!0)):Rt(ct,{noResolve:ce})),s.$$.dirty[0]&32768&&r(37,Ce=Q`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&32768&&r(38,Te=`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${o.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[1]&480&&(Ce||!He?Ce||(Dt(Te,{noResolve:Ce,...Pe}),r(39,He=!0)):Dt(Te,{noResolve:Ce})),s.$$.dirty[0]&32768&&r(41,pe=Q`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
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
where formal >= 200`),s.$$.dirty[1]&7680&&(pe||!Ye?pe||(fe(ut,{noResolve:pe,...Ne}),r(43,Ye=!0)):fe(ut,{noResolve:pe})),s.$$.dirty[0]&32768&&r(45,Qe=Q`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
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
order by 2`),s.$$.dirty[1]&122880&&(Qe||!Ze?Qe||(Tt(Ee,{noResolve:Qe,..._e}),r(47,Ze=!0)):Tt(Ee,{noResolve:Qe})),s.$$.dirty[0]&32769&&r(49,Ae=Q`with shares as (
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
    where party = '${_.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${_.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${_.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${_.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${_.swing_x.value}' = 'own' or party <> '${_.swing_x.value}')
order by party, tooltip`),s.$$.dirty[0]&32769&&r(50,Oe=`with shares as (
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
    where party = '${_.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${_.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${_.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${_.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${_.swing_x.value}' = 'own' or party <> '${_.swing_x.value}')
order by party, tooltip`),s.$$.dirty[1]&1966080&&(Ae||!jt?Ae||(pt(Oe,{noResolve:Ae,...ye}),r(51,jt=!0)):pt(Oe,{noResolve:Ae})),s.$$.dirty[0]&32768&&r(53,Je=Q`select * from (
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
order by formal desc`),s.$$.dirty[1]&31457280&&(Je||!xe?Je||(_t(We,{noResolve:Je,...ve}),r(55,xe=!0)):_t(We,{noResolve:Je})),s.$$.dirty[0]&32768&&r(57,Be=Q`select * from (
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
order by tcp_votes desc`),s.$$.dirty[1]&503316480&&(Be||!Le?Be||(St(Re,{noResolve:Be,...he}),r(59,Le=!0)):St(Re,{noResolve:Be}))},r(17,w=Q`select * from vec.freshness`),r(18,B="select * from vec.freshness"),[_,ne,C,oe,ot,ft,dt,mt,Ct,Fe,et,vt,It,n,l,o,u,w,B,k,F,z,O,M,U,ae,be,Ie,Me,de,lt,ue,ke,ce,ct,Ve,Pe,Ce,Te,He,Ne,pe,ut,Ye,_e,Qe,Ee,Ze,ye,Ae,Oe,jt,ve,Je,We,xe,he,Be,Re,Le,e]}class ys extends fr{constructor(t){super(),dr(this,t,ls,ns,cr,{data:13},null,[-1,-1,-1])}}export{ys as component};
