import{s as or,v as N,d,a as V,h as ti,f as Ee,p as ri,i as u,J as Yt,K as Ct,b as q,e as S,r as le,c as w,k as I,j as b,q as ye,t as P,u as A,g as ae,l as Rr,m as si,o as ni,n as ai}from"../chunks/scheduler.TmVIr6Aq.js";import{S as lr,i as cr,d as E,t as g,a as h,c as ge,m as R,b as j,e as D,g as $e}from"../chunks/index.0-1nZap1.js";import{t as Tt,D as ar,e as oi,s as li,Q as Qe,p as ci,b as Te,a as jr,r as Dr,C as fi}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CeKL0uCb.js";import{C as di,a as ui}from"../chunks/CellMap.UbIEbe0G.js";import{g as mi,D as Nt,a as mt}from"../chunks/Dropdown.9oqbz3Of.js";import{D as pi}from"../chunks/DotPlot.DG3vXtKl.js";import{w as _i}from"../chunks/entry.D11SRH3J.js";import{A as vi,Q as Ze}from"../chunks/QueryViewer.lyQsHIIh.js";import{h as G,p as hi}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as gi}from"../chunks/stores.D2XktpSe.js";import{S as $i}from"../chunks/Slider.B6F9hrf_.js";import{B as nr}from"../chunks/BigValue.BRvbyqhx.js";import{S as wi,R as bi}from"../chunks/ReferenceLine.BEMPeNpo.js";const{document:Xt}=mi;function Sr(s){return Xt.title=s[0],{c:N,l:N,m:N,d:N}}function yi(s){let t,i=s[0]&&Sr(s);return{c(){i&&i.c(),t=Ee()},l(e){const n=ti("svelte-1unrx3j",Xt.head);i&&i.l(n),t=Ee(),n.forEach(d)},m(e,n){i&&i.m(Xt.head,null),V(Xt.head,t)},p(e,[n]){e[0]?i||(i=Sr(e),i.c(),i.m(t.parentNode,t)):i&&(i.d(1),i=null)},i:N,o:N,d(e){i&&i.d(e),d(t)}}}function qi(s,t,i){let{title:e}=t;return ri(()=>e&&(document.title=e)),s.$$set=n=>{"title"in n&&i(0,e=n.title)},[e]}class ki extends lr{constructor(t){super(),cr(this,t,qi,yi,or,{title:0})}}function Ir(s,t,i){const e=s.slice();return e[6]=t[i],e[8]=i,e}function Fr(s,t,i){const e=s.slice();return e[6]=t[i],e[8]=i,e}function Hr(s){let t,i,e,n,a,o,c,_,m,v,y,l,p,$;function O(k,x){return k[4].votes===k[3].votes?Ti:Ci}let Z=O(s),B=Z(s),we=Tt([s[0],s[1]]),H=[];for(let k=0;k<2;k+=1)H[k]=Lr(Fr(s,we,k));let Q=Tt([s[0],s[1]]),U=[];for(let k=0;k<2;k+=1)U[k]=Mr(Ir(s,Q,k));return{c(){t=I("div"),i=I("p"),B.c(),e=b(),n=I("div");for(let k=0;k<2;k+=1)H[k].c();a=b(),o=I("div"),c=I("div"),_=b(),m=I("div"),v=b(),y=I("div"),p=b(),$=I("div");for(let k=0;k<2;k+=1)U[k].c();this.h()},l(k){t=S(k,"DIV",{class:!0});var x=le(t);i=S(x,"P",{class:!0});var T=le(i);B.l(T),T.forEach(d),e=w(x),n=S(x,"DIV",{class:!0});var C=le(n);for(let z=0;z<2;z+=1)H[z].l(C);C.forEach(d),a=w(x),o=S(x,"DIV",{class:!0,role:!0,"aria-label":!0});var F=le(o);c=S(F,"DIV",{class:!0,style:!0}),le(c).forEach(d),_=w(F),m=S(F,"DIV",{class:!0,style:!0}),le(m).forEach(d),v=w(F),y=S(F,"DIV",{class:!0}),le(y).forEach(d),F.forEach(d),p=w(x),$=S(x,"DIV",{class:!0});var ce=le($);for(let z=0;z<2;z+=1)U[z].l(ce);ce.forEach(d),x.forEach(d),this.h()},h(){q(i,"class","font-semibold mb-2"),q(n,"class","flex justify-between items-end"),q(c,"class","rounded-l"),Ct(c,"width",s[5](s[0])+"%"),Ct(c,"background",s[0].colour),q(m,"class","rounded-r"),Ct(m,"width",s[5](s[1])+"%"),Ct(m,"background",s[1].colour),q(y,"class","absolute left-1/2 -top-1 -bottom-1 w-px bg-base-content"),q(o,"class","relative flex h-3 my-1 gap-0.5"),q(o,"role","img"),q(o,"aria-label",l=s[0].candidate+" "+s[5](s[0]).toFixed(1)+"%, "+s[1].candidate+" "+s[5](s[1]).toFixed(1)+"%"),q($,"class","flex justify-between"),q(t,"class","my-4")},m(k,x){u(k,t,x),V(t,i),B.m(i,null),V(t,e),V(t,n);for(let T=0;T<2;T+=1)H[T]&&H[T].m(n,null);V(t,a),V(t,o),V(o,c),V(o,_),V(o,m),V(o,v),V(o,y),V(t,p),V(t,$);for(let T=0;T<2;T+=1)U[T]&&U[T].m($,null)},p(k,x){if(Z===(Z=O(k))&&B?B.p(k,x):(B.d(1),B=Z(k),B&&(B.c(),B.m(i,null))),x&35){we=Tt([k[0],k[1]]);let T;for(T=0;T<2;T+=1){const C=Fr(k,we,T);H[T]?H[T].p(C,x):(H[T]=Lr(C),H[T].c(),H[T].m(n,null))}for(;T<2;T+=1)H[T].d(1)}if(x&1&&Ct(c,"width",k[5](k[0])+"%"),x&1&&Ct(c,"background",k[0].colour),x&2&&Ct(m,"width",k[5](k[1])+"%"),x&2&&Ct(m,"background",k[1].colour),x&3&&l!==(l=k[0].candidate+" "+k[5](k[0]).toFixed(1)+"%, "+k[1].candidate+" "+k[5](k[1]).toFixed(1)+"%")&&q(o,"aria-label",l),x&3){Q=Tt([k[0],k[1]]);let T;for(T=0;T<2;T+=1){const C=Ir(k,Q,T);U[T]?U[T].p(C,x):(U[T]=Mr(C),U[T].c(),U[T].m($,null))}for(;T<2;T+=1)U[T].d(1)}},d(k){k&&d(t),B.d(),Yt(H,k),Yt(U,k)}}}function Ci(s){let t=s[4].candidate+"",i,e,n=s[4].party+"",a,o,c=(s[4].votes-s[3].votes).toLocaleString()+"",_,m;return{c(){i=A(t),e=A(" ("),a=A(n),o=A(") leads by "),_=A(c),m=A(" votes.")},l(v){i=P(v,t),e=P(v," ("),a=P(v,n),o=P(v,") leads by "),_=P(v,c),m=P(v," votes.")},m(v,y){u(v,i,y),u(v,e,y),u(v,a,y),u(v,o,y),u(v,_,y),u(v,m,y)},p(v,y){y&16&&t!==(t=v[4].candidate+"")&&ye(i,t),y&16&&n!==(n=v[4].party+"")&&ye(a,n),y&24&&c!==(c=(v[4].votes-v[3].votes).toLocaleString()+"")&&ye(_,c)},d(v){v&&(d(i),d(e),d(a),d(o),d(_),d(m))}}}function Ti(s){let t,i=s[4].votes.toLocaleString()+"",e,n;return{c(){t=A("Tied on "),e=A(i),n=A(" votes each.")},l(a){t=P(a,"Tied on "),e=P(a,i),n=P(a," votes each.")},m(a,o){u(a,t,o),u(a,e,o),u(a,n,o)},p(a,o){o&16&&i!==(i=a[4].votes.toLocaleString()+"")&&ye(e,i)},d(a){a&&(d(t),d(e),d(n))}}}function Lr(s){let t,i,e=s[5](s[6]).toFixed(1)+"",n,a,o,c,_=s[6].votes.toLocaleString()+"",m,v;return{c(){t=I("div"),i=I("div"),n=A(e),a=A("%"),o=b(),c=I("div"),m=A(_),v=b(),this.h()},l(y){t=S(y,"DIV",{class:!0});var l=le(t);i=S(l,"DIV",{class:!0});var p=le(i);n=P(p,e),a=P(p,"%"),p.forEach(d),o=w(l),c=S(l,"DIV",{class:!0});var $=le(c);m=P($,_),$.forEach(d),v=w(l),l.forEach(d),this.h()},h(){q(i,"class","text-xl font-semibold"),q(c,"class","text-base-content-muted"),q(t,"class",s[8]?"text-right":"")},m(y,l){u(y,t,l),V(t,i),V(i,n),V(i,a),V(t,o),V(t,c),V(c,m),V(t,v)},p(y,l){l&3&&e!==(e=y[5](y[6]).toFixed(1)+"")&&ye(n,e),l&3&&_!==(_=y[6].votes.toLocaleString()+"")&&ye(m,_)},d(y){y&&d(t)}}}function Mr(s){let t,i,e=s[6].candidate+"",n,a,o,c=s[6].party+"",_,m;return{c(){t=I("div"),i=I("div"),n=A(e),a=b(),o=I("div"),_=A(c),m=b(),this.h()},l(v){t=S(v,"DIV",{class:!0});var y=le(t);i=S(y,"DIV",{class:!0});var l=le(i);n=P(l,e),l.forEach(d),a=w(y),o=S(y,"DIV",{class:!0});var p=le(o);_=P(p,c),p.forEach(d),m=w(y),y.forEach(d),this.h()},h(){q(i,"class","font-semibold"),q(o,"class","text-base-content-muted"),q(t,"class",s[8]?"text-right":"")},m(v,y){u(v,t,y),V(t,i),V(i,n),V(t,a),V(t,o),V(o,_),V(t,m)},p(v,y){y&3&&e!==(e=v[6].candidate+"")&&ye(n,e),y&3&&c!==(c=v[6].party+"")&&ye(_,c)},d(v){v&&d(t)}}}function Ei(s){let t,i=s[2]&&Hr(s);return{c(){i&&i.c(),t=Ee()},l(e){i&&i.l(e),t=Ee()},m(e,n){i&&i.m(e,n),u(e,t,n)},p(e,[n]){e[2]?i?i.p(e,n):(i=Hr(e),i.c(),i.m(t.parentNode,t)):i&&(i.d(1),i=null)},i:N,o:N,d(e){e&&d(t),i&&i.d(e)}}}function Ri(s,t,i){let e,n,a,{a:o}=t,{b:c}=t;const _=m=>100*m.votes/m.tcp_votes;return s.$$set=m=>{"a"in m&&i(0,o=m.a),"b"in m&&i(1,c=m.b)},s.$$.update=()=>{s.$$.dirty&3&&i(2,e=(o==null?void 0:o.votes)!=null&&(c==null?void 0:c.votes)!=null),s.$$.dirty&7&&i(4,[n,a]=e&&o.votes<c.votes?[c,o]:[o,c],n,(i(3,a),i(2,e),i(0,o),i(1,c)))},[o,c,e,a,n,_]}class ji extends lr{constructor(t){super(),cr(this,t,Ri,Ei,or,{a:0,b:1})}}function Vr(s,t,i){const e=s.slice();return e[79]=t[i],e}function xr(s,t,i){const e=s.slice();return e[79]=t[i],e}function Di(s){var n;let t,i=(M.title??((n=M.og)==null?void 0:n.title))+"",e;return{c(){t=I("h1"),e=A(i),this.h()},l(a){t=S(a,"H1",{class:!0});var o=le(t);e=P(o,i),o.forEach(d),this.h()},h(){q(t,"class","title")},m(a,o){u(a,t,o),V(t,e)},p:N,d(a){a&&d(t)}}}function Si(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:N,p:N,d:N}}function Ii(s){var o;let t,i,e,n,a;return document.title=t=M.title??((o=M.og)==null?void 0:o.title),{c(){i=b(),e=I("meta"),n=b(),a=I("meta"),this.h()},l(c){i=w(c),e=S(c,"META",{property:!0,content:!0}),n=w(c),a=S(c,"META",{name:!0,content:!0}),this.h()},h(){var c,_;q(e,"property","og:title"),q(e,"content",((c=M.og)==null?void 0:c.title)??M.title),q(a,"name","twitter:title"),q(a,"content",((_=M.og)==null?void 0:_.title)??M.title)},m(c,_){u(c,i,_),u(c,e,_),u(c,n,_),u(c,a,_)},p(c,_){var m;_&0&&t!==(t=M.title??((m=M.og)==null?void 0:m.title))&&(document.title=t)},d(c){c&&(d(i),d(e),d(n),d(a))}}}function Fi(s){var a,o;let t,i,e=(M.description||((a=M.og)==null?void 0:a.description))&&Hi(),n=((o=M.og)==null?void 0:o.image)&&Li();return{c(){e&&e.c(),t=b(),n&&n.c(),i=Ee()},l(c){e&&e.l(c),t=w(c),n&&n.l(c),i=Ee()},m(c,_){e&&e.m(c,_),u(c,t,_),n&&n.m(c,_),u(c,i,_)},p(c,_){var m,v;(M.description||(m=M.og)!=null&&m.description)&&e.p(c,_),(v=M.og)!=null&&v.image&&n.p(c,_)},d(c){c&&(d(t),d(i)),e&&e.d(c),n&&n.d(c)}}}function Hi(s){let t,i,e,n,a;return{c(){t=I("meta"),i=b(),e=I("meta"),n=b(),a=I("meta"),this.h()},l(o){t=S(o,"META",{name:!0,content:!0}),i=w(o),e=S(o,"META",{property:!0,content:!0}),n=w(o),a=S(o,"META",{name:!0,content:!0}),this.h()},h(){var o,c,_;q(t,"name","description"),q(t,"content",M.description??((o=M.og)==null?void 0:o.description)),q(e,"property","og:description"),q(e,"content",((c=M.og)==null?void 0:c.description)??M.description),q(a,"name","twitter:description"),q(a,"content",((_=M.og)==null?void 0:_.description)??M.description)},m(o,c){u(o,t,c),u(o,i,c),u(o,e,c),u(o,n,c),u(o,a,c)},p:N,d(o){o&&(d(t),d(i),d(e),d(n),d(a))}}}function Li(s){let t,i,e;return{c(){t=I("meta"),i=b(),e=I("meta"),this.h()},l(n){t=S(n,"META",{property:!0,content:!0}),i=w(n),e=S(n,"META",{name:!0,content:!0}),this.h()},h(){var n,a;q(t,"property","og:image"),q(t,"content",jr((n=M.og)==null?void 0:n.image)),q(e,"name","twitter:image"),q(e,"content",jr((a=M.og)==null?void 0:a.image))},m(n,a){u(n,t,a),u(n,i,a),u(n,e,a)},p:N,d(n){n&&(d(t),d(i),d(e))}}}function Pr(s){let t,i;return t=new Ze({props:{queryID:"freshness",queryResult:s[1]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&2&&(a.queryResult=e[1]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Ar(s){let t,i=s[1][0].tcp_districts+"",e,n,a=s[12](s[1][0].oldest_tcp_update)+"",o,c;return{c(){t=A(", and "),e=A(i),n=A(" districts' 2CP counts (oldest "),o=A(a),c=A(")")},l(_){t=P(_,", and "),e=P(_,i),n=P(_," districts' 2CP counts (oldest "),o=P(_,a),c=P(_,")")},m(_,m){u(_,t,m),u(_,e,m),u(_,n,m),u(_,o,m),u(_,c,m)},p(_,m){m[0]&2&&i!==(i=_[1][0].tcp_districts+"")&&ye(e,i),m[0]&2&&a!==(a=_[12](_[1][0].oldest_tcp_update)+"")&&ye(o,a)},d(_){_&&(d(t),d(e),d(n),d(o),d(c))}}}function Mi(s){var Q,U,k,x,T;let t,i,e=s[12]((Q=s[1][0])==null?void 0:Q.results_updated)+"",n,a,o=((U=s[1][0])==null?void 0:U.districts)+"",c,_,m=s[12]((k=s[1][0])==null?void 0:k.oldest_district_update)+"",v,y,l,p=s[12]((x=s[1][0])==null?void 0:x.checked)+"",$,O,Z,B="CC BY 4.0",we,H=((T=s[1][0])==null?void 0:T.tcp_districts)&&Ar(s);return{c(){t=I("b"),i=A("VEC results as at "),n=A(e),a=A(", the latest update across "),c=A(o),_=A(" districts' first preferences (oldest "),v=A(m),y=A(")"),H&&H.c(),l=A(". Last checked "),$=A(p),O=A("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),Z=I("a"),Z.textContent=B,we=A("."),this.h()},l(C){t=S(C,"B",{});var F=le(t);i=P(F,"VEC results as at "),n=P(F,e),F.forEach(d),a=P(C,", the latest update across "),c=P(C,o),_=P(C," districts' first preferences (oldest "),v=P(C,m),y=P(C,")"),H&&H.l(C),l=P(C,". Last checked "),$=P(C,p),O=P(C,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),Z=S(C,"A",{href:!0,"data-svelte-h":!0}),ae(Z)!=="svelte-1p77iu5"&&(Z.textContent=B),we=P(C,"."),this.h()},h(){q(Z,"href","https://www.vec.vic.gov.au/Legal")},m(C,F){u(C,t,F),V(t,i),V(t,n),u(C,a,F),u(C,c,F),u(C,_,F),u(C,v,F),u(C,y,F),H&&H.m(C,F),u(C,l,F),u(C,$,F),u(C,O,F),u(C,Z,F),u(C,we,F)},p(C,F){var ce,z,at,Ne,oe;F[0]&2&&e!==(e=C[12]((ce=C[1][0])==null?void 0:ce.results_updated)+"")&&ye(n,e),F[0]&2&&o!==(o=((z=C[1][0])==null?void 0:z.districts)+"")&&ye(c,o),F[0]&2&&m!==(m=C[12]((at=C[1][0])==null?void 0:at.oldest_district_update)+"")&&ye(v,m),(Ne=C[1][0])!=null&&Ne.tcp_districts?H?H.p(C,F):(H=Ar(C),H.c(),H.m(l.parentNode,l)):H&&(H.d(1),H=null),F[0]&2&&p!==(p=C[12]((oe=C[1][0])==null?void 0:oe.checked)+"")&&ye($,p)},d(C){C&&(d(t),d(a),d(c),d(_),d(v),d(y),d(l),d($),d(O),d(Z),d(we)),H&&H.d(C)}}}function Nr(s){let t,i;return t=new Ze({props:{queryID:"info",queryResult:s[2]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&4&&(a.queryResult=e[2]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Or(s){let t,i;return t=new Ze({props:{queryID:"tcp",queryResult:s[3]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&8&&(a.queryResult=e[3]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Br(s){let t,i;return t=new Ze({props:{queryID:"tcp_total",queryResult:s[4]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&16&&(a.queryResult=e[4]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Vi(s){let t,i="No 2CP results for this district: the VEC hasn't published its 2CP count.";return{c(){t=I("p"),t.textContent=i,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),ae(t)!=="svelte-1jlptdv"&&(t.textContent=i),this.h()},h(){q(t,"class","markdown")},m(e,n){u(e,t,n)},p:N,i:N,o:N,d(e){e&&d(t)}}}function xi(s){let t,i="The VEC has published a 2CP count for this district, but no 2CP votes are counted yet.";return{c(){t=I("p"),t.textContent=i,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),ae(t)!=="svelte-xjg065"&&(t.textContent=i),this.h()},h(){q(t,"class","markdown")},m(e,n){u(e,t,n)},p:N,i:N,o:N,d(e){e&&d(t)}}}function Pi(s){let t,i;return t=new ji({props:{a:s[4][0],b:s[4][1]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&16&&(a.a=e[4][0]),n[0]&16&&(a.b=e[4][1]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Ur(s){let t,i;return t=new Ze({props:{queryID:"candidates",queryResult:s[5]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&32&&(a.queryResult=e[5]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Ai(s){let t,i,e,n,a,o,c,_,m,v,y,l;return t=new Te({props:{id:"candidate"}}),e=new Te({props:{id:"party"}}),a=new Te({props:{id:"votes",fmt:"num0"}}),c=new Te({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),m=new Te({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),y=new Te({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){D(t.$$.fragment),i=b(),D(e.$$.fragment),n=b(),D(a.$$.fragment),o=b(),D(c.$$.fragment),_=b(),D(m.$$.fragment),v=b(),D(y.$$.fragment)},l(p){j(t.$$.fragment,p),i=w(p),j(e.$$.fragment,p),n=w(p),j(a.$$.fragment,p),o=w(p),j(c.$$.fragment,p),_=w(p),j(m.$$.fragment,p),v=w(p),j(y.$$.fragment,p)},m(p,$){R(t,p,$),u(p,i,$),R(e,p,$),u(p,n,$),R(a,p,$),u(p,o,$),R(c,p,$),u(p,_,$),R(m,p,$),u(p,v,$),R(y,p,$),l=!0},p:N,i(p){l||(h(t.$$.fragment,p),h(e.$$.fragment,p),h(a.$$.fragment,p),h(c.$$.fragment,p),h(m.$$.fragment,p),h(y.$$.fragment,p),l=!0)},o(p){g(t.$$.fragment,p),g(e.$$.fragment,p),g(a.$$.fragment,p),g(c.$$.fragment,p),g(m.$$.fragment,p),g(y.$$.fragment,p),l=!1},d(p){p&&(d(i),d(n),d(o),d(_),d(v)),E(t,p),E(e,p),E(a,p),E(c,p),E(m,p),E(y,p)}}}function zr(s){let t,i;return t=new Ze({props:{queryID:"election_day",queryResult:s[6]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&64&&(a.queryResult=e[6]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Ni(s){let t,i,e,n;return t=new mt({props:{value:"centre",valueLabel:"Centre areas"}}),e=new mt({props:{value:"point",valueLabel:"Centre points"}}),{c(){D(t.$$.fragment),i=b(),D(e.$$.fragment)},l(a){j(t.$$.fragment,a),i=w(a),j(e.$$.fragment,a)},m(a,o){R(t,a,o),u(a,i,o),R(e,a,o),n=!0},p:N,i(a){n||(h(t.$$.fragment,a),h(e.$$.fragment,a),n=!0)},o(a){g(t.$$.fragment,a),g(e.$$.fragment,a),n=!1},d(a){a&&d(i),E(t,a),E(e,a)}}}function Oi(s){let t,i,e,n,a,o;return t=new mt({props:{value:"%",valueLabel:"Leading candidate"}}),e=new mt({props:{value:"+",valueLabel:"Biggest gain"}}),a=new mt({props:{value:"-",valueLabel:"Biggest loss"}}),{c(){D(t.$$.fragment),i=b(),D(e.$$.fragment),n=b(),D(a.$$.fragment)},l(c){j(t.$$.fragment,c),i=w(c),j(e.$$.fragment,c),n=w(c),j(a.$$.fragment,c)},m(c,_){R(t,c,_),u(c,i,_),R(e,c,_),u(c,n,_),R(a,c,_),o=!0},p:N,i(c){o||(h(t.$$.fragment,c),h(e.$$.fragment,c),h(a.$$.fragment,c),o=!0)},o(c){g(t.$$.fragment,c),g(e.$$.fragment,c),g(a.$$.fragment,c),o=!1},d(c){c&&(d(i),d(n)),E(t,c),E(e,c),E(a,c)}}}function Qr(s){let t,i;return t=new ui({props:{data:s[6],level:s[0].map_level.value,district:s[2][0].district,party:s[0].map_party.value,swing:s[0].swing,maxOpacity:s[0].max_opacity,height:480}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&64&&(a.data=e[6]),n[0]&1&&(a.level=e[0].map_level.value),n[0]&4&&(a.district=e[2][0].district),n[0]&1&&(a.party=e[0].map_party.value),n[0]&1&&(a.swing=e[0].swing),n[0]&1&&(a.maxOpacity=e[0].max_opacity),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Zr(s){let t,i;return t=new Ze({props:{queryID:"centres",queryResult:s[7]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&128&&(a.queryResult=e[7]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Bi(s){let t,i;return t=new mt({props:{value:"%",valueLabel:"Any (A–Z)"}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p:N,i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Ui(s){let t,i,e,n;return t=new mt({props:{value:"share",valueLabel:"Share (%)"}}),e=new mt({props:{value:"votes",valueLabel:"Votes"}}),{c(){D(t.$$.fragment),i=b(),D(e.$$.fragment)},l(a){j(t.$$.fragment,a),i=w(a),j(e.$$.fragment,a)},m(a,o){R(t,a,o),u(a,i,o),R(e,a,o),n=!0},p:N,i(a){n||(h(t.$$.fragment,a),h(e.$$.fragment,a),n=!0)},o(a){g(t.$$.fragment,a),g(e.$$.fragment,a),n=!1},d(a){a&&d(i),E(t,a),E(e,a)}}}function Gr(s){let t,i;return t=new Ze({props:{queryID:"against",queryResult:s[8]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&256&&(a.queryResult=e[8]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function zi(s){let t,i;return t=new mt({props:{value:"own",valueLabel:"Own 2022 share"}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p:N,i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Kr(s){let t,i;return t=new Ze({props:{queryID:"swing_points",queryResult:s[9]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&512&&(a.queryResult=e[9]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Qi(s){let t,i;return t=new bi({props:{y:"0"}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p:N,i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Xr(s){let t,i;return t=new Ze({props:{queryID:"venues",queryResult:s[10]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&1024&&(a.queryResult=e[10]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Yr(s){let t,i;return t=new Te({props:{id:s[79].candidate,title:s[79].candidate,contentType:"html",align:"right"}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&32&&(a.id=e[79].candidate),n[0]&32&&(a.title=e[79].candidate),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Zi(s){let t,i,e,n,a,o,c,_;t=new Te({props:{id:"venue"}}),e=new Te({props:{id:"section",title:"Vote type"}}),a=new Te({props:{id:"formal",title:"Formal votes",fmt:"num0"}});let m=Tt(s[5]),v=[];for(let l=0;l<m.length;l+=1)v[l]=Yr(xr(s,m,l));const y=l=>g(v[l],1,1,()=>{v[l]=null});return{c(){D(t.$$.fragment),i=b(),D(e.$$.fragment),n=b(),D(a.$$.fragment),o=b();for(let l=0;l<v.length;l+=1)v[l].c();c=Ee()},l(l){j(t.$$.fragment,l),i=w(l),j(e.$$.fragment,l),n=w(l),j(a.$$.fragment,l),o=w(l);for(let p=0;p<v.length;p+=1)v[p].l(l);c=Ee()},m(l,p){R(t,l,p),u(l,i,p),R(e,l,p),u(l,n,p),R(a,l,p),u(l,o,p);for(let $=0;$<v.length;$+=1)v[$]&&v[$].m(l,p);u(l,c,p),_=!0},p(l,p){if(p[0]&32){m=Tt(l[5]);let $;for($=0;$<m.length;$+=1){const O=xr(l,m,$);v[$]?(v[$].p(O,p),h(v[$],1)):(v[$]=Yr(O),v[$].c(),h(v[$],1),v[$].m(c.parentNode,c))}for($e(),$=m.length;$<v.length;$+=1)y($);ge()}},i(l){if(!_){h(t.$$.fragment,l),h(e.$$.fragment,l),h(a.$$.fragment,l);for(let p=0;p<m.length;p+=1)h(v[p]);_=!0}},o(l){g(t.$$.fragment,l),g(e.$$.fragment,l),g(a.$$.fragment,l),v=v.filter(Boolean);for(let p=0;p<v.length;p+=1)g(v[p]);_=!1},d(l){l&&(d(i),d(n),d(o),d(c)),E(t,l),E(e,l),E(a,l),Yt(v,l)}}}function Gi(s){let t,i="No 2CP votes counted for this district yet.";return{c(){t=I("p"),t.textContent=i,this.h()},l(e){t=S(e,"P",{class:!0,"data-svelte-h":!0}),ae(t)!=="svelte-1l6acf0"&&(t.textContent=i),this.h()},h(){q(t,"class","markdown")},m(e,n){u(e,t,n)},p:N,i:N,o:N,d(e){e&&d(t)}}}function Ki(s){let t,i="Every voting centre and vote type with 2CP votes counted, with each of the two candidates' share of 2CP votes.",e,n,a,o,c=s[11]&&Jr(s);return a=new ar({props:{data:s[11],search:"true",rows:"20",wrapTitles:"true",$$slots:{default:[Xi]},$$scope:{ctx:s}}}),{c(){t=I("p"),t.textContent=i,e=b(),c&&c.c(),n=b(),D(a.$$.fragment),this.h()},l(_){t=S(_,"P",{class:!0,"data-svelte-h":!0}),ae(t)!=="svelte-1axb7bo"&&(t.textContent=i),e=w(_),c&&c.l(_),n=w(_),j(a.$$.fragment,_),this.h()},h(){q(t,"class","markdown")},m(_,m){u(_,t,m),u(_,e,m),c&&c.m(_,m),u(_,n,m),R(a,_,m),o=!0},p(_,m){_[11]?c?(c.p(_,m),m[0]&2048&&h(c,1)):(c=Jr(_),c.c(),h(c,1),c.m(n.parentNode,n)):c&&($e(),g(c,1,1,()=>{c=null}),ge());const v={};m[0]&2048&&(v.data=_[11]),m[0]&16|m[2]&4194304&&(v.$$scope={dirty:m,ctx:_}),a.$set(v)},i(_){o||(h(c),h(a.$$.fragment,_),o=!0)},o(_){g(c),g(a.$$.fragment,_),o=!1},d(_){_&&(d(t),d(e),d(n)),c&&c.d(_),E(a,_)}}}function Jr(s){let t,i;return t=new Ze({props:{queryID:"tcp_venues",queryResult:s[11]}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&2048&&(a.queryResult=e[11]),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Wr(s){let t,i;return t=new Te({props:{id:s[79].candidate,title:s[79].candidate,contentType:"html",align:"right"}}),{c(){D(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,n){R(t,e,n),i=!0},p(e,n){const a={};n[0]&16&&(a.id=e[79].candidate),n[0]&16&&(a.title=e[79].candidate),t.$set(a)},i(e){i||(h(t.$$.fragment,e),i=!0)},o(e){g(t.$$.fragment,e),i=!1},d(e){E(t,e)}}}function Xi(s){let t,i,e,n,a,o,c,_;t=new Te({props:{id:"venue"}}),e=new Te({props:{id:"section",title:"Vote type"}}),a=new Te({props:{id:"tcp_votes",title:"2CP votes",fmt:"num0"}});let m=Tt(s[4]),v=[];for(let l=0;l<m.length;l+=1)v[l]=Wr(Vr(s,m,l));const y=l=>g(v[l],1,1,()=>{v[l]=null});return{c(){D(t.$$.fragment),i=b(),D(e.$$.fragment),n=b(),D(a.$$.fragment),o=b();for(let l=0;l<v.length;l+=1)v[l].c();c=Ee()},l(l){j(t.$$.fragment,l),i=w(l),j(e.$$.fragment,l),n=w(l),j(a.$$.fragment,l),o=w(l);for(let p=0;p<v.length;p+=1)v[p].l(l);c=Ee()},m(l,p){R(t,l,p),u(l,i,p),R(e,l,p),u(l,n,p),R(a,l,p),u(l,o,p);for(let $=0;$<v.length;$+=1)v[$]&&v[$].m(l,p);u(l,c,p),_=!0},p(l,p){if(p[0]&16){m=Tt(l[4]);let $;for($=0;$<m.length;$+=1){const O=Vr(l,m,$);v[$]?(v[$].p(O,p),h(v[$],1)):(v[$]=Wr(O),v[$].c(),h(v[$],1),v[$].m(c.parentNode,c))}for($e(),$=m.length;$<v.length;$+=1)y($);ge()}},i(l){if(!_){h(t.$$.fragment,l),h(e.$$.fragment,l),h(a.$$.fragment,l);for(let p=0;p<m.length;p+=1)h(v[p]);_=!0}},o(l){g(t.$$.fragment,l),g(e.$$.fragment,l),g(a.$$.fragment,l),v=v.filter(Boolean);for(let p=0;p<v.length;p+=1)g(v[p]);_=!1},d(l){l&&(d(i),d(n),d(o),d(c)),E(t,l),E(e,l),E(a,l),Yt(v,l)}}}function Yi(s){var gr,$r,wr;let t,i,e,n,a,o,c,_,m,v,y,l=((gr=s[2][0])==null?void 0:gr.district)+"",p,$,O,Z,B,we='Legislative Assembly results for one district: the two-candidate-preferred count, then first preferences. See <a href="/vic-election-2026/districts/" class="markdown">every district</a>.',H,Q,U,k,x,T,C,F,ce,z,at='<a href="#two-candidate-preferred">Two-candidate preferred</a>',Ne,oe,Ge="The two-candidate-preferred (2CP) count sorts every formal ballot to whichever of two candidates it numbers higher. The VEC picks the two it expects to finish first and second. It's an early indication, not the result: the result comes from the full distribution of preferences, and the VEC notes the two can differ slightly. Shares are of the two candidates' votes; miss-sorts, which the VEC reports separately, are left out, as in the VEC's own shares. Districts where the VEC hasn't published a 2CP count have no 2CP results here.",Ke,ue,me,Xe,fe,Ye='<a href="#first-preferences">First preferences</a>',Je,De,Rt='Share is of formal votes; swing is the change in share, in percentage points, since 2022 (parties by registered name, independents by name). See <a href="/vic-election-2026/statewide/first-preferences/" class="markdown">first preferences</a> for how the totals and swings are worked out.',pt,qe,pe,We,Re,jt='<a href="#map">Map</a>',_t,_e,et='Each election-day voting centre&#39;s catchment: the part of the district closer to it than to any other centre (see the <a href="/vic-election-2026/statewide/map/" class="markdown">maps</a>), or, with &quot;Show&quot; set to centre points, each centre as a dot at its location, its area in proportion to its formal votes. Shaded by the leading candidate&#39;s party, or the chosen party&#39;s share or, with &quot;Swing&quot;, its change in share since 2022; &quot;Biggest gain&quot; and &quot;Biggest loss&quot; shade by the party whose share rose or fell most.',tt,rt,de,Se,Oe,ve,ot,Be,Et,Ue,Ie,ke,be,Dt='<a href="#competition">Competition</a>',vt,Fe,it='Every candidate&#39;s share or vote count at each election-day voting centre with at least 200 formal votes, alphabetically, or best first for the party chosen under &quot;Best for&quot; (see <a href="/vic-election-2026/statewide/competition/" class="markdown">competition</a>).',He,Le,Me,ht,Ve,xe,he,st,je,St='<a href="#swing">Swing</a>',gt,nt,L='Each point is a candidate&#39;s swing since 2022, in percentage points of formal votes, at one election-day voting centre, against their party&#39;s 2022 share or another party&#39;s 2026 share (see the <a href="/vic-election-2026/statewide/swing/" class="markdown">swings</a> for how to read it). Only candidates with a 2022 comparison are shown, at centres with at least 200 formal votes in both years.',It,Ft,$t,Ot,Ht,wt,Bt,lt,fr='<a href="#voting-centres">Voting centres</a>',Ut,ct,dr='<a href="#first-preferences-1">First preferences</a>',zt,bt,ur="Every voting centre and vote type with formal votes counted, with each candidate's share, candidates in order of district votes.",Qt,Lt,yt,Zt,ft,mr='<a href="#two-candidate-preferred-1">Two-candidate preferred</a>',Gt,Pe,Ae,Mt,Vt,dt=typeof M<"u"&&(M.title||(($r=M.og)==null?void 0:$r.title))&&M.hide_title!==!0&&Di();function ii(r,f){var Ce;return typeof M<"u"&&(M.title||(Ce=M.og)!=null&&Ce.title)?Ii:Si}let xt=ii()(s),ut=typeof M=="object"&&Fi(),K=s[1]&&Pr(s);c=new vi({props:{status:"info",$$slots:{default:[Mi]},$$scope:{ctx:s}}});let X=s[2]&&Nr(s);O=new ki({props:{title:(wr=s[2][0])==null?void 0:wr.district}}),Q=new nr({props:{data:s[2],value:"formal",title:"Formal votes counted",fmt:"num0"}}),k=new nr({props:{data:s[2],value:"informal_rate",title:"Informal",fmt:"pct1"}}),T=new nr({props:{data:s[2],value:"reporting",title:"Counts reporting",fmt:"pct1"}});let Y=s[3]&&Or(s),J=s[4]&&Br(s);const pr=[Pi,xi,Vi],qt=[];function _r(r,f){var Ce;return((Ce=r[4][0])==null?void 0:Ce.tcp_votes)>0?0:r[4].length?1:2}ue=_r(s),me=qt[ue]=pr[ue](s);let W=s[5]&&Ur(s);pe=new ar({props:{data:s[5],rows:"50",$$slots:{default:[Ai]},$$scope:{ctx:s}}});let ee=s[6]&&zr(s);Se=new Nt({props:{name:"map_level",title:"Show",defaultValue:"centre",$$slots:{default:[Ni]},$$scope:{ctx:s}}}),ve=new Nt({props:{name:"map_party",data:s[5],value:"party",title:"Party",defaultValue:"%",$$slots:{default:[Oi]},$$scope:{ctx:s}}}),Be=new di({props:{name:"swing",title:"Swing"}}),Ue=new $i({props:{name:"max_opacity",title:"Opacity",min:"10",max:"100",step:"5",defaultValue:"100",showMaxMin:"false",size:"small"}});let te=s[2][0]&&Qr(s),re=s[7]&&Zr(s);Me=new Nt({props:{name:"best_for",data:s[5],value:"party",title:"Best for",defaultValue:"%",$$slots:{default:[Bi]},$$scope:{ctx:s}}}),Ve=new Nt({props:{name:"measure",title:"Measure",defaultValue:"share",$$slots:{default:[Ui]},$$scope:{ctx:s}}}),he=new pi({props:{data:s[7],party:s[0].best_for.value,measure:s[0].measure.value}});let ie=s[8]&&Gr(s);$t=new Nt({props:{name:"swing_x",data:s[8],value:"value",label:"label",title:"X axis",defaultValue:"own",$$slots:{default:[zi]},$$scope:{ctx:s}}});let se=s[9]&&Kr(s);wt=new wi({props:{data:s[9],x:"x",y:"swing",series:"party",seriesColors:Object.fromEntries(s[5].map(ei)),tooltipTitle:"tooltip",seriesOptions:{tooltip:{formatter:Ji}},outlineColor:"#888",outlineWidth:"0.5",xFmt:"0.0",yFmt:"+0.0;-0.0;0.0",xMin:"0",xAxisTitle:s[0].swing_x.value==="own"?"2022 share (%)":`${s[0].swing_x.label} (%)`,yAxisTitle:"Swing (points)",chartAreaHeight:"400",emptySet:"pass",emptyMessage:"No centre here has a 2022 comparison.",$$slots:{default:[Qi]},$$scope:{ctx:s}}});let ne=s[10]&&Xr(s);yt=new ar({props:{data:s[10],search:"true",rows:"50",wrapTitles:"true",$$slots:{default:[Zi]},$$scope:{ctx:s}}});const vr=[Ki,Gi],kt=[];function hr(r,f){var Ce;return((Ce=r[4][0])==null?void 0:Ce.tcp_votes)>0?0:1}return Pe=hr(s),Ae=kt[Pe]=vr[Pe](s),{c(){dt&&dt.c(),t=b(),xt.c(),i=I("meta"),e=I("meta"),ut&&ut.c(),n=Ee(),a=b(),K&&K.c(),o=b(),D(c.$$.fragment),_=b(),X&&X.c(),m=b(),v=I("h1"),y=I("a"),p=A(l),$=b(),D(O.$$.fragment),Z=b(),B=I("p"),B.innerHTML=we,H=b(),D(Q.$$.fragment),U=b(),D(k.$$.fragment),x=b(),D(T.$$.fragment),C=b(),Y&&Y.c(),F=b(),J&&J.c(),ce=b(),z=I("h2"),z.innerHTML=at,Ne=b(),oe=I("p"),oe.textContent=Ge,Ke=b(),me.c(),Xe=b(),fe=I("h2"),fe.innerHTML=Ye,Je=b(),De=I("p"),De.innerHTML=Rt,pt=b(),W&&W.c(),qe=b(),D(pe.$$.fragment),We=b(),Re=I("h2"),Re.innerHTML=jt,_t=b(),_e=I("p"),_e.innerHTML=et,tt=b(),ee&&ee.c(),rt=b(),de=I("div"),D(Se.$$.fragment),Oe=b(),D(ve.$$.fragment),ot=b(),D(Be.$$.fragment),Et=b(),D(Ue.$$.fragment),Ie=b(),te&&te.c(),ke=b(),be=I("h2"),be.innerHTML=Dt,vt=b(),Fe=I("p"),Fe.innerHTML=it,He=b(),re&&re.c(),Le=b(),D(Me.$$.fragment),ht=b(),D(Ve.$$.fragment),xe=b(),D(he.$$.fragment),st=b(),je=I("h2"),je.innerHTML=St,gt=b(),nt=I("p"),nt.innerHTML=L,It=b(),ie&&ie.c(),Ft=b(),D($t.$$.fragment),Ot=b(),se&&se.c(),Ht=b(),D(wt.$$.fragment),Bt=b(),lt=I("h2"),lt.innerHTML=fr,Ut=b(),ct=I("h3"),ct.innerHTML=dr,zt=b(),bt=I("p"),bt.textContent=ur,Qt=b(),ne&&ne.c(),Lt=b(),D(yt.$$.fragment),Zt=b(),ft=I("h3"),ft.innerHTML=mr,Gt=b(),Ae.c(),Mt=Ee(),this.h()},l(r){dt&&dt.l(r),t=w(r);const f=ti("svelte-2igo1p",document.head);xt.l(f),i=S(f,"META",{name:!0,content:!0}),e=S(f,"META",{name:!0,content:!0}),ut&&ut.l(f),n=Ee(),f.forEach(d),a=w(r),K&&K.l(r),o=w(r),j(c.$$.fragment,r),_=w(r),X&&X.l(r),m=w(r),v=S(r,"H1",{class:!0,id:!0});var Ce=le(v);y=S(Ce,"A",{href:!0});var Pt=le(y);p=P(Pt,l),Pt.forEach(d),Ce.forEach(d),$=w(r),j(O.$$.fragment,r),Z=w(r),B=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(B)!=="svelte-zx3vjj"&&(B.innerHTML=we),H=w(r),j(Q.$$.fragment,r),U=w(r),j(k.$$.fragment,r),x=w(r),j(T.$$.fragment,r),C=w(r),Y&&Y.l(r),F=w(r),J&&J.l(r),ce=w(r),z=S(r,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ae(z)!=="svelte-bm29wn"&&(z.innerHTML=at),Ne=w(r),oe=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(oe)!=="svelte-x24e10"&&(oe.textContent=Ge),Ke=w(r),me.l(r),Xe=w(r),fe=S(r,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ae(fe)!=="svelte-w5oomi"&&(fe.innerHTML=Ye),Je=w(r),De=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(De)!=="svelte-107ov4d"&&(De.innerHTML=Rt),pt=w(r),W&&W.l(r),qe=w(r),j(pe.$$.fragment,r),We=w(r),Re=S(r,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ae(Re)!=="svelte-kjjb9a"&&(Re.innerHTML=jt),_t=w(r),_e=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(_e)!=="svelte-xn0f9d"&&(_e.innerHTML=et),tt=w(r),ee&&ee.l(r),rt=w(r),de=S(r,"DIV",{class:!0});var ze=le(de);j(Se.$$.fragment,ze),Oe=w(ze),j(ve.$$.fragment,ze),ot=w(ze),j(Be.$$.fragment,ze),Et=w(ze),j(Ue.$$.fragment,ze),ze.forEach(d),Ie=w(r),te&&te.l(r),ke=w(r),be=S(r,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ae(be)!=="svelte-wuf7nh"&&(be.innerHTML=Dt),vt=w(r),Fe=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(Fe)!=="svelte-mwnj4w"&&(Fe.innerHTML=it),He=w(r),re&&re.l(r),Le=w(r),j(Me.$$.fragment,r),ht=w(r),j(Ve.$$.fragment,r),xe=w(r),j(he.$$.fragment,r),st=w(r),je=S(r,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ae(je)!=="svelte-tvxx4m"&&(je.innerHTML=St),gt=w(r),nt=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(nt)!=="svelte-5fh8d9"&&(nt.innerHTML=L),It=w(r),ie&&ie.l(r),Ft=w(r),j($t.$$.fragment,r),Ot=w(r),se&&se.l(r),Ht=w(r),j(wt.$$.fragment,r),Bt=w(r),lt=S(r,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ae(lt)!=="svelte-1xm0bpp"&&(lt.innerHTML=fr),Ut=w(r),ct=S(r,"H3",{class:!0,id:!0,"data-svelte-h":!0}),ae(ct)!=="svelte-160aio0"&&(ct.innerHTML=dr),zt=w(r),bt=S(r,"P",{class:!0,"data-svelte-h":!0}),ae(bt)!=="svelte-iiiq3c"&&(bt.textContent=ur),Qt=w(r),ne&&ne.l(r),Lt=w(r),j(yt.$$.fragment,r),Zt=w(r),ft=S(r,"H3",{class:!0,id:!0,"data-svelte-h":!0}),ae(ft)!=="svelte-obgy15"&&(ft.innerHTML=mr),Gt=w(r),Ae.l(r),Mt=Ee(),this.h()},h(){q(i,"name","twitter:card"),q(i,"content","summary_large_image"),q(e,"name","twitter:site"),q(e,"content","@evidence_dev"),q(y,"href","#info0district"),q(v,"class","markdown"),q(v,"id","info0district"),q(B,"class","markdown"),q(z,"class","markdown"),q(z,"id","two-candidate-preferred"),q(oe,"class","markdown"),q(fe,"class","markdown"),q(fe,"id","first-preferences"),q(De,"class","markdown"),q(Re,"class","markdown"),q(Re,"id","map"),q(_e,"class","markdown"),q(de,"class","flex flex-wrap items-center [&_.mb-10]:mb-4 [&_.w-40]:w-24 [&_.min-w-40]:min-w-0"),q(be,"class","markdown"),q(be,"id","competition"),q(Fe,"class","markdown"),q(je,"class","markdown"),q(je,"id","swing"),q(nt,"class","markdown"),q(lt,"class","markdown"),q(lt,"id","voting-centres"),q(ct,"class","markdown"),q(ct,"id","first-preferences-1"),q(bt,"class","markdown"),q(ft,"class","markdown"),q(ft,"id","two-candidate-preferred-1")},m(r,f){dt&&dt.m(r,f),u(r,t,f),xt.m(document.head,null),V(document.head,i),V(document.head,e),ut&&ut.m(document.head,null),V(document.head,n),u(r,a,f),K&&K.m(r,f),u(r,o,f),R(c,r,f),u(r,_,f),X&&X.m(r,f),u(r,m,f),u(r,v,f),V(v,y),V(y,p),u(r,$,f),R(O,r,f),u(r,Z,f),u(r,B,f),u(r,H,f),R(Q,r,f),u(r,U,f),R(k,r,f),u(r,x,f),R(T,r,f),u(r,C,f),Y&&Y.m(r,f),u(r,F,f),J&&J.m(r,f),u(r,ce,f),u(r,z,f),u(r,Ne,f),u(r,oe,f),u(r,Ke,f),qt[ue].m(r,f),u(r,Xe,f),u(r,fe,f),u(r,Je,f),u(r,De,f),u(r,pt,f),W&&W.m(r,f),u(r,qe,f),R(pe,r,f),u(r,We,f),u(r,Re,f),u(r,_t,f),u(r,_e,f),u(r,tt,f),ee&&ee.m(r,f),u(r,rt,f),u(r,de,f),R(Se,de,null),V(de,Oe),R(ve,de,null),V(de,ot),R(Be,de,null),V(de,Et),R(Ue,de,null),u(r,Ie,f),te&&te.m(r,f),u(r,ke,f),u(r,be,f),u(r,vt,f),u(r,Fe,f),u(r,He,f),re&&re.m(r,f),u(r,Le,f),R(Me,r,f),u(r,ht,f),R(Ve,r,f),u(r,xe,f),R(he,r,f),u(r,st,f),u(r,je,f),u(r,gt,f),u(r,nt,f),u(r,It,f),ie&&ie.m(r,f),u(r,Ft,f),R($t,r,f),u(r,Ot,f),se&&se.m(r,f),u(r,Ht,f),R(wt,r,f),u(r,Bt,f),u(r,lt,f),u(r,Ut,f),u(r,ct,f),u(r,zt,f),u(r,bt,f),u(r,Qt,f),ne&&ne.m(r,f),u(r,Lt,f),R(yt,r,f),u(r,Zt,f),u(r,ft,f),u(r,Gt,f),kt[Pe].m(r,f),u(r,Mt,f),Vt=!0},p(r,f){var Cr,Tr,Er;typeof M<"u"&&(M.title||(Cr=M.og)!=null&&Cr.title)&&M.hide_title!==!0&&dt.p(r,f),xt.p(r,f),typeof M=="object"&&ut.p(r,f),r[1]?K?(K.p(r,f),f[0]&2&&h(K,1)):(K=Pr(r),K.c(),h(K,1),K.m(o.parentNode,o)):K&&($e(),g(K,1,1,()=>{K=null}),ge());const Ce={};f[0]&2|f[2]&4194304&&(Ce.$$scope={dirty:f,ctx:r}),c.$set(Ce),r[2]?X?(X.p(r,f),f[0]&4&&h(X,1)):(X=Nr(r),X.c(),h(X,1),X.m(m.parentNode,m)):X&&($e(),g(X,1,1,()=>{X=null}),ge()),(!Vt||f[0]&4)&&l!==(l=((Tr=r[2][0])==null?void 0:Tr.district)+"")&&ye(p,l);const Pt={};f[0]&4&&(Pt.title=(Er=r[2][0])==null?void 0:Er.district),O.$set(Pt);const ze={};f[0]&4&&(ze.data=r[2]),Q.$set(ze);const br={};f[0]&4&&(br.data=r[2]),k.$set(br);const yr={};f[0]&4&&(yr.data=r[2]),T.$set(yr),r[3]?Y?(Y.p(r,f),f[0]&8&&h(Y,1)):(Y=Or(r),Y.c(),h(Y,1),Y.m(F.parentNode,F)):Y&&($e(),g(Y,1,1,()=>{Y=null}),ge()),r[4]?J?(J.p(r,f),f[0]&16&&h(J,1)):(J=Br(r),J.c(),h(J,1),J.m(ce.parentNode,ce)):J&&($e(),g(J,1,1,()=>{J=null}),ge());let Jt=ue;ue=_r(r),ue===Jt?qt[ue].p(r,f):($e(),g(qt[Jt],1,1,()=>{qt[Jt]=null}),ge(),me=qt[ue],me?me.p(r,f):(me=qt[ue]=pr[ue](r),me.c()),h(me,1),me.m(Xe.parentNode,Xe)),r[5]?W?(W.p(r,f),f[0]&32&&h(W,1)):(W=Ur(r),W.c(),h(W,1),W.m(qe.parentNode,qe)):W&&($e(),g(W,1,1,()=>{W=null}),ge());const Wt={};f[0]&32&&(Wt.data=r[5]),f[2]&4194304&&(Wt.$$scope={dirty:f,ctx:r}),pe.$set(Wt),r[6]?ee?(ee.p(r,f),f[0]&64&&h(ee,1)):(ee=zr(r),ee.c(),h(ee,1),ee.m(rt.parentNode,rt)):ee&&($e(),g(ee,1,1,()=>{ee=null}),ge());const qr={};f[2]&4194304&&(qr.$$scope={dirty:f,ctx:r}),Se.$set(qr);const er={};f[0]&32&&(er.data=r[5]),f[2]&4194304&&(er.$$scope={dirty:f,ctx:r}),ve.$set(er),r[2][0]?te?(te.p(r,f),f[0]&4&&h(te,1)):(te=Qr(r),te.c(),h(te,1),te.m(ke.parentNode,ke)):te&&($e(),g(te,1,1,()=>{te=null}),ge()),r[7]?re?(re.p(r,f),f[0]&128&&h(re,1)):(re=Zr(r),re.c(),h(re,1),re.m(Le.parentNode,Le)):re&&($e(),g(re,1,1,()=>{re=null}),ge());const tr={};f[0]&32&&(tr.data=r[5]),f[2]&4194304&&(tr.$$scope={dirty:f,ctx:r}),Me.$set(tr);const kr={};f[2]&4194304&&(kr.$$scope={dirty:f,ctx:r}),Ve.$set(kr);const Kt={};f[0]&128&&(Kt.data=r[7]),f[0]&1&&(Kt.party=r[0].best_for.value),f[0]&1&&(Kt.measure=r[0].measure.value),he.$set(Kt),r[8]?ie?(ie.p(r,f),f[0]&256&&h(ie,1)):(ie=Gr(r),ie.c(),h(ie,1),ie.m(Ft.parentNode,Ft)):ie&&($e(),g(ie,1,1,()=>{ie=null}),ge());const rr={};f[0]&256&&(rr.data=r[8]),f[2]&4194304&&(rr.$$scope={dirty:f,ctx:r}),$t.$set(rr),r[9]?se?(se.p(r,f),f[0]&512&&h(se,1)):(se=Kr(r),se.c(),h(se,1),se.m(Ht.parentNode,Ht)):se&&($e(),g(se,1,1,()=>{se=null}),ge());const At={};f[0]&512&&(At.data=r[9]),f[0]&32&&(At.seriesColors=Object.fromEntries(r[5].map(ei))),f[0]&1&&(At.xAxisTitle=r[0].swing_x.value==="own"?"2022 share (%)":`${r[0].swing_x.label} (%)`),f[2]&4194304&&(At.$$scope={dirty:f,ctx:r}),wt.$set(At),r[10]?ne?(ne.p(r,f),f[0]&1024&&h(ne,1)):(ne=Xr(r),ne.c(),h(ne,1),ne.m(Lt.parentNode,Lt)):ne&&($e(),g(ne,1,1,()=>{ne=null}),ge());const ir={};f[0]&1024&&(ir.data=r[10]),f[0]&32|f[2]&4194304&&(ir.$$scope={dirty:f,ctx:r}),yt.$set(ir);let sr=Pe;Pe=hr(r),Pe===sr?kt[Pe].p(r,f):($e(),g(kt[sr],1,1,()=>{kt[sr]=null}),ge(),Ae=kt[Pe],Ae?Ae.p(r,f):(Ae=kt[Pe]=vr[Pe](r),Ae.c()),h(Ae,1),Ae.m(Mt.parentNode,Mt))},i(r){Vt||(h(K),h(c.$$.fragment,r),h(X),h(O.$$.fragment,r),h(Q.$$.fragment,r),h(k.$$.fragment,r),h(T.$$.fragment,r),h(Y),h(J),h(me),h(W),h(pe.$$.fragment,r),h(ee),h(Se.$$.fragment,r),h(ve.$$.fragment,r),h(Be.$$.fragment,r),h(Ue.$$.fragment,r),h(te),h(re),h(Me.$$.fragment,r),h(Ve.$$.fragment,r),h(he.$$.fragment,r),h(ie),h($t.$$.fragment,r),h(se),h(wt.$$.fragment,r),h(ne),h(yt.$$.fragment,r),h(Ae),Vt=!0)},o(r){g(K),g(c.$$.fragment,r),g(X),g(O.$$.fragment,r),g(Q.$$.fragment,r),g(k.$$.fragment,r),g(T.$$.fragment,r),g(Y),g(J),g(me),g(W),g(pe.$$.fragment,r),g(ee),g(Se.$$.fragment,r),g(ve.$$.fragment,r),g(Be.$$.fragment,r),g(Ue.$$.fragment,r),g(te),g(re),g(Me.$$.fragment,r),g(Ve.$$.fragment,r),g(he.$$.fragment,r),g(ie),g($t.$$.fragment,r),g(se),g(wt.$$.fragment,r),g(ne),g(yt.$$.fragment,r),g(Ae),Vt=!1},d(r){r&&(d(t),d(a),d(o),d(_),d(m),d(v),d($),d(Z),d(B),d(H),d(U),d(x),d(C),d(F),d(ce),d(z),d(Ne),d(oe),d(Ke),d(Xe),d(fe),d(Je),d(De),d(pt),d(qe),d(We),d(Re),d(_t),d(_e),d(tt),d(rt),d(de),d(Ie),d(ke),d(be),d(vt),d(Fe),d(He),d(Le),d(ht),d(xe),d(st),d(je),d(gt),d(nt),d(It),d(Ft),d(Ot),d(Ht),d(Bt),d(lt),d(Ut),d(ct),d(zt),d(bt),d(Qt),d(Lt),d(Zt),d(ft),d(Gt),d(Mt)),dt&&dt.d(r),xt.d(r),d(i),d(e),ut&&ut.d(r),d(n),K&&K.d(r),E(c,r),X&&X.d(r),E(O,r),E(Q,r),E(k,r),E(T,r),Y&&Y.d(r),J&&J.d(r),qt[ue].d(r),W&&W.d(r),E(pe,r),ee&&ee.d(r),E(Se),E(ve),E(Be),E(Ue),te&&te.d(r),re&&re.d(r),E(Me,r),E(Ve,r),E(he,r),ie&&ie.d(r),E($t,r),se&&se.d(r),E(wt,r),ne&&ne.d(r),E(yt,r),kt[Pe].d(r)}}}const M={},ei=s=>[s.party,s.colour],Ji=s=>s.value[2];function Wi(s,t,i){let e,n;Rr(s,gi,L=>i(60,e=L)),Rr(s,Dr,L=>i(64,n=L));let{data:a}=t,{data:o={},customFormattingSettings:c,__db:_,inputs:m}=a;si(Dr,n="0fd232867cd33b74323776af294bfd95",n);let v=oi(_i(m));ni(v.subscribe(L=>i(0,m=L))),ai(fi,{getCustomFormats:()=>c.customFormats||[]});const y=(L,It)=>hi(_.query,L,{query_name:It});li(y);let l=e.params;ri(()=>!0);let p={initialData:void 0,initialError:void 0},$=G`select * from vec.freshness`,O="select * from vec.freshness";o.freshness_data&&(o.freshness_data instanceof Error?p.initialError=o.freshness_data:p.initialData=o.freshness_data,o.freshness_columns&&(p.knownColumns=o.freshness_columns));let Z,B=!1;const we=Qe.createReactive({callback:L=>{i(1,Z=L)},execFn:y},{id:"freshness",...p});we(O,{noResolve:$,...p}),globalThis[Symbol.for("freshness")]={get value(){return Z}};let H={initialData:void 0,initialError:void 0},Q=G`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district`,U=`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district`;o.info_data&&(o.info_data instanceof Error?H.initialError=o.info_data:H.initialData=o.info_data,o.info_columns&&(H.knownColumns=o.info_columns));let k,x=!1;const T=Qe.createReactive({callback:L=>{i(2,k=L)},execFn:y},{id:"info",...H});T(U,{noResolve:Q,...H}),globalThis[Symbol.for("info")]={get value(){return k}};let C={initialData:void 0,initialError:void 0},F=G`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`,ce=`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`;o.tcp_data&&(o.tcp_data instanceof Error?C.initialError=o.tcp_data:C.initialData=o.tcp_data,o.tcp_columns&&(C.knownColumns=o.tcp_columns));let z,at=!1;const Ne=Qe.createReactive({callback:L=>{i(3,z=L)},execFn:y},{id:"tcp",...C});Ne(ce,{noResolve:F,...C}),globalThis[Symbol.for("tcp")]={get value(){return z}};let oe={initialData:void 0,initialError:void 0},Ge=G`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`,Ke=`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`;o.tcp_total_data&&(o.tcp_total_data instanceof Error?oe.initialError=o.tcp_total_data:oe.initialData=o.tcp_total_data,o.tcp_total_columns&&(oe.knownColumns=o.tcp_total_columns));let ue,me=!1;const Xe=Qe.createReactive({callback:L=>{i(4,ue=L)},execFn:y},{id:"tcp_total",...oe});Xe(Ke,{noResolve:Ge,...oe}),globalThis[Symbol.for("tcp_total")]={get value(){return ue}};let fe={initialData:void 0,initialError:void 0},Ye=G`select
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`,Je=`select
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`;o.candidates_data&&(o.candidates_data instanceof Error?fe.initialError=o.candidates_data:fe.initialData=o.candidates_data,o.candidates_columns&&(fe.knownColumns=o.candidates_columns));let De,Rt=!1;const pt=Qe.createReactive({callback:L=>{i(5,De=L)},execFn:y},{id:"candidates",...fe});pt(Je,{noResolve:Ye,...fe}),globalThis[Symbol.for("candidates")]={get value(){return De}};let qe={initialData:void 0,initialError:void 0},pe=G`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`,We=`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`;o.election_day_data&&(o.election_day_data instanceof Error?qe.initialError=o.election_day_data:qe.initialData=o.election_day_data,o.election_day_columns&&(qe.knownColumns=o.election_day_columns));let Re,jt=!1;const _t=Qe.createReactive({callback:L=>{i(6,Re=L)},execFn:y},{id:"election_day",...qe});_t(We,{noResolve:pe,...qe}),globalThis[Symbol.for("election_day")]={get value(){return Re}};let _e={initialData:void 0,initialError:void 0},et=G`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`,tt=`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`;o.centres_data&&(o.centres_data instanceof Error?_e.initialError=o.centres_data:_e.initialData=o.centres_data,o.centres_columns&&(_e.knownColumns=o.centres_columns));let rt,de=!1;const Se=Qe.createReactive({callback:L=>{i(7,rt=L)},execFn:y},{id:"centres",..._e});Se(tt,{noResolve:et,..._e}),globalThis[Symbol.for("centres")]={get value(){return rt}};let Oe={initialData:void 0,initialError:void 0},ve=G`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`,ot=`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`;o.against_data&&(o.against_data instanceof Error?Oe.initialError=o.against_data:Oe.initialData=o.against_data,o.against_columns&&(Oe.knownColumns=o.against_columns));let Be,Et=!1;const Ue=Qe.createReactive({callback:L=>{i(8,Be=L)},execFn:y},{id:"against",...Oe});Ue(ot,{noResolve:ve,...Oe}),globalThis[Symbol.for("against")]={get value(){return Be}};let Ie={initialData:void 0,initialError:void 0},ke=G`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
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
order by party, tooltip`,be=`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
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
order by party, tooltip`;o.swing_points_data&&(o.swing_points_data instanceof Error?Ie.initialError=o.swing_points_data:Ie.initialData=o.swing_points_data,o.swing_points_columns&&(Ie.knownColumns=o.swing_points_columns));let Dt,vt=!1;const Fe=Qe.createReactive({callback:L=>{i(9,Dt=L)},execFn:y},{id:"swing_points",...Ie});Fe(be,{noResolve:ke,...Ie}),globalThis[Symbol.for("swing_points")]={get value(){return Dt}};let it={initialData:void 0,initialError:void 0},He=G`select * from (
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
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`,Le=`select * from (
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
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`;o.venues_data&&(o.venues_data instanceof Error?it.initialError=o.venues_data:it.initialData=o.venues_data,o.venues_columns&&(it.knownColumns=o.venues_columns));let Me,ht=!1;const Ve=Qe.createReactive({callback:L=>{i(10,Me=L)},execFn:y},{id:"venues",...it});Ve(Le,{noResolve:He,...it}),globalThis[Symbol.for("venues")]={get value(){return Me}};let xe={initialData:void 0,initialError:void 0},he=G`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`,st=`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`;o.tcp_venues_data&&(o.tcp_venues_data instanceof Error?xe.initialError=o.tcp_venues_data:xe.initialData=o.tcp_venues_data,o.tcp_venues_columns&&(xe.knownColumns=o.tcp_venues_columns));let je,St=!1;const gt=Qe.createReactive({callback:L=>{i(11,je=L)},execFn:y},{id:"tcp_venues",...xe});gt(st,{noResolve:he,...xe}),globalThis[Symbol.for("tcp_venues")]={get value(){return je}};const nt=L=>L?new Date(L).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return s.$$set=L=>{"data"in L&&i(13,a=L.data)},s.$$.update=()=>{s.$$.dirty[0]&8192&&i(14,{data:o={},customFormattingSettings:c,__db:_}=a,o),s.$$.dirty[0]&16384&&ci.set(Object.keys(o).length>0),s.$$.dirty[1]&536870912&&i(15,l=e.params),s.$$.dirty[0]&983040&&($||!B?$||(we(O,{noResolve:$,...p}),i(19,B=!0)):we(O,{noResolve:$})),s.$$.dirty[0]&32768&&i(21,Q=G`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district`),s.$$.dirty[0]&32768&&i(22,U=`select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district`),s.$$.dirty[0]&15728640&&(Q||!x?Q||(T(U,{noResolve:Q,...H}),i(23,x=!0)):T(U,{noResolve:Q})),s.$$.dirty[0]&32768&&i(25,F=G`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&32768&&i(26,ce=`select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&251658240&&(F||!at?F||(Ne(ce,{noResolve:F,...C}),i(27,at=!0)):Ne(ce,{noResolve:F})),s.$$.dirty[0]&32768&&i(29,Ge=G`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`),s.$$.dirty[0]&32768&&i(30,Ke=`select * from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is null order by votes desc, candidate`),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(Ge||!me?Ge||(Xe(Ke,{noResolve:Ge,...oe}),i(31,me=!0)):Xe(Ke,{noResolve:Ge})),s.$$.dirty[0]&32768&&i(33,Ye=G`select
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`),s.$$.dirty[0]&32768&&i(34,Je=`select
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc`),s.$$.dirty[1]&30&&(Ye||!Rt?Ye||(pt(Je,{noResolve:Ye,...fe}),i(35,Rt=!0)):pt(Je,{noResolve:Ye})),s.$$.dirty[0]&32768&&i(37,pe=G`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[0]&32768&&i(38,We=`select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))`),s.$$.dirty[1]&480&&(pe||!jt?pe||(_t(We,{noResolve:pe,...qe}),i(39,jt=!0)):_t(We,{noResolve:pe})),s.$$.dirty[0]&32768&&i(41,et=G`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`),s.$$.dirty[0]&32768&&i(42,tt=`select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district)))
where formal >= 200`),s.$$.dirty[1]&7680&&(et||!de?et||(Se(tt,{noResolve:et,..._e}),i(43,de=!0)):Se(tt,{noResolve:et})),s.$$.dirty[0]&32768&&i(45,ve=G`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`),s.$$.dirty[0]&32768&&i(46,ot=`select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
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
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
order by votes desc)
where party <> 'Independent'
order by 2`),s.$$.dirty[1]&122880&&(ve||!Et?ve||(Ue(ot,{noResolve:ve,...Oe}),i(47,Et=!0)):Ue(ot,{noResolve:ve})),s.$$.dirty[0]&32769&&i(49,ke=G`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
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
order by party, tooltip`),s.$$.dirty[0]&32769&&i(50,be=`with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from (select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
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
order by party, tooltip`),s.$$.dirty[1]&1966080&&(ke||!vt?ke||(Fe(be,{noResolve:ke,...Ie}),i(51,vt=!0)):Fe(be,{noResolve:ke})),s.$$.dirty[0]&32768&&i(53,He=G`select * from (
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
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`),s.$$.dirty[0]&32768&&i(54,Le=`select * from (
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
        where formal > 0 and district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))
    )
    on candidate
    using first(share_cell)
)
order by formal desc`),s.$$.dirty[1]&31457280&&(He||!ht?He||(Ve(Le,{noResolve:He,...it}),i(55,ht=!0)):Ve(Le,{noResolve:He})),s.$$.dirty[0]&32768&&i(57,he=G`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`),s.$$.dirty[0]&32768&&i(58,st=`select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from (select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from (select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${l.district}') r
join vec.district_quality q on q.district = r.district))) where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc`),s.$$.dirty[1]&503316480&&(he||!St?he||(gt(st,{noResolve:he,...xe}),i(59,St=!0)):gt(st,{noResolve:he}))},i(17,$=G`select * from vec.freshness`),i(18,O="select * from vec.freshness"),[m,Z,k,z,ue,De,Re,rt,Be,Dt,Me,je,nt,a,o,l,p,$,O,B,H,Q,U,x,C,F,ce,at,oe,Ge,Ke,me,fe,Ye,Je,Rt,qe,pe,We,jt,_e,et,tt,de,Oe,ve,ot,Et,Ie,ke,be,vt,it,He,Le,ht,xe,he,st,St,e]}class ps extends lr{constructor(t){super(),cr(this,t,Wi,Yi,or,{data:13},null,[-1,-1,-1])}}export{ps as component};
