import{s as Fe,d as u,i as c,a as re,b as g,c as C,h as Me,e as L,f as ne,g as le,j as E,k as P,l as ye,m as Ae,o as De,n as Ie,p as He,q as x,r as T,t as q,u as ee,v as Re}from"../chunks/scheduler.BWtsWM2N.js";import{S as Ve,i as Ne,d as B,t as D,a as S,c as me,m as j,b as z,e as O,g as fe}from"../chunks/index.CNoBcPJm.js";import{D as Le,e as Pe,s as Ue,Q as ce,p as Qe,b as ie,a as we,r as ke,C as Be}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.dOERMqaJ.js";import{w as je}from"../chunks/entry.v3ytE-Dz.js";import{A as ze,Q as pe}from"../chunks/QueryViewer.DHx1NTS3.js";import{h as se,p as Oe}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ge}from"../chunks/stores.Bk18RQnz.js";import{B as de}from"../chunks/BigValue.C2Fz36dc.js";function Ye(m){let t,r=w.title+"",e;return{c(){t=P("h1"),e=q(r),this.h()},l(i){t=L(i,"H1",{class:!0});var l=Re(t);e=T(l,r),l.forEach(u),this.h()},h(){g(t,"class","title")},m(i,l){c(i,t,l),re(t,e)},p:ee,d(i){i&&u(t)}}}function Ze(m){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ee,p:ee,d:ee}}function Ke(m){let t,r,e,i,l;return document.title=t=w.title,{c(){r=E(),e=P("meta"),i=E(),l=P("meta"),this.h()},l(a){r=C(a),e=L(a,"META",{property:!0,content:!0}),i=C(a),l=L(a,"META",{name:!0,content:!0}),this.h()},h(){var a,n;g(e,"property","og:title"),g(e,"content",((a=w.og)==null?void 0:a.title)??w.title),g(l,"name","twitter:title"),g(l,"content",((n=w.og)==null?void 0:n.title)??w.title)},m(a,n){c(a,r,n),c(a,e,n),c(a,i,n),c(a,l,n)},p(a,n){n&0&&t!==(t=w.title)&&(document.title=t)},d(a){a&&(u(r),u(e),u(i),u(l))}}}function Xe(m){var l,a;let t,r,e=(w.description||((l=w.og)==null?void 0:l.description))&&Je(),i=((a=w.og)==null?void 0:a.image)&&We();return{c(){e&&e.c(),t=E(),i&&i.c(),r=ne()},l(n){e&&e.l(n),t=C(n),i&&i.l(n),r=ne()},m(n,_){e&&e.m(n,_),c(n,t,_),i&&i.m(n,_),c(n,r,_)},p(n,_){var h,y;(w.description||(h=w.og)!=null&&h.description)&&e.p(n,_),(y=w.og)!=null&&y.image&&i.p(n,_)},d(n){n&&(u(t),u(r)),e&&e.d(n),i&&i.d(n)}}}function Je(m){let t,r,e,i,l;return{c(){t=P("meta"),r=E(),e=P("meta"),i=E(),l=P("meta"),this.h()},l(a){t=L(a,"META",{name:!0,content:!0}),r=C(a),e=L(a,"META",{property:!0,content:!0}),i=C(a),l=L(a,"META",{name:!0,content:!0}),this.h()},h(){var a,n,_;g(t,"name","description"),g(t,"content",w.description??((a=w.og)==null?void 0:a.description)),g(e,"property","og:description"),g(e,"content",((n=w.og)==null?void 0:n.description)??w.description),g(l,"name","twitter:description"),g(l,"content",((_=w.og)==null?void 0:_.description)??w.description)},m(a,n){c(a,t,n),c(a,r,n),c(a,e,n),c(a,i,n),c(a,l,n)},p:ee,d(a){a&&(u(t),u(r),u(e),u(i),u(l))}}}function We(m){let t,r,e;return{c(){t=P("meta"),r=E(),e=P("meta"),this.h()},l(i){t=L(i,"META",{property:!0,content:!0}),r=C(i),e=L(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;g(t,"property","og:image"),g(t,"content",we((i=w.og)==null?void 0:i.image)),g(e,"name","twitter:image"),g(e,"content",we((l=w.og)==null?void 0:l.image))},m(i,l){c(i,t,l),c(i,r,l),c(i,e,l)},p:ee,d(i){i&&(u(t),u(r),u(e))}}}function $e(m){let t,r;return t=new pe({props:{queryID:"freshness",queryResult:m[0]}}),{c(){O(t.$$.fragment)},l(e){z(t.$$.fragment,e)},m(e,i){j(t,e,i),r=!0},p(e,i){const l={};i[0]&1&&(l.queryResult=e[0]),t.$set(l)},i(e){r||(S(t.$$.fragment,e),r=!0)},o(e){D(t.$$.fragment,e),r=!1},d(e){B(t,e)}}}function ge(m){var H,A,G,p;let t,r,e=m[3]((H=m[0][0])==null?void 0:H.results_updated)+"",i,l,a=((A=m[0][0])==null?void 0:A.districts)+"",n,_,h=m[3]((G=m[0][0])==null?void 0:G.oldest_district_update)+"",y,o,v,k=((p=m[0][0])==null?void 0:p.tcp_districts)&&Ce(m);return{c(){t=P("b"),r=q("VEC results as at "),i=q(e),l=q(", the latest update across "),n=q(a),_=q(" districts' first preferences (oldest "),y=q(h),o=q(")"),k&&k.c(),v=q(".")},l(f){t=L(f,"B",{});var b=Re(t);r=T(b,"VEC results as at "),i=T(b,e),b.forEach(u),l=T(f,", the latest update across "),n=T(f,a),_=T(f," districts' first preferences (oldest "),y=T(f,h),o=T(f,")"),k&&k.l(f),v=T(f,".")},m(f,b){c(f,t,b),re(t,r),re(t,i),c(f,l,b),c(f,n,b),c(f,_,b),c(f,y,b),c(f,o,b),k&&k.m(f,b),c(f,v,b)},p(f,b){var V,I,Q,U;b[0]&1&&e!==(e=f[3]((V=f[0][0])==null?void 0:V.results_updated)+"")&&x(i,e),b[0]&1&&a!==(a=((I=f[0][0])==null?void 0:I.districts)+"")&&x(n,a),b[0]&1&&h!==(h=f[3]((Q=f[0][0])==null?void 0:Q.oldest_district_update)+"")&&x(y,h),(U=f[0][0])!=null&&U.tcp_districts?k?k.p(f,b):(k=Ce(f),k.c(),k.m(v.parentNode,v)):k&&(k.d(1),k=null)},d(f){f&&(u(t),u(l),u(n),u(_),u(y),u(o),u(v)),k&&k.d(f)}}}function Ce(m){let t,r=m[0][0].tcp_districts+"",e,i,l=m[3](m[0][0].oldest_tcp_update)+"",a,n;return{c(){t=q(", and "),e=q(r),i=q(" districts' 2CP counts (oldest "),a=q(l),n=q(")")},l(_){t=T(_,", and "),e=T(_,r),i=T(_," districts' 2CP counts (oldest "),a=T(_,l),n=T(_,")")},m(_,h){c(_,t,h),c(_,e,h),c(_,i,h),c(_,a,h),c(_,n,h)},p(_,h){h[0]&1&&r!==(r=_[0][0].tcp_districts+"")&&x(e,r),h[0]&1&&l!==(l=_[3](_[0][0].oldest_tcp_update)+"")&&x(a,l)},d(_){_&&(u(t),u(e),u(i),u(a),u(n))}}}function Ee(m){let t,r=m[0][0].declared+"",e,i;return{c(){t=q("Declared: "),e=q(r),i=q(" districts, whose pages show no update time.")},l(l){t=T(l,"Declared: "),e=T(l,r),i=T(l," districts, whose pages show no update time.")},m(l,a){c(l,t,a),c(l,e,a),c(l,i,a)},p(l,a){a[0]&1&&r!==(r=l[0][0].declared+"")&&x(e,r)},d(l){l&&(u(t),u(e),u(i))}}}function Te(m){let t;return{c(){t=q("Counts are provisional.")},l(r){t=T(r,"Counts are provisional.")},m(r,e){c(r,t,e)},d(r){r&&u(t)}}}function xe(m){var k,H,A,G;let t,r,e=m[3]((k=m[0][0])==null?void 0:k.checked)+"",i,l,a,n,_="CC BY 4.0",h,y=(!m[0][0]||m[0][0].results_updated)&&ge(m),o=((H=m[0][0])==null?void 0:H.declared)&&Ee(m),v=(((A=m[0][0])==null?void 0:A.districts)||((G=m[0][0])==null?void 0:G.tcp_districts))&&Te();return{c(){y&&y.c(),t=E(),o&&o.c(),r=q(" Site updated from the VEC "),i=q(e),l=q(". "),v&&v.c(),a=q(" Results © Victorian Electoral Commission, "),n=P("a"),n.textContent=_,h=q("."),this.h()},l(p){y&&y.l(p),t=C(p),o&&o.l(p),r=T(p," Site updated from the VEC "),i=T(p,e),l=T(p,". "),v&&v.l(p),a=T(p," Results © Victorian Electoral Commission, "),n=L(p,"A",{href:!0,"data-svelte-h":!0}),le(n)!=="svelte-1p77iu5"&&(n.textContent=_),h=T(p,"."),this.h()},h(){g(n,"href","https://www.vec.vic.gov.au/Legal")},m(p,f){y&&y.m(p,f),c(p,t,f),o&&o.m(p,f),c(p,r,f),c(p,i,f),c(p,l,f),v&&v.m(p,f),c(p,a,f),c(p,n,f),c(p,h,f)},p(p,f){var b,V,I,Q;!p[0][0]||p[0][0].results_updated?y?y.p(p,f):(y=ge(p),y.c(),y.m(t.parentNode,t)):y&&(y.d(1),y=null),(b=p[0][0])!=null&&b.declared?o?o.p(p,f):(o=Ee(p),o.c(),o.m(r.parentNode,r)):o&&(o.d(1),o=null),f[0]&1&&e!==(e=p[3]((V=p[0][0])==null?void 0:V.checked)+"")&&x(i,e),(I=p[0][0])!=null&&I.districts||(Q=p[0][0])!=null&&Q.tcp_districts?v||(v=Te(),v.c(),v.m(a.parentNode,a)):v&&(v.d(1),v=null)},d(p){p&&(u(t),u(r),u(i),u(l),u(a),u(n),u(h)),y&&y.d(p),o&&o.d(p),v&&v.d(p)}}}function qe(m){let t,r;return t=new pe({props:{queryID:"summary",queryResult:m[1]}}),{c(){O(t.$$.fragment)},l(e){z(t.$$.fragment,e)},m(e,i){j(t,e,i),r=!0},p(e,i){const l={};i[0]&2&&(l.queryResult=e[1]),t.$set(l)},i(e){r||(S(t.$$.fragment,e),r=!0)},o(e){D(t.$$.fragment,e),r=!1},d(e){B(t,e)}}}function Se(m){let t,r;return t=new pe({props:{queryID:"parties",queryResult:m[2]}}),{c(){O(t.$$.fragment)},l(e){z(t.$$.fragment,e)},m(e,i){j(t,e,i),r=!0},p(e,i){const l={};i[0]&4&&(l.queryResult=e[2]),t.$set(l)},i(e){r||(S(t.$$.fragment,e),r=!0)},o(e){D(t.$$.fragment,e),r=!1},d(e){B(t,e)}}}function et(m){let t,r,e,i,l,a,n,_,h,y;return t=new ie({props:{id:"party"}}),e=new ie({props:{id:"candidates",title:"Candidates"}}),l=new ie({props:{id:"votes",fmt:"num0"}}),n=new ie({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),h=new ie({props:{id:"leads",title:"Leads"}}),{c(){O(t.$$.fragment),r=E(),O(e.$$.fragment),i=E(),O(l.$$.fragment),a=E(),O(n.$$.fragment),_=E(),O(h.$$.fragment)},l(o){z(t.$$.fragment,o),r=C(o),z(e.$$.fragment,o),i=C(o),z(l.$$.fragment,o),a=C(o),z(n.$$.fragment,o),_=C(o),z(h.$$.fragment,o)},m(o,v){j(t,o,v),c(o,r,v),j(e,o,v),c(o,i,v),j(l,o,v),c(o,a,v),j(n,o,v),c(o,_,v),j(h,o,v),y=!0},p:ee,i(o){y||(S(t.$$.fragment,o),S(e.$$.fragment,o),S(l.$$.fragment,o),S(n.$$.fragment,o),S(h.$$.fragment,o),y=!0)},o(o){D(t.$$.fragment,o),D(e.$$.fragment,o),D(l.$$.fragment,o),D(n.$$.fragment,o),D(h.$$.fragment,o),y=!1},d(o){o&&(u(r),u(i),u(a),u(_)),B(t,o),B(e,o),B(l,o),B(n,o),B(h,o)}}}function tt(m){let t,r,e,i,l,a,n,_,h,y="Legislative Assembly first preferences and two-candidate-preferred (2CP) counts from the Victorian Electoral Commission's results by voting centre, with first preference swings since 2022.",o,v,k='<li class="markdown"><a href="/vic-election-2026/districts/" class="markdown">Districts</a>: one page per district with its two-candidate-preferred and first preference results, map, competition, swing and voting centres.</li> <li class="markdown">Statewide:<ul class="markdown"><li class="markdown"><a href="/vic-election-2026/statewide/competition/" class="markdown">Competition</a>: every candidate&#39;s share by district or election-day voting centre, alphabetically or by a party&#39;s best first.</li> <li class="markdown"><a href="/vic-election-2026/statewide/first-preferences/" class="markdown">First preferences</a>: each candidate&#39;s votes, share and swing from 2022 by district or by voting centre and vote type, or each one&#39;s leading candidate or biggest gain or loss.</li> <li class="markdown"><a href="/vic-election-2026/statewide/map/" class="markdown">Maps</a>: election-day voting centre catchments or whole districts, shaded by leading party, a party&#39;s share or swing, or the biggest gain or loss; or districts by their two-candidate-preferred leader.</li> <li class="markdown"><a href="/vic-election-2026/statewide/swing/" class="markdown">Swings</a>: each candidate&#39;s swing by voting centre or district, against their party&#39;s 2022 share or another party&#39;s 2026 share.</li> <li class="markdown"><a href="/vic-election-2026/statewide/two-candidate-preferred/" class="markdown">Two-candidate preferred</a>: each district&#39;s 2CP leader and margin, and districts ahead by party beside its first preference share.</li></ul></li>',H,A,G='<a href="#statewide">Statewide</a>',p,f,b,V,I,Q,U,Y,N,J=`First preferences by party across every district. "Leads" counts districts where the party's candidate is ahead on first preferences, which isn't the same as winning the seat once preferences are distributed.`,W,K,Z,te,$=typeof w<"u"&&w.title&&w.hide_title!==!0&&Ye();function oe(s,d){return typeof w<"u"&&w.title?Ke:Ze}let ae=oe()(m),X=typeof w=="object"&&Xe(),R=m[0]&&$e(m);n=new ze({props:{status:"info",$$slots:{default:[xe]},$$scope:{ctx:m}}});let F=m[1]&&qe(m);b=new de({props:{data:m[1],value:"formal",title:"Formal votes counted",fmt:"num0"}}),I=new de({props:{data:m[1],value:"informal_rate",title:"Informal",fmt:"pct1"}}),U=new de({props:{data:m[1],value:"reporting",title:"Voting centres reporting",fmt:"pct1"}});let M=m[2]&&Se(m);return Z=new Le({props:{data:m[2],rows:"50",$$slots:{default:[et]},$$scope:{ctx:m}}}),{c(){$&&$.c(),t=E(),ae.c(),r=P("meta"),e=P("meta"),X&&X.c(),i=ne(),l=E(),R&&R.c(),a=E(),O(n.$$.fragment),_=E(),h=P("p"),h.textContent=y,o=E(),v=P("ul"),v.innerHTML=k,H=E(),A=P("h2"),A.innerHTML=G,p=E(),F&&F.c(),f=E(),O(b.$$.fragment),V=E(),O(I.$$.fragment),Q=E(),O(U.$$.fragment),Y=E(),N=P("p"),N.textContent=J,W=E(),M&&M.c(),K=E(),O(Z.$$.fragment),this.h()},l(s){$&&$.l(s),t=C(s);const d=Me("svelte-2igo1p",document.head);ae.l(d),r=L(d,"META",{name:!0,content:!0}),e=L(d,"META",{name:!0,content:!0}),X&&X.l(d),i=ne(),d.forEach(u),l=C(s),R&&R.l(s),a=C(s),z(n.$$.fragment,s),_=C(s),h=L(s,"P",{class:!0,"data-svelte-h":!0}),le(h)!=="svelte-1lp3irv"&&(h.textContent=y),o=C(s),v=L(s,"UL",{class:!0,"data-svelte-h":!0}),le(v)!=="svelte-q54m0q"&&(v.innerHTML=k),H=C(s),A=L(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),le(A)!=="svelte-ra0toq"&&(A.innerHTML=G),p=C(s),F&&F.l(s),f=C(s),z(b.$$.fragment,s),V=C(s),z(I.$$.fragment,s),Q=C(s),z(U.$$.fragment,s),Y=C(s),N=L(s,"P",{class:!0,"data-svelte-h":!0}),le(N)!=="svelte-8k6mo5"&&(N.textContent=J),W=C(s),M&&M.l(s),K=C(s),z(Z.$$.fragment,s),this.h()},h(){g(r,"name","twitter:card"),g(r,"content","summary_large_image"),g(e,"name","twitter:site"),g(e,"content","@evidence_dev"),g(h,"class","markdown"),g(v,"class","markdown"),g(A,"class","markdown"),g(A,"id","statewide"),g(N,"class","markdown")},m(s,d){$&&$.m(s,d),c(s,t,d),ae.m(document.head,null),re(document.head,r),re(document.head,e),X&&X.m(document.head,null),re(document.head,i),c(s,l,d),R&&R.m(s,d),c(s,a,d),j(n,s,d),c(s,_,d),c(s,h,d),c(s,o,d),c(s,v,d),c(s,H,d),c(s,A,d),c(s,p,d),F&&F.m(s,d),c(s,f,d),j(b,s,d),c(s,V,d),j(I,s,d),c(s,Q,d),j(U,s,d),c(s,Y,d),c(s,N,d),c(s,W,d),M&&M.m(s,d),c(s,K,d),j(Z,s,d),te=!0},p(s,d){typeof w<"u"&&w.title&&w.hide_title!==!0&&$.p(s,d),ae.p(s,d),typeof w=="object"&&X.p(s,d),s[0]?R?(R.p(s,d),d[0]&1&&S(R,1)):(R=$e(s),R.c(),S(R,1),R.m(a.parentNode,a)):R&&(fe(),D(R,1,1,()=>{R=null}),me());const _e={};d[0]&1|d[1]&1&&(_e.$$scope={dirty:d,ctx:s}),n.$set(_e),s[1]?F?(F.p(s,d),d[0]&2&&S(F,1)):(F=qe(s),F.c(),S(F,1),F.m(f.parentNode,f)):F&&(fe(),D(F,1,1,()=>{F=null}),me());const ve={};d[0]&2&&(ve.data=s[1]),b.$set(ve);const he={};d[0]&2&&(he.data=s[1]),I.$set(he);const be={};d[0]&2&&(be.data=s[1]),U.$set(be),s[2]?M?(M.p(s,d),d[0]&4&&S(M,1)):(M=Se(s),M.c(),S(M,1),M.m(K.parentNode,K)):M&&(fe(),D(M,1,1,()=>{M=null}),me());const ue={};d[0]&4&&(ue.data=s[2]),d[1]&1&&(ue.$$scope={dirty:d,ctx:s}),Z.$set(ue)},i(s){te||(S(R),S(n.$$.fragment,s),S(F),S(b.$$.fragment,s),S(I.$$.fragment,s),S(U.$$.fragment,s),S(M),S(Z.$$.fragment,s),te=!0)},o(s){D(R),D(n.$$.fragment,s),D(F),D(b.$$.fragment,s),D(I.$$.fragment,s),D(U.$$.fragment,s),D(M),D(Z.$$.fragment,s),te=!1},d(s){s&&(u(t),u(l),u(a),u(_),u(h),u(o),u(v),u(H),u(A),u(p),u(f),u(V),u(Q),u(Y),u(N),u(W),u(K)),$&&$.d(s),ae.d(s),u(r),u(e),X&&X.d(s),u(i),R&&R.d(s),B(n,s),F&&F.d(s),B(b,s),B(I,s),B(U,s),M&&M.d(s),B(Z,s)}}}const w={title:"Victorian state election 2026"};function st(m,t,r){let e,i;ye(m,Ge,$=>r(18,e=$)),ye(m,ke,$=>r(24,i=$));let{data:l}=t,{data:a={},customFormattingSettings:n,__db:_,inputs:h}=l;Ae(ke,i="6666cd76f96956469e7be39d750cc7d9",i);let y=Pe(je(h));De(y.subscribe($=>h=$)),Ie(Be,{getCustomFormats:()=>n.customFormats||[]});const o=($,oe)=>Oe(_.query,$,{query_name:oe});Ue(o),e.params,He(()=>!0);let v={initialData:void 0,initialError:void 0},k=se`select * from vec.freshness`,H="select * from vec.freshness";a.freshness_data&&(a.freshness_data instanceof Error?v.initialError=a.freshness_data:v.initialData=a.freshness_data,a.freshness_columns&&(v.knownColumns=a.freshness_columns));let A,G=!1;const p=ce.createReactive({callback:$=>{r(0,A=$)},execFn:o},{id:"freshness",...v});p(H,{noResolve:k,...v}),globalThis[Symbol.for("freshness")]={get value(){return A}};let f={initialData:void 0,initialError:void 0},b=se`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`,V=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`;a.summary_data&&(a.summary_data instanceof Error?f.initialError=a.summary_data:f.initialData=a.summary_data,a.summary_columns&&(f.knownColumns=a.summary_columns));let I,Q=!1;const U=ce.createReactive({callback:$=>{r(1,I=$)},execFn:o},{id:"summary",...f});U(V,{noResolve:b,...f}),globalThis[Symbol.for("summary")]={get value(){return I}};let Y={initialData:void 0,initialError:void 0},N=se`with ranked as (
    select *, rank() over (partition by district order by votes desc) as place
    from vec.district_results
),
totals as (
    select
        party,
        count(*) as candidates,
        sum(votes) as votes,
        sum(votes) / sum(sum(votes)) over () as share,
        count(*) filter (where place = 1 and votes > 0) as leads,
        min(colour) as colour,
        min(ink) as ink
    from ranked
    group by party
)
select
    *,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(share / 0.6, 1)) || '%, transparent)'
        || case when share >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from totals
