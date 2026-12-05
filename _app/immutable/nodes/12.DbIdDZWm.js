import{s as xe,d as u,b as Q,i as p,a as Re,c as k,h as et,e as se,f as Ce,g as Je,r as Ie,j as R,k as ae,l as Ue,m as tt,o as rt,n as st,p as at,q as Se,t as x,u as ee,v as ne}from"../chunks/scheduler.TmVIr6Aq.js";import{S as it,i as nt,d as w,t as _,a as $,c as ge,m as g,b as y,e as b,g as ye}from"../chunks/index.0-1nZap1.js";import{e as lt,s as ot,Q as ke,p as dt,D as We,a as Be,b as Z,r as Oe,C as ft}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DK5grXi9.js";import{w as ct}from"../chunks/entry.WSVmnlxN.js";import{A as ut,Q as Ee}from"../chunks/QueryViewer.DH2Oa-Vj.js";import{h as ie,p as mt}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as Te,a as he}from"../chunks/Dropdown.Dx75UZw7.js";import{p as pt}from"../chunks/stores.CgKk82qy.js";import{S as $t}from"../chunks/Slider.Dnc98vLO.js";function _t(o){let t,s=N.title+"",e;return{c(){t=ae("h1"),e=ee(s),this.h()},l(i){t=se(i,"H1",{class:!0});var n=Ie(t);e=x(n,s),n.forEach(u),this.h()},h(){Q(t,"class","title")},m(i,n){p(i,t,n),Re(t,e)},p:ne,d(i){i&&u(t)}}}function ht(o){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ne,p:ne,d:ne}}function vt(o){let t,s,e,i,n;return document.title=t=N.title,{c(){s=R(),e=ae("meta"),i=R(),n=ae("meta"),this.h()},l(l){s=k(l),e=se(l,"META",{property:!0,content:!0}),i=k(l),n=se(l,"META",{name:!0,content:!0}),this.h()},h(){var l,m;Q(e,"property","og:title"),Q(e,"content",((l=N.og)==null?void 0:l.title)??N.title),Q(n,"name","twitter:title"),Q(n,"content",((m=N.og)==null?void 0:m.title)??N.title)},m(l,m){p(l,s,m),p(l,e,m),p(l,i,m),p(l,n,m)},p(l,m){m&0&&t!==(t=N.title)&&(document.title=t)},d(l){l&&(u(s),u(e),u(i),u(n))}}}function wt(o){var n,l;let t,s,e=(N.description||((n=N.og)==null?void 0:n.description))&&gt(),i=((l=N.og)==null?void 0:l.image)&&yt();return{c(){e&&e.c(),t=R(),i&&i.c(),s=Ce()},l(m){e&&e.l(m),t=k(m),i&&i.l(m),s=Ce()},m(m,h){e&&e.m(m,h),p(m,t,h),i&&i.m(m,h),p(m,s,h)},p(m,h){var a,F;(N.description||(a=N.og)!=null&&a.description)&&e.p(m,h),(F=N.og)!=null&&F.image&&i.p(m,h)},d(m){m&&(u(t),u(s)),e&&e.d(m),i&&i.d(m)}}}function gt(o){let t,s,e,i,n;return{c(){t=ae("meta"),s=R(),e=ae("meta"),i=R(),n=ae("meta"),this.h()},l(l){t=se(l,"META",{name:!0,content:!0}),s=k(l),e=se(l,"META",{property:!0,content:!0}),i=k(l),n=se(l,"META",{name:!0,content:!0}),this.h()},h(){var l,m,h;Q(t,"name","description"),Q(t,"content",N.description??((l=N.og)==null?void 0:l.description)),Q(e,"property","og:description"),Q(e,"content",((m=N.og)==null?void 0:m.description)??N.description),Q(n,"name","twitter:description"),Q(n,"content",((h=N.og)==null?void 0:h.description)??N.description)},m(l,m){p(l,t,m),p(l,s,m),p(l,e,m),p(l,i,m),p(l,n,m)},p:ne,d(l){l&&(u(t),u(s),u(e),u(i),u(n))}}}function yt(o){let t,s,e;return{c(){t=ae("meta"),s=R(),e=ae("meta"),this.h()},l(i){t=se(i,"META",{property:!0,content:!0}),s=k(i),e=se(i,"META",{name:!0,content:!0}),this.h()},h(){var i,n;Q(t,"property","og:image"),Q(t,"content",Be((i=N.og)==null?void 0:i.image)),Q(e,"name","twitter:image"),Q(e,"content",Be((n=N.og)==null?void 0:n.image))},m(i,n){p(i,t,n),p(i,s,n),p(i,e,n)},p:ne,d(i){i&&(u(t),u(s),u(e))}}}function Qe(o){let t,s;return t=new Ee({props:{queryID:"freshness",queryResult:o[1]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&2&&(n.queryResult=e[1]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function ze(o){let t,s=o[1][0].tcp_districts+"",e,i,n=o[8](o[1][0].oldest_tcp_update)+"",l,m;return{c(){t=ee(", and "),e=ee(s),i=ee(" districts' 2CP counts (oldest "),l=ee(n),m=ee(")")},l(h){t=x(h,", and "),e=x(h,s),i=x(h," districts' 2CP counts (oldest "),l=x(h,n),m=x(h,")")},m(h,a){p(h,t,a),p(h,e,a),p(h,i,a),p(h,l,a),p(h,m,a)},p(h,a){a[0]&2&&s!==(s=h[1][0].tcp_districts+"")&&Se(e,s),a[0]&2&&n!==(n=h[8](h[1][0].oldest_tcp_update)+"")&&Se(l,n)},d(h){h&&(u(t),u(e),u(i),u(l),u(m))}}}function bt(o){var B,f,q,d,C;let t,s,e=o[8]((B=o[1][0])==null?void 0:B.results_updated)+"",i,n,l=((f=o[1][0])==null?void 0:f.districts)+"",m,h,a=o[8]((q=o[1][0])==null?void 0:q.oldest_district_update)+"",F,S,A,T=o[8]((d=o[1][0])==null?void 0:d.checked)+"",M,I,V,U="CC BY 4.0",L,E=((C=o[1][0])==null?void 0:C.tcp_districts)&&ze(o);return{c(){t=ae("b"),s=ee("VEC results as at "),i=ee(e),n=ee(", the latest update across "),m=ee(l),h=ee(" districts' first preferences (oldest "),F=ee(a),S=ee(")"),E&&E.c(),A=ee(". Last checked "),M=ee(T),I=ee("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),V=ae("a"),V.textContent=U,L=ee("."),this.h()},l(v){t=se(v,"B",{});var D=Ie(t);s=x(D,"VEC results as at "),i=x(D,e),D.forEach(u),n=x(v,", the latest update across "),m=x(v,l),h=x(v," districts' first preferences (oldest "),F=x(v,a),S=x(v,")"),E&&E.l(v),A=x(v,". Last checked "),M=x(v,T),I=x(v,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),V=se(v,"A",{href:!0,"data-svelte-h":!0}),Je(V)!=="svelte-1p77iu5"&&(V.textContent=U),L=x(v,"."),this.h()},h(){Q(V,"href","https://www.vec.vic.gov.au/Legal")},m(v,D){p(v,t,D),Re(t,s),Re(t,i),p(v,n,D),p(v,m,D),p(v,h,D),p(v,F,D),p(v,S,D),E&&E.m(v,D),p(v,A,D),p(v,M,D),p(v,I,D),p(v,V,D),p(v,L,D)},p(v,D){var ce,te,ue,J,W;D[0]&2&&e!==(e=v[8]((ce=v[1][0])==null?void 0:ce.results_updated)+"")&&Se(i,e),D[0]&2&&l!==(l=((te=v[1][0])==null?void 0:te.districts)+"")&&Se(m,l),D[0]&2&&a!==(a=v[8]((ue=v[1][0])==null?void 0:ue.oldest_district_update)+"")&&Se(F,a),(J=v[1][0])!=null&&J.tcp_districts?E?E.p(v,D):(E=ze(v),E.c(),E.m(A.parentNode,A)):E&&(E.d(1),E=null),D[0]&2&&T!==(T=v[8]((W=v[1][0])==null?void 0:W.checked)+"")&&Se(M,T)},d(v){v&&(u(t),u(n),u(m),u(h),u(F),u(S),u(A),u(M),u(I),u(V),u(L)),E&&E.d(v)}}}function je(o){let t,s;return t=new Ee({props:{queryID:"districts",queryResult:o[2]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&4&&(n.queryResult=e[2]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Ge(o){let t,s;return t=new Ee({props:{queryID:"parties",queryResult:o[3]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&8&&(n.queryResult=e[3]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Ye(o){let t,s;return t=new Ee({props:{queryID:"candidates",queryResult:o[4]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&16&&(n.queryResult=e[4]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Ze(o){let t,s;return t=new Ee({props:{queryID:"sections",queryResult:o[5]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&32&&(n.queryResult=e[5]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function kt(o){let t,s,e,i;return t=new he({props:{value:"district",valueLabel:"Districts"}}),e=new he({props:{value:"centre",valueLabel:"Voting centres"}}),{c(){b(t.$$.fragment),s=R(),b(e.$$.fragment)},l(n){y(t.$$.fragment,n),s=k(n),y(e.$$.fragment,n)},m(n,l){g(t,n,l),p(n,s,l),g(e,n,l),i=!0},p:ne,i(n){i||($(t.$$.fragment,n),$(e.$$.fragment,n),i=!0)},o(n){_(t.$$.fragment,n),_(e.$$.fragment,n),i=!1},d(n){n&&u(s),w(t,n),w(e,n)}}}function Rt(o){let t,s;return t=new he({props:{value:"%",valueLabel:"All districts"}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p:ne,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Et(o){let t,s;return t=new he({props:{value:"%",valueLabel:"All parties"}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p:ne,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function qt(o){let t,s;return t=new he({props:{value:"%",valueLabel:"All candidates"}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p:ne,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Tt(o){let t,s;return t=new he({props:{value:"%",valueLabel:"All vote types"}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p:ne,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Ct(o){let t,s,e,i,n,l,m,h;return t=new he({props:{value:"all",valueLabel:"Every candidate"}}),e=new he({props:{value:"lead",valueLabel:"Leading candidate"}}),n=new he({props:{value:"gain",valueLabel:"Biggest gain"}}),m=new he({props:{value:"loss",valueLabel:"Biggest loss"}}),{c(){b(t.$$.fragment),s=R(),b(e.$$.fragment),i=R(),b(n.$$.fragment),l=R(),b(m.$$.fragment)},l(a){y(t.$$.fragment,a),s=k(a),y(e.$$.fragment,a),i=k(a),y(n.$$.fragment,a),l=k(a),y(m.$$.fragment,a)},m(a,F){g(t,a,F),p(a,s,F),g(e,a,F),p(a,i,F),g(n,a,F),p(a,l,F),g(m,a,F),h=!0},p:ne,i(a){h||($(t.$$.fragment,a),$(e.$$.fragment,a),$(n.$$.fragment,a),$(m.$$.fragment,a),h=!0)},o(a){_(t.$$.fragment,a),_(e.$$.fragment,a),_(n.$$.fragment,a),_(m.$$.fragment,a),h=!1},d(a){a&&(u(s),u(i),u(l)),w(t,a),w(e,a),w(n,a),w(m,a)}}}function Ke(o){let t,s;return t=new Ee({props:{queryID:"district_shares",queryResult:o[6]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&64&&(n.queryResult=e[6]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Xe(o){let t,s;return t=new Ee({props:{queryID:"centre_shares",queryResult:o[7]}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&128&&(n.queryResult=e[7]),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function St(o){let t,s;return t=new We({props:{data:o[6],search:"true",rows:"50",link:"link",$$slots:{default:[Ft]},$$scope:{ctx:o}}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&64&&(n.data=e[6]),i[1]&16777216&&(n.$$scope={dirty:i,ctx:e}),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Dt(o){let t,s;return t=new We({props:{data:o[7],search:"true",rows:"50",$$slots:{default:[At]},$$scope:{ctx:o}}}),{c(){b(t.$$.fragment)},l(e){y(t.$$.fragment,e)},m(e,i){g(t,e,i),s=!0},p(e,i){const n={};i[0]&128&&(n.data=e[7]),i[1]&16777216&&(n.$$scope={dirty:i,ctx:e}),t.$set(n)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){w(t,e)}}}function Ft(o){let t,s,e,i,n,l,m,h,a,F,S,A,T,M,I,V,U,L,E,B;return t=new Z({props:{id:"candidate"}}),e=new Z({props:{id:"party"}}),n=new Z({props:{id:"district"}}),m=new Z({props:{id:"ranking",title:"Rank"}}),a=new Z({props:{id:"votes",fmt:"num0"}}),S=new Z({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),T=new Z({props:{id:"reporting",title:"Counts reporting",fmt:"pct0"}}),I=new Z({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),U=new Z({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),E=new Z({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){b(t.$$.fragment),s=R(),b(e.$$.fragment),i=R(),b(n.$$.fragment),l=R(),b(m.$$.fragment),h=R(),b(a.$$.fragment),F=R(),b(S.$$.fragment),A=R(),b(T.$$.fragment),M=R(),b(I.$$.fragment),V=R(),b(U.$$.fragment),L=R(),b(E.$$.fragment)},l(f){y(t.$$.fragment,f),s=k(f),y(e.$$.fragment,f),i=k(f),y(n.$$.fragment,f),l=k(f),y(m.$$.fragment,f),h=k(f),y(a.$$.fragment,f),F=k(f),y(S.$$.fragment,f),A=k(f),y(T.$$.fragment,f),M=k(f),y(I.$$.fragment,f),V=k(f),y(U.$$.fragment,f),L=k(f),y(E.$$.fragment,f)},m(f,q){g(t,f,q),p(f,s,q),g(e,f,q),p(f,i,q),g(n,f,q),p(f,l,q),g(m,f,q),p(f,h,q),g(a,f,q),p(f,F,q),g(S,f,q),p(f,A,q),g(T,f,q),p(f,M,q),g(I,f,q),p(f,V,q),g(U,f,q),p(f,L,q),g(E,f,q),B=!0},p:ne,i(f){B||($(t.$$.fragment,f),$(e.$$.fragment,f),$(n.$$.fragment,f),$(m.$$.fragment,f),$(a.$$.fragment,f),$(S.$$.fragment,f),$(T.$$.fragment,f),$(I.$$.fragment,f),$(U.$$.fragment,f),$(E.$$.fragment,f),B=!0)},o(f){_(t.$$.fragment,f),_(e.$$.fragment,f),_(n.$$.fragment,f),_(m.$$.fragment,f),_(a.$$.fragment,f),_(S.$$.fragment,f),_(T.$$.fragment,f),_(I.$$.fragment,f),_(U.$$.fragment,f),_(E.$$.fragment,f),B=!1},d(f){f&&(u(s),u(i),u(l),u(h),u(F),u(A),u(M),u(V),u(L)),w(t,f),w(e,f),w(n,f),w(m,f),w(a,f),w(S,f),w(T,f),w(I,f),w(U,f),w(E,f)}}}function At(o){let t,s,e,i,n,l,m,h,a,F,S,A,T,M,I,V,U,L,E,B,f,q;return t=new Z({props:{id:"candidate"}}),e=new Z({props:{id:"party"}}),n=new Z({props:{id:"district"}}),m=new Z({props:{id:"venue",title:"Voting centre"}}),a=new Z({props:{id:"ranking",title:"Rank"}}),S=new Z({props:{id:"votes",fmt:"num0"}}),T=new Z({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),I=new Z({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),U=new Z({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),E=new Z({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),f=new Z({props:{id:"prior_venue",title:"2022 centre"}}),{c(){b(t.$$.fragment),s=R(),b(e.$$.fragment),i=R(),b(n.$$.fragment),l=R(),b(m.$$.fragment),h=R(),b(a.$$.fragment),F=R(),b(S.$$.fragment),A=R(),b(T.$$.fragment),M=R(),b(I.$$.fragment),V=R(),b(U.$$.fragment),L=R(),b(E.$$.fragment),B=R(),b(f.$$.fragment)},l(d){y(t.$$.fragment,d),s=k(d),y(e.$$.fragment,d),i=k(d),y(n.$$.fragment,d),l=k(d),y(m.$$.fragment,d),h=k(d),y(a.$$.fragment,d),F=k(d),y(S.$$.fragment,d),A=k(d),y(T.$$.fragment,d),M=k(d),y(I.$$.fragment,d),V=k(d),y(U.$$.fragment,d),L=k(d),y(E.$$.fragment,d),B=k(d),y(f.$$.fragment,d)},m(d,C){g(t,d,C),p(d,s,C),g(e,d,C),p(d,i,C),g(n,d,C),p(d,l,C),g(m,d,C),p(d,h,C),g(a,d,C),p(d,F,C),g(S,d,C),p(d,A,C),g(T,d,C),p(d,M,C),g(I,d,C),p(d,V,C),g(U,d,C),p(d,L,C),g(E,d,C),p(d,B,C),g(f,d,C),q=!0},p:ne,i(d){q||($(t.$$.fragment,d),$(e.$$.fragment,d),$(n.$$.fragment,d),$(m.$$.fragment,d),$(a.$$.fragment,d),$(S.$$.fragment,d),$(T.$$.fragment,d),$(I.$$.fragment,d),$(U.$$.fragment,d),$(E.$$.fragment,d),$(f.$$.fragment,d),q=!0)},o(d){_(t.$$.fragment,d),_(e.$$.fragment,d),_(n.$$.fragment,d),_(m.$$.fragment,d),_(a.$$.fragment,d),_(S.$$.fragment,d),_(T.$$.fragment,d),_(I.$$.fragment,d),_(U.$$.fragment,d),_(E.$$.fragment,d),_(f.$$.fragment,d),q=!1},d(d){d&&(u(s),u(i),u(l),u(h),u(F),u(A),u(M),u(V),u(L),u(B)),w(t,d),w(e,d),w(n,d),w(m,d),w(a,d),w(S,d),w(T,d),w(I,d),w(U,d),w(E,d),w(f,d)}}}function It(o){let t,s,e,i,n,l,m,h,a,F=`Legislative Assembly first preferences, one row per candidate in each district (the VEC's published totals over every vote type, which the load checks the centres add up to) or at each voting centre and vote type (section subtotals excluded). Share is of formal votes. Swing is the change in share, in percentage points, since 2022: from the district's 2022 result (the boundaries haven't changed), or at the same place, for election-day centres in the same building as a 2022 one, else with the same name (within 1 km), else the nearest within 300 m, each 2022 centre matched at most once, and declaration votes by type. Parties match by registered name, independents by name. Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. Early and postal votes are counted later than election-day votes, so swings can shift during the count. Rank is the candidate's place by votes in the district or at the centre. Counts reporting is the share of a district's centres and vote types with any votes; some, such as "Other early votes", may stay at zero. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per district or centre: the candidate with the most votes, or whose share rose or fell most among those with a 2022 comparison. The party and candidate filters then pick the districts or centres where that party or candidate leads, or gained or lost most.`,S,A,T,M,I,V,U,L,E,B,f,q,d,C,v,D,ce,te,ue,J,W,me,ve,pe,$e,K,X,de,_e,le=typeof N<"u"&&N.title&&N.hide_title!==!0&&_t();function De(r,c){return typeof N<"u"&&N.title?vt:ht}let oe=De()(o),re=typeof N=="object"&&wt(),z=o[1]&&Qe(o);m=new ut({props:{status:"info",$$slots:{default:[bt]},$$scope:{ctx:o}}});let j=o[2]&&je(o),G=o[3]&&Ge(o),P=o[4]&&Ye(o),H=o[5]&&Ze(o);V=new Te({props:{name:"level",title:"Rows",defaultValue:"district",$$slots:{default:[kt]},$$scope:{ctx:o}}}),L=new Te({props:{name:"district",data:o[2],value:"value",label:"label",title:"District",defaultValue:"%",$$slots:{default:[Rt]},$$scope:{ctx:o}}}),B=new Te({props:{name:"party",data:o[3],value:"value",label:"label",title:"Party",defaultValue:"%",$$slots:{default:[Et]},$$scope:{ctx:o}}}),d=new Te({props:{name:"candidate",data:o[4],value:"value",label:"label",title:"Candidate",defaultValue:"%",$$slots:{default:[qt]},$$scope:{ctx:o}}}),v=new Te({props:{name:"section",data:o[5],value:"value",label:"label",title:"Vote type",defaultValue:"%",$$slots:{default:[Tt]},$$scope:{ctx:o}}}),te=new Te({props:{name:"show",title:"Show",defaultValue:"all",$$slots:{default:[Ct]},$$scope:{ctx:o}}}),W=new $t({props:{name:"min_formal",title:"Minimum formal votes",min:"0",max:"2000",step:"50",defaultValue:"0"}});let O=o[6]&&Ke(o),Y=o[7]&&Xe(o);const qe=[Dt,St],fe=[];function Ae(r,c){return r[0].level.value==="centre"?0:1}return K=Ae(o),X=fe[K]=qe[K](o),{c(){le&&le.c(),t=R(),oe.c(),s=ae("meta"),e=ae("meta"),re&&re.c(),i=Ce(),n=R(),z&&z.c(),l=R(),b(m.$$.fragment),h=R(),a=ae("p"),a.textContent=F,S=R(),j&&j.c(),A=R(),G&&G.c(),T=R(),P&&P.c(),M=R(),H&&H.c(),I=R(),b(V.$$.fragment),U=R(),b(L.$$.fragment),E=R(),b(B.$$.fragment),f=R(),q=ae("span"),b(d.$$.fragment),C=R(),b(v.$$.fragment),ce=R(),b(te.$$.fragment),ue=R(),J=ae("span"),b(W.$$.fragment),ve=R(),O&&O.c(),pe=R(),Y&&Y.c(),$e=R(),X.c(),de=Ce(),this.h()},l(r){le&&le.l(r),t=k(r);const c=et("svelte-2igo1p",document.head);oe.l(c),s=se(c,"META",{name:!0,content:!0}),e=se(c,"META",{name:!0,content:!0}),re&&re.l(c),i=Ce(),c.forEach(u),n=k(r),z&&z.l(r),l=k(r),y(m.$$.fragment,r),h=k(r),a=se(r,"P",{class:!0,"data-svelte-h":!0}),Je(a)!=="svelte-1evw9b9"&&(a.textContent=F),S=k(r),j&&j.l(r),A=k(r),G&&G.l(r),T=k(r),P&&P.l(r),M=k(r),H&&H.l(r),I=k(r),y(V.$$.fragment,r),U=k(r),y(L.$$.fragment,r),E=k(r),y(B.$$.fragment,r),f=k(r),q=se(r,"SPAN",{class:!0});var be=Ie(q);y(d.$$.fragment,be),C=k(be),y(v.$$.fragment,be),be.forEach(u),ce=k(r),y(te.$$.fragment,r),ue=k(r),J=se(r,"SPAN",{class:!0});var Fe=Ie(J);y(W.$$.fragment,Fe),Fe.forEach(u),ve=k(r),O&&O.l(r),pe=k(r),Y&&Y.l(r),$e=k(r),X.l(r),de=Ce(),this.h()},h(){Q(s,"name","twitter:card"),Q(s,"content","summary_large_image"),Q(e,"name","twitter:site"),Q(e,"content","@evidence_dev"),Q(a,"class","markdown"),Q(q,"class",D=o[0].level.value==="centre"?"contents":"hidden"),Q(J,"class",me=o[0].level.value==="centre"?"contents":"hidden")},m(r,c){le&&le.m(r,c),p(r,t,c),oe.m(document.head,null),Re(document.head,s),Re(document.head,e),re&&re.m(document.head,null),Re(document.head,i),p(r,n,c),z&&z.m(r,c),p(r,l,c),g(m,r,c),p(r,h,c),p(r,a,c),p(r,S,c),j&&j.m(r,c),p(r,A,c),G&&G.m(r,c),p(r,T,c),P&&P.m(r,c),p(r,M,c),H&&H.m(r,c),p(r,I,c),g(V,r,c),p(r,U,c),g(L,r,c),p(r,E,c),g(B,r,c),p(r,f,c),p(r,q,c),g(d,q,null),Re(q,C),g(v,q,null),p(r,ce,c),g(te,r,c),p(r,ue,c),p(r,J,c),g(W,J,null),p(r,ve,c),O&&O.m(r,c),p(r,pe,c),Y&&Y.m(r,c),p(r,$e,c),fe[K].m(r,c),p(r,de,c),_e=!0},p(r,c){typeof N<"u"&&N.title&&N.hide_title!==!0&&le.p(r,c),oe.p(r,c),typeof N=="object"&&re.p(r,c),r[1]?z?(z.p(r,c),c[0]&2&&$(z,1)):(z=Qe(r),z.c(),$(z,1),z.m(l.parentNode,l)):z&&(ye(),_(z,1,1,()=>{z=null}),ge());const be={};c[0]&2|c[1]&16777216&&(be.$$scope={dirty:c,ctx:r}),m.$set(be),r[2]?j?(j.p(r,c),c[0]&4&&$(j,1)):(j=je(r),j.c(),$(j,1),j.m(A.parentNode,A)):j&&(ye(),_(j,1,1,()=>{j=null}),ge()),r[3]?G?(G.p(r,c),c[0]&8&&$(G,1)):(G=Ge(r),G.c(),$(G,1),G.m(T.parentNode,T)):G&&(ye(),_(G,1,1,()=>{G=null}),ge()),r[4]?P?(P.p(r,c),c[0]&16&&$(P,1)):(P=Ye(r),P.c(),$(P,1),P.m(M.parentNode,M)):P&&(ye(),_(P,1,1,()=>{P=null}),ge()),r[5]?H?(H.p(r,c),c[0]&32&&$(H,1)):(H=Ze(r),H.c(),$(H,1),H.m(I.parentNode,I)):H&&(ye(),_(H,1,1,()=>{H=null}),ge());const Fe={};c[1]&16777216&&(Fe.$$scope={dirty:c,ctx:r}),V.$set(Fe);const Ve={};c[0]&4&&(Ve.data=r[2]),c[1]&16777216&&(Ve.$$scope={dirty:c,ctx:r}),L.$set(Ve);const Le={};c[0]&8&&(Le.data=r[3]),c[1]&16777216&&(Le.$$scope={dirty:c,ctx:r}),B.$set(Le);const Ne={};c[0]&16&&(Ne.data=r[4]),c[1]&16777216&&(Ne.$$scope={dirty:c,ctx:r}),d.$set(Ne);const Me={};c[0]&32&&(Me.data=r[5]),c[1]&16777216&&(Me.$$scope={dirty:c,ctx:r}),v.$set(Me),(!_e||c[0]&1&&D!==(D=r[0].level.value==="centre"?"contents":"hidden"))&&Q(q,"class",D);const He={};c[1]&16777216&&(He.$$scope={dirty:c,ctx:r}),te.$set(He),(!_e||c[0]&1&&me!==(me=r[0].level.value==="centre"?"contents":"hidden"))&&Q(J,"class",me),r[6]?O?(O.p(r,c),c[0]&64&&$(O,1)):(O=Ke(r),O.c(),$(O,1),O.m(pe.parentNode,pe)):O&&(ye(),_(O,1,1,()=>{O=null}),ge()),r[7]?Y?(Y.p(r,c),c[0]&128&&$(Y,1)):(Y=Xe(r),Y.c(),$(Y,1),Y.m($e.parentNode,$e)):Y&&(ye(),_(Y,1,1,()=>{Y=null}),ge());let Pe=K;K=Ae(r),K===Pe?fe[K].p(r,c):(ye(),_(fe[Pe],1,1,()=>{fe[Pe]=null}),ge(),X=fe[K],X?X.p(r,c):(X=fe[K]=qe[K](r),X.c()),$(X,1),X.m(de.parentNode,de))},i(r){_e||($(z),$(m.$$.fragment,r),$(j),$(G),$(P),$(H),$(V.$$.fragment,r),$(L.$$.fragment,r),$(B.$$.fragment,r),$(d.$$.fragment,r),$(v.$$.fragment,r),$(te.$$.fragment,r),$(W.$$.fragment,r),$(O),$(Y),$(X),_e=!0)},o(r){_(z),_(m.$$.fragment,r),_(j),_(G),_(P),_(H),_(V.$$.fragment,r),_(L.$$.fragment,r),_(B.$$.fragment,r),_(d.$$.fragment,r),_(v.$$.fragment,r),_(te.$$.fragment,r),_(W.$$.fragment,r),_(O),_(Y),_(X),_e=!1},d(r){r&&(u(t),u(n),u(l),u(h),u(a),u(S),u(A),u(T),u(M),u(I),u(U),u(E),u(f),u(q),u(ce),u(ue),u(J),u(ve),u(pe),u($e),u(de)),le&&le.d(r),oe.d(r),u(s),u(e),re&&re.d(r),u(i),z&&z.d(r),w(m,r),j&&j.d(r),G&&G.d(r),P&&P.d(r),H&&H.d(r),w(V,r),w(L,r),w(B,r),w(d),w(v),w(te,r),w(W),O&&O.d(r),Y&&Y.d(r),fe[K].d(r)}}}const N={title:"First preferences"};function Vt(o,t,s){let e,i;Ue(o,pt,r=>s(39,e=r)),Ue(o,Oe,r=>s(44,i=r));let{data:n}=t,{data:l={},customFormattingSettings:m,__db:h,inputs:a}=n;tt(Oe,i="4846e7683baa818e543f7539de1eb35c",i);let F=lt(ct(a));rt(F.subscribe(r=>s(0,a=r))),st(ft,{getCustomFormats:()=>m.customFormats||[]});const S=(r,c)=>mt(h.query,r,{query_name:c});ot(S),e.params,at(()=>!0);let A={initialData:void 0,initialError:void 0},T=ie`select * from vec.freshness`,M="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?A.initialError=l.freshness_data:A.initialData=l.freshness_data,l.freshness_columns&&(A.knownColumns=l.freshness_columns));let I,V=!1;const U=ke.createReactive({callback:r=>{s(1,I=r)},execFn:S},{id:"freshness",...A});U(M,{noResolve:T,...A}),globalThis[Symbol.for("freshness")]={get value(){return I}};let L={initialData:void 0,initialError:void 0},E=ie`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`,B="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2";l.districts_data&&(l.districts_data instanceof Error?L.initialError=l.districts_data:L.initialData=l.districts_data,l.districts_columns&&(L.knownColumns=l.districts_columns));let f,q=!1;const d=ke.createReactive({callback:r=>{s(2,f=r)},execFn:S},{id:"districts",...L});d(B,{noResolve:E,...L}),globalThis[Symbol.for("districts")]={get value(){return f}};let C={initialData:void 0,initialError:void 0},v=ie`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`,D="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2";l.parties_data&&(l.parties_data instanceof Error?C.initialError=l.parties_data:C.initialData=l.parties_data,l.parties_columns&&(C.knownColumns=l.parties_columns));let ce,te=!1;const ue=ke.createReactive({callback:r=>{s(3,ce=r)},execFn:S},{id:"parties",...C});ue(D,{noResolve:v,...C}),globalThis[Symbol.for("parties")]={get value(){return ce}};let J={initialData:void 0,initialError:void 0},W=ie`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`,me=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`;l.candidates_data&&(l.candidates_data instanceof Error?J.initialError=l.candidates_data:J.initialData=l.candidates_data,l.candidates_columns&&(J.knownColumns=l.candidates_columns));let ve,pe=!1;const $e=ke.createReactive({callback:r=>{s(4,ve=r)},execFn:S},{id:"candidates",...J});$e(me,{noResolve:W,...J}),globalThis[Symbol.for("candidates")]={get value(){return ve}};let K={initialData:void 0,initialError:void 0},X=ie`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`,de="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2";l.sections_data&&(l.sections_data instanceof Error?K.initialError=l.sections_data:K.initialData=l.sections_data,l.sections_columns&&(K.knownColumns=l.sections_columns));let _e,le=!1;const De=ke.createReactive({callback:r=>{s(5,_e=r)},execFn:S},{id:"sections",...K});De(de,{noResolve:X,...K}),globalThis[Symbol.for("sections")]={get value(){return _e}};let we={initialData:void 0,initialError:void 0},oe=ie`with base as (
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
order by key desc`,re=`with base as (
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
order by key desc`;l.district_shares_data&&(l.district_shares_data instanceof Error?we.initialError=l.district_shares_data:we.initialData=l.district_shares_data,l.district_shares_columns&&(we.knownColumns=l.district_shares_columns));let z,j=!1;const G=ke.createReactive({callback:r=>{s(6,z=r)},execFn:S},{id:"district_shares",...we});G(re,{noResolve:oe,...we}),globalThis[Symbol.for("district_shares")]={get value(){return z}};let P={initialData:void 0,initialError:void 0},H=ie`with base as (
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
order by key desc`,O=`with base as (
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
order by key desc`;l.centre_shares_data&&(l.centre_shares_data instanceof Error?P.initialError=l.centre_shares_data:P.initialData=l.centre_shares_data,l.centre_shares_columns&&(P.knownColumns=l.centre_shares_columns));let Y,qe=!1;const fe=ke.createReactive({callback:r=>{s(7,Y=r)},execFn:S},{id:"centre_shares",...P});fe(O,{noResolve:H,...P}),globalThis[Symbol.for("centre_shares")]={get value(){return Y}};const Ae=r=>r?new Date(r).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return o.$$set=r=>{"data"in r&&s(9,n=r.data)},o.$$.update=()=>{o.$$.dirty[0]&512&&s(10,{data:l={},customFormattingSettings:m,__db:h}=n,l),o.$$.dirty[0]&1024&&dt.set(Object.keys(l).length>0),o.$$.dirty[1]&256&&e.params,o.$$.dirty[0]&30720&&(T||!V?T||(U(M,{noResolve:T,...A}),s(14,V=!0)):U(M,{noResolve:T})),o.$$.dirty[0]&491520&&(E||!q?E||(d(B,{noResolve:E,...L}),s(18,q=!0)):d(B,{noResolve:E})),o.$$.dirty[0]&7864320&&(v||!te?v||(ue(D,{noResolve:v,...C}),s(22,te=!0)):ue(D,{noResolve:v})),o.$$.dirty[0]&1&&s(24,W=ie`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`),o.$$.dirty[0]&1&&s(25,me=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${a.district.value}'
order by candidate`),o.$$.dirty[0]&125829120&&(W||!pe?W||($e(me,{noResolve:W,...J}),s(26,pe=!0)):$e(me,{noResolve:W})),o.$$.dirty[0]&2013265920&&(X||!le?X||(De(de,{noResolve:X,...K}),s(30,le=!0)):De(de,{noResolve:X})),o.$$.dirty[0]&1&&s(32,oe=ie`with base as (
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
order by key desc`),o.$$.dirty[0]&1&&s(33,re=`with base as (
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
order by key desc`),o.$$.dirty[1]&15&&(oe||!j?oe||(G(re,{noResolve:oe,...we}),s(34,j=!0)):G(re,{noResolve:oe})),o.$$.dirty[0]&1&&s(36,H=ie`with base as (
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
order by key desc`),o.$$.dirty[0]&1&&s(37,O=`with base as (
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
order by key desc`),o.$$.dirty[1]&240&&(H||!qe?H||(fe(O,{noResolve:H,...P}),s(38,qe=!0)):fe(O,{noResolve:H}))},s(12,T=ie`select * from vec.freshness`),s(13,M="select * from vec.freshness"),s(16,E=ie`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`),s(17,B="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2"),s(20,v=ie`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`),s(21,D="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2"),s(28,X=ie`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`),s(29,de="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2"),[a,I,f,ce,ve,_e,z,Y,Ae,n,l,A,T,M,V,L,E,B,q,C,v,D,te,J,W,me,pe,K,X,de,le,we,oe,re,j,P,H,O,qe,e]}class zt extends it{constructor(t){super(),nt(this,t,Vt,It,xe,{data:9},null,[-1,-1])}}export{zt as component};
