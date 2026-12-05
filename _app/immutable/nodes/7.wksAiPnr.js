import{s as He,d as u,i as m,a as he,b as O,c as w,h as Pe,e as X,f as Re,g as Me,j as g,k as J,l as Te,m as Ue,o as Be,n as Qe,p as Oe,q as ke,r as Ne,t as ae,u as ie,v as te}from"../chunks/scheduler.CXAyqPyF.js";import{S as je,i as ze,d as y,t as _,a as p,c as pe,m as k,b as R,e as E,g as $e}from"../chunks/index.BB8uZ8k6.js";import{D as Ge,e as Ye,s as Ze,Q as _e,p as Ke,C as se,a as Ce,r as Fe,b as Xe}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CBTnDttH.js";import{w as Je}from"../chunks/entry.D3sidryg.js";import{A as We,Q as ve}from"../chunks/QueryViewer.rw1yg-FF.js";import{h as ee,p as xe}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as ge,a as ce}from"../chunks/Dropdown.DhNEvQqD.js";import{p as et}from"../chunks/stores.BxnD4q_I.js";import{S as tt}from"../chunks/Slider.9XjxVf-s.js";function rt(c){var n;let t,s=(b.title??((n=b.og)==null?void 0:n.title))+"",e;return{c(){t=J("h1"),e=ie(s),this.h()},l(f){t=X(f,"H1",{class:!0});var l=Ne(t);e=ae(l,s),l.forEach(u),this.h()},h(){O(t,"class","title")},m(f,l){m(f,t,l),he(t,e)},p:te,d(f){f&&u(t)}}}function st(c){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:te,p:te,d:te}}function at(c){var l;let t,s,e,n,f;return document.title=t=b.title??((l=b.og)==null?void 0:l.title),{c(){s=g(),e=J("meta"),n=g(),f=J("meta"),this.h()},l(d){s=w(d),e=X(d,"META",{property:!0,content:!0}),n=w(d),f=X(d,"META",{name:!0,content:!0}),this.h()},h(){var d,h;O(e,"property","og:title"),O(e,"content",(d=b.og)==null?void 0:d.title),O(f,"name","twitter:title"),O(f,"content",(h=b.og)==null?void 0:h.title)},m(d,h){m(d,s,h),m(d,e,h),m(d,n,h),m(d,f,h)},p(d,h){var i;h&0&&t!==(t=b.title??((i=b.og)==null?void 0:i.title))&&(document.title=t)},d(d){d&&(u(s),u(e),u(n),u(f))}}}function it(c){var f,l;let t,s,e=(b.description||((f=b.og)==null?void 0:f.description))&&nt(),n=((l=b.og)==null?void 0:l.image)&&lt();return{c(){e&&e.c(),t=g(),n&&n.c(),s=Re()},l(d){e&&e.l(d),t=w(d),n&&n.l(d),s=Re()},m(d,h){e&&e.m(d,h),m(d,t,h),n&&n.m(d,h),m(d,s,h)},p(d,h){var i,D;(b.description||(i=b.og)!=null&&i.description)&&e.p(d,h),(D=b.og)!=null&&D.image&&n.p(d,h)},d(d){d&&(u(t),u(s)),e&&e.d(d),n&&n.d(d)}}}function nt(c){let t,s,e,n,f;return{c(){t=J("meta"),s=g(),e=J("meta"),n=g(),f=J("meta"),this.h()},l(l){t=X(l,"META",{name:!0,content:!0}),s=w(l),e=X(l,"META",{property:!0,content:!0}),n=w(l),f=X(l,"META",{name:!0,content:!0}),this.h()},h(){var l,d,h;O(t,"name","description"),O(t,"content",b.description??((l=b.og)==null?void 0:l.description)),O(e,"property","og:description"),O(e,"content",((d=b.og)==null?void 0:d.description)??b.description),O(f,"name","twitter:description"),O(f,"content",((h=b.og)==null?void 0:h.description)??b.description)},m(l,d){m(l,t,d),m(l,s,d),m(l,e,d),m(l,n,d),m(l,f,d)},p:te,d(l){l&&(u(t),u(s),u(e),u(n),u(f))}}}function lt(c){let t,s,e;return{c(){t=J("meta"),s=g(),e=J("meta"),this.h()},l(n){t=X(n,"META",{property:!0,content:!0}),s=w(n),e=X(n,"META",{name:!0,content:!0}),this.h()},h(){var n,f;O(t,"property","og:image"),O(t,"content",Ce((n=b.og)==null?void 0:n.image)),O(e,"name","twitter:image"),O(e,"content",Ce((f=b.og)==null?void 0:f.image))},m(n,f){m(n,t,f),m(n,s,f),m(n,e,f)},p:te,d(n){n&&(u(t),u(s),u(e))}}}function Se(c){let t,s;return t=new ve({props:{queryID:"freshness",queryResult:c[0]}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p(e,n){const f={};n[0]&1&&(f.queryResult=e[0]),t.$set(f)},i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function ot(c){var L,P,B,z;let t,s,e=c[6]((L=c[0][0])==null?void 0:L.results_updated)+"",n,f,l=((P=c[0][0])==null?void 0:P.districts)+"",d,h,i=c[6]((B=c[0][0])==null?void 0:B.oldest_district_update)+"",D,I,V=c[6]((z=c[0][0])==null?void 0:z.checked)+"",T,U,S,j="CC BY 4.0",Q;return{c(){t=J("b"),s=ie("VEC results as at "),n=ie(e),f=ie(", the latest update across "),d=ie(l),h=ie(" districts (oldest "),D=ie(i),I=ie("). Last checked "),T=ie(V),U=ie("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),S=J("a"),S.textContent=j,Q=ie("."),this.h()},l($){t=X($,"B",{});var a=Ne(t);s=ae(a,"VEC results as at "),n=ae(a,e),a.forEach(u),f=ae($,", the latest update across "),d=ae($,l),h=ae($," districts (oldest "),D=ae($,i),I=ae($,"). Last checked "),T=ae($,V),U=ae($,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),S=X($,"A",{href:!0,"data-svelte-h":!0}),Me(S)!=="svelte-1p77iu5"&&(S.textContent=j),Q=ae($,"."),this.h()},h(){O(S,"href","https://www.vec.vic.gov.au/Legal")},m($,a){m($,t,a),he(t,s),he(t,n),m($,f,a),m($,d,a),m($,h,a),m($,D,a),m($,I,a),m($,T,a),m($,U,a),m($,S,a),m($,Q,a)},p($,a){var v,Z,Y,re;a[0]&1&&e!==(e=$[6]((v=$[0][0])==null?void 0:v.results_updated)+"")&&ke(n,e),a[0]&1&&l!==(l=((Z=$[0][0])==null?void 0:Z.districts)+"")&&ke(d,l),a[0]&1&&i!==(i=$[6]((Y=$[0][0])==null?void 0:Y.oldest_district_update)+"")&&ke(D,i),a[0]&1&&V!==(V=$[6]((re=$[0][0])==null?void 0:re.checked)+"")&&ke(T,V)},d($){$&&(u(t),u(f),u(d),u(h),u(D),u(I),u(T),u(U),u(S),u(Q))}}}function De(c){let t,s;return t=new ve({props:{queryID:"districts",queryResult:c[1]}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p(e,n){const f={};n[0]&2&&(f.queryResult=e[1]),t.$set(f)},i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function Ae(c){let t,s;return t=new ve({props:{queryID:"parties",queryResult:c[2]}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p(e,n){const f={};n[0]&4&&(f.queryResult=e[2]),t.$set(f)},i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function Ie(c){let t,s;return t=new ve({props:{queryID:"candidates",queryResult:c[3]}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p(e,n){const f={};n[0]&8&&(f.queryResult=e[3]),t.$set(f)},i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function Ve(c){let t,s;return t=new ve({props:{queryID:"sections",queryResult:c[4]}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p(e,n){const f={};n[0]&16&&(f.queryResult=e[4]),t.$set(f)},i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function ft(c){let t,s;return t=new ce({props:{value:"%",valueLabel:"All districts"}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p:te,i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function ct(c){let t,s;return t=new ce({props:{value:"%",valueLabel:"All parties"}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p:te,i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function dt(c){let t,s;return t=new ce({props:{value:"%",valueLabel:"All candidates"}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p:te,i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function ut(c){let t,s;return t=new ce({props:{value:"%",valueLabel:"All vote types"}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p:te,i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function mt(c){let t,s,e,n,f,l,d,h;return t=new ce({props:{value:"all",valueLabel:"Every candidate"}}),e=new ce({props:{value:"lead",valueLabel:"Leading candidate"}}),f=new ce({props:{value:"gain",valueLabel:"Biggest gain"}}),d=new ce({props:{value:"loss",valueLabel:"Biggest loss"}}),{c(){E(t.$$.fragment),s=g(),E(e.$$.fragment),n=g(),E(f.$$.fragment),l=g(),E(d.$$.fragment)},l(i){R(t.$$.fragment,i),s=w(i),R(e.$$.fragment,i),n=w(i),R(f.$$.fragment,i),l=w(i),R(d.$$.fragment,i)},m(i,D){k(t,i,D),m(i,s,D),k(e,i,D),m(i,n,D),k(f,i,D),m(i,l,D),k(d,i,D),h=!0},p:te,i(i){h||(p(t.$$.fragment,i),p(e.$$.fragment,i),p(f.$$.fragment,i),p(d.$$.fragment,i),h=!0)},o(i){_(t.$$.fragment,i),_(e.$$.fragment,i),_(f.$$.fragment,i),_(d.$$.fragment,i),h=!1},d(i){i&&(u(s),u(n),u(l)),y(t,i),y(e,i),y(f,i),y(d,i)}}}function Le(c){let t,s;return t=new ve({props:{queryID:"shares",queryResult:c[5]}}),{c(){E(t.$$.fragment)},l(e){R(t.$$.fragment,e)},m(e,n){k(t,e,n),s=!0},p(e,n){const f={};n[0]&32&&(f.queryResult=e[5]),t.$set(f)},i(e){s||(p(t.$$.fragment,e),s=!0)},o(e){_(t.$$.fragment,e),s=!1},d(e){y(t,e)}}}function pt(c){let t,s,e,n,f,l,d,h,i,D,I,V,T,U,S,j,Q,L,P,B,z,$;return t=new se({props:{id:"candidate"}}),e=new se({props:{id:"party"}}),f=new se({props:{id:"district"}}),d=new se({props:{id:"venue",title:"Voting centre"}}),i=new se({props:{id:"ranking",title:"Rank"}}),I=new se({props:{id:"votes",fmt:"num0"}}),T=new se({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),S=new se({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),Q=new se({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),P=new se({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),z=new se({props:{id:"prior_venue",title:"2022 centre"}}),{c(){E(t.$$.fragment),s=g(),E(e.$$.fragment),n=g(),E(f.$$.fragment),l=g(),E(d.$$.fragment),h=g(),E(i.$$.fragment),D=g(),E(I.$$.fragment),V=g(),E(T.$$.fragment),U=g(),E(S.$$.fragment),j=g(),E(Q.$$.fragment),L=g(),E(P.$$.fragment),B=g(),E(z.$$.fragment)},l(a){R(t.$$.fragment,a),s=w(a),R(e.$$.fragment,a),n=w(a),R(f.$$.fragment,a),l=w(a),R(d.$$.fragment,a),h=w(a),R(i.$$.fragment,a),D=w(a),R(I.$$.fragment,a),V=w(a),R(T.$$.fragment,a),U=w(a),R(S.$$.fragment,a),j=w(a),R(Q.$$.fragment,a),L=w(a),R(P.$$.fragment,a),B=w(a),R(z.$$.fragment,a)},m(a,v){k(t,a,v),m(a,s,v),k(e,a,v),m(a,n,v),k(f,a,v),m(a,l,v),k(d,a,v),m(a,h,v),k(i,a,v),m(a,D,v),k(I,a,v),m(a,V,v),k(T,a,v),m(a,U,v),k(S,a,v),m(a,j,v),k(Q,a,v),m(a,L,v),k(P,a,v),m(a,B,v),k(z,a,v),$=!0},p:te,i(a){$||(p(t.$$.fragment,a),p(e.$$.fragment,a),p(f.$$.fragment,a),p(d.$$.fragment,a),p(i.$$.fragment,a),p(I.$$.fragment,a),p(T.$$.fragment,a),p(S.$$.fragment,a),p(Q.$$.fragment,a),p(P.$$.fragment,a),p(z.$$.fragment,a),$=!0)},o(a){_(t.$$.fragment,a),_(e.$$.fragment,a),_(f.$$.fragment,a),_(d.$$.fragment,a),_(i.$$.fragment,a),_(I.$$.fragment,a),_(T.$$.fragment,a),_(S.$$.fragment,a),_(Q.$$.fragment,a),_(P.$$.fragment,a),_(z.$$.fragment,a),$=!1},d(a){a&&(u(s),u(n),u(l),u(h),u(D),u(V),u(U),u(j),u(L),u(B)),y(t,a),y(e,a),y(f,a),y(d,a),y(i,a),y(I,a),y(T,a),y(S,a),y(Q,a),y(P,a),y(z,a)}}}function $t(c){var le;let t,s,e,n,f,l,d,h,i,D=`Legislative Assembly first preferences from the VEC. Share is of formal votes (total minus informal), as the VEC reports it. Section subtotals are excluded. Swing is the change in share, in percentage points, from the 2022 election at the same place: election-day centres in the same building as a 2022 one, else with the same name (within 1 km), else the nearest within 300 m, with each 2022 centre matched at most once, and declaration votes by type; parties by registered name, independents by name. Rank is the candidate's place by votes at that centre. Pick a candidate, or search the table. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per voting centre: the candidate with the most votes there, or whose share rose or fell most among those with a 2022 comparison; the party and candidate filters then pick centres where that party or candidate leads, or gained or lost most. For gains and losses, centres with no 2022 comparison (early voting centres, Narracan, and those under the minimum formal votes) aren't listed.`,I,V,T,U,S,j,Q,L,P,B,z,$,a,v,Z,Y,re,ne,W,x,G=typeof b<"u"&&(b.title||((le=b.og)==null?void 0:le.title))&&b.hide_title!==!0&&rt();function de(r,o){var fe;return typeof b<"u"&&(b.title||(fe=b.og)!=null&&fe.title)?at:st}let oe=de()(c),K=typeof b=="object"&&it(),C=c[0]&&Se(c);d=new We({props:{status:"info",$$slots:{default:[ot]},$$scope:{ctx:c}}});let F=c[1]&&De(c),A=c[2]&&Ae(c),M=c[3]&&Ie(c),N=c[4]&&Ve(c);j=new ge({props:{name:"district",data:c[1],value:"value",label:"label",title:"District",defaultValue:"%",$$slots:{default:[ft]},$$scope:{ctx:c}}}),L=new ge({props:{name:"party",data:c[2],value:"value",label:"label",title:"Party",defaultValue:"%",$$slots:{default:[ct]},$$scope:{ctx:c}}}),B=new ge({props:{name:"candidate",data:c[3],value:"value",label:"label",title:"Candidate",defaultValue:"%",$$slots:{default:[dt]},$$scope:{ctx:c}}}),$=new ge({props:{name:"section",data:c[4],value:"value",label:"label",title:"Vote type",defaultValue:"%",$$slots:{default:[ut]},$$scope:{ctx:c}}}),v=new ge({props:{name:"show",title:"Show",defaultValue:"all",$$slots:{default:[mt]},$$scope:{ctx:c}}}),Y=new tt({props:{name:"min_formal",title:"Minimum formal votes",min:"0",max:"2000",step:"50",defaultValue:"0"}});let H=c[5]&&Le(c);return W=new Ge({props:{data:c[5],search:"true",rows:"50",$$slots:{default:[pt]},$$scope:{ctx:c}}}),{c(){G&&G.c(),t=g(),oe.c(),s=J("meta"),e=J("meta"),K&&K.c(),n=Re(),f=g(),C&&C.c(),l=g(),E(d.$$.fragment),h=g(),i=J("p"),i.textContent=D,I=g(),F&&F.c(),V=g(),A&&A.c(),T=g(),M&&M.c(),U=g(),N&&N.c(),S=g(),E(j.$$.fragment),Q=g(),E(L.$$.fragment),P=g(),E(B.$$.fragment),z=g(),E($.$$.fragment),a=g(),E(v.$$.fragment),Z=g(),E(Y.$$.fragment),re=g(),H&&H.c(),ne=g(),E(W.$$.fragment),this.h()},l(r){G&&G.l(r),t=w(r);const o=Pe("svelte-2igo1p",document.head);oe.l(o),s=X(o,"META",{name:!0,content:!0}),e=X(o,"META",{name:!0,content:!0}),K&&K.l(o),n=Re(),o.forEach(u),f=w(r),C&&C.l(r),l=w(r),R(d.$$.fragment,r),h=w(r),i=X(r,"P",{class:!0,"data-svelte-h":!0}),Me(i)!=="svelte-1rkn0q7"&&(i.textContent=D),I=w(r),F&&F.l(r),V=w(r),A&&A.l(r),T=w(r),M&&M.l(r),U=w(r),N&&N.l(r),S=w(r),R(j.$$.fragment,r),Q=w(r),R(L.$$.fragment,r),P=w(r),R(B.$$.fragment,r),z=w(r),R($.$$.fragment,r),a=w(r),R(v.$$.fragment,r),Z=w(r),R(Y.$$.fragment,r),re=w(r),H&&H.l(r),ne=w(r),R(W.$$.fragment,r),this.h()},h(){O(s,"name","twitter:card"),O(s,"content","summary_large_image"),O(e,"name","twitter:site"),O(e,"content","@evidence_dev"),O(i,"class","markdown")},m(r,o){G&&G.m(r,o),m(r,t,o),oe.m(document.head,null),he(document.head,s),he(document.head,e),K&&K.m(document.head,null),he(document.head,n),m(r,f,o),C&&C.m(r,o),m(r,l,o),k(d,r,o),m(r,h,o),m(r,i,o),m(r,I,o),F&&F.m(r,o),m(r,V,o),A&&A.m(r,o),m(r,T,o),M&&M.m(r,o),m(r,U,o),N&&N.m(r,o),m(r,S,o),k(j,r,o),m(r,Q,o),k(L,r,o),m(r,P,o),k(B,r,o),m(r,z,o),k($,r,o),m(r,a,o),k(v,r,o),m(r,Z,o),k(Y,r,o),m(r,re,o),H&&H.m(r,o),m(r,ne,o),k(W,r,o),x=!0},p(r,o){var qe;typeof b<"u"&&(b.title||(qe=b.og)!=null&&qe.title)&&b.hide_title!==!0&&G.p(r,o),oe.p(r,o),typeof b=="object"&&K.p(r,o),r[0]?C?(C.p(r,o),o[0]&1&&p(C,1)):(C=Se(r),C.c(),p(C,1),C.m(l.parentNode,l)):C&&($e(),_(C,1,1,()=>{C=null}),pe());const fe={};o[0]&1|o[1]&262144&&(fe.$$scope={dirty:o,ctx:r}),d.$set(fe),r[1]?F?(F.p(r,o),o[0]&2&&p(F,1)):(F=De(r),F.c(),p(F,1),F.m(V.parentNode,V)):F&&($e(),_(F,1,1,()=>{F=null}),pe()),r[2]?A?(A.p(r,o),o[0]&4&&p(A,1)):(A=Ae(r),A.c(),p(A,1),A.m(T.parentNode,T)):A&&($e(),_(A,1,1,()=>{A=null}),pe()),r[3]?M?(M.p(r,o),o[0]&8&&p(M,1)):(M=Ie(r),M.c(),p(M,1),M.m(U.parentNode,U)):M&&($e(),_(M,1,1,()=>{M=null}),pe()),r[4]?N?(N.p(r,o),o[0]&16&&p(N,1)):(N=Ve(r),N.c(),p(N,1),N.m(S.parentNode,S)):N&&($e(),_(N,1,1,()=>{N=null}),pe());const ue={};o[0]&2&&(ue.data=r[1]),o[1]&262144&&(ue.$$scope={dirty:o,ctx:r}),j.$set(ue);const me={};o[0]&4&&(me.data=r[2]),o[1]&262144&&(me.$$scope={dirty:o,ctx:r}),L.$set(me);const we={};o[0]&8&&(we.data=r[3]),o[1]&262144&&(we.$$scope={dirty:o,ctx:r}),B.$set(we);const q={};o[0]&16&&(q.data=r[4]),o[1]&262144&&(q.$$scope={dirty:o,ctx:r}),$.$set(q);const ye={};o[1]&262144&&(ye.$$scope={dirty:o,ctx:r}),v.$set(ye),r[5]?H?(H.p(r,o),o[0]&32&&p(H,1)):(H=Le(r),H.c(),p(H,1),H.m(ne.parentNode,ne)):H&&($e(),_(H,1,1,()=>{H=null}),pe());const Ee={};o[0]&32&&(Ee.data=r[5]),o[1]&262144&&(Ee.$$scope={dirty:o,ctx:r}),W.$set(Ee)},i(r){x||(p(C),p(d.$$.fragment,r),p(F),p(A),p(M),p(N),p(j.$$.fragment,r),p(L.$$.fragment,r),p(B.$$.fragment,r),p($.$$.fragment,r),p(v.$$.fragment,r),p(Y.$$.fragment,r),p(H),p(W.$$.fragment,r),x=!0)},o(r){_(C),_(d.$$.fragment,r),_(F),_(A),_(M),_(N),_(j.$$.fragment,r),_(L.$$.fragment,r),_(B.$$.fragment,r),_($.$$.fragment,r),_(v.$$.fragment,r),_(Y.$$.fragment,r),_(H),_(W.$$.fragment,r),x=!1},d(r){r&&(u(t),u(f),u(l),u(h),u(i),u(I),u(V),u(T),u(U),u(S),u(Q),u(P),u(z),u(a),u(Z),u(re),u(ne)),G&&G.d(r),oe.d(r),u(s),u(e),K&&K.d(r),u(n),C&&C.d(r),y(d,r),F&&F.d(r),A&&A.d(r),M&&M.d(r),N&&N.d(r),y(j,r),y(L,r),y(B,r),y($,r),y(v,r),y(Y,r),H&&H.d(r),y(W,r)}}}const b={og:{title:"First preferences by voting centre"}};function _t(c,t,s){let e,n;Te(c,et,q=>s(34,e=q)),Te(c,Fe,q=>s(39,n=q));let{data:f}=t,{data:l={},customFormattingSettings:d,__db:h,inputs:i}=f;Ue(Fe,n="ec0bde2234514602d0f4d267319b62ed",n);let D=Ye(Je(i));Be(D.subscribe(q=>s(9,i=q))),Qe(Xe,{getCustomFormats:()=>d.customFormats||[]});const I=(q,ye)=>xe(h.query,q,{query_name:ye});Ze(I),e.params,Oe(()=>!0);let V={initialData:void 0,initialError:void 0},T=ee`select * from vec.freshness`,U="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?V.initialError=l.freshness_data:V.initialData=l.freshness_data,l.freshness_columns&&(V.knownColumns=l.freshness_columns));let S,j=!1;const Q=_e.createReactive({callback:q=>{s(0,S=q)},execFn:I},{id:"freshness",...V});Q(U,{noResolve:T,...V}),globalThis[Symbol.for("freshness")]={get value(){return S}};let L={initialData:void 0,initialError:void 0},P=ee`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`,B="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2";l.districts_data&&(l.districts_data instanceof Error?L.initialError=l.districts_data:L.initialData=l.districts_data,l.districts_columns&&(L.knownColumns=l.districts_columns));let z,$=!1;const a=_e.createReactive({callback:q=>{s(1,z=q)},execFn:I},{id:"districts",...L});a(B,{noResolve:P,...L}),globalThis[Symbol.for("districts")]={get value(){return z}};let v={initialData:void 0,initialError:void 0},Z=ee`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`,Y="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2";l.parties_data&&(l.parties_data instanceof Error?v.initialError=l.parties_data:v.initialData=l.parties_data,l.parties_columns&&(v.knownColumns=l.parties_columns));let re,ne=!1;const W=_e.createReactive({callback:q=>{s(2,re=q)},execFn:I},{id:"parties",...v});W(Y,{noResolve:Z,...v}),globalThis[Symbol.for("parties")]={get value(){return re}};let x={initialData:void 0,initialError:void 0},G=ee`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${i.district.value}'
order by candidate`,de=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${i.district.value}'
order by candidate`;l.candidates_data&&(l.candidates_data instanceof Error?x.initialError=l.candidates_data:x.initialData=l.candidates_data,l.candidates_columns&&(x.knownColumns=l.candidates_columns));let be,oe=!1;const K=_e.createReactive({callback:q=>{s(3,be=q)},execFn:I},{id:"candidates",...x});K(de,{noResolve:G,...x}),globalThis[Symbol.for("candidates")]={get value(){return be}};let C={initialData:void 0,initialError:void 0},F=ee`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`,A="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2";l.sections_data&&(l.sections_data instanceof Error?C.initialError=l.sections_data:C.initialData=l.sections_data,l.sections_columns&&(C.knownColumns=l.sections_columns));let M,N=!1;const H=_e.createReactive({callback:q=>{s(4,M=q)},execFn:I},{id:"sections",...C});H(A,{noResolve:F,...C}),globalThis[Symbol.for("sections")]={get value(){return M}};let le={initialData:void 0,initialError:void 0},r=ee`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${i.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${i.district.value}'
        and section like '${i.section.value}'
        and formal > 0
        and formal >= ${i.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${i.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${i.candidate.value}'
    and party like '${i.party.value}'
    and ('${i.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`,o=`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${i.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${i.district.value}'
        and section like '${i.section.value}'
        and formal > 0
        and formal >= ${i.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${i.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${i.candidate.value}'
    and party like '${i.party.value}'
    and ('${i.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`;l.shares_data&&(l.shares_data instanceof Error?le.initialError=l.shares_data:le.initialData=l.shares_data,l.shares_columns&&(le.knownColumns=l.shares_columns));let fe,ue=!1;const me=_e.createReactive({callback:q=>{s(5,fe=q)},execFn:I},{id:"shares",...le});me(o,{noResolve:r,...le}),globalThis[Symbol.for("shares")]={get value(){return fe}};const we=q=>q?new Date(q).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return c.$$set=q=>{"data"in q&&s(7,f=q.data)},c.$$.update=()=>{c.$$.dirty[0]&128&&s(8,{data:l={},customFormattingSettings:d,__db:h}=f,l),c.$$.dirty[0]&256&&Ke.set(Object.keys(l).length>0),c.$$.dirty[1]&8&&e.params,c.$$.dirty[0]&15360&&(T||!j?T||(Q(U,{noResolve:T,...V}),s(13,j=!0)):Q(U,{noResolve:T})),c.$$.dirty[0]&245760&&(P||!$?P||(a(B,{noResolve:P,...L}),s(17,$=!0)):a(B,{noResolve:P})),c.$$.dirty[0]&3932160&&(Z||!ne?Z||(W(Y,{noResolve:Z,...v}),s(21,ne=!0)):W(Y,{noResolve:Z})),c.$$.dirty[0]&512&&s(23,G=ee`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${i.district.value}'
order by candidate`),c.$$.dirty[0]&512&&s(24,de=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${i.district.value}'
order by candidate`),c.$$.dirty[0]&62914560&&(G||!oe?G||(K(de,{noResolve:G,...x}),s(25,oe=!0)):K(de,{noResolve:G})),c.$$.dirty[0]&1006632960&&(F||!N?F||(H(A,{noResolve:F,...C}),s(29,N=!0)):H(A,{noResolve:F})),c.$$.dirty[0]&512&&s(31,r=ee`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${i.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${i.district.value}'
        and section like '${i.section.value}'
        and formal > 0
        and formal >= ${i.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${i.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${i.candidate.value}'
    and party like '${i.party.value}'
    and ('${i.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),c.$$.dirty[0]&512&&s(32,o=`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${i.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${i.district.value}'
        and section like '${i.section.value}'
        and formal > 0
        and formal >= ${i.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${i.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${i.candidate.value}'
    and party like '${i.party.value}'
    and ('${i.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),c.$$.dirty[0]&1073741824|c.$$.dirty[1]&7&&(r||!ue?r||(me(o,{noResolve:r,...le}),s(33,ue=!0)):me(o,{noResolve:r}))},s(11,T=ee`select * from vec.freshness`),s(12,U="select * from vec.freshness"),s(15,P=ee`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`),s(16,B="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2"),s(19,Z=ee`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`),s(20,Y="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2"),s(27,F=ee`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`),s(28,A="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2"),[S,z,re,be,M,fe,we,f,l,i,V,T,U,j,L,P,B,$,v,Z,Y,ne,x,G,de,oe,C,F,A,N,le,r,o,ue,e]}class qt extends je{constructor(t){super(),ze(this,t,_t,$t,He,{data:7},null,[-1,-1])}}export{qt as component};
