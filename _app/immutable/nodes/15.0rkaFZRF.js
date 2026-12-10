import{s as Je,d as c,q as le,i as f,a as K,b as q,c as w,h as We,e as L,f as Ee,g as ve,v as Te,r as R,j as $,k as O,t as D,l as Ie,m as et,o as tt,n as st,p as rt,u as ue}from"../chunks/scheduler.BWtsWM2N.js";import{S as at,i as it,d as A,t as C,a as g,c as $e,m as M,b as F,e as I,g as ke}from"../chunks/index.CNoBcPJm.js";import{D as Se,e as ot,s as lt,Q as Ce,p as nt,b as x,a as He,r as Ne,C as ct}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BZM5yIkc.js";import{w as dt}from"../chunks/entry.A4mufpR3.js";import{A as ft,Q as Pe}from"../chunks/QueryViewer.DLzsR8kl.js";import{h as fe,p as ut}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as pt}from"../chunks/stores.B3R6wMJc.js";import{B as De}from"../chunks/BigValue.UslTZH1r.js";function mt(n){let t,a=E.title+"",e;return{c(){t=O("h1"),e=D(a),this.h()},l(i){t=L(i,"H1",{class:!0});var o=Te(t);e=R(o,a),o.forEach(c),this.h()},h(){q(t,"class","title")},m(i,o){f(i,t,o),K(t,e)},p:ue,d(i){i&&c(t)}}}function ht(n){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ue,p:ue,d:ue}}function _t(n){let t,a,e,i,o;return document.title=t=E.title,{c(){a=$(),e=O("meta"),i=$(),o=O("meta"),this.h()},l(r){a=w(r),e=L(r,"META",{property:!0,content:!0}),i=w(r),o=L(r,"META",{name:!0,content:!0}),this.h()},h(){var r,l;q(e,"property","og:title"),q(e,"content",((r=E.og)==null?void 0:r.title)??E.title),q(o,"name","twitter:title"),q(o,"content",((l=E.og)==null?void 0:l.title)??E.title)},m(r,l){f(r,a,l),f(r,e,l),f(r,i,l),f(r,o,l)},p(r,l){l&0&&t!==(t=E.title)&&(document.title=t)},d(r){r&&(c(a),c(e),c(i),c(o))}}}function bt(n){var o,r;let t,a,e=(E.description||((o=E.og)==null?void 0:o.description))&&vt(),i=((r=E.og)==null?void 0:r.image)&&yt();return{c(){e&&e.c(),t=$(),i&&i.c(),a=Ee()},l(l){e&&e.l(l),t=w(l),i&&i.l(l),a=Ee()},m(l,b){e&&e.m(l,b),f(l,t,b),i&&i.m(l,b),f(l,a,b)},p(l,b){var h,y;(E.description||(h=E.og)!=null&&h.description)&&e.p(l,b),(y=E.og)!=null&&y.image&&i.p(l,b)},d(l){l&&(c(t),c(a)),e&&e.d(l),i&&i.d(l)}}}function vt(n){let t,a,e,i,o;return{c(){t=O("meta"),a=$(),e=O("meta"),i=$(),o=O("meta"),this.h()},l(r){t=L(r,"META",{name:!0,content:!0}),a=w(r),e=L(r,"META",{property:!0,content:!0}),i=w(r),o=L(r,"META",{name:!0,content:!0}),this.h()},h(){var r,l,b;q(t,"name","description"),q(t,"content",E.description??((r=E.og)==null?void 0:r.description)),q(e,"property","og:description"),q(e,"content",((l=E.og)==null?void 0:l.description)??E.description),q(o,"name","twitter:description"),q(o,"content",((b=E.og)==null?void 0:b.description)??E.description)},m(r,l){f(r,t,l),f(r,a,l),f(r,e,l),f(r,i,l),f(r,o,l)},p:ue,d(r){r&&(c(t),c(a),c(e),c(i),c(o))}}}function yt(n){let t,a,e;return{c(){t=O("meta"),a=$(),e=O("meta"),this.h()},l(i){t=L(i,"META",{property:!0,content:!0}),a=w(i),e=L(i,"META",{name:!0,content:!0}),this.h()},h(){var i,o;q(t,"property","og:image"),q(t,"content",He((i=E.og)==null?void 0:i.image)),q(e,"name","twitter:image"),q(e,"content",He((o=E.og)==null?void 0:o.image))},m(i,o){f(i,t,o),f(i,a,o),f(i,e,o)},p:ue,d(i){i&&(c(t),c(a),c(e))}}}function Ve(n){let t,a;return t=new Pe({props:{queryID:"freshness",queryResult:n[0]}}),{c(){I(t.$$.fragment)},l(e){F(t.$$.fragment,e)},m(e,i){M(t,e,i),a=!0},p(e,i){const o={};i[0]&1&&(o.queryResult=e[0]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){A(t,e)}}}function ze(n){var k,j,S,d;let t,a,e=n[4]((k=n[0][0])==null?void 0:k.results_updated)+"",i,o,r=((j=n[0][0])==null?void 0:j.districts)+"",l,b,h=n[4]((S=n[0][0])==null?void 0:S.oldest_district_update)+"",y,m,v,u=((d=n[0][0])==null?void 0:d.tcp_districts)&&Le(n);return{c(){t=O("b"),a=D("VEC results as at "),i=D(e),o=D(", the latest update across "),l=D(r),b=D(" districts' first preferences (oldest "),y=D(h),m=D(")"),u&&u.c(),v=D(".")},l(_){t=L(_,"B",{});var T=Te(t);a=R(T,"VEC results as at "),i=R(T,e),T.forEach(c),o=R(_,", the latest update across "),l=R(_,r),b=R(_," districts' first preferences (oldest "),y=R(_,h),m=R(_,")"),u&&u.l(_),v=R(_,".")},m(_,T){f(_,t,T),K(t,a),K(t,i),f(_,o,T),f(_,l,T),f(_,b,T),f(_,y,T),f(_,m,T),u&&u.m(_,T),f(_,v,T)},p(_,T){var U,ee,G,te;T[0]&1&&e!==(e=_[4]((U=_[0][0])==null?void 0:U.results_updated)+"")&&le(i,e),T[0]&1&&r!==(r=((ee=_[0][0])==null?void 0:ee.districts)+"")&&le(l,r),T[0]&1&&h!==(h=_[4]((G=_[0][0])==null?void 0:G.oldest_district_update)+"")&&le(y,h),(te=_[0][0])!=null&&te.tcp_districts?u?u.p(_,T):(u=Le(_),u.c(),u.m(v.parentNode,v)):u&&(u.d(1),u=null)},d(_){_&&(c(t),c(o),c(l),c(b),c(y),c(m),c(v)),u&&u.d(_)}}}function Le(n){let t,a=n[0][0].tcp_districts+"",e,i,o=n[4](n[0][0].oldest_tcp_update)+"",r,l;return{c(){t=D(", and "),e=D(a),i=D(" districts' 2CP counts (oldest "),r=D(o),l=D(")")},l(b){t=R(b,", and "),e=R(b,a),i=R(b," districts' 2CP counts (oldest "),r=R(b,o),l=R(b,")")},m(b,h){f(b,t,h),f(b,e,h),f(b,i,h),f(b,r,h),f(b,l,h)},p(b,h){h[0]&1&&a!==(a=b[0][0].tcp_districts+"")&&le(e,a),h[0]&1&&o!==(o=b[4](b[0][0].oldest_tcp_update)+"")&&le(r,o)},d(b){b&&(c(t),c(e),c(i),c(r),c(l))}}}function Oe(n){let t,a=n[0][0].declared+"",e,i;return{c(){t=D("Declared: "),e=D(a),i=D(" districts, whose pages show no update time.")},l(o){t=R(o,"Declared: "),e=R(o,a),i=R(o," districts, whose pages show no update time.")},m(o,r){f(o,t,r),f(o,e,r),f(o,i,r)},p(o,r){r[0]&1&&a!==(a=o[0][0].declared+"")&&le(e,a)},d(o){o&&(c(t),c(e),c(i))}}}function gt(n){var m,v;let t,a,e=n[4]((m=n[0][0])==null?void 0:m.checked)+"",i,o,r,l="CC BY 4.0",b,h=(!n[0][0]||n[0][0].results_updated)&&ze(n),y=((v=n[0][0])==null?void 0:v.declared)&&Oe(n);return{c(){h&&h.c(),t=$(),y&&y.c(),a=D(" Last checked "),i=D(e),o=D("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),r=O("a"),r.textContent=l,b=D("."),this.h()},l(u){h&&h.l(u),t=w(u),y&&y.l(u),a=R(u," Last checked "),i=R(u,e),o=R(u,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),r=L(u,"A",{href:!0,"data-svelte-h":!0}),ve(r)!=="svelte-1p77iu5"&&(r.textContent=l),b=R(u,"."),this.h()},h(){q(r,"href","https://www.vec.vic.gov.au/Legal")},m(u,k){h&&h.m(u,k),f(u,t,k),y&&y.m(u,k),f(u,a,k),f(u,i,k),f(u,o,k),f(u,r,k),f(u,b,k)},p(u,k){var j,S;!u[0][0]||u[0][0].results_updated?h?h.p(u,k):(h=ze(u),h.c(),h.m(t.parentNode,t)):h&&(h.d(1),h=null),(j=u[0][0])!=null&&j.declared?y?y.p(u,k):(y=Oe(u),y.c(),y.m(a.parentNode,a)):y&&(y.d(1),y=null),k[0]&1&&e!==(e=u[4]((S=u[0][0])==null?void 0:S.checked)+"")&&le(i,e)},d(u){u&&(c(t),c(a),c(i),c(o),c(r),c(b)),h&&h.d(u),y&&y.d(u)}}}function Ue(n){let t,a;return t=new Pe({props:{queryID:"tcp",queryResult:n[1]}}),{c(){I(t.$$.fragment)},l(e){F(t.$$.fragment,e)},m(e,i){M(t,e,i),a=!0},p(e,i){const o={};i[0]&2&&(o.queryResult=e[1]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){A(t,e)}}}function Qe(n){let t,a;return t=new Pe({props:{queryID:"parties",queryResult:n[2]}}),{c(){I(t.$$.fragment)},l(e){F(t.$$.fragment,e)},m(e,i){M(t,e,i),a=!0},p(e,i){const o={};i[0]&4&&(o.queryResult=e[2]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){A(t,e)}}}function Be(n){let t,a;return t=new Pe({props:{queryID:"missing",queryResult:n[3]}}),{c(){I(t.$$.fragment)},l(e){F(t.$$.fragment,e)},m(e,i){M(t,e,i),a=!0},p(e,i){const o={};i[0]&8&&(o.queryResult=e[3]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){A(t,e)}}}function Ge(n){let t,a,e=n[3].map(Ke).join(", ")+"",i,o;return{c(){t=O("p"),a=D("No 2CP count published yet, so not shown here: "),i=D(e),o=D("."),this.h()},l(r){t=L(r,"P",{class:!0});var l=Te(t);a=R(l,"No 2CP count published yet, so not shown here: "),i=R(l,e),o=R(l,"."),l.forEach(c),this.h()},h(){q(t,"class","markdown")},m(r,l){f(r,t,l),K(t,a),K(t,i),K(t,o)},p(r,l){l[0]&8&&e!==(e=r[3].map(Ke).join(", ")+"")&&le(i,e)},d(r){r&&c(t)}}}function wt(n){let t,a,e,i,o,r,l,b,h,y;return t=new x({props:{id:"party"}}),e=new x({props:{id:"districts",title:"Districts ahead"}}),o=new x({props:{id:"district_share",title:"Share of districts",fmt:"pct1"}}),l=new x({props:{id:"first_share",title:"First preference share",fmt:"pct1"}}),h=new x({props:{id:"difference",title:"Difference",fmt:"+0.0;-0.0;0.0"}}),{c(){I(t.$$.fragment),a=$(),I(e.$$.fragment),i=$(),I(o.$$.fragment),r=$(),I(l.$$.fragment),b=$(),I(h.$$.fragment)},l(m){F(t.$$.fragment,m),a=w(m),F(e.$$.fragment,m),i=w(m),F(o.$$.fragment,m),r=w(m),F(l.$$.fragment,m),b=w(m),F(h.$$.fragment,m)},m(m,v){M(t,m,v),f(m,a,v),M(e,m,v),f(m,i,v),M(o,m,v),f(m,r,v),M(l,m,v),f(m,b,v),M(h,m,v),y=!0},p:ue,i(m){y||(g(t.$$.fragment,m),g(e.$$.fragment,m),g(o.$$.fragment,m),g(l.$$.fragment,m),g(h.$$.fragment,m),y=!0)},o(m){C(t.$$.fragment,m),C(e.$$.fragment,m),C(o.$$.fragment,m),C(l.$$.fragment,m),C(h.$$.fragment,m),y=!1},d(m){m&&(c(a),c(i),c(r),c(b)),A(t,m),A(e,m),A(o,m),A(l,m),A(h,m)}}}function $t(n){let t,a,e,i,o,r,l,b,h,y,m,v,u,k,j,S;return t=new x({props:{id:"district"}}),e=new x({props:{id:"candidate",title:"Ahead"}}),o=new x({props:{id:"party"}}),l=new x({props:{id:"share_cell",title:"2CP share",contentType:"html",align:"right"}}),h=new x({props:{id:"other_candidate",title:"Other candidate"}}),m=new x({props:{id:"other_party",title:"Other party"}}),u=new x({props:{id:"margin",title:"Margin (votes)",fmt:"num0"}}),j=new x({props:{id:"tcp_votes",title:"2CP votes",fmt:"num0"}}),{c(){I(t.$$.fragment),a=$(),I(e.$$.fragment),i=$(),I(o.$$.fragment),r=$(),I(l.$$.fragment),b=$(),I(h.$$.fragment),y=$(),I(m.$$.fragment),v=$(),I(u.$$.fragment),k=$(),I(j.$$.fragment)},l(d){F(t.$$.fragment,d),a=w(d),F(e.$$.fragment,d),i=w(d),F(o.$$.fragment,d),r=w(d),F(l.$$.fragment,d),b=w(d),F(h.$$.fragment,d),y=w(d),F(m.$$.fragment,d),v=w(d),F(u.$$.fragment,d),k=w(d),F(j.$$.fragment,d)},m(d,_){M(t,d,_),f(d,a,_),M(e,d,_),f(d,i,_),M(o,d,_),f(d,r,_),M(l,d,_),f(d,b,_),M(h,d,_),f(d,y,_),M(m,d,_),f(d,v,_),M(u,d,_),f(d,k,_),M(j,d,_),S=!0},p:ue,i(d){S||(g(t.$$.fragment,d),g(e.$$.fragment,d),g(o.$$.fragment,d),g(l.$$.fragment,d),g(h.$$.fragment,d),g(m.$$.fragment,d),g(u.$$.fragment,d),g(j.$$.fragment,d),S=!0)},o(d){C(t.$$.fragment,d),C(e.$$.fragment,d),C(o.$$.fragment,d),C(l.$$.fragment,d),C(h.$$.fragment,d),C(m.$$.fragment,d),C(u.$$.fragment,d),C(j.$$.fragment,d),S=!1},d(d){d&&(c(a),c(i),c(r),c(b),c(y),c(v),c(k)),A(t,d),A(e,d),A(o,d),A(l,d),A(h,d),A(m,d),A(u,d),A(j,d)}}}function kt(n){let t,a,e,i,o,r,l,b,h,y="The two-candidate-preferred (2CP) count sorts every formal ballot to whichever of two candidates it numbers higher. The VEC picks the two it expects to finish first and second. It's an early indication, not the result: the result comes from the full distribution of preferences, and the VEC notes the two can differ slightly. Shares are of the two candidates' votes; miss-sorts, which the VEC reports separately, are left out, as in the VEC's own shares. Districts where the VEC hasn't published a 2CP count have no 2CP results here.",m,v,u='Each district&#39;s 2CP count over every vote type: the candidate ahead, the other candidate, and the margin between them. See the <a href="/vic-election-2026/statewide/map/" class="markdown">map</a> (show &quot;Districts (2CP)&quot;) and each district&#39;s page for its count by voting centre.',k,j,S,d,_,T,U,ee,G,te,Z,Q,ne='<a href="#districts-ahead-by-party">Districts ahead by party</a>',ce,Y,pe,X=n[1].filter(Xe).length+"",J,se,W,he="first preferences",me,_e,P,be,re,je='<a href="#districts">Districts</a>',we,de,ye,ae=typeof E<"u"&&E.title&&E.hide_title!==!0&&mt();function xe(s,p){return typeof E<"u"&&E.title?_t:ht}let ge=xe()(n),ie=typeof E=="object"&&bt(),H=n[0]&&Ve(n);l=new ft({props:{status:"info",$$slots:{default:[gt]},$$scope:{ctx:n}}});let N=n[1]&&Ue(n),V=n[2]&&Qe(n),z=n[3]&&Be(n);_=new De({props:{data:[{n:n[1].filter(Ye).length}],value:"n",title:"2CP votes counted",fmt:"num0"}}),U=new De({props:{data:[{n:n[1].filter(Ze).length}],value:"n",title:"Published, none counted",fmt:"num0"}}),G=new De({props:{data:[{n:n[3].length}],value:"n",title:"Not yet published",fmt:"num0"}});let B=n[3].length&&Ge(n);return P=new Se({props:{data:n[2],rows:"50",$$slots:{default:[wt]},$$scope:{ctx:n}}}),de=new Se({props:{data:n[1],link:"link",search:"true",rows:"100",$$slots:{default:[$t]},$$scope:{ctx:n}}}),{c(){ae&&ae.c(),t=$(),ge.c(),a=O("meta"),e=O("meta"),ie&&ie.c(),i=Ee(),o=$(),H&&H.c(),r=$(),I(l.$$.fragment),b=$(),h=O("p"),h.textContent=y,m=$(),v=O("p"),v.innerHTML=u,k=$(),N&&N.c(),j=$(),V&&V.c(),S=$(),z&&z.c(),d=$(),I(_.$$.fragment),T=$(),I(U.$$.fragment),ee=$(),I(G.$$.fragment),te=$(),B&&B.c(),Z=$(),Q=O("h2"),Q.innerHTML=ne,ce=$(),Y=O("p"),pe=D("Each party's districts ahead on 2CP, as a share of the "),J=D(X),se=D(" districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on "),W=O("a"),W.textContent=he,me=D("). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed."),_e=$(),I(P.$$.fragment),be=$(),re=O("h2"),re.innerHTML=je,we=$(),I(de.$$.fragment),this.h()},l(s){ae&&ae.l(s),t=w(s);const p=We("svelte-2igo1p",document.head);ge.l(p),a=L(p,"META",{name:!0,content:!0}),e=L(p,"META",{name:!0,content:!0}),ie&&ie.l(p),i=Ee(),p.forEach(c),o=w(s),H&&H.l(s),r=w(s),F(l.$$.fragment,s),b=w(s),h=L(s,"P",{class:!0,"data-svelte-h":!0}),ve(h)!=="svelte-x24e10"&&(h.textContent=y),m=w(s),v=L(s,"P",{class:!0,"data-svelte-h":!0}),ve(v)!=="svelte-15jjpqa"&&(v.innerHTML=u),k=w(s),N&&N.l(s),j=w(s),V&&V.l(s),S=w(s),z&&z.l(s),d=w(s),F(_.$$.fragment,s),T=w(s),F(U.$$.fragment,s),ee=w(s),F(G.$$.fragment,s),te=w(s),B&&B.l(s),Z=w(s),Q=L(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ve(Q)!=="svelte-47k11l"&&(Q.innerHTML=ne),ce=w(s),Y=L(s,"P",{class:!0});var oe=Te(Y);pe=R(oe,"Each party's districts ahead on 2CP, as a share of the "),J=R(oe,X),se=R(oe," districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on "),W=L(oe,"A",{href:!0,class:!0,"data-svelte-h":!0}),ve(W)!=="svelte-1o9sbn2"&&(W.textContent=he),me=R(oe,"). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed."),oe.forEach(c),_e=w(s),F(P.$$.fragment,s),be=w(s),re=L(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ve(re)!=="svelte-fism89"&&(re.innerHTML=je),we=w(s),F(de.$$.fragment,s),this.h()},h(){q(a,"name","twitter:card"),q(a,"content","summary_large_image"),q(e,"name","twitter:site"),q(e,"content","@evidence_dev"),q(h,"class","markdown"),q(v,"class","markdown"),q(Q,"class","markdown"),q(Q,"id","districts-ahead-by-party"),q(W,"href","/vic-election-2026/statewide/first-preferences/"),q(W,"class","markdown"),q(Y,"class","markdown"),q(re,"class","markdown"),q(re,"id","districts")},m(s,p){ae&&ae.m(s,p),f(s,t,p),ge.m(document.head,null),K(document.head,a),K(document.head,e),ie&&ie.m(document.head,null),K(document.head,i),f(s,o,p),H&&H.m(s,p),f(s,r,p),M(l,s,p),f(s,b,p),f(s,h,p),f(s,m,p),f(s,v,p),f(s,k,p),N&&N.m(s,p),f(s,j,p),V&&V.m(s,p),f(s,S,p),z&&z.m(s,p),f(s,d,p),M(_,s,p),f(s,T,p),M(U,s,p),f(s,ee,p),M(G,s,p),f(s,te,p),B&&B.m(s,p),f(s,Z,p),f(s,Q,p),f(s,ce,p),f(s,Y,p),K(Y,pe),K(Y,J),K(Y,se),K(Y,W),K(Y,me),f(s,_e,p),M(P,s,p),f(s,be,p),f(s,re,p),f(s,we,p),M(de,s,p),ye=!0},p(s,p){typeof E<"u"&&E.title&&E.hide_title!==!0&&ae.p(s,p),ge.p(s,p),typeof E=="object"&&ie.p(s,p),s[0]?H?(H.p(s,p),p[0]&1&&g(H,1)):(H=Ve(s),H.c(),g(H,1),H.m(r.parentNode,r)):H&&(ke(),C(H,1,1,()=>{H=null}),$e());const oe={};p[0]&1|p[1]&64&&(oe.$$scope={dirty:p,ctx:s}),l.$set(oe),s[1]?N?(N.p(s,p),p[0]&2&&g(N,1)):(N=Ue(s),N.c(),g(N,1),N.m(j.parentNode,j)):N&&(ke(),C(N,1,1,()=>{N=null}),$e()),s[2]?V?(V.p(s,p),p[0]&4&&g(V,1)):(V=Qe(s),V.c(),g(V,1),V.m(S.parentNode,S)):V&&(ke(),C(V,1,1,()=>{V=null}),$e()),s[3]?z?(z.p(s,p),p[0]&8&&g(z,1)):(z=Be(s),z.c(),g(z,1),z.m(d.parentNode,d)):z&&(ke(),C(z,1,1,()=>{z=null}),$e());const Ae={};p[0]&2&&(Ae.data=[{n:s[1].filter(Ye).length}]),_.$set(Ae);const Me={};p[0]&2&&(Me.data=[{n:s[1].filter(Ze).length}]),U.$set(Me);const Fe={};p[0]&8&&(Fe.data=[{n:s[3].length}]),G.$set(Fe),s[3].length?B?B.p(s,p):(B=Ge(s),B.c(),B.m(Z.parentNode,Z)):B&&(B.d(1),B=null),(!ye||p[0]&2)&&X!==(X=s[1].filter(Xe).length+"")&&le(J,X);const qe={};p[0]&4&&(qe.data=s[2]),p[1]&64&&(qe.$$scope={dirty:p,ctx:s}),P.$set(qe);const Re={};p[0]&2&&(Re.data=s[1]),p[1]&64&&(Re.$$scope={dirty:p,ctx:s}),de.$set(Re)},i(s){ye||(g(H),g(l.$$.fragment,s),g(N),g(V),g(z),g(_.$$.fragment,s),g(U.$$.fragment,s),g(G.$$.fragment,s),g(P.$$.fragment,s),g(de.$$.fragment,s),ye=!0)},o(s){C(H),C(l.$$.fragment,s),C(N),C(V),C(z),C(_.$$.fragment,s),C(U.$$.fragment,s),C(G.$$.fragment,s),C(P.$$.fragment,s),C(de.$$.fragment,s),ye=!1},d(s){s&&(c(t),c(o),c(r),c(b),c(h),c(m),c(v),c(k),c(j),c(S),c(d),c(T),c(ee),c(te),c(Z),c(Q),c(ce),c(Y),c(_e),c(be),c(re),c(we)),ae&&ae.d(s),ge.d(s),c(a),c(e),ie&&ie.d(s),c(i),H&&H.d(s),A(l,s),N&&N.d(s),V&&V.d(s),z&&z.d(s),A(_,s),A(U,s),A(G,s),B&&B.d(s),A(P,s),A(de,s)}}}const E={title:"Two-candidate preferred"},Ye=n=>n.counted,Ze=n=>!n.counted,Ke=n=>n.district,Xe=n=>n.counted;function Ct(n,t,a){let e,i;Ie(n,pt,P=>a(23,e=P)),Ie(n,Ne,P=>a(29,i=P));let{data:o}=t,{data:r={},customFormattingSettings:l,__db:b,inputs:h}=o;et(Ne,i="c33fbea56aef7676879053af087f1a78",i);let y=ot(dt(h));tt(y.subscribe(P=>h=P)),st(ct,{getCustomFormats:()=>l.customFormats||[]});const m=(P,be)=>ut(b.query,P,{query_name:be});lt(m),e.params,rt(()=>!0);let v={initialData:void 0,initialError:void 0},u=fe`select * from vec.freshness`,k="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?v.initialError=r.freshness_data:v.initialData=r.freshness_data,r.freshness_columns&&(v.knownColumns=r.freshness_columns));let j,S=!1;const d=Ce.createReactive({callback:P=>{a(0,j=P)},execFn:m},{id:"freshness",...v});d(k,{noResolve:u,...v}),globalThis[Symbol.for("freshness")]={get value(){return j}};let _={initialData:void 0,initialError:void 0},T=fe`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district`,U=`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district`;r.tcp_data&&(r.tcp_data instanceof Error?_.initialError=r.tcp_data:_.initialData=r.tcp_data,r.tcp_columns&&(_.knownColumns=r.tcp_columns));let ee,G=!1;const te=Ce.createReactive({callback:P=>{a(1,ee=P)},execFn:m},{id:"tcp",..._});te(U,{noResolve:T,..._}),globalThis[Symbol.for("tcp")]={get value(){return ee}};let Z={initialData:void 0,initialError:void 0},Q=fe`with ahead as (
    select party, count(*) as districts from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted group by party
),
counted as (
    select count(*) as n from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted
),
first as (
    select party, sum(votes) as votes from vec.district_results group by party
),
formal as (
    select sum(formal) as formal from (select distinct district, formal from vec.district_results)
)
select
    f.party,
    coalesce(a.districts, 0) as districts,
    coalesce(a.districts, 0) / (select n from counted) as district_share,
    f.votes / (select formal from formal) as first_share,
    100 * (coalesce(a.districts, 0) / (select n from counted) - f.votes / (select formal from formal)) as difference
from first f
left join ahead a using (party)
-- A party with a proportional claim to at least one of the 88 districts, or ahead in one.
where f.votes / (select formal from formal) >= 1 / 88 or a.districts > 0
order by districts desc, first_share desc`,ne=`with ahead as (
    select party, count(*) as districts from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted group by party
),
counted as (
    select count(*) as n from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted
),
first as (
    select party, sum(votes) as votes from vec.district_results group by party
),
formal as (
    select sum(formal) as formal from (select distinct district, formal from vec.district_results)
)
select
    f.party,
    coalesce(a.districts, 0) as districts,
    coalesce(a.districts, 0) / (select n from counted) as district_share,
    f.votes / (select formal from formal) as first_share,
    100 * (coalesce(a.districts, 0) / (select n from counted) - f.votes / (select formal from formal)) as difference
from first f
left join ahead a using (party)
-- A party with a proportional claim to at least one of the 88 districts, or ahead in one.
where f.votes / (select formal from formal) >= 1 / 88 or a.districts > 0
order by districts desc, first_share desc`;r.parties_data&&(r.parties_data instanceof Error?Z.initialError=r.parties_data:Z.initialData=r.parties_data,r.parties_columns&&(Z.knownColumns=r.parties_columns));let ce,Y=!1;const pe=Ce.createReactive({callback:P=>{a(2,ce=P)},execFn:m},{id:"parties",...Z});pe(ne,{noResolve:Q,...Z}),globalThis[Symbol.for("parties")]={get value(){return ce}};let X={initialData:void 0,initialError:void 0},J=fe`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`,se=`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`;r.missing_data&&(r.missing_data instanceof Error?X.initialError=r.missing_data:X.initialData=r.missing_data,r.missing_columns&&(X.knownColumns=r.missing_columns));let W,he=!1;const me=Ce.createReactive({callback:P=>{a(3,W=P)},execFn:m},{id:"missing",...X});me(se,{noResolve:J,...X}),globalThis[Symbol.for("missing")]={get value(){return W}};const _e=P=>P?new Date(P).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return n.$$set=P=>{"data"in P&&a(5,o=P.data)},n.$$.update=()=>{n.$$.dirty[0]&32&&a(6,{data:r={},customFormattingSettings:l,__db:b}=o,r),n.$$.dirty[0]&64&&nt.set(Object.keys(r).length>0),n.$$.dirty[0]&8388608&&e.params,n.$$.dirty[0]&1920&&(u||!S?u||(d(k,{noResolve:u,...v}),a(10,S=!0)):d(k,{noResolve:u})),n.$$.dirty[0]&30720&&(T||!G?T||(te(U,{noResolve:T,..._}),a(14,G=!0)):te(U,{noResolve:T})),n.$$.dirty[0]&491520&&(Q||!Y?Q||(pe(ne,{noResolve:Q,...Z}),a(18,Y=!0)):pe(ne,{noResolve:Q})),n.$$.dirty[0]&7864320&&(J||!he?J||(me(se,{noResolve:J,...X}),a(22,he=!0)):me(se,{noResolve:J}))},a(8,u=fe`select * from vec.freshness`),a(9,k="select * from vec.freshness"),a(12,T=fe`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district`),a(13,U=`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district`),a(16,Q=fe`with ahead as (
    select party, count(*) as districts from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted group by party
),
counted as (
    select count(*) as n from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted
),
first as (
    select party, sum(votes) as votes from vec.district_results group by party
),
formal as (
    select sum(formal) as formal from (select distinct district, formal from vec.district_results)
)
select
    f.party,
    coalesce(a.districts, 0) as districts,
    coalesce(a.districts, 0) / (select n from counted) as district_share,
    f.votes / (select formal from formal) as first_share,
    100 * (coalesce(a.districts, 0) / (select n from counted) - f.votes / (select formal from formal)) as difference
from first f
left join ahead a using (party)
-- A party with a proportional claim to at least one of the 88 districts, or ahead in one.
where f.votes / (select formal from formal) >= 1 / 88 or a.districts > 0
order by districts desc, first_share desc`),a(17,ne=`with ahead as (
    select party, count(*) as districts from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted group by party
),
counted as (
    select count(*) as n from (-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district) where counted
),
first as (
    select party, sum(votes) as votes from vec.district_results group by party
),
formal as (
    select sum(formal) as formal from (select distinct district, formal from vec.district_results)
)
select
    f.party,
    coalesce(a.districts, 0) as districts,
    coalesce(a.districts, 0) / (select n from counted) as district_share,
    f.votes / (select formal from formal) as first_share,
    100 * (coalesce(a.districts, 0) / (select n from counted) - f.votes / (select formal from formal)) as difference
from first f
left join ahead a using (party)
-- A party with a proportional claim to at least one of the 88 districts, or ahead in one.
where f.votes / (select formal from formal) >= 1 / 88 or a.districts > 0
order by districts desc, first_share desc`),a(20,J=fe`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`),a(21,se=`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`),[j,ee,ce,W,_e,o,r,v,u,k,S,_,T,U,G,Z,Q,ne,Y,X,J,se,he,e]}class Ft extends at{constructor(t){super(),it(this,t,Ct,kt,Je,{data:5},null,[-1,-1])}}export{Ft as component};
