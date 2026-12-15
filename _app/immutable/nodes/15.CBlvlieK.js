import{s as xe,d,q as oe,i as p,a as X,b as P,c as w,h as et,e as O,f as Ee,g as ve,v as Te,r as q,j as $,k as U,t as R,l as Fe,m as tt,o as st,n as rt,p as at,u as ue}from"../chunks/scheduler.BWtsWM2N.js";import{S as it,i as lt,d as j,t as C,a as g,c as $e,m as A,b as M,e as S,g as ke}from"../chunks/index.CNoBcPJm.js";import{D as Ie,e as ot,s as nt,Q as Ce,p as ct,b as W,a as He,r as Ne,C as dt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.dOERMqaJ.js";import{w as ft}from"../chunks/entry.v3ytE-Dz.js";import{A as ut,Q as Pe}from"../chunks/QueryViewer.DHx1NTS3.js";import{h as fe,p as pt}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as mt}from"../chunks/stores.Bk18RQnz.js";import{B as De}from"../chunks/BigValue.C2Fz36dc.js";function ht(c){let t,a=E.title+"",e;return{c(){t=U("h1"),e=R(a),this.h()},l(l){t=O(l,"H1",{class:!0});var o=Te(t);e=q(o,a),o.forEach(d),this.h()},h(){P(t,"class","title")},m(l,o){p(l,t,o),X(t,e)},p:ue,d(l){l&&d(t)}}}function _t(c){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ue,p:ue,d:ue}}function bt(c){let t,a,e,l,o;return document.title=t=E.title,{c(){a=$(),e=U("meta"),l=$(),o=U("meta"),this.h()},l(r){a=w(r),e=O(r,"META",{property:!0,content:!0}),l=w(r),o=O(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n;P(e,"property","og:title"),P(e,"content",((r=E.og)==null?void 0:r.title)??E.title),P(o,"name","twitter:title"),P(o,"content",((n=E.og)==null?void 0:n.title)??E.title)},m(r,n){p(r,a,n),p(r,e,n),p(r,l,n),p(r,o,n)},p(r,n){n&0&&t!==(t=E.title)&&(document.title=t)},d(r){r&&(d(a),d(e),d(l),d(o))}}}function vt(c){var o,r;let t,a,e=(E.description||((o=E.og)==null?void 0:o.description))&&yt(),l=((r=E.og)==null?void 0:r.image)&&gt();return{c(){e&&e.c(),t=$(),l&&l.c(),a=Ee()},l(n){e&&e.l(n),t=w(n),l&&l.l(n),a=Ee()},m(n,h){e&&e.m(n,h),p(n,t,h),l&&l.m(n,h),p(n,a,h)},p(n,h){var b,v;(E.description||(b=E.og)!=null&&b.description)&&e.p(n,h),(v=E.og)!=null&&v.image&&l.p(n,h)},d(n){n&&(d(t),d(a)),e&&e.d(n),l&&l.d(n)}}}function yt(c){let t,a,e,l,o;return{c(){t=U("meta"),a=$(),e=U("meta"),l=$(),o=U("meta"),this.h()},l(r){t=O(r,"META",{name:!0,content:!0}),a=w(r),e=O(r,"META",{property:!0,content:!0}),l=w(r),o=O(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n,h;P(t,"name","description"),P(t,"content",E.description??((r=E.og)==null?void 0:r.description)),P(e,"property","og:description"),P(e,"content",((n=E.og)==null?void 0:n.description)??E.description),P(o,"name","twitter:description"),P(o,"content",((h=E.og)==null?void 0:h.description)??E.description)},m(r,n){p(r,t,n),p(r,a,n),p(r,e,n),p(r,l,n),p(r,o,n)},p:ue,d(r){r&&(d(t),d(a),d(e),d(l),d(o))}}}function gt(c){let t,a,e;return{c(){t=U("meta"),a=$(),e=U("meta"),this.h()},l(l){t=O(l,"META",{property:!0,content:!0}),a=w(l),e=O(l,"META",{name:!0,content:!0}),this.h()},h(){var l,o;P(t,"property","og:image"),P(t,"content",He((l=E.og)==null?void 0:l.image)),P(e,"name","twitter:image"),P(e,"content",He((o=E.og)==null?void 0:o.image))},m(l,o){p(l,t,o),p(l,a,o),p(l,e,o)},p:ue,d(l){l&&(d(t),d(a),d(e))}}}function Ve(c){let t,a;return t=new Pe({props:{queryID:"freshness",queryResult:c[0]}}),{c(){S(t.$$.fragment)},l(e){M(t.$$.fragment,e)},m(e,l){A(t,e,l),a=!0},p(e,l){const o={};l[0]&1&&(o.queryResult=e[0]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){j(t,e)}}}function ze(c){var F,D,I,i;let t,a,e=c[4]((F=c[0][0])==null?void 0:F.results_updated)+"",l,o,r=((D=c[0][0])==null?void 0:D.districts)+"",n,h,b=c[4]((I=c[0][0])==null?void 0:I.oldest_district_update)+"",v,f,_,y=((i=c[0][0])==null?void 0:i.tcp_districts)&&Le(c);return{c(){t=U("b"),a=R("VEC results as at "),l=R(e),o=R(", the latest update across "),n=R(r),h=R(" districts' first preferences (oldest "),v=R(b),f=R(")"),y&&y.c(),_=R(".")},l(u){t=O(u,"B",{});var k=Te(t);a=q(k,"VEC results as at "),l=q(k,e),k.forEach(d),o=q(u,", the latest update across "),n=q(u,r),h=q(u," districts' first preferences (oldest "),v=q(u,b),f=q(u,")"),y&&y.l(u),_=q(u,".")},m(u,k){p(u,t,k),X(t,a),X(t,l),p(u,o,k),p(u,n,k),p(u,h,k),p(u,v,k),p(u,f,k),y&&y.m(u,k),p(u,_,k)},p(u,k){var H,Z,Q,te;k[0]&1&&e!==(e=u[4]((H=u[0][0])==null?void 0:H.results_updated)+"")&&oe(l,e),k[0]&1&&r!==(r=((Z=u[0][0])==null?void 0:Z.districts)+"")&&oe(n,r),k[0]&1&&b!==(b=u[4]((Q=u[0][0])==null?void 0:Q.oldest_district_update)+"")&&oe(v,b),(te=u[0][0])!=null&&te.tcp_districts?y?y.p(u,k):(y=Le(u),y.c(),y.m(_.parentNode,_)):y&&(y.d(1),y=null)},d(u){u&&(d(t),d(o),d(n),d(h),d(v),d(f),d(_)),y&&y.d(u)}}}function Le(c){let t,a=c[0][0].tcp_districts+"",e,l,o=c[4](c[0][0].oldest_tcp_update)+"",r,n;return{c(){t=R(", and "),e=R(a),l=R(" districts' 2CP counts (oldest "),r=R(o),n=R(")")},l(h){t=q(h,", and "),e=q(h,a),l=q(h," districts' 2CP counts (oldest "),r=q(h,o),n=q(h,")")},m(h,b){p(h,t,b),p(h,e,b),p(h,l,b),p(h,r,b),p(h,n,b)},p(h,b){b[0]&1&&a!==(a=h[0][0].tcp_districts+"")&&oe(e,a),b[0]&1&&o!==(o=h[4](h[0][0].oldest_tcp_update)+"")&&oe(r,o)},d(h){h&&(d(t),d(e),d(l),d(r),d(n))}}}function Oe(c){let t,a=c[0][0].declared+"",e,l;return{c(){t=R("Declared: "),e=R(a),l=R(" districts, whose pages show no update time.")},l(o){t=q(o,"Declared: "),e=q(o,a),l=q(o," districts, whose pages show no update time.")},m(o,r){p(o,t,r),p(o,e,r),p(o,l,r)},p(o,r){r[0]&1&&a!==(a=o[0][0].declared+"")&&oe(e,a)},d(o){o&&(d(t),d(e),d(l))}}}function Ue(c){let t;return{c(){t=R("Counts are provisional.")},l(a){t=q(a,"Counts are provisional.")},m(a,e){p(a,t,e)},d(a){a&&d(t)}}}function wt(c){var y,F,D,I;let t,a,e=c[4]((y=c[0][0])==null?void 0:y.checked)+"",l,o,r,n,h="CC BY 4.0",b,v=(!c[0][0]||c[0][0].results_updated)&&ze(c),f=((F=c[0][0])==null?void 0:F.declared)&&Oe(c),_=(((D=c[0][0])==null?void 0:D.districts)||((I=c[0][0])==null?void 0:I.tcp_districts))&&Ue();return{c(){v&&v.c(),t=$(),f&&f.c(),a=R(" Site updated from the VEC "),l=R(e),o=R(". "),_&&_.c(),r=R(" Results © Victorian Electoral Commission, "),n=U("a"),n.textContent=h,b=R("."),this.h()},l(i){v&&v.l(i),t=w(i),f&&f.l(i),a=q(i," Site updated from the VEC "),l=q(i,e),o=q(i,". "),_&&_.l(i),r=q(i," Results © Victorian Electoral Commission, "),n=O(i,"A",{href:!0,"data-svelte-h":!0}),ve(n)!=="svelte-1p77iu5"&&(n.textContent=h),b=q(i,"."),this.h()},h(){P(n,"href","https://www.vec.vic.gov.au/Legal")},m(i,u){v&&v.m(i,u),p(i,t,u),f&&f.m(i,u),p(i,a,u),p(i,l,u),p(i,o,u),_&&_.m(i,u),p(i,r,u),p(i,n,u),p(i,b,u)},p(i,u){var k,H,Z,Q;!i[0][0]||i[0][0].results_updated?v?v.p(i,u):(v=ze(i),v.c(),v.m(t.parentNode,t)):v&&(v.d(1),v=null),(k=i[0][0])!=null&&k.declared?f?f.p(i,u):(f=Oe(i),f.c(),f.m(a.parentNode,a)):f&&(f.d(1),f=null),u[0]&1&&e!==(e=i[4]((H=i[0][0])==null?void 0:H.checked)+"")&&oe(l,e),(Z=i[0][0])!=null&&Z.districts||(Q=i[0][0])!=null&&Q.tcp_districts?_||(_=Ue(),_.c(),_.m(r.parentNode,r)):_&&(_.d(1),_=null)},d(i){i&&(d(t),d(a),d(l),d(o),d(r),d(n),d(b)),v&&v.d(i),f&&f.d(i),_&&_.d(i)}}}function Qe(c){let t,a;return t=new Pe({props:{queryID:"tcp",queryResult:c[1]}}),{c(){S(t.$$.fragment)},l(e){M(t.$$.fragment,e)},m(e,l){A(t,e,l),a=!0},p(e,l){const o={};l[0]&2&&(o.queryResult=e[1]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){j(t,e)}}}function Be(c){let t,a;return t=new Pe({props:{queryID:"parties",queryResult:c[2]}}),{c(){S(t.$$.fragment)},l(e){M(t.$$.fragment,e)},m(e,l){A(t,e,l),a=!0},p(e,l){const o={};l[0]&4&&(o.queryResult=e[2]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){j(t,e)}}}function Ge(c){let t,a;return t=new Pe({props:{queryID:"missing",queryResult:c[3]}}),{c(){S(t.$$.fragment)},l(e){M(t.$$.fragment,e)},m(e,l){A(t,e,l),a=!0},p(e,l){const o={};l[0]&8&&(o.queryResult=e[3]),t.$set(o)},i(e){a||(g(t.$$.fragment,e),a=!0)},o(e){C(t.$$.fragment,e),a=!1},d(e){j(t,e)}}}function Ye(c){let t,a,e=c[3].map(Xe).join(", ")+"",l,o;return{c(){t=U("p"),a=R("No 2CP count published yet, so not shown here: "),l=R(e),o=R("."),this.h()},l(r){t=O(r,"P",{class:!0});var n=Te(t);a=q(n,"No 2CP count published yet, so not shown here: "),l=q(n,e),o=q(n,"."),n.forEach(d),this.h()},h(){P(t,"class","markdown")},m(r,n){p(r,t,n),X(t,a),X(t,l),X(t,o)},p(r,n){n[0]&8&&e!==(e=r[3].map(Xe).join(", ")+"")&&oe(l,e)},d(r){r&&d(t)}}}function $t(c){let t,a,e,l,o,r,n,h,b,v;return t=new W({props:{id:"party"}}),e=new W({props:{id:"districts",title:"Districts ahead"}}),o=new W({props:{id:"district_share",title:"Share of districts",fmt:"pct1"}}),n=new W({props:{id:"first_share",title:"First preference share",fmt:"pct1"}}),b=new W({props:{id:"difference",title:"Difference",fmt:"+0.0;-0.0;0.0"}}),{c(){S(t.$$.fragment),a=$(),S(e.$$.fragment),l=$(),S(o.$$.fragment),r=$(),S(n.$$.fragment),h=$(),S(b.$$.fragment)},l(f){M(t.$$.fragment,f),a=w(f),M(e.$$.fragment,f),l=w(f),M(o.$$.fragment,f),r=w(f),M(n.$$.fragment,f),h=w(f),M(b.$$.fragment,f)},m(f,_){A(t,f,_),p(f,a,_),A(e,f,_),p(f,l,_),A(o,f,_),p(f,r,_),A(n,f,_),p(f,h,_),A(b,f,_),v=!0},p:ue,i(f){v||(g(t.$$.fragment,f),g(e.$$.fragment,f),g(o.$$.fragment,f),g(n.$$.fragment,f),g(b.$$.fragment,f),v=!0)},o(f){C(t.$$.fragment,f),C(e.$$.fragment,f),C(o.$$.fragment,f),C(n.$$.fragment,f),C(b.$$.fragment,f),v=!1},d(f){f&&(d(a),d(l),d(r),d(h)),j(t,f),j(e,f),j(o,f),j(n,f),j(b,f)}}}function kt(c){let t,a,e,l,o,r,n,h,b,v,f,_,y,F,D,I;return t=new W({props:{id:"district"}}),e=new W({props:{id:"candidate",title:"Ahead"}}),o=new W({props:{id:"party"}}),n=new W({props:{id:"share_cell",title:"2CP share",contentType:"html",align:"right"}}),b=new W({props:{id:"other_candidate",title:"Other candidate"}}),f=new W({props:{id:"other_party",title:"Other party"}}),y=new W({props:{id:"margin",title:"Margin (votes)",fmt:"num0"}}),D=new W({props:{id:"tcp_votes",title:"2CP votes",fmt:"num0"}}),{c(){S(t.$$.fragment),a=$(),S(e.$$.fragment),l=$(),S(o.$$.fragment),r=$(),S(n.$$.fragment),h=$(),S(b.$$.fragment),v=$(),S(f.$$.fragment),_=$(),S(y.$$.fragment),F=$(),S(D.$$.fragment)},l(i){M(t.$$.fragment,i),a=w(i),M(e.$$.fragment,i),l=w(i),M(o.$$.fragment,i),r=w(i),M(n.$$.fragment,i),h=w(i),M(b.$$.fragment,i),v=w(i),M(f.$$.fragment,i),_=w(i),M(y.$$.fragment,i),F=w(i),M(D.$$.fragment,i)},m(i,u){A(t,i,u),p(i,a,u),A(e,i,u),p(i,l,u),A(o,i,u),p(i,r,u),A(n,i,u),p(i,h,u),A(b,i,u),p(i,v,u),A(f,i,u),p(i,_,u),A(y,i,u),p(i,F,u),A(D,i,u),I=!0},p:ue,i(i){I||(g(t.$$.fragment,i),g(e.$$.fragment,i),g(o.$$.fragment,i),g(n.$$.fragment,i),g(b.$$.fragment,i),g(f.$$.fragment,i),g(y.$$.fragment,i),g(D.$$.fragment,i),I=!0)},o(i){C(t.$$.fragment,i),C(e.$$.fragment,i),C(o.$$.fragment,i),C(n.$$.fragment,i),C(b.$$.fragment,i),C(f.$$.fragment,i),C(y.$$.fragment,i),C(D.$$.fragment,i),I=!1},d(i){i&&(d(a),d(l),d(r),d(h),d(v),d(_),d(F)),j(t,i),j(e,i),j(o,i),j(n,i),j(b,i),j(f,i),j(y,i),j(D,i)}}}function Ct(c){let t,a,e,l,o,r,n,h,b,v="The two-candidate-preferred (2CP) count sorts every formal ballot to whichever of two candidates it numbers higher. The VEC picks the two it expects to finish first and second. It's an early indication, not the result: the result comes from the full distribution of preferences, and the VEC notes the two can differ slightly. Shares are of the two candidates' votes; miss-sorts, which the VEC reports separately, are left out, as in the VEC's own shares. Districts where the VEC hasn't published a 2CP count have no 2CP results here.",f,_,y='Each district&#39;s 2CP count over every vote type: the candidate ahead, the other candidate, and the margin between them. See the <a href="/vic-election-2026/statewide/map/" class="markdown">map</a> (show &quot;Districts (2CP)&quot;) and each district&#39;s page for its count by voting centre.',F,D,I,i,u,k,H,Z,Q,te,K,B,ne='<a href="#districts-ahead-by-party">Districts ahead by party</a>',ce,Y,pe,J=c[1].filter(Je).length+"",x,se,ee,he="first preferences",me,_e,T,be,re,je='<a href="#districts">Districts</a>',we,de,ye,ae=typeof E<"u"&&E.title&&E.hide_title!==!0&&ht();function We(s,m){return typeof E<"u"&&E.title?bt:_t}let ge=We()(c),ie=typeof E=="object"&&vt(),N=c[0]&&Ve(c);n=new ut({props:{status:"info",$$slots:{default:[wt]},$$scope:{ctx:c}}});let V=c[1]&&Qe(c),z=c[2]&&Be(c),L=c[3]&&Ge(c);u=new De({props:{data:[{n:c[1].filter(Ze).length}],value:"n",title:"2CP votes counted",fmt:"num0"}}),H=new De({props:{data:[{n:c[1].filter(Ke).length}],value:"n",title:"Published, none counted",fmt:"num0"}}),Q=new De({props:{data:[{n:c[3].length}],value:"n",title:"Not yet published",fmt:"num0"}});let G=c[3].length&&Ye(c);return T=new Ie({props:{data:c[2],rows:"50",$$slots:{default:[$t]},$$scope:{ctx:c}}}),de=new Ie({props:{data:c[1],link:"link",search:"true",rows:"100",$$slots:{default:[kt]},$$scope:{ctx:c}}}),{c(){ae&&ae.c(),t=$(),ge.c(),a=U("meta"),e=U("meta"),ie&&ie.c(),l=Ee(),o=$(),N&&N.c(),r=$(),S(n.$$.fragment),h=$(),b=U("p"),b.textContent=v,f=$(),_=U("p"),_.innerHTML=y,F=$(),V&&V.c(),D=$(),z&&z.c(),I=$(),L&&L.c(),i=$(),S(u.$$.fragment),k=$(),S(H.$$.fragment),Z=$(),S(Q.$$.fragment),te=$(),G&&G.c(),K=$(),B=U("h2"),B.innerHTML=ne,ce=$(),Y=U("p"),pe=R("Each party's districts ahead on 2CP, as a share of the "),x=R(J),se=R(" districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on "),ee=U("a"),ee.textContent=he,me=R("). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed."),_e=$(),S(T.$$.fragment),be=$(),re=U("h2"),re.innerHTML=je,we=$(),S(de.$$.fragment),this.h()},l(s){ae&&ae.l(s),t=w(s);const m=et("svelte-2igo1p",document.head);ge.l(m),a=O(m,"META",{name:!0,content:!0}),e=O(m,"META",{name:!0,content:!0}),ie&&ie.l(m),l=Ee(),m.forEach(d),o=w(s),N&&N.l(s),r=w(s),M(n.$$.fragment,s),h=w(s),b=O(s,"P",{class:!0,"data-svelte-h":!0}),ve(b)!=="svelte-x24e10"&&(b.textContent=v),f=w(s),_=O(s,"P",{class:!0,"data-svelte-h":!0}),ve(_)!=="svelte-15jjpqa"&&(_.innerHTML=y),F=w(s),V&&V.l(s),D=w(s),z&&z.l(s),I=w(s),L&&L.l(s),i=w(s),M(u.$$.fragment,s),k=w(s),M(H.$$.fragment,s),Z=w(s),M(Q.$$.fragment,s),te=w(s),G&&G.l(s),K=w(s),B=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ve(B)!=="svelte-47k11l"&&(B.innerHTML=ne),ce=w(s),Y=O(s,"P",{class:!0});var le=Te(Y);pe=q(le,"Each party's districts ahead on 2CP, as a share of the "),x=q(le,J),se=q(le," districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on "),ee=O(le,"A",{href:!0,class:!0,"data-svelte-h":!0}),ve(ee)!=="svelte-1o9sbn2"&&(ee.textContent=he),me=q(le,"). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed."),le.forEach(d),_e=w(s),M(T.$$.fragment,s),be=w(s),re=O(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ve(re)!=="svelte-fism89"&&(re.innerHTML=je),we=w(s),M(de.$$.fragment,s),this.h()},h(){P(a,"name","twitter:card"),P(a,"content","summary_large_image"),P(e,"name","twitter:site"),P(e,"content","@evidence_dev"),P(b,"class","markdown"),P(_,"class","markdown"),P(B,"class","markdown"),P(B,"id","districts-ahead-by-party"),P(ee,"href","/vic-election-2026/statewide/first-preferences/"),P(ee,"class","markdown"),P(Y,"class","markdown"),P(re,"class","markdown"),P(re,"id","districts")},m(s,m){ae&&ae.m(s,m),p(s,t,m),ge.m(document.head,null),X(document.head,a),X(document.head,e),ie&&ie.m(document.head,null),X(document.head,l),p(s,o,m),N&&N.m(s,m),p(s,r,m),A(n,s,m),p(s,h,m),p(s,b,m),p(s,f,m),p(s,_,m),p(s,F,m),V&&V.m(s,m),p(s,D,m),z&&z.m(s,m),p(s,I,m),L&&L.m(s,m),p(s,i,m),A(u,s,m),p(s,k,m),A(H,s,m),p(s,Z,m),A(Q,s,m),p(s,te,m),G&&G.m(s,m),p(s,K,m),p(s,B,m),p(s,ce,m),p(s,Y,m),X(Y,pe),X(Y,x),X(Y,se),X(Y,ee),X(Y,me),p(s,_e,m),A(T,s,m),p(s,be,m),p(s,re,m),p(s,we,m),A(de,s,m),ye=!0},p(s,m){typeof E<"u"&&E.title&&E.hide_title!==!0&&ae.p(s,m),ge.p(s,m),typeof E=="object"&&ie.p(s,m),s[0]?N?(N.p(s,m),m[0]&1&&g(N,1)):(N=Ve(s),N.c(),g(N,1),N.m(r.parentNode,r)):N&&(ke(),C(N,1,1,()=>{N=null}),$e());const le={};m[0]&1|m[1]&64&&(le.$$scope={dirty:m,ctx:s}),n.$set(le),s[1]?V?(V.p(s,m),m[0]&2&&g(V,1)):(V=Qe(s),V.c(),g(V,1),V.m(D.parentNode,D)):V&&(ke(),C(V,1,1,()=>{V=null}),$e()),s[2]?z?(z.p(s,m),m[0]&4&&g(z,1)):(z=Be(s),z.c(),g(z,1),z.m(I.parentNode,I)):z&&(ke(),C(z,1,1,()=>{z=null}),$e()),s[3]?L?(L.p(s,m),m[0]&8&&g(L,1)):(L=Ge(s),L.c(),g(L,1),L.m(i.parentNode,i)):L&&(ke(),C(L,1,1,()=>{L=null}),$e());const Ae={};m[0]&2&&(Ae.data=[{n:s[1].filter(Ze).length}]),u.$set(Ae);const Me={};m[0]&2&&(Me.data=[{n:s[1].filter(Ke).length}]),H.$set(Me);const Se={};m[0]&8&&(Se.data=[{n:s[3].length}]),Q.$set(Se),s[3].length?G?G.p(s,m):(G=Ye(s),G.c(),G.m(K.parentNode,K)):G&&(G.d(1),G=null),(!ye||m[0]&2)&&J!==(J=s[1].filter(Je).length+"")&&oe(x,J);const qe={};m[0]&4&&(qe.data=s[2]),m[1]&64&&(qe.$$scope={dirty:m,ctx:s}),T.$set(qe);const Re={};m[0]&2&&(Re.data=s[1]),m[1]&64&&(Re.$$scope={dirty:m,ctx:s}),de.$set(Re)},i(s){ye||(g(N),g(n.$$.fragment,s),g(V),g(z),g(L),g(u.$$.fragment,s),g(H.$$.fragment,s),g(Q.$$.fragment,s),g(T.$$.fragment,s),g(de.$$.fragment,s),ye=!0)},o(s){C(N),C(n.$$.fragment,s),C(V),C(z),C(L),C(u.$$.fragment,s),C(H.$$.fragment,s),C(Q.$$.fragment,s),C(T.$$.fragment,s),C(de.$$.fragment,s),ye=!1},d(s){s&&(d(t),d(o),d(r),d(h),d(b),d(f),d(_),d(F),d(D),d(I),d(i),d(k),d(Z),d(te),d(K),d(B),d(ce),d(Y),d(_e),d(be),d(re),d(we)),ae&&ae.d(s),ge.d(s),d(a),d(e),ie&&ie.d(s),d(l),N&&N.d(s),j(n,s),V&&V.d(s),z&&z.d(s),L&&L.d(s),j(u,s),j(H,s),j(Q,s),G&&G.d(s),j(T,s),j(de,s)}}}const E={title:"Two-candidate preferred"},Ze=c=>c.counted,Ke=c=>!c.counted,Xe=c=>c.district,Je=c=>c.counted;function Et(c,t,a){let e,l;Fe(c,mt,T=>a(23,e=T)),Fe(c,Ne,T=>a(29,l=T));let{data:o}=t,{data:r={},customFormattingSettings:n,__db:h,inputs:b}=o;tt(Ne,l="c33fbea56aef7676879053af087f1a78",l);let v=ot(ft(b));st(v.subscribe(T=>b=T)),rt(dt,{getCustomFormats:()=>n.customFormats||[]});const f=(T,be)=>pt(h.query,T,{query_name:be});nt(f),e.params,at(()=>!0);let _={initialData:void 0,initialError:void 0},y=fe`select * from vec.freshness`,F="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?_.initialError=r.freshness_data:_.initialData=r.freshness_data,r.freshness_columns&&(_.knownColumns=r.freshness_columns));let D,I=!1;const i=Ce.createReactive({callback:T=>{a(0,D=T)},execFn:f},{id:"freshness",..._});i(F,{noResolve:y,..._}),globalThis[Symbol.for("freshness")]={get value(){return D}};let u={initialData:void 0,initialError:void 0},k=fe`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`,H=`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`;r.tcp_data&&(r.tcp_data instanceof Error?u.initialError=r.tcp_data:u.initialData=r.tcp_data,r.tcp_columns&&(u.knownColumns=r.tcp_columns));let Z,Q=!1;const te=Ce.createReactive({callback:T=>{a(1,Z=T)},execFn:f},{id:"tcp",...u});te(H,{noResolve:k,...u}),globalThis[Symbol.for("tcp")]={get value(){return Z}};let K={initialData:void 0,initialError:void 0},B=fe`with ahead as (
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
order by districts desc, first_share desc`;r.parties_data&&(r.parties_data instanceof Error?K.initialError=r.parties_data:K.initialData=r.parties_data,r.parties_columns&&(K.knownColumns=r.parties_columns));let ce,Y=!1;const pe=Ce.createReactive({callback:T=>{a(2,ce=T)},execFn:f},{id:"parties",...K});pe(ne,{noResolve:B,...K}),globalThis[Symbol.for("parties")]={get value(){return ce}};let J={initialData:void 0,initialError:void 0},x=fe`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`,se=`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`;r.missing_data&&(r.missing_data instanceof Error?J.initialError=r.missing_data:J.initialData=r.missing_data,r.missing_columns&&(J.knownColumns=r.missing_columns));let ee,he=!1;const me=Ce.createReactive({callback:T=>{a(3,ee=T)},execFn:f},{id:"missing",...J});me(se,{noResolve:x,...J}),globalThis[Symbol.for("missing")]={get value(){return ee}};const _e=T=>T?new Date(T).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return c.$$set=T=>{"data"in T&&a(5,o=T.data)},c.$$.update=()=>{c.$$.dirty[0]&32&&a(6,{data:r={},customFormattingSettings:n,__db:h}=o,r),c.$$.dirty[0]&64&&ct.set(Object.keys(r).length>0),c.$$.dirty[0]&8388608&&e.params,c.$$.dirty[0]&1920&&(y||!I?y||(i(F,{noResolve:y,..._}),a(10,I=!0)):i(F,{noResolve:y})),c.$$.dirty[0]&30720&&(k||!Q?k||(te(H,{noResolve:k,...u}),a(14,Q=!0)):te(H,{noResolve:k})),c.$$.dirty[0]&491520&&(B||!Y?B||(pe(ne,{noResolve:B,...K}),a(18,Y=!0)):pe(ne,{noResolve:B})),c.$$.dirty[0]&7864320&&(x||!he?x||(me(se,{noResolve:x,...J}),a(22,he=!0)):me(se,{noResolve:x}))},a(8,y=fe`select * from vec.freshness`),a(9,F="select * from vec.freshness"),a(12,k=fe`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`),a(13,H=`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`),a(16,B=fe`with ahead as (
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
order by districts desc, first_share desc`),a(20,x=fe`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`),a(21,se=`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`),[D,Z,ce,ee,_e,o,r,_,y,F,I,u,k,H,Q,K,B,ne,Y,J,x,se,he,e]}class Ft extends it{constructor(t){super(),lt(this,t,Et,Ct,xe,{data:5},null,[-1,-1])}}export{Ft as component};