order by votes desc`,J=`with ranked as (
    select *, rank() over (partition by district order by votes desc) as place
    from vec.district_results
),
totals as (
    select
        party,
        count(*) as candidates,
        sum(votes) as votes,
        sum(votes) / sum(sum(votes)) over () as share,
        count(*) filter (where place = 1 and votes > 0) as leads,
        min(colour) as colour,
        min(ink) as ink
    from ranked
    group by party
)
select
    *,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(share / 0.6, 1)) || '%, transparent)'
        || case when share >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from totals
order by votes desc`;a.parties_data&&(a.parties_data instanceof Error?Y.initialError=a.parties_data:Y.initialData=a.parties_data,a.parties_columns&&(Y.knownColumns=a.parties_columns));let W,K=!1;const Z=ce.createReactive({callback:$=>{r(2,W=$)},execFn:o},{id:"parties",...Y});Z(J,{noResolve:N,...Y}),globalThis[Symbol.for("parties")]={get value(){return W}};const te=$=>$?new Date($).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return m.$$set=$=>{"data"in $&&r(4,l=$.data)},m.$$.update=()=>{m.$$.dirty[0]&16&&r(5,{data:a={},customFormattingSettings:n,__db:_}=l,a),m.$$.dirty[0]&32&&Qe.set(Object.keys(a).length>0),m.$$.dirty[0]&262144&&e.params,m.$$.dirty[0]&960&&(k||!G?k||(p(H,{noResolve:k,...v}),r(9,G=!0)):p(H,{noResolve:k})),m.$$.dirty[0]&15360&&(b||!Q?b||(U(V,{noResolve:b,...f}),r(13,Q=!0)):U(V,{noResolve:b})),m.$$.dirty[0]&245760&&(N||!K?N||(Z(J,{noResolve:N,...Y}),r(17,K=!0)):Z(J,{noResolve:N}))},r(7,k=se`select * from vec.freshness`),r(8,H="select * from vec.freshness"),r(11,b=se`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),r(12,V=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),r(15,N=se`with ranked as (
    select *, rank() over (partition by district order by votes desc) as place
    from vec.district_results
),
totals as (
    select
        party,
        count(*) as candidates,
        sum(votes) as votes,
        sum(votes) / sum(sum(votes)) over () as share,
        count(*) filter (where place = 1 and votes > 0) as leads,
        min(colour) as colour,
        min(ink) as ink
    from ranked
    group by party
)
select
    *,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(share / 0.6, 1)) || '%, transparent)'
        || case when share >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from totals
order by votes desc`),r(16,J=`with ranked as (
    select *, rank() over (partition by district order by votes desc) as place
    from vec.district_results
),
totals as (
    select
        party,
        count(*) as candidates,
        sum(votes) as votes,
        sum(votes) / sum(sum(votes)) over () as share,
        count(*) filter (where place = 1 and votes > 0) as leads,
        min(colour) as colour,
        min(ink) as ink
    from ranked
    group by party
)
select
    *,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(share / 0.6, 1)) || '%, transparent)'
        || case when share >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from totals
order by votes desc`),[A,I,W,te,l,a,v,k,H,G,f,b,V,Q,Y,N,J,K,e]}class ct extends Ve{constructor(t){super(),Ne(this,t,st,tt,Fe,{data:4},null,[-1,-1])}}export{ct as component};
