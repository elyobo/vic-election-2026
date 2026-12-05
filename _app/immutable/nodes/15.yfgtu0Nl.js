import{s as Ke,d,q as ue,i as u,a as J,b as T,c as g,h as Xe,e as O,f as Ee,g as ve,r as Te,t as j,j as w,k as U,u as D,l as Ie,m as Je,o as We,n as et,p as tt,v as pe}from"../chunks/scheduler.TmVIr6Aq.js";import{S as st,i as at,d as F,t as k,a as y,c as $e,m as I,b as S,e as H,g as ke}from"../chunks/index.0-1nZap1.js";import{D as Se,e as rt,s as it,Q as Ce,p as ot,b as W,a as He,r as Ve,C as lt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BYsZKWN8.js";import{w as nt}from"../chunks/entry.DammrcKI.js";import{A as ct,Q as Pe}from"../chunks/QueryViewer.CPhvLn6T.js";import{h as fe,p as dt}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as ft}from"../chunks/stores.D8mwYqVm.js";import{B as je}from"../chunks/BigValue.B-97C_O3.js";function ut(n){let s,r=C.title+"",e;return{c(){s=U("h1"),e=D(r),this.h()},l(i){s=O(i,"H1",{class:!0});var l=Te(s);e=j(l,r),l.forEach(d),this.h()},h(){T(s,"class","title")},m(i,l){u(i,s,l),J(s,e)},p:pe,d(i){i&&d(s)}}}function pt(n){return{c(){this.h()},l(s){this.h()},h(){document.title="Evidence"},m:pe,p:pe,d:pe}}function mt(n){let s,r,e,i,l;return document.title=s=C.title,{c(){r=w(),e=U("meta"),i=w(),l=U("meta"),this.h()},l(a){r=g(a),e=O(a,"META",{property:!0,content:!0}),i=g(a),l=O(a,"META",{name:!0,content:!0}),this.h()},h(){var a,o;T(e,"property","og:title"),T(e,"content",((a=C.og)==null?void 0:a.title)??C.title),T(l,"name","twitter:title"),T(l,"content",((o=C.og)==null?void 0:o.title)??C.title)},m(a,o){u(a,r,o),u(a,e,o),u(a,i,o),u(a,l,o)},p(a,o){o&0&&s!==(s=C.title)&&(document.title=s)},d(a){a&&(d(r),d(e),d(i),d(l))}}}function ht(n){var l,a;let s,r,e=(C.description||((l=C.og)==null?void 0:l.description))&&_t(),i=((a=C.og)==null?void 0:a.image)&&bt();return{c(){e&&e.c(),s=w(),i&&i.c(),r=Ee()},l(o){e&&e.l(o),s=g(o),i&&i.l(o),r=Ee()},m(o,h){e&&e.m(o,h),u(o,s,h),i&&i.m(o,h),u(o,r,h)},p(o,h){var _,A;(C.description||(_=C.og)!=null&&_.description)&&e.p(o,h),(A=C.og)!=null&&A.image&&i.p(o,h)},d(o){o&&(d(s),d(r)),e&&e.d(o),i&&i.d(o)}}}function _t(n){let s,r,e,i,l;return{c(){s=U("meta"),r=w(),e=U("meta"),i=w(),l=U("meta"),this.h()},l(a){s=O(a,"META",{name:!0,content:!0}),r=g(a),e=O(a,"META",{property:!0,content:!0}),i=g(a),l=O(a,"META",{name:!0,content:!0}),this.h()},h(){var a,o,h;T(s,"name","description"),T(s,"content",C.description??((a=C.og)==null?void 0:a.description)),T(e,"property","og:description"),T(e,"content",((o=C.og)==null?void 0:o.description)??C.description),T(l,"name","twitter:description"),T(l,"content",((h=C.og)==null?void 0:h.description)??C.description)},m(a,o){u(a,s,o),u(a,r,o),u(a,e,o),u(a,i,o),u(a,l,o)},p:pe,d(a){a&&(d(s),d(r),d(e),d(i),d(l))}}}function bt(n){let s,r,e;return{c(){s=U("meta"),r=w(),e=U("meta"),this.h()},l(i){s=O(i,"META",{property:!0,content:!0}),r=g(i),e=O(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;T(s,"property","og:image"),T(s,"content",He((i=C.og)==null?void 0:i.image)),T(e,"name","twitter:image"),T(e,"content",He((l=C.og)==null?void 0:l.image))},m(i,l){u(i,s,l),u(i,r,l),u(i,e,l)},p:pe,d(i){i&&(d(s),d(r),d(e))}}}function Ne(n){let s,r;return s=new Pe({props:{queryID:"freshness",queryResult:n[0]}}),{c(){H(s.$$.fragment)},l(e){S(s.$$.fragment,e)},m(e,i){I(s,e,i),r=!0},p(e,i){const l={};i[0]&1&&(l.queryResult=e[0]),s.$set(l)},i(e){r||(y(s.$$.fragment,e),r=!0)},o(e){k(s.$$.fragment,e),r=!1},d(e){F(s,e)}}}function ze(n){let s,r=n[0][0].tcp_districts+"",e,i,l=n[4](n[0][0].oldest_tcp_update)+"",a,o;return{c(){s=D(", and "),e=D(r),i=D(" districts' 2CP counts (oldest "),a=D(l),o=D(")")},l(h){s=j(h,", and "),e=j(h,r),i=j(h," districts' 2CP counts (oldest "),a=j(h,l),o=j(h,")")},m(h,_){u(h,s,_),u(h,e,_),u(h,i,_),u(h,a,_),u(h,o,_)},p(h,_){_[0]&1&&r!==(r=h[0][0].tcp_districts+"")&&ue(e,r),_[0]&1&&l!==(l=h[4](h[0][0].oldest_tcp_update)+"")&&ue(a,l)},d(h){h&&(d(s),d(e),d(i),d(a),d(o))}}}function vt(n){var B,te,K,se,G;let s,r,e=n[4]((B=n[0][0])==null?void 0:B.results_updated)+"",i,l,a=((te=n[0][0])==null?void 0:te.districts)+"",o,h,_=n[4]((K=n[0][0])==null?void 0:K.oldest_district_update)+"",A,p,b,q=n[4]((se=n[0][0])==null?void 0:se.checked)+"",V,M,R,c="CC BY 4.0",v,P=((G=n[0][0])==null?void 0:G.tcp_districts)&&ze(n);return{c(){s=U("b"),r=D("VEC results as at "),i=D(e),l=D(", the latest update across "),o=D(a),h=D(" districts' first preferences (oldest "),A=D(_),p=D(")"),P&&P.c(),b=D(". Last checked "),V=D(q),M=D("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),R=U("a"),R.textContent=c,v=D("."),this.h()},l(m){s=O(m,"B",{});var $=Te(s);r=j($,"VEC results as at "),i=j($,e),$.forEach(d),l=j(m,", the latest update across "),o=j(m,a),h=j(m," districts' first preferences (oldest "),A=j(m,_),p=j(m,")"),P&&P.l(m),b=j(m,". Last checked "),V=j(m,q),M=j(m,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),R=O(m,"A",{href:!0,"data-svelte-h":!0}),ve(R)!=="svelte-1p77iu5"&&(R.textContent=c),v=j(m,"."),this.h()},h(){T(R,"href","https://www.vec.vic.gov.au/Legal")},m(m,$){u(m,s,$),J(s,r),J(s,i),u(m,l,$),u(m,o,$),u(m,h,$),u(m,A,$),u(m,p,$),P&&P.m(m,$),u(m,b,$),u(m,V,$),u(m,M,$),u(m,R,$),u(m,v,$)},p(m,$){var ae,Q,re,Y,X;$[0]&1&&e!==(e=m[4]((ae=m[0][0])==null?void 0:ae.results_updated)+"")&&ue(i,e),$[0]&1&&a!==(a=((Q=m[0][0])==null?void 0:Q.districts)+"")&&ue(o,a),$[0]&1&&_!==(_=m[4]((re=m[0][0])==null?void 0:re.oldest_district_update)+"")&&ue(A,_),(Y=m[0][0])!=null&&Y.tcp_districts?P?P.p(m,$):(P=ze(m),P.c(),P.m(b.parentNode,b)):P&&(P.d(1),P=null),$[0]&1&&q!==(q=m[4]((X=m[0][0])==null?void 0:X.checked)+"")&&ue(V,q)},d(m){m&&(d(s),d(l),d(o),d(h),d(A),d(p),d(b),d(V),d(M),d(R),d(v)),P&&P.d(m)}}}function xe(n){let s,r;return s=new Pe({props:{queryID:"tcp",queryResult:n[1]}}),{c(){H(s.$$.fragment)},l(e){S(s.$$.fragment,e)},m(e,i){I(s,e,i),r=!0},p(e,i){const l={};i[0]&2&&(l.queryResult=e[1]),s.$set(l)},i(e){r||(y(s.$$.fragment,e),r=!0)},o(e){k(s.$$.fragment,e),r=!1},d(e){F(s,e)}}}function Le(n){let s,r;return s=new Pe({props:{queryID:"parties",queryResult:n[2]}}),{c(){H(s.$$.fragment)},l(e){S(s.$$.fragment,e)},m(e,i){I(s,e,i),r=!0},p(e,i){const l={};i[0]&4&&(l.queryResult=e[2]),s.$set(l)},i(e){r||(y(s.$$.fragment,e),r=!0)},o(e){k(s.$$.fragment,e),r=!1},d(e){F(s,e)}}}function Oe(n){let s,r;return s=new Pe({props:{queryID:"missing",queryResult:n[3]}}),{c(){H(s.$$.fragment)},l(e){S(s.$$.fragment,e)},m(e,i){I(s,e,i),r=!0},p(e,i){const l={};i[0]&8&&(l.queryResult=e[3]),s.$set(l)},i(e){r||(y(s.$$.fragment,e),r=!0)},o(e){k(s.$$.fragment,e),r=!1},d(e){F(s,e)}}}function Ue(n){let s,r,e=n[3].map(Ge).join(", ")+"",i,l;return{c(){s=U("p"),r=D("No 2CP count published yet, so not shown here: "),i=D(e),l=D("."),this.h()},l(a){s=O(a,"P",{class:!0});var o=Te(s);r=j(o,"No 2CP count published yet, so not shown here: "),i=j(o,e),l=j(o,"."),o.forEach(d),this.h()},h(){T(s,"class","markdown")},m(a,o){u(a,s,o),J(s,r),J(s,i),J(s,l)},p(a,o){o[0]&8&&e!==(e=a[3].map(Ge).join(", ")+"")&&ue(i,e)},d(a){a&&d(s)}}}function yt(n){let s,r,e,i,l,a,o,h,_,A;return s=new W({props:{id:"party"}}),e=new W({props:{id:"districts",title:"Districts ahead"}}),l=new W({props:{id:"district_share",title:"Share of districts",fmt:"pct1"}}),o=new W({props:{id:"first_share",title:"First preference share",fmt:"pct1"}}),_=new W({props:{id:"difference",title:"Difference",fmt:"+0.0;-0.0;0.0"}}),{c(){H(s.$$.fragment),r=w(),H(e.$$.fragment),i=w(),H(l.$$.fragment),a=w(),H(o.$$.fragment),h=w(),H(_.$$.fragment)},l(p){S(s.$$.fragment,p),r=g(p),S(e.$$.fragment,p),i=g(p),S(l.$$.fragment,p),a=g(p),S(o.$$.fragment,p),h=g(p),S(_.$$.fragment,p)},m(p,b){I(s,p,b),u(p,r,b),I(e,p,b),u(p,i,b),I(l,p,b),u(p,a,b),I(o,p,b),u(p,h,b),I(_,p,b),A=!0},p:pe,i(p){A||(y(s.$$.fragment,p),y(e.$$.fragment,p),y(l.$$.fragment,p),y(o.$$.fragment,p),y(_.$$.fragment,p),A=!0)},o(p){k(s.$$.fragment,p),k(e.$$.fragment,p),k(l.$$.fragment,p),k(o.$$.fragment,p),k(_.$$.fragment,p),A=!1},d(p){p&&(d(r),d(i),d(a),d(h)),F(s,p),F(e,p),F(l,p),F(o,p),F(_,p)}}}function gt(n){let s,r,e,i,l,a,o,h,_,A,p,b,q,V,M,R;return s=new W({props:{id:"district"}}),e=new W({props:{id:"candidate",title:"Ahead"}}),l=new W({props:{id:"party"}}),o=new W({props:{id:"share_cell",title:"2CP share",contentType:"html",align:"right"}}),_=new W({props:{id:"other_candidate",title:"Other candidate"}}),p=new W({props:{id:"other_party",title:"Other party"}}),q=new W({props:{id:"margin",title:"Margin (votes)",fmt:"num0"}}),M=new W({props:{id:"tcp_votes",title:"2CP votes",fmt:"num0"}}),{c(){H(s.$$.fragment),r=w(),H(e.$$.fragment),i=w(),H(l.$$.fragment),a=w(),H(o.$$.fragment),h=w(),H(_.$$.fragment),A=w(),H(p.$$.fragment),b=w(),H(q.$$.fragment),V=w(),H(M.$$.fragment)},l(c){S(s.$$.fragment,c),r=g(c),S(e.$$.fragment,c),i=g(c),S(l.$$.fragment,c),a=g(c),S(o.$$.fragment,c),h=g(c),S(_.$$.fragment,c),A=g(c),S(p.$$.fragment,c),b=g(c),S(q.$$.fragment,c),V=g(c),S(M.$$.fragment,c)},m(c,v){I(s,c,v),u(c,r,v),I(e,c,v),u(c,i,v),I(l,c,v),u(c,a,v),I(o,c,v),u(c,h,v),I(_,c,v),u(c,A,v),I(p,c,v),u(c,b,v),I(q,c,v),u(c,V,v),I(M,c,v),R=!0},p:pe,i(c){R||(y(s.$$.fragment,c),y(e.$$.fragment,c),y(l.$$.fragment,c),y(o.$$.fragment,c),y(_.$$.fragment,c),y(p.$$.fragment,c),y(q.$$.fragment,c),y(M.$$.fragment,c),R=!0)},o(c){k(s.$$.fragment,c),k(e.$$.fragment,c),k(l.$$.fragment,c),k(o.$$.fragment,c),k(_.$$.fragment,c),k(p.$$.fragment,c),k(q.$$.fragment,c),k(M.$$.fragment,c),R=!1},d(c){c&&(d(r),d(i),d(a),d(h),d(A),d(b),d(V)),F(s,c),F(e,c),F(l,c),F(o,c),F(_,c),F(p,c),F(q,c),F(M,c)}}}function wt(n){let s,r,e,i,l,a,o,h,_,A="The two-candidate-preferred (2CP) count sorts every formal ballot to whichever of two candidates it numbers higher. The VEC picks the two it expects to finish first and second. It's an early indication, not the result: the result comes from the full distribution of preferences, and the VEC notes the two can differ slightly. Shares are of the two candidates' votes; miss-sorts, which the VEC reports separately, are left out, as in the VEC's own shares. Districts where the VEC hasn't published a 2CP count have no 2CP results here.",p,b,q='Each district&#39;s 2CP count over every vote type: the candidate ahead, the other candidate, and the margin between them. See the <a href="/vic-election-2026/statewide/map/" class="markdown">map</a> (show &quot;Districts (2CP)&quot;) and each district&#39;s page for its count by voting centre.',V,M,R,c,v,P,B,te,K,se,G,m,$='<a href="#districts-ahead-by-party">Districts ahead by party</a>',ae,Q,re,Y=n[1].filter(Ye).length+"",X,ie,ee,he="first preferences",me,_e,E,be,oe,De='<a href="#districts">Districts</a>',we,de,ye,le=typeof C<"u"&&C.title&&C.hide_title!==!0&&ut();function Ze(t,f){return typeof C<"u"&&C.title?mt:pt}let ge=Ze()(n),ne=typeof C=="object"&&ht(),N=n[0]&&Ne(n);o=new ct({props:{status:"info",$$slots:{default:[vt]},$$scope:{ctx:n}}});let z=n[1]&&xe(n),x=n[2]&&Le(n),L=n[3]&&Oe(n);v=new je({props:{data:[{n:n[1].filter(Qe).length}],value:"n",title:"2CP votes counted",fmt:"num0"}}),B=new je({props:{data:[{n:n[1].filter(Be).length}],value:"n",title:"Published, none counted",fmt:"num0"}}),K=new je({props:{data:[{n:n[3].length}],value:"n",title:"Not yet published",fmt:"num0"}});let Z=n[3].length&&Ue(n);return E=new Se({props:{data:n[2],rows:"50",$$slots:{default:[yt]},$$scope:{ctx:n}}}),de=new Se({props:{data:n[1],link:"link",search:"true",rows:"100",$$slots:{default:[gt]},$$scope:{ctx:n}}}),{c(){le&&le.c(),s=w(),ge.c(),r=U("meta"),e=U("meta"),ne&&ne.c(),i=Ee(),l=w(),N&&N.c(),a=w(),H(o.$$.fragment),h=w(),_=U("p"),_.textContent=A,p=w(),b=U("p"),b.innerHTML=q,V=w(),z&&z.c(),M=w(),x&&x.c(),R=w(),L&&L.c(),c=w(),H(v.$$.fragment),P=w(),H(B.$$.fragment),te=w(),H(K.$$.fragment),se=w(),Z&&Z.c(),G=w(),m=U("h2"),m.innerHTML=$,ae=w(),Q=U("p"),re=D("Each party's districts ahead on 2CP, as a share of the "),X=D(Y),ie=D(" districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on "),ee=U("a"),ee.textContent=he,me=D("). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed."),_e=w(),H(E.$$.fragment),be=w(),oe=U("h2"),oe.innerHTML=De,we=w(),H(de.$$.fragment),this.h()},l(t){le&&le.l(t),s=g(t);const f=Xe("svelte-2igo1p",document.head);ge.l(f),r=O(f,"META",{name:!0,content:!0}),e=O(f,"META",{name:!0,content:!0}),ne&&ne.l(f),i=Ee(),f.forEach(d),l=g(t),N&&N.l(t),a=g(t),S(o.$$.fragment,t),h=g(t),_=O(t,"P",{class:!0,"data-svelte-h":!0}),ve(_)!=="svelte-x24e10"&&(_.textContent=A),p=g(t),b=O(t,"P",{class:!0,"data-svelte-h":!0}),ve(b)!=="svelte-15jjpqa"&&(b.innerHTML=q),V=g(t),z&&z.l(t),M=g(t),x&&x.l(t),R=g(t),L&&L.l(t),c=g(t),S(v.$$.fragment,t),P=g(t),S(B.$$.fragment,t),te=g(t),S(K.$$.fragment,t),se=g(t),Z&&Z.l(t),G=g(t),m=O(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ve(m)!=="svelte-47k11l"&&(m.innerHTML=$),ae=g(t),Q=O(t,"P",{class:!0});var ce=Te(Q);re=j(ce,"Each party's districts ahead on 2CP, as a share of the "),X=j(ce,Y),ie=j(ce," districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on "),ee=O(ce,"A",{href:!0,class:!0,"data-svelte-h":!0}),ve(ee)!=="svelte-1o9sbn2"&&(ee.textContent=he),me=j(ce,"). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed."),ce.forEach(d),_e=g(t),S(E.$$.fragment,t),be=g(t),oe=O(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ve(oe)!=="svelte-fism89"&&(oe.innerHTML=De),we=g(t),S(de.$$.fragment,t),this.h()},h(){T(r,"name","twitter:card"),T(r,"content","summary_large_image"),T(e,"name","twitter:site"),T(e,"content","@evidence_dev"),T(_,"class","markdown"),T(b,"class","markdown"),T(m,"class","markdown"),T(m,"id","districts-ahead-by-party"),T(ee,"href","/vic-election-2026/statewide/first-preferences/"),T(ee,"class","markdown"),T(Q,"class","markdown"),T(oe,"class","markdown"),T(oe,"id","districts")},m(t,f){le&&le.m(t,f),u(t,s,f),ge.m(document.head,null),J(document.head,r),J(document.head,e),ne&&ne.m(document.head,null),J(document.head,i),u(t,l,f),N&&N.m(t,f),u(t,a,f),I(o,t,f),u(t,h,f),u(t,_,f),u(t,p,f),u(t,b,f),u(t,V,f),z&&z.m(t,f),u(t,M,f),x&&x.m(t,f),u(t,R,f),L&&L.m(t,f),u(t,c,f),I(v,t,f),u(t,P,f),I(B,t,f),u(t,te,f),I(K,t,f),u(t,se,f),Z&&Z.m(t,f),u(t,G,f),u(t,m,f),u(t,ae,f),u(t,Q,f),J(Q,re),J(Q,X),J(Q,ie),J(Q,ee),J(Q,me),u(t,_e,f),I(E,t,f),u(t,be,f),u(t,oe,f),u(t,we,f),I(de,t,f),ye=!0},p(t,f){typeof C<"u"&&C.title&&C.hide_title!==!0&&le.p(t,f),ge.p(t,f),typeof C=="object"&&ne.p(t,f),t[0]?N?(N.p(t,f),f[0]&1&&y(N,1)):(N=Ne(t),N.c(),y(N,1),N.m(a.parentNode,a)):N&&(ke(),k(N,1,1,()=>{N=null}),$e());const ce={};f[0]&1|f[1]&64&&(ce.$$scope={dirty:f,ctx:t}),o.$set(ce),t[1]?z?(z.p(t,f),f[0]&2&&y(z,1)):(z=xe(t),z.c(),y(z,1),z.m(M.parentNode,M)):z&&(ke(),k(z,1,1,()=>{z=null}),$e()),t[2]?x?(x.p(t,f),f[0]&4&&y(x,1)):(x=Le(t),x.c(),y(x,1),x.m(R.parentNode,R)):x&&(ke(),k(x,1,1,()=>{x=null}),$e()),t[3]?L?(L.p(t,f),f[0]&8&&y(L,1)):(L=Oe(t),L.c(),y(L,1),L.m(c.parentNode,c)):L&&(ke(),k(L,1,1,()=>{L=null}),$e());const Ae={};f[0]&2&&(Ae.data=[{n:t[1].filter(Qe).length}]),v.$set(Ae);const Me={};f[0]&2&&(Me.data=[{n:t[1].filter(Be).length}]),B.$set(Me);const Fe={};f[0]&8&&(Fe.data=[{n:t[3].length}]),K.$set(Fe),t[3].length?Z?Z.p(t,f):(Z=Ue(t),Z.c(),Z.m(G.parentNode,G)):Z&&(Z.d(1),Z=null),(!ye||f[0]&2)&&Y!==(Y=t[1].filter(Ye).length+"")&&ue(X,Y);const qe={};f[0]&4&&(qe.data=t[2]),f[1]&64&&(qe.$$scope={dirty:f,ctx:t}),E.$set(qe);const Re={};f[0]&2&&(Re.data=t[1]),f[1]&64&&(Re.$$scope={dirty:f,ctx:t}),de.$set(Re)},i(t){ye||(y(N),y(o.$$.fragment,t),y(z),y(x),y(L),y(v.$$.fragment,t),y(B.$$.fragment,t),y(K.$$.fragment,t),y(E.$$.fragment,t),y(de.$$.fragment,t),ye=!0)},o(t){k(N),k(o.$$.fragment,t),k(z),k(x),k(L),k(v.$$.fragment,t),k(B.$$.fragment,t),k(K.$$.fragment,t),k(E.$$.fragment,t),k(de.$$.fragment,t),ye=!1},d(t){t&&(d(s),d(l),d(a),d(h),d(_),d(p),d(b),d(V),d(M),d(R),d(c),d(P),d(te),d(se),d(G),d(m),d(ae),d(Q),d(_e),d(be),d(oe),d(we)),le&&le.d(t),ge.d(t),d(r),d(e),ne&&ne.d(t),d(i),N&&N.d(t),F(o,t),z&&z.d(t),x&&x.d(t),L&&L.d(t),F(v,t),F(B,t),F(K,t),Z&&Z.d(t),F(E,t),F(de,t)}}}const C={title:"Two-candidate preferred"},Qe=n=>n.counted,Be=n=>!n.counted,Ge=n=>n.district,Ye=n=>n.counted;function $t(n,s,r){let e,i;Ie(n,ft,E=>r(23,e=E)),Ie(n,Ve,E=>r(29,i=E));let{data:l}=s,{data:a={},customFormattingSettings:o,__db:h,inputs:_}=l;Je(Ve,i="c33fbea56aef7676879053af087f1a78",i);let A=rt(nt(_));We(A.subscribe(E=>_=E)),et(lt,{getCustomFormats:()=>o.customFormats||[]});const p=(E,be)=>dt(h.query,E,{query_name:be});it(p),e.params,tt(()=>!0);let b={initialData:void 0,initialError:void 0},q=fe`select * from vec.freshness`,V="select * from vec.freshness";a.freshness_data&&(a.freshness_data instanceof Error?b.initialError=a.freshness_data:b.initialData=a.freshness_data,a.freshness_columns&&(b.knownColumns=a.freshness_columns));let M,R=!1;const c=Ce.createReactive({callback:E=>{r(0,M=E)},execFn:p},{id:"freshness",...b});c(V,{noResolve:q,...b}),globalThis[Symbol.for("freshness")]={get value(){return M}};let v={initialData:void 0,initialError:void 0},P=fe`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`,B=`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`;a.tcp_data&&(a.tcp_data instanceof Error?v.initialError=a.tcp_data:v.initialData=a.tcp_data,a.tcp_columns&&(v.knownColumns=a.tcp_columns));let te,K=!1;const se=Ce.createReactive({callback:E=>{r(1,te=E)},execFn:p},{id:"tcp",...v});se(B,{noResolve:P,...v}),globalThis[Symbol.for("tcp")]={get value(){return te}};let G={initialData:void 0,initialError:void 0},m=fe`with ahead as (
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
order by districts desc, first_share desc`,$=`with ahead as (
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
order by districts desc, first_share desc`;a.parties_data&&(a.parties_data instanceof Error?G.initialError=a.parties_data:G.initialData=a.parties_data,a.parties_columns&&(G.knownColumns=a.parties_columns));let ae,Q=!1;const re=Ce.createReactive({callback:E=>{r(2,ae=E)},execFn:p},{id:"parties",...G});re($,{noResolve:m,...G}),globalThis[Symbol.for("parties")]={get value(){return ae}};let Y={initialData:void 0,initialError:void 0},X=fe`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`,ie=`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`;a.missing_data&&(a.missing_data instanceof Error?Y.initialError=a.missing_data:Y.initialData=a.missing_data,a.missing_columns&&(Y.knownColumns=a.missing_columns));let ee,he=!1;const me=Ce.createReactive({callback:E=>{r(3,ee=E)},execFn:p},{id:"missing",...Y});me(ie,{noResolve:X,...Y}),globalThis[Symbol.for("missing")]={get value(){return ee}};const _e=E=>E?new Date(E).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return n.$$set=E=>{"data"in E&&r(5,l=E.data)},n.$$.update=()=>{n.$$.dirty[0]&32&&r(6,{data:a={},customFormattingSettings:o,__db:h}=l,a),n.$$.dirty[0]&64&&ot.set(Object.keys(a).length>0),n.$$.dirty[0]&8388608&&e.params,n.$$.dirty[0]&1920&&(q||!R?q||(c(V,{noResolve:q,...b}),r(10,R=!0)):c(V,{noResolve:q})),n.$$.dirty[0]&30720&&(P||!K?P||(se(B,{noResolve:P,...v}),r(14,K=!0)):se(B,{noResolve:P})),n.$$.dirty[0]&491520&&(m||!Q?m||(re($,{noResolve:m,...G}),r(18,Q=!0)):re($,{noResolve:m})),n.$$.dirty[0]&7864320&&(X||!he?X||(me(ie,{noResolve:X,...Y}),r(22,he=!0)):me(ie,{noResolve:X}))},r(8,q=fe`select * from vec.freshness`),r(9,V="select * from vec.freshness"),r(12,P=fe`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`),r(13,B=`-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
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
order by a.district`),r(16,m=fe`with ahead as (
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
order by districts desc, first_share desc`),r(17,$=`with ahead as (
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
order by districts desc, first_share desc`),r(20,X=fe`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`),r(21,ie=`select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district`),[M,te,ae,ee,_e,l,a,b,q,V,R,v,P,B,K,G,m,$,Q,Y,X,ie,he,e]}class At extends st{constructor(s){super(),at(this,s,$t,wt,Ke,{data:5},null,[-1,-1])}}export{At as component};
