import{s as tt,d as c,b as B,i as p,a as Re,c as y,h as rt,e as te,f as De,g as xe,v as Ie,j as b,k as re,l as Ue,m as st,o as at,n as it,p as nt,q as Ee,r as Y,t as Z,u as ae}from"../chunks/scheduler.BWtsWM2N.js";import{S as lt,i as ot,d as k,t as h,a as _,c as ge,m as R,b as E,e as q,g as ye}from"../chunks/index.CNoBcPJm.js";import{e as dt,s as ft,Q as ke,p as ct,D as et,a as Be,b as G,r as Oe,C as ut}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BZM5yIkc.js";import{w as mt}from"../chunks/entry.A4mufpR3.js";import{A as pt,Q as qe}from"../chunks/QueryViewer.DLzsR8kl.js";import{h as se,p as $t}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as Ce,a as $e}from"../chunks/Dropdown.Cs6wJHjF.js";import{p as _t}from"../chunks/stores.B3R6wMJc.js";import{S as ht}from"../chunks/Slider.BfxzKBzw.js";function vt(o){let t,s=V.title+"",e;return{c(){t=re("h1"),e=Z(s),this.h()},l(n){t=te(n,"H1",{class:!0});var i=Ie(t);e=Y(i,s),i.forEach(c),this.h()},h(){B(t,"class","title")},m(n,i){p(n,t,i),Re(t,e)},p:ae,d(n){n&&c(t)}}}function wt(o){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ae,p:ae,d:ae}}function gt(o){let t,s,e,n,i;return document.title=t=V.title,{c(){s=b(),e=re("meta"),n=b(),i=re("meta"),this.h()},l(l){s=y(l),e=te(l,"META",{property:!0,content:!0}),n=y(l),i=te(l,"META",{name:!0,content:!0}),this.h()},h(){var l,m;B(e,"property","og:title"),B(e,"content",((l=V.og)==null?void 0:l.title)??V.title),B(i,"name","twitter:title"),B(i,"content",((m=V.og)==null?void 0:m.title)??V.title)},m(l,m){p(l,s,m),p(l,e,m),p(l,n,m),p(l,i,m)},p(l,m){m&0&&t!==(t=V.title)&&(document.title=t)},d(l){l&&(c(s),c(e),c(n),c(i))}}}function yt(o){var i,l;let t,s,e=(V.description||((i=V.og)==null?void 0:i.description))&&bt(),n=((l=V.og)==null?void 0:l.image)&&kt();return{c(){e&&e.c(),t=b(),n&&n.c(),s=De()},l(m){e&&e.l(m),t=y(m),n&&n.l(m),s=De()},m(m,v){e&&e.m(m,v),p(m,t,v),n&&n.m(m,v),p(m,s,v)},p(m,v){var a,g;(V.description||(a=V.og)!=null&&a.description)&&e.p(m,v),(g=V.og)!=null&&g.image&&n.p(m,v)},d(m){m&&(c(t),c(s)),e&&e.d(m),n&&n.d(m)}}}function bt(o){let t,s,e,n,i;return{c(){t=re("meta"),s=b(),e=re("meta"),n=b(),i=re("meta"),this.h()},l(l){t=te(l,"META",{name:!0,content:!0}),s=y(l),e=te(l,"META",{property:!0,content:!0}),n=y(l),i=te(l,"META",{name:!0,content:!0}),this.h()},h(){var l,m,v;B(t,"name","description"),B(t,"content",V.description??((l=V.og)==null?void 0:l.description)),B(e,"property","og:description"),B(e,"content",((m=V.og)==null?void 0:m.description)??V.description),B(i,"name","twitter:description"),B(i,"content",((v=V.og)==null?void 0:v.description)??V.description)},m(l,m){p(l,t,m),p(l,s,m),p(l,e,m),p(l,n,m),p(l,i,m)},p:ae,d(l){l&&(c(t),c(s),c(e),c(n),c(i))}}}function kt(o){let t,s,e;return{c(){t=re("meta"),s=b(),e=re("meta"),this.h()},l(n){t=te(n,"META",{property:!0,content:!0}),s=y(n),e=te(n,"META",{name:!0,content:!0}),this.h()},h(){var n,i;B(t,"property","og:image"),B(t,"content",Be((n=V.og)==null?void 0:n.image)),B(e,"name","twitter:image"),B(e,"content",Be((i=V.og)==null?void 0:i.image))},m(n,i){p(n,t,i),p(n,s,i),p(n,e,i)},p:ae,d(n){n&&(c(t),c(s),c(e))}}}function Qe(o){let t,s;return t=new qe({props:{queryID:"freshness",queryResult:o[1]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&2&&(i.queryResult=e[1]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function ze(o){var D,I,N,P;let t,s,e=o[8]((D=o[1][0])==null?void 0:D.results_updated)+"",n,i,l=((I=o[1][0])==null?void 0:I.districts)+"",m,v,a=o[8]((N=o[1][0])==null?void 0:N.oldest_district_update)+"",g,S,F,$=((P=o[1][0])==null?void 0:P.tcp_districts)&&je(o);return{c(){t=re("b"),s=Z("VEC results as at "),n=Z(e),i=Z(", the latest update across "),m=Z(l),v=Z(" districts' first preferences (oldest "),g=Z(a),S=Z(")"),$&&$.c(),F=Z(".")},l(w){t=te(w,"B",{});var T=Ie(t);s=Y(T,"VEC results as at "),n=Y(T,e),T.forEach(c),i=Y(w,", the latest update across "),m=Y(w,l),v=Y(w," districts' first preferences (oldest "),g=Y(w,a),S=Y(w,")"),$&&$.l(w),F=Y(w,".")},m(w,T){p(w,t,T),Re(t,s),Re(t,n),p(w,i,T),p(w,m,T),p(w,v,T),p(w,g,T),p(w,S,T),$&&$.m(w,T),p(w,F,T)},p(w,T){var H,f,C,d;T[0]&2&&e!==(e=w[8]((H=w[1][0])==null?void 0:H.results_updated)+"")&&Ee(n,e),T[0]&2&&l!==(l=((f=w[1][0])==null?void 0:f.districts)+"")&&Ee(m,l),T[0]&2&&a!==(a=w[8]((C=w[1][0])==null?void 0:C.oldest_district_update)+"")&&Ee(g,a),(d=w[1][0])!=null&&d.tcp_districts?$?$.p(w,T):($=je(w),$.c(),$.m(F.parentNode,F)):$&&($.d(1),$=null)},d(w){w&&(c(t),c(i),c(m),c(v),c(g),c(S),c(F)),$&&$.d(w)}}}function je(o){let t,s=o[1][0].tcp_districts+"",e,n,i=o[8](o[1][0].oldest_tcp_update)+"",l,m;return{c(){t=Z(", and "),e=Z(s),n=Z(" districts' 2CP counts (oldest "),l=Z(i),m=Z(")")},l(v){t=Y(v,", and "),e=Y(v,s),n=Y(v," districts' 2CP counts (oldest "),l=Y(v,i),m=Y(v,")")},m(v,a){p(v,t,a),p(v,e,a),p(v,n,a),p(v,l,a),p(v,m,a)},p(v,a){a[0]&2&&s!==(s=v[1][0].tcp_districts+"")&&Ee(e,s),a[0]&2&&i!==(i=v[8](v[1][0].oldest_tcp_update)+"")&&Ee(l,i)},d(v){v&&(c(t),c(e),c(n),c(l),c(m))}}}function Ge(o){let t,s=o[1][0].declared+"",e,n;return{c(){t=Z("Declared: "),e=Z(s),n=Z(" districts, whose pages show no update time.")},l(i){t=Y(i,"Declared: "),e=Y(i,s),n=Y(i," districts, whose pages show no update time.")},m(i,l){p(i,t,l),p(i,e,l),p(i,n,l)},p(i,l){l[0]&2&&s!==(s=i[1][0].declared+"")&&Ee(e,s)},d(i){i&&(c(t),c(e),c(n))}}}function Rt(o){var S,F;let t,s,e=o[8]((S=o[1][0])==null?void 0:S.checked)+"",n,i,l,m="CC BY 4.0",v,a=(!o[1][0]||o[1][0].results_updated)&&ze(o),g=((F=o[1][0])==null?void 0:F.declared)&&Ge(o);return{c(){a&&a.c(),t=b(),g&&g.c(),s=Z(" Last checked "),n=Z(e),i=Z("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),l=re("a"),l.textContent=m,v=Z("."),this.h()},l($){a&&a.l($),t=y($),g&&g.l($),s=Y($," Last checked "),n=Y($,e),i=Y($,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),l=te($,"A",{href:!0,"data-svelte-h":!0}),xe(l)!=="svelte-1p77iu5"&&(l.textContent=m),v=Y($,"."),this.h()},h(){B(l,"href","https://www.vec.vic.gov.au/Legal")},m($,D){a&&a.m($,D),p($,t,D),g&&g.m($,D),p($,s,D),p($,n,D),p($,i,D),p($,l,D),p($,v,D)},p($,D){var I,N;!$[1][0]||$[1][0].results_updated?a?a.p($,D):(a=ze($),a.c(),a.m(t.parentNode,t)):a&&(a.d(1),a=null),(I=$[1][0])!=null&&I.declared?g?g.p($,D):(g=Ge($),g.c(),g.m(s.parentNode,s)):g&&(g.d(1),g=null),D[0]&2&&e!==(e=$[8]((N=$[1][0])==null?void 0:N.checked)+"")&&Ee(n,e)},d($){$&&(c(t),c(s),c(n),c(i),c(l),c(v)),a&&a.d($),g&&g.d($)}}}function Ye(o){let t,s;return t=new qe({props:{queryID:"districts",queryResult:o[2]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&4&&(i.queryResult=e[2]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Ze(o){let t,s;return t=new qe({props:{queryID:"parties",queryResult:o[3]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&8&&(i.queryResult=e[3]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Ke(o){let t,s;return t=new qe({props:{queryID:"candidates",queryResult:o[4]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&16&&(i.queryResult=e[4]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Xe(o){let t,s;return t=new qe({props:{queryID:"sections",queryResult:o[5]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&32&&(i.queryResult=e[5]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Et(o){let t,s,e,n;return t=new $e({props:{value:"district",valueLabel:"Districts"}}),e=new $e({props:{value:"centre",valueLabel:"Voting centres"}}),{c(){q(t.$$.fragment),s=b(),q(e.$$.fragment)},l(i){E(t.$$.fragment,i),s=y(i),E(e.$$.fragment,i)},m(i,l){R(t,i,l),p(i,s,l),R(e,i,l),n=!0},p:ae,i(i){n||(_(t.$$.fragment,i),_(e.$$.fragment,i),n=!0)},o(i){h(t.$$.fragment,i),h(e.$$.fragment,i),n=!1},d(i){i&&c(s),k(t,i),k(e,i)}}}function qt(o){let t,s;return t=new $e({props:{value:"%",valueLabel:"All districts"}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p:ae,i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Tt(o){let t,s;return t=new $e({props:{value:"%",valueLabel:"All parties"}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p:ae,i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Ct(o){let t,s;return t=new $e({props:{value:"%",valueLabel:"All candidates"}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p:ae,i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Dt(o){let t,s;return t=new $e({props:{value:"%",valueLabel:"All vote types"}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p:ae,i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function St(o){let t,s,e,n,i,l,m,v;return t=new $e({props:{value:"all",valueLabel:"Every candidate"}}),e=new $e({props:{value:"lead",valueLabel:"Leading candidate"}}),i=new $e({props:{value:"gain",valueLabel:"Biggest gain"}}),m=new $e({props:{value:"loss",valueLabel:"Biggest loss"}}),{c(){q(t.$$.fragment),s=b(),q(e.$$.fragment),n=b(),q(i.$$.fragment),l=b(),q(m.$$.fragment)},l(a){E(t.$$.fragment,a),s=y(a),E(e.$$.fragment,a),n=y(a),E(i.$$.fragment,a),l=y(a),E(m.$$.fragment,a)},m(a,g){R(t,a,g),p(a,s,g),R(e,a,g),p(a,n,g),R(i,a,g),p(a,l,g),R(m,a,g),v=!0},p:ae,i(a){v||(_(t.$$.fragment,a),_(e.$$.fragment,a),_(i.$$.fragment,a),_(m.$$.fragment,a),v=!0)},o(a){h(t.$$.fragment,a),h(e.$$.fragment,a),h(i.$$.fragment,a),h(m.$$.fragment,a),v=!1},d(a){a&&(c(s),c(n),c(l)),k(t,a),k(e,a),k(i,a),k(m,a)}}}function Je(o){let t,s;return t=new qe({props:{queryID:"district_shares",queryResult:o[6]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&64&&(i.queryResult=e[6]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function We(o){let t,s;return t=new qe({props:{queryID:"centre_shares",queryResult:o[7]}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&128&&(i.queryResult=e[7]),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function Ft(o){let t,s;return t=new et({props:{data:o[6],search:"true",rows:"50",link:"link",$$slots:{default:[It]},$$scope:{ctx:o}}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&64&&(i.data=e[6]),n[1]&16777216&&(i.$$scope={dirty:n,ctx:e}),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function At(o){let t,s;return t=new et({props:{data:o[7],search:"true",rows:"50",$$slots:{default:[Vt]},$$scope:{ctx:o}}}),{c(){q(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,n){R(t,e,n),s=!0},p(e,n){const i={};n[0]&128&&(i.data=e[7]),n[1]&16777216&&(i.$$scope={dirty:n,ctx:e}),t.$set(i)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){h(t.$$.fragment,e),s=!1},d(e){k(t,e)}}}function It(o){let t,s,e,n,i,l,m,v,a,g,S,F,$,D,I,N,P,w,T,H;return t=new G({props:{id:"candidate"}}),e=new G({props:{id:"party"}}),i=new G({props:{id:"district"}}),m=new G({props:{id:"ranking",title:"Rank"}}),a=new G({props:{id:"votes",fmt:"num0"}}),S=new G({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),$=new G({props:{id:"reporting",title:"Counts reporting",fmt:"pct0"}}),I=new G({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),P=new G({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),T=new G({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){q(t.$$.fragment),s=b(),q(e.$$.fragment),n=b(),q(i.$$.fragment),l=b(),q(m.$$.fragment),v=b(),q(a.$$.fragment),g=b(),q(S.$$.fragment),F=b(),q($.$$.fragment),D=b(),q(I.$$.fragment),N=b(),q(P.$$.fragment),w=b(),q(T.$$.fragment)},l(f){E(t.$$.fragment,f),s=y(f),E(e.$$.fragment,f),n=y(f),E(i.$$.fragment,f),l=y(f),E(m.$$.fragment,f),v=y(f),E(a.$$.fragment,f),g=y(f),E(S.$$.fragment,f),F=y(f),E($.$$.fragment,f),D=y(f),E(I.$$.fragment,f),N=y(f),E(P.$$.fragment,f),w=y(f),E(T.$$.fragment,f)},m(f,C){R(t,f,C),p(f,s,C),R(e,f,C),p(f,n,C),R(i,f,C),p(f,l,C),R(m,f,C),p(f,v,C),R(a,f,C),p(f,g,C),R(S,f,C),p(f,F,C),R($,f,C),p(f,D,C),R(I,f,C),p(f,N,C),R(P,f,C),p(f,w,C),R(T,f,C),H=!0},p:ae,i(f){H||(_(t.$$.fragment,f),_(e.$$.fragment,f),_(i.$$.fragment,f),_(m.$$.fragment,f),_(a.$$.fragment,f),_(S.$$.fragment,f),_($.$$.fragment,f),_(I.$$.fragment,f),_(P.$$.fragment,f),_(T.$$.fragment,f),H=!0)},o(f){h(t.$$.fragment,f),h(e.$$.fragment,f),h(i.$$.fragment,f),h(m.$$.fragment,f),h(a.$$.fragment,f),h(S.$$.fragment,f),h($.$$.fragment,f),h(I.$$.fragment,f),h(P.$$.fragment,f),h(T.$$.fragment,f),H=!1},d(f){f&&(c(s),c(n),c(l),c(v),c(g),c(F),c(D),c(N),c(w)),k(t,f),k(e,f),k(i,f),k(m,f),k(a,f),k(S,f),k($,f),k(I,f),k(P,f),k(T,f)}}}function Vt(o){let t,s,e,n,i,l,m,v,a,g,S,F,$,D,I,N,P,w,T,H,f,C;return t=new G({props:{id:"candidate"}}),e=new G({props:{id:"party"}}),i=new G({props:{id:"district"}}),m=new G({props:{id:"venue",title:"Voting centre"}}),a=new G({props:{id:"ranking",title:"Rank"}}),S=new G({props:{id:"votes",fmt:"num0"}}),$=new G({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),I=new G({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),P=new G({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),T=new G({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),f=new G({props:{id:"prior_venue",title:"2022 centre"}}),{c(){q(t.$$.fragment),s=b(),q(e.$$.fragment),n=b(),q(i.$$.fragment),l=b(),q(m.$$.fragment),v=b(),q(a.$$.fragment),g=b(),q(S.$$.fragment),F=b(),q($.$$.fragment),D=b(),q(I.$$.fragment),N=b(),q(P.$$.fragment),w=b(),q(T.$$.fragment),H=b(),q(f.$$.fragment)},l(d){E(t.$$.fragment,d),s=y(d),E(e.$$.fragment,d),n=y(d),E(i.$$.fragment,d),l=y(d),E(m.$$.fragment,d),v=y(d),E(a.$$.fragment,d),g=y(d),E(S.$$.fragment,d),F=y(d),E($.$$.fragment,d),D=y(d),E(I.$$.fragment,d),N=y(d),E(P.$$.fragment,d),w=y(d),E(T.$$.fragment,d),H=y(d),E(f.$$.fragment,d)},m(d,A){R(t,d,A),p(d,s,A),R(e,d,A),p(d,n,A),R(i,d,A),p(d,l,A),R(m,d,A),p(d,v,A),R(a,d,A),p(d,g,A),R(S,d,A),p(d,F,A),R($,d,A),p(d,D,A),R(I,d,A),p(d,N,A),R(P,d,A),p(d,w,A),R(T,d,A),p(d,H,A),R(f,d,A),C=!0},p:ae,i(d){C||(_(t.$$.fragment,d),_(e.$$.fragment,d),_(i.$$.fragment,d),_(m.$$.fragment,d),_(a.$$.fragment,d),_(S.$$.fragment,d),_($.$$.fragment,d),_(I.$$.fragment,d),_(P.$$.fragment,d),_(T.$$.fragment,d),_(f.$$.fragment,d),C=!0)},o(d){h(t.$$.fragment,d),h(e.$$.fragment,d),h(i.$$.fragment,d),h(m.$$.fragment,d),h(a.$$.fragment,d),h(S.$$.fragment,d),h($.$$.fragment,d),h(I.$$.fragment,d),h(P.$$.fragment,d),h(T.$$.fragment,d),h(f.$$.fragment,d),C=!1},d(d){d&&(c(s),c(n),c(l),c(v),c(g),c(F),c(D),c(N),c(w),c(H)),k(t,d),k(e,d),k(i,d),k(m,d),k(a,d),k(S,d),k($,d),k(I,d),k(P,d),k(T,d),k(f,d)}}}function Nt(o){let t,s,e,n,i,l,m,v,a,g=`Legislative Assembly first preferences, one row per candidate in each district (the VEC's published totals over every vote type, which the load checks the centres add up to) or at each voting centre and vote type (section subtotals excluded). Share is of formal votes. Swing is the change in share, in percentage points, since 2022: from the district's 2022 result (the boundaries haven't changed), or at the same place, for election-day centres in the same building as a 2022 one, else with the same name (within 1 km), else the nearest within 300 m, each 2022 centre matched at most once, and declaration votes by type. Parties match by registered name, independents by name. Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. Early and postal votes are counted later than election-day votes, so swings can shift during the count. Rank is the candidate's place by votes in the district or at the centre. Counts reporting is the share of a district's centres and vote types with any votes; some, such as "Other early votes", may stay at zero. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per district or centre: the candidate with the most votes, or whose share rose or fell most among those with a 2022 comparison. The party and candidate filters then pick the districts or centres where that party or candidate leads, or gained or lost most.`,S,F,$,D,I,N,P,w,T,H,f,C,d,A,J,fe,_e,le,he,W,x,ce,ve,ue,me,K,X,oe,pe,ie=typeof V<"u"&&V.title&&V.hide_title!==!0&&vt();function Se(r,u){return typeof V<"u"&&V.title?gt:wt}let ne=Se()(o),ee=typeof V=="object"&&yt(),O=o[1]&&Qe(o);m=new pt({props:{status:"info",$$slots:{default:[Rt]},$$scope:{ctx:o}}});let Q=o[2]&&Ye(o),z=o[3]&&Ze(o),L=o[4]&&Ke(o),M=o[5]&&Xe(o);N=new Ce({props:{name:"level",title:"Rows",defaultValue:"district",$$slots:{default:[Et]},$$scope:{ctx:o}}}),w=new Ce({props:{name:"district",data:o[2],value:"value",label:"label",title:"District",defaultValue:"%",$$slots:{default:[qt]},$$scope:{ctx:o}}}),H=new Ce({props:{name:"party",data:o[3],value:"value",label:"label",title:"Party",defaultValue:"%",$$slots:{default:[Tt]},$$scope:{ctx:o}}}),d=new Ce({props:{name:"candidate",data:o[4],value:"value",label:"label",title:"Candidate",defaultValue:"%",$$slots:{default:[Ct]},$$scope:{ctx:o}}}),J=new Ce({props:{name:"section",data:o[5],value:"value",label:"label",title:"Vote type",defaultValue:"%",$$slots:{default:[Dt]},$$scope:{ctx:o}}}),le=new Ce({props:{name:"show",title:"Show",defaultValue:"all",$$slots:{default:[St]},$$scope:{ctx:o}}}),x=new ht({props:{name:"min_formal",title:"Minimum formal votes",min:"0",max:"2000",step:"50",defaultValue:"0"}});let U=o[6]&&Je(o),j=o[7]&&We(o);const Te=[At,Ft],de=[];function Ae(r,u){return r[0].level.value==="centre"?0:1}return K=Ae(o),X=de[K]=Te[K](o),{c(){ie&&ie.c(),t=b(),ne.c(),s=re("meta"),e=re("meta"),ee&&ee.c(),n=De(),i=b(),O&&O.c(),l=b(),q(m.$$.fragment),v=b(),a=re("p"),a.textContent=g,S=b(),Q&&Q.c(),F=b(),z&&z.c(),$=b(),L&&L.c(),D=b(),M&&M.c(),I=b(),q(N.$$.fragment),P=b(),q(w.$$.fragment),T=b(),q(H.$$.fragment),f=b(),C=re("span"),q(d.$$.fragment),A=b(),q(J.$$.fragment),_e=b(),q(le.$$.fragment),he=b(),W=re("span"),q(x.$$.fragment),ve=b(),U&&U.c(),ue=b(),j&&j.c(),me=b(),X.c(),oe=De(),this.h()},l(r){ie&&ie.l(r),t=y(r);const u=rt("svelte-2igo1p",document.head);ne.l(u),s=te(u,"META",{name:!0,content:!0}),e=te(u,"META",{name:!0,content:!0}),ee&&ee.l(u),n=De(),u.forEach(c),i=y(r),O&&O.l(r),l=y(r),E(m.$$.fragment,r),v=y(r),a=te(r,"P",{class:!0,"data-svelte-h":!0}),xe(a)!=="svelte-1evw9b9"&&(a.textContent=g),S=y(r),Q&&Q.l(r),F=y(r),z&&z.l(r),$=y(r),L&&L.l(r),D=y(r),M&&M.l(r),I=y(r),E(N.$$.fragment,r),P=y(r),E(w.$$.fragment,r),T=y(r),E(H.$$.fragment,r),f=y(r),C=te(r,"SPAN",{class:!0});var be=Ie(C);E(d.$$.fragment,be),A=y(be),E(J.$$.fragment,be),be.forEach(c),_e=y(r),E(le.$$.fragment,r),he=y(r),W=te(r,"SPAN",{class:!0});var Fe=Ie(W);E(x.$$.fragment,Fe),Fe.forEach(c),ve=y(r),U&&U.l(r),ue=y(r),j&&j.l(r),me=y(r),X.l(r),oe=De(),this.h()},h(){B(s,"name","twitter:card"),B(s,"content","summary_large_image"),B(e,"name","twitter:site"),B(e,"content","@evidence_dev"),B(a,"class","markdown"),B(C,"class",fe=o[0].level.value==="centre"?"contents":"hidden"),B(W,"class",ce=o[0].level.value==="centre"?"contents":"hidden")},m(r,u){ie&&ie.m(r,u),p(r,t,u),ne.m(document.head,null),Re(document.head,s),Re(document.head,e),ee&&ee.m(document.head,null),Re(document.head,n),p(r,i,u),O&&O.m(r,u),p(r,l,u),R(m,r,u),p(r,v,u),p(r,a,u),p(r,S,u),Q&&Q.m(r,u),p(r,F,u),z&&z.m(r,u),p(r,$,u),L&&L.m(r,u),p(r,D,u),M&&M.m(r,u),p(r,I,u),R(N,r,u),p(r,P,u),R(w,r,u),p(r,T,u),R(H,r,u),p(r,f,u),p(r,C,u),R(d,C,null),Re(C,A),R(J,C,null),p(r,_e,u),R(le,r,u),p(r,he,u),p(r,W,u),R(x,W,null),p(r,ve,u),U&&U.m(r,u),p(r,ue,u),j&&j.m(r,u),p(r,me,u),de[K].m(r,u),p(r,oe,u),pe=!0},p(r,u){typeof V<"u"&&V.title&&V.hide_title!==!0&&ie.p(r,u),ne.p(r,u),typeof V=="object"&&ee.p(r,u),r[1]?O?(O.p(r,u),u[0]&2&&_(O,1)):(O=Qe(r),O.c(),_(O,1),O.m(l.parentNode,l)):O&&(ye(),h(O,1,1,()=>{O=null}),ge());const be={};u[0]&2|u[1]&16777216&&(be.$$scope={dirty:u,ctx:r}),m.$set(be),r[2]?Q?(Q.p(r,u),u[0]&4&&_(Q,1)):(Q=Ye(r),Q.c(),_(Q,1),Q.m(F.parentNode,F)):Q&&(ye(),h(Q,1,1,()=>{Q=null}),ge()),r[3]?z?(z.p(r,u),u[0]&8&&_(z,1)):(z=Ze(r),z.c(),_(z,1),z.m($.parentNode,$)):z&&(ye(),h(z,1,1,()=>{z=null}),ge()),r[4]?L?(L.p(r,u),u[0]&16&&_(L,1)):(L=Ke(r),L.c(),_(L,1),L.m(D.parentNode,D)):L&&(ye(),h(L,1,1,()=>{L=null}),ge()),r[5]?M?(M.p(r,u),u[0]&32&&_(M,1)):(M=Xe(r),M.c(),_(M,1),M.m(I.parentNode,I)):M&&(ye(),h(M,1,1,()=>{M=null}),ge());const Fe={};u[1]&16777216&&(Fe.$$scope={dirty:u,ctx:r}),N.$set(Fe);const Ve={};u[0]&4&&(Ve.data=r[2]),u[1]&16777216&&(Ve.$$scope={dirty:u,ctx:r}),w.$set(Ve);const Ne={};u[0]&8&&(Ne.data=r[3]),u[1]&16777216&&(Ne.$$scope={dirty:u,ctx:r}),H.$set(Ne);const Le={};u[0]&16&&(Le.data=r[4]),u[1]&16777216&&(Le.$$scope={dirty:u,ctx:r}),d.$set(Le);const Me={};u[0]&32&&(Me.data=r[5]),u[1]&16777216&&(Me.$$scope={dirty:u,ctx:r}),J.$set(Me),(!pe||u[0]&1&&fe!==(fe=r[0].level.value==="centre"?"contents":"hidden"))&&B(C,"class",fe);const He={};u[1]&16777216&&(He.$$scope={dirty:u,ctx:r}),le.$set(He),(!pe||u[0]&1&&ce!==(ce=r[0].level.value==="centre"?"contents":"hidden"))&&B(W,"class",ce),r[6]?U?(U.p(r,u),u[0]&64&&_(U,1)):(U=Je(r),U.c(),_(U,1),U.m(ue.parentNode,ue)):U&&(ye(),h(U,1,1,()=>{U=null}),ge()),r[7]?j?(j.p(r,u),u[0]&128&&_(j,1)):(j=We(r),j.c(),_(j,1),j.m(me.parentNode,me)):j&&(ye(),h(j,1,1,()=>{j=null}),ge());let Pe=K;K=Ae(r),K===Pe?de[K].p(r,u):(ye(),h(de[Pe],1,1,()=>{de[Pe]=null}),ge(),X=de[K],X?X.p(r,u):(X=de[K]=Te[K](r),X.c()),_(X,1),X.m(oe.parentNode,oe))},i(r){pe||(_(O),_(m.$$.fragment,r),_(Q),_(z),_(L),_(M),_(N.$$.fragment,r),_(w.$$.fragment,r),_(H.$$.fragment,r),_(d.$$.fragment,r),_(J.$$.fragment,r),_(le.$$.fragment,r),_(x.$$.fragment,r),_(U),_(j),_(X),pe=!0)},o(r){h(O),h(m.$$.fragment,r),h(Q),h(z),h(L),h(M),h(N.$$.fragment,r),h(w.$$.fragment,r),h(H.$$.fragment,r),h(d.$$.fragment,r),h(J.$$.fragment,r),h(le.$$.fragment,r),h(x.$$.fragment,r),h(U),h(j),h(X),pe=!1},d(r){r&&(c(t),c(i),c(l),c(v),c(a),c(S),c(F),c($),c(D),c(I),c(P),c(T),c(f),c(C),c(_e),c(he),c(W),c(ve),c(ue),c(me),c(oe)),ie&&ie.d(r),ne.d(r),c(s),c(e),ee&&ee.d(r),c(n),O&&O.d(r),k(m,r),Q&&Q.d(r),z&&z.d(r),L&&L.d(r),M&&M.d(r),k(N,r),k(w,r),k(H,r),k(d),k(J),k(le,r),k(x),U&&U.d(r),j&&j.d(r),de[K].d(r)}}}const V={title:"First preferences"};function Lt(o,t,s){let e,n;Ue(o,_t,r=>s(39,e=r)),Ue(o,Oe,r=>s(44,n=r));let{data:i}=t,{data:l={},customFormattingSettings:m,__db:v,inputs:a}=i;st(Oe,n="4846e7683baa818e543f7539de1eb35c",n);let g=dt(mt(a));at(g.subscribe(r=>s(0,a=r))),it(ut,{getCustomFormats:()=>m.customFormats||[]});const S=(r,u)=>$t(v.query,r,{query_name:u});ft(S),e.params,nt(()=>!0);let F={initialData:void 0,initialError:void 0},$=se`select * from vec.freshness`,D="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?F.initialError=l.freshness_data:F.initialData=l.freshness_data,l.freshness_columns&&(F.knownColumns=l.freshness_columns));let I,N=!1;const P=ke.createReactive({callback:r=>{s(1,I=r)},execFn:S},{id:"freshness",...F});P(D,{noResolve:$,...F}),globalThis[Symbol.for("freshness")]={get value(){return I}};let w={initialData:void 0,initialError:void 0},T=se`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`,H="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2";l.districts_data&&(l.districts_data instanceof Error?w.initialError=l.districts_data:w.initialData=l.districts_data,l.districts_columns&&(w.knownColumns=l.districts_columns));let f,C=!1;const d=ke.createReactive({callback:r=>{s(2,f=r)},execFn:S},{id:"districts",...w});d(H,{noResolve:T,...w}),globalThis[Symbol.for("districts")]={get value(){return f}};let A={initialData:void 0,initialError:void 0},J=se`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`,fe="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2";l.parties_data&&(l.parties_data instanceof Error?A.initialError=l.parties_data:A.initialData=l.parties_data,l.parties_columns&&(A.knownColumns=l.parties_columns));let _e,le=!1;const he=ke.createReactive({callback:r=>{s(3,_e=r)},execFn:S},{id:"parties",...A});he(fe,{noResolve:J,...A}),globalThis[Symbol.for("parties")]={get value(){return _e}};let W={initialData:void 0,initialError:void 0},x=se`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`,ce=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`;l.candidates_data&&(l.candidates_data instanceof Error?W.initialError=l.candidates_data:W.initialData=l.candidates_data,l.candidates_columns&&(W.knownColumns=l.candidates_columns));let ve,ue=!1;const me=ke.createReactive({callback:r=>{s(4,ve=r)},execFn:S},{id:"candidates",...W});me(ce,{noResolve:x,...W}),globalThis[Symbol.for("candidates")]={get value(){return ve}};let K={initialData:void 0,initialError:void 0},X=se`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`,oe="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2";l.sections_data&&(l.sections_data instanceof Error?K.initialError=l.sections_data:K.initialData=l.sections_data,l.sections_columns&&(K.knownColumns=l.sections_columns));let pe,ie=!1;const Se=ke.createReactive({callback:r=>{s(5,pe=r)},execFn:S},{id:"sections",...K});Se(oe,{noResolve:X,...K}),globalThis[Symbol.for("sections")]={get value(){return pe}};let we={initialData:void 0,initialError:void 0},ne=se`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${a.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    '/districts/' || slug || '/' as link,
    ranking,
    votes,
    formal,
    venues_reporting / venues as reporting,
    share,
    prior_share,
    swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`,ee=`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${a.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    '/districts/' || slug || '/' as link,
    ranking,
    votes,
    formal,
    venues_reporting / venues as reporting,
    share,
    prior_share,
    swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`;l.district_shares_data&&(l.district_shares_data instanceof Error?we.initialError=l.district_shares_data:we.initialData=l.district_shares_data,l.district_shares_columns&&(we.knownColumns=l.district_shares_columns));let O,Q=!1;const z=ke.createReactive({callback:r=>{s(6,O=r)},execFn:S},{id:"district_shares",...we});z(ee,{noResolve:ne,...we}),globalThis[Symbol.for("district_shares")]={get value(){return O}};let L={initialData:void 0,initialError:void 0},M=se`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${a.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${a.district.value}'
        and section like '${a.section.value}'
        and formal > 0
        and formal >= ${a.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district, section, venue order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    venue,
    section,
    ranking,
    votes,
    formal,
    share,
    prior_share,
    swing,
    prior_venue,
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${a.candidate.value}'
    and party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`,U=`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${a.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${a.district.value}'
        and section like '${a.section.value}'
        and formal > 0
        and formal >= ${a.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district, section, venue order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    venue,
    section,
    ranking,
    votes,
    formal,
    share,
    prior_share,
    swing,
    prior_venue,
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${a.candidate.value}'
    and party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`;l.centre_shares_data&&(l.centre_shares_data instanceof Error?L.initialError=l.centre_shares_data:L.initialData=l.centre_shares_data,l.centre_shares_columns&&(L.knownColumns=l.centre_shares_columns));let j,Te=!1;const de=ke.createReactive({callback:r=>{s(7,j=r)},execFn:S},{id:"centre_shares",...L});de(U,{noResolve:M,...L}),globalThis[Symbol.for("centre_shares")]={get value(){return j}};const Ae=r=>r?new Date(r).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return o.$$set=r=>{"data"in r&&s(9,i=r.data)},o.$$.update=()=>{o.$$.dirty[0]&512&&s(10,{data:l={},customFormattingSettings:m,__db:v}=i,l),o.$$.dirty[0]&1024&&ct.set(Object.keys(l).length>0),o.$$.dirty[1]&256&&e.params,o.$$.dirty[0]&30720&&($||!N?$||(P(D,{noResolve:$,...F}),s(14,N=!0)):P(D,{noResolve:$})),o.$$.dirty[0]&491520&&(T||!C?T||(d(H,{noResolve:T,...w}),s(18,C=!0)):d(H,{noResolve:T})),o.$$.dirty[0]&7864320&&(J||!le?J||(he(fe,{noResolve:J,...A}),s(22,le=!0)):he(fe,{noResolve:J})),o.$$.dirty[0]&1&&s(24,x=se`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`),o.$$.dirty[0]&1&&s(25,ce=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`),o.$$.dirty[0]&125829120&&(x||!ue?x||(me(ce,{noResolve:x,...W}),s(26,ue=!0)):me(ce,{noResolve:x})),o.$$.dirty[0]&2013265920&&(X||!ie?X||(Se(oe,{noResolve:X,...K}),s(30,ie=!0)):Se(oe,{noResolve:X})),o.$$.dirty[0]&1&&s(32,ne=se`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${a.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    '/districts/' || slug || '/' as link,
    ranking,
    votes,
    formal,
    venues_reporting / venues as reporting,
    share,
    prior_share,
    swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),o.$$.dirty[0]&1&&s(33,ee=`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${a.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    '/districts/' || slug || '/' as link,
    ranking,
    votes,
    formal,
    venues_reporting / venues as reporting,
    share,
    prior_share,
    swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),o.$$.dirty[1]&15&&(ne||!Q?ne||(z(ee,{noResolve:ne,...we}),s(34,Q=!0)):z(ee,{noResolve:ne})),o.$$.dirty[0]&1&&s(36,M=se`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${a.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${a.district.value}'
        and section like '${a.section.value}'
        and formal > 0
        and formal >= ${a.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district, section, venue order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    venue,
    section,
    ranking,
    votes,
    formal,
    share,
    prior_share,
    swing,
    prior_venue,
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${a.candidate.value}'
    and party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),o.$$.dirty[0]&1&&s(37,U=`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${a.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${a.district.value}'
        and section like '${a.section.value}'
        and formal > 0
        and formal >= ${a.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${a.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district, section, venue order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    venue,
    section,
    ranking,
    votes,
    formal,
    share,
    prior_share,
    swing,
    prior_venue,
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${a.candidate.value}'
    and party like '${a.party.value}'
    and ('${a.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),o.$$.dirty[1]&240&&(M||!Te?M||(de(U,{noResolve:M,...L}),s(38,Te=!0)):de(U,{noResolve:M}))},s(12,$=se`select * from vec.freshness`),s(13,D="select * from vec.freshness"),s(16,T=se`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`),s(17,H="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2"),s(20,J=se`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`),s(21,fe="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2"),s(28,X=se`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`),s(29,oe="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2"),[a,I,f,_e,ve,pe,O,j,Ae,i,l,F,$,D,N,w,T,H,C,A,J,fe,le,W,x,ce,ue,K,X,oe,ie,we,ne,ee,Q,L,M,U,Te,e]}class Gt extends lt{constructor(t){super(),ot(this,t,Lt,Nt,tt,{data:9},null,[-1,-1])}}export{Gt as component};
