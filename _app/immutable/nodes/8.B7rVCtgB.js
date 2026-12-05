import{s as qe,d as m,i as p,a as ie,b as B,c as y,h as Le,e as G,f as de,g as Se,j as w,k as Y,l as we,m as Ie,o as Pe,n as Me,p as Ue,q as ne,r as De,t as Z,u as K,v as W}from"../chunks/scheduler.CXAyqPyF.js";import{S as Fe,i as Ae,d as C,t as v,a as _,c as fe,m as q,b as S,e as D,g as ce}from"../chunks/index.BB8uZ8k6.js";import{D as Ve,e as Ne,s as He,Q as ue,p as Be,C as J,a as be,r as ke,b as Oe}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CBTnDttH.js";import{w as je}from"../chunks/entry.D3sidryg.js";import{A as Qe,Q as me}from"../chunks/QueryViewer.rw1yg-FF.js";import{h as ee,p as ze}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as $e,a as ae}from"../chunks/Dropdown.DhNEvQqD.js";import{p as Ge}from"../chunks/stores.BxnD4q_I.js";function Ye(c,t,s){let{values:e}=t,{defaults:i}=t;return c.$$set=o=>{"values"in o&&s(0,e=o.values),"defaults"in o&&s(1,i=o.defaults)},c.$$.update=()=>{if(c.$$.dirty&3&&typeof location<"u"){const o=new URL(location.href);for(const[l,f]of Object.entries(e))f==null||f===i[l]?o.searchParams.delete(l):o.searchParams.set(l,f);history.replaceState(history.state,"",o)}},[e,i]}class Ze extends Fe{constructor(t){super(),Ae(this,t,Ye,null,qe,{values:0,defaults:1})}}function Ke(c){var i;let t,s=($.title??((i=$.og)==null?void 0:i.title))+"",e;return{c(){t=Y("h1"),e=K(s),this.h()},l(o){t=G(o,"H1",{class:!0});var l=De(t);e=Z(l,s),l.forEach(m),this.h()},h(){B(t,"class","title")},m(o,l){p(o,t,l),ie(t,e)},p:W,d(o){o&&m(t)}}}function Xe(c){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:W,p:W,d:W}}function Je(c){var l;let t,s,e,i,o;return document.title=t=$.title??((l=$.og)==null?void 0:l.title),{c(){s=w(),e=Y("meta"),i=w(),o=Y("meta"),this.h()},l(f){s=y(f),e=G(f,"META",{property:!0,content:!0}),i=y(f),o=G(f,"META",{name:!0,content:!0}),this.h()},h(){var f,h;B(e,"property","og:title"),B(e,"content",(f=$.og)==null?void 0:f.title),B(o,"name","twitter:title"),B(o,"content",(h=$.og)==null?void 0:h.title)},m(f,h){p(f,s,h),p(f,e,h),p(f,i,h),p(f,o,h)},p(f,h){var n;h&0&&t!==(t=$.title??((n=$.og)==null?void 0:n.title))&&(document.title=t)},d(f){f&&(m(s),m(e),m(i),m(o))}}}function We(c){var o,l;let t,s,e=($.description||((o=$.og)==null?void 0:o.description))&&xe(),i=((l=$.og)==null?void 0:l.image)&&et();return{c(){e&&e.c(),t=w(),i&&i.c(),s=de()},l(f){e&&e.l(f),t=y(f),i&&i.l(f),s=de()},m(f,h){e&&e.m(f,h),p(f,t,h),i&&i.m(f,h),p(f,s,h)},p(f,h){var n,E;($.description||(n=$.og)!=null&&n.description)&&e.p(f,h),(E=$.og)!=null&&E.image&&i.p(f,h)},d(f){f&&(m(t),m(s)),e&&e.d(f),i&&i.d(f)}}}function xe(c){let t,s,e,i,o;return{c(){t=Y("meta"),s=w(),e=Y("meta"),i=w(),o=Y("meta"),this.h()},l(l){t=G(l,"META",{name:!0,content:!0}),s=y(l),e=G(l,"META",{property:!0,content:!0}),i=y(l),o=G(l,"META",{name:!0,content:!0}),this.h()},h(){var l,f,h;B(t,"name","description"),B(t,"content",$.description??((l=$.og)==null?void 0:l.description)),B(e,"property","og:description"),B(e,"content",((f=$.og)==null?void 0:f.description)??$.description),B(o,"name","twitter:description"),B(o,"content",((h=$.og)==null?void 0:h.description)??$.description)},m(l,f){p(l,t,f),p(l,s,f),p(l,e,f),p(l,i,f),p(l,o,f)},p:W,d(l){l&&(m(t),m(s),m(e),m(i),m(o))}}}function et(c){let t,s,e;return{c(){t=Y("meta"),s=w(),e=Y("meta"),this.h()},l(i){t=G(i,"META",{property:!0,content:!0}),s=y(i),e=G(i,"META",{name:!0,content:!0}),this.h()},h(){var i,o;B(t,"property","og:image"),B(t,"content",be((i=$.og)==null?void 0:i.image)),B(e,"name","twitter:image"),B(e,"content",be((o=$.og)==null?void 0:o.image))},m(i,o){p(i,t,o),p(i,s,o),p(i,e,o)},p:W,d(i){i&&(m(t),m(s),m(e))}}}function Re(c){let t,s;return t=new me({props:{queryID:"freshness",queryResult:c[1]}}),{c(){D(t.$$.fragment)},l(e){S(t.$$.fragment,e)},m(e,i){q(t,e,i),s=!0},p(e,i){const o={};i[0]&2&&(o.queryResult=e[1]),t.$set(o)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){C(t,e)}}}function tt(c){var I,V,N,a;let t,s,e=c[5]((I=c[1][0])==null?void 0:I.results_updated)+"",i,o,l=((V=c[1][0])==null?void 0:V.districts)+"",f,h,n=c[5]((N=c[1][0])==null?void 0:N.oldest_district_update)+"",E,U,F=c[5]((a=c[1][0])==null?void 0:a.checked)+"",b,L,A,O="CC BY 4.0",H;return{c(){t=Y("b"),s=K("VEC results as at "),i=K(e),o=K(", the latest update across "),f=K(l),h=K(" districts (oldest "),E=K(n),U=K("). Last checked "),b=K(F),L=K("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),A=Y("a"),A.textContent=O,H=K("."),this.h()},l(u){t=G(u,"B",{});var g=De(t);s=Z(g,"VEC results as at "),i=Z(g,e),g.forEach(m),o=Z(u,", the latest update across "),f=Z(u,l),h=Z(u," districts (oldest "),E=Z(u,n),U=Z(u,"). Last checked "),b=Z(u,F),L=Z(u,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),A=G(u,"A",{href:!0,"data-svelte-h":!0}),Se(A)!=="svelte-1p77iu5"&&(A.textContent=O),H=Z(u,"."),this.h()},h(){B(A,"href","https://www.vec.vic.gov.au/Legal")},m(u,g){p(u,t,g),ie(t,s),ie(t,i),p(u,o,g),p(u,f,g),p(u,h,g),p(u,E,g),p(u,U,g),p(u,b,g),p(u,L,g),p(u,A,g),p(u,H,g)},p(u,g){var Q,j,X,te;g[0]&2&&e!==(e=u[5]((Q=u[1][0])==null?void 0:Q.results_updated)+"")&&ne(i,e),g[0]&2&&l!==(l=((j=u[1][0])==null?void 0:j.districts)+"")&&ne(f,l),g[0]&2&&n!==(n=u[5]((X=u[1][0])==null?void 0:X.oldest_district_update)+"")&&ne(E,n),g[0]&2&&F!==(F=u[5]((te=u[1][0])==null?void 0:te.checked)+"")&&ne(b,F)},d(u){u&&(m(t),m(o),m(f),m(h),m(E),m(U),m(b),m(L),m(A),m(H))}}}function Ee(c){let t,s;return t=new me({props:{queryID:"districts",queryResult:c[2]}}),{c(){D(t.$$.fragment)},l(e){S(t.$$.fragment,e)},m(e,i){q(t,e,i),s=!0},p(e,i){const o={};i[0]&4&&(o.queryResult=e[2]),t.$set(o)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){C(t,e)}}}function Te(c){let t,s;return t=new me({props:{queryID:"parties",queryResult:c[3]}}),{c(){D(t.$$.fragment)},l(e){S(t.$$.fragment,e)},m(e,i){q(t,e,i),s=!0},p(e,i){const o={};i[0]&8&&(o.queryResult=e[3]),t.$set(o)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){C(t,e)}}}function rt(c){let t,s;return t=new ae({props:{value:"%",valueLabel:"All districts"}}),{c(){D(t.$$.fragment)},l(e){S(t.$$.fragment,e)},m(e,i){q(t,e,i),s=!0},p:W,i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){C(t,e)}}}function st(c){let t,s;return t=new ae({props:{value:"%",valueLabel:"All parties"}}),{c(){D(t.$$.fragment)},l(e){S(t.$$.fragment,e)},m(e,i){q(t,e,i),s=!0},p:W,i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){C(t,e)}}}function at(c){let t,s,e,i,o,l,f,h;return t=new ae({props:{value:"all",valueLabel:"Every candidate"}}),e=new ae({props:{value:"lead",valueLabel:"Leading candidate"}}),o=new ae({props:{value:"gain",valueLabel:"Biggest gain"}}),f=new ae({props:{value:"loss",valueLabel:"Biggest loss"}}),{c(){D(t.$$.fragment),s=w(),D(e.$$.fragment),i=w(),D(o.$$.fragment),l=w(),D(f.$$.fragment)},l(n){S(t.$$.fragment,n),s=y(n),S(e.$$.fragment,n),i=y(n),S(o.$$.fragment,n),l=y(n),S(f.$$.fragment,n)},m(n,E){q(t,n,E),p(n,s,E),q(e,n,E),p(n,i,E),q(o,n,E),p(n,l,E),q(f,n,E),h=!0},p:W,i(n){h||(_(t.$$.fragment,n),_(e.$$.fragment,n),_(o.$$.fragment,n),_(f.$$.fragment,n),h=!0)},o(n){v(t.$$.fragment,n),v(e.$$.fragment,n),v(o.$$.fragment,n),v(f.$$.fragment,n),h=!1},d(n){n&&(m(s),m(i),m(l)),C(t,n),C(e,n),C(o,n),C(f,n)}}}function Ce(c){let t,s;return t=new me({props:{queryID:"shares",queryResult:c[4]}}),{c(){D(t.$$.fragment)},l(e){S(t.$$.fragment,e)},m(e,i){q(t,e,i),s=!0},p(e,i){const o={};i[0]&16&&(o.queryResult=e[4]),t.$set(o)},i(e){s||(_(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){C(t,e)}}}function it(c){let t,s,e,i,o,l,f,h,n,E,U,F,b,L,A,O,H,I,V,N;return t=new J({props:{id:"candidate"}}),e=new J({props:{id:"party"}}),o=new J({props:{id:"district"}}),f=new J({props:{id:"ranking",title:"Rank"}}),n=new J({props:{id:"votes",fmt:"num0"}}),U=new J({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),b=new J({props:{id:"reporting",title:"Counts reporting",fmt:"pct0"}}),A=new J({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),H=new J({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),V=new J({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){D(t.$$.fragment),s=w(),D(e.$$.fragment),i=w(),D(o.$$.fragment),l=w(),D(f.$$.fragment),h=w(),D(n.$$.fragment),E=w(),D(U.$$.fragment),F=w(),D(b.$$.fragment),L=w(),D(A.$$.fragment),O=w(),D(H.$$.fragment),I=w(),D(V.$$.fragment)},l(a){S(t.$$.fragment,a),s=y(a),S(e.$$.fragment,a),i=y(a),S(o.$$.fragment,a),l=y(a),S(f.$$.fragment,a),h=y(a),S(n.$$.fragment,a),E=y(a),S(U.$$.fragment,a),F=y(a),S(b.$$.fragment,a),L=y(a),S(A.$$.fragment,a),O=y(a),S(H.$$.fragment,a),I=y(a),S(V.$$.fragment,a)},m(a,u){q(t,a,u),p(a,s,u),q(e,a,u),p(a,i,u),q(o,a,u),p(a,l,u),q(f,a,u),p(a,h,u),q(n,a,u),p(a,E,u),q(U,a,u),p(a,F,u),q(b,a,u),p(a,L,u),q(A,a,u),p(a,O,u),q(H,a,u),p(a,I,u),q(V,a,u),N=!0},p:W,i(a){N||(_(t.$$.fragment,a),_(e.$$.fragment,a),_(o.$$.fragment,a),_(f.$$.fragment,a),_(n.$$.fragment,a),_(U.$$.fragment,a),_(b.$$.fragment,a),_(A.$$.fragment,a),_(H.$$.fragment,a),_(V.$$.fragment,a),N=!0)},o(a){v(t.$$.fragment,a),v(e.$$.fragment,a),v(o.$$.fragment,a),v(f.$$.fragment,a),v(n.$$.fragment,a),v(U.$$.fragment,a),v(b.$$.fragment,a),v(A.$$.fragment,a),v(H.$$.fragment,a),v(V.$$.fragment,a),N=!1},d(a){a&&(m(s),m(i),m(l),m(h),m(E),m(F),m(L),m(O),m(I)),C(t,a),C(e,a),C(o,a),C(f,a),C(n,a),C(U,a),C(b,a),C(A,a),C(H,a),C(V,a)}}}function lt(c){var re,se,oe,M;let t,s,e,i,o,l,f,h,n,E=`Legislative Assembly first preferences: the VEC's published district totals, over every voting centre and vote type. The load checks that the centres add up to them. Share is of formal votes. Swing is the change in share, in percentage points, from the district's 2022 result (the boundaries haven't changed; parties by registered name, independents by name). Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. The count is still going, and early and postal votes are counted later than election-day votes, so swings can shift as they come in. Rank is the candidate's place by votes in the district. Counts reporting is the share of centres and vote types with any votes; some, such as "Other early votes", may stay at zero, so it may never reach 100%. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per district: the candidate with the most votes there, or whose share rose or fell most among those with a 2022 comparison; the party filter then picks districts where that party leads, or gained or lost most. Narracan has no 2022 comparison, so it isn't listed for gains and losses.`,U,F,b,L,A,O,H,I,V,N,a,u,g,Q,j=typeof $<"u"&&($.title||((re=$.og)==null?void 0:re.title))&&$.hide_title!==!0&&Ke();function X(r,d){var le;return typeof $<"u"&&($.title||(le=$.og)!=null&&le.title)?Je:Xe}let x=X()(c),z=typeof $=="object"&&We(),k=c[1]&&Re(c);f=new Qe({props:{status:"info",$$slots:{default:[tt]},$$scope:{ctx:c}}});let R=c[2]&&Ee(c),T=c[3]&&Te(c);L=new $e({props:{name:"district",data:c[2],value:"value",label:"label",title:"District",defaultValue:new URLSearchParams((se=globalThis.location)==null?void 0:se.search).get("district")??"%",$$slots:{default:[rt]},$$scope:{ctx:c}}}),O=new $e({props:{name:"party",data:c[3],value:"value",label:"label",title:"Party",defaultValue:new URLSearchParams((oe=globalThis.location)==null?void 0:oe.search).get("party")??"%",$$slots:{default:[st]},$$scope:{ctx:c}}}),I=new $e({props:{name:"show",title:"Show",defaultValue:new URLSearchParams((M=globalThis.location)==null?void 0:M.search).get("show")??"all",$$slots:{default:[at]},$$scope:{ctx:c}}}),N=new Ze({props:{values:{district:c[0].district.value,party:c[0].party.value,show:c[0].show.value},defaults:{district:"%",party:"%",show:"all"}}});let P=c[4]&&Ce(c);return g=new Ve({props:{data:c[4],search:"true",rows:"50",$$slots:{default:[it]},$$scope:{ctx:c}}}),{c(){j&&j.c(),t=w(),x.c(),s=Y("meta"),e=Y("meta"),z&&z.c(),i=de(),o=w(),k&&k.c(),l=w(),D(f.$$.fragment),h=w(),n=Y("p"),n.textContent=E,U=w(),R&&R.c(),F=w(),T&&T.c(),b=w(),D(L.$$.fragment),A=w(),D(O.$$.fragment),H=w(),D(I.$$.fragment),V=w(),D(N.$$.fragment),a=w(),P&&P.c(),u=w(),D(g.$$.fragment),this.h()},l(r){j&&j.l(r),t=y(r);const d=Le("svelte-2igo1p",document.head);x.l(d),s=G(d,"META",{name:!0,content:!0}),e=G(d,"META",{name:!0,content:!0}),z&&z.l(d),i=de(),d.forEach(m),o=y(r),k&&k.l(r),l=y(r),S(f.$$.fragment,r),h=y(r),n=G(r,"P",{class:!0,"data-svelte-h":!0}),Se(n)!=="svelte-1b7r24j"&&(n.textContent=E),U=y(r),R&&R.l(r),F=y(r),T&&T.l(r),b=y(r),S(L.$$.fragment,r),A=y(r),S(O.$$.fragment,r),H=y(r),S(I.$$.fragment,r),V=y(r),S(N.$$.fragment,r),a=y(r),P&&P.l(r),u=y(r),S(g.$$.fragment,r),this.h()},h(){B(s,"name","twitter:card"),B(s,"content","summary_large_image"),B(e,"name","twitter:site"),B(e,"content","@evidence_dev"),B(n,"class","markdown")},m(r,d){j&&j.m(r,d),p(r,t,d),x.m(document.head,null),ie(document.head,s),ie(document.head,e),z&&z.m(document.head,null),ie(document.head,i),p(r,o,d),k&&k.m(r,d),p(r,l,d),q(f,r,d),p(r,h,d),p(r,n,d),p(r,U,d),R&&R.m(r,d),p(r,F,d),T&&T.m(r,d),p(r,b,d),q(L,r,d),p(r,A,d),q(O,r,d),p(r,H,d),q(I,r,d),p(r,V,d),q(N,r,d),p(r,a,d),P&&P.m(r,d),p(r,u,d),q(g,r,d),Q=!0},p(r,d){var ye;typeof $<"u"&&($.title||(ye=$.og)!=null&&ye.title)&&$.hide_title!==!0&&j.p(r,d),x.p(r,d),typeof $=="object"&&z.p(r,d),r[1]?k?(k.p(r,d),d[0]&2&&_(k,1)):(k=Re(r),k.c(),_(k,1),k.m(l.parentNode,l)):k&&(ce(),v(k,1,1,()=>{k=null}),fe());const le={};d[0]&2|d[1]&64&&(le.$$scope={dirty:d,ctx:r}),f.$set(le),r[2]?R?(R.p(r,d),d[0]&4&&_(R,1)):(R=Ee(r),R.c(),_(R,1),R.m(F.parentNode,F)):R&&(ce(),v(R,1,1,()=>{R=null}),fe()),r[3]?T?(T.p(r,d),d[0]&8&&_(T,1)):(T=Te(r),T.c(),_(T,1),T.m(b.parentNode,b)):T&&(ce(),v(T,1,1,()=>{T=null}),fe());const pe={};d[0]&4&&(pe.data=r[2]),d[1]&64&&(pe.$$scope={dirty:d,ctx:r}),L.$set(pe);const he={};d[0]&8&&(he.data=r[3]),d[1]&64&&(he.$$scope={dirty:d,ctx:r}),O.$set(he);const ve={};d[1]&64&&(ve.$$scope={dirty:d,ctx:r}),I.$set(ve);const ge={};d[0]&1&&(ge.values={district:r[0].district.value,party:r[0].party.value,show:r[0].show.value}),N.$set(ge),r[4]?P?(P.p(r,d),d[0]&16&&_(P,1)):(P=Ce(r),P.c(),_(P,1),P.m(u.parentNode,u)):P&&(ce(),v(P,1,1,()=>{P=null}),fe());const _e={};d[0]&16&&(_e.data=r[4]),d[1]&64&&(_e.$$scope={dirty:d,ctx:r}),g.$set(_e)},i(r){Q||(_(k),_(f.$$.fragment,r),_(R),_(T),_(L.$$.fragment,r),_(O.$$.fragment,r),_(I.$$.fragment,r),_(N.$$.fragment,r),_(P),_(g.$$.fragment,r),Q=!0)},o(r){v(k),v(f.$$.fragment,r),v(R),v(T),v(L.$$.fragment,r),v(O.$$.fragment,r),v(I.$$.fragment,r),v(N.$$.fragment,r),v(P),v(g.$$.fragment,r),Q=!1},d(r){r&&(m(t),m(o),m(l),m(h),m(n),m(U),m(F),m(b),m(A),m(H),m(V),m(a),m(u)),j&&j.d(r),x.d(r),m(s),m(e),z&&z.d(r),m(i),k&&k.d(r),C(f,r),R&&R.d(r),T&&T.d(r),C(L,r),C(O,r),C(I,r),C(N,r),P&&P.d(r),C(g,r)}}}const $={og:{title:"First preferences by district"}};function ot(c,t,s){let e,i;we(c,Ge,M=>s(24,e=M)),we(c,ke,M=>s(29,i=M));let{data:o}=t,{data:l={},customFormattingSettings:f,__db:h,inputs:n}=o;Ie(ke,i="0f43a67d4b8e8494d21c48859555017c",i);let E=Ne(je(n));Pe(E.subscribe(M=>s(0,n=M))),Me(Oe,{getCustomFormats:()=>f.customFormats||[]});const U=(M,r)=>ze(h.query,M,{query_name:r});He(U),e.params,Ue(()=>!0);let F={initialData:void 0,initialError:void 0},b=ee`select * from vec.freshness`,L="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?F.initialError=l.freshness_data:F.initialData=l.freshness_data,l.freshness_columns&&(F.knownColumns=l.freshness_columns));let A,O=!1;const H=ue.createReactive({callback:M=>{s(1,A=M)},execFn:U},{id:"freshness",...F});H(L,{noResolve:b,...F}),globalThis[Symbol.for("freshness")]={get value(){return A}};let I={initialData:void 0,initialError:void 0},V=ee`select distinct replace(district, '''', '''''') as value, district as label from vec.district_results order by 2`,N="select distinct replace(district, '''', '''''') as value, district as label from vec.district_results order by 2";l.districts_data&&(l.districts_data instanceof Error?I.initialError=l.districts_data:I.initialData=l.districts_data,l.districts_columns&&(I.knownColumns=l.districts_columns));let a,u=!1;const g=ue.createReactive({callback:M=>{s(2,a=M)},execFn:U},{id:"districts",...I});g(N,{noResolve:V,...I}),globalThis[Symbol.for("districts")]={get value(){return a}};let Q={initialData:void 0,initialError:void 0},j=ee`select distinct replace(party, '''', '''''') as value, party as label from vec.district_results order by 2`,X="select distinct replace(party, '''', '''''') as value, party as label from vec.district_results order by 2";l.parties_data&&(l.parties_data instanceof Error?Q.initialError=l.parties_data:Q.initialData=l.parties_data,l.parties_columns&&(Q.knownColumns=l.parties_columns));let te,x=!1;const z=ue.createReactive({callback:M=>{s(3,te=M)},execFn:U},{id:"parties",...Q});z(X,{noResolve:j,...Q}),globalThis[Symbol.for("parties")]={get value(){return te}};let k={initialData:void 0,initialError:void 0},R=ee`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${n.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
where party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`,T=`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${n.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
where party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`;l.shares_data&&(l.shares_data instanceof Error?k.initialError=l.shares_data:k.initialData=l.shares_data,l.shares_columns&&(k.knownColumns=l.shares_columns));let P,re=!1;const se=ue.createReactive({callback:M=>{s(4,P=M)},execFn:U},{id:"shares",...k});se(T,{noResolve:R,...k}),globalThis[Symbol.for("shares")]={get value(){return P}};const oe=M=>M?new Date(M).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return c.$$set=M=>{"data"in M&&s(6,o=M.data)},c.$$.update=()=>{c.$$.dirty[0]&64&&s(7,{data:l={},customFormattingSettings:f,__db:h}=o,l),c.$$.dirty[0]&128&&Be.set(Object.keys(l).length>0),c.$$.dirty[0]&16777216&&e.params,c.$$.dirty[0]&3840&&(b||!O?b||(H(L,{noResolve:b,...F}),s(11,O=!0)):H(L,{noResolve:b})),c.$$.dirty[0]&61440&&(V||!u?V||(g(N,{noResolve:V,...I}),s(15,u=!0)):g(N,{noResolve:V})),c.$$.dirty[0]&983040&&(j||!x?j||(z(X,{noResolve:j,...Q}),s(19,x=!0)):z(X,{noResolve:j})),c.$$.dirty[0]&1&&s(21,R=ee`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${n.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
where party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),c.$$.dirty[0]&1&&s(22,T=`with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${n.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
where party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),c.$$.dirty[0]&15728640&&(R||!re?R||(se(T,{noResolve:R,...k}),s(23,re=!0)):se(T,{noResolve:R}))},s(9,b=ee`select * from vec.freshness`),s(10,L="select * from vec.freshness"),s(13,V=ee`select distinct replace(district, '''', '''''') as value, district as label from vec.district_results order by 2`),s(14,N="select distinct replace(district, '''', '''''') as value, district as label from vec.district_results order by 2"),s(17,j=ee`select distinct replace(party, '''', '''''') as value, party as label from vec.district_results order by 2`),s(18,X="select distinct replace(party, '''', '''''') as value, party as label from vec.district_results order by 2"),[n,A,a,te,P,oe,o,l,F,b,L,O,I,V,N,u,Q,j,X,x,k,R,T,re,e]}class _t extends Fe{constructor(t){super(),Ae(this,t,ot,lt,qe,{data:6},null,[-1,-1])}}export{_t as component};
