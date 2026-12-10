import{s as Se,d as o,i as c,a as re,b as $,c as C,h as Fe,e as H,f as ne,g as le,j as E,k as L,l as ye,m as Me,o as Ae,n as De,p as Ie,q as x,r as q,t as R,u as ee,v as Re}from"../chunks/scheduler.BWtsWM2N.js";import{S as He,i as Le,d as U,t as D,a as T,c as me,m as Q,b as B,e as j,g as ce}from"../chunks/index.CNoBcPJm.js";import{D as Ve,e as Ne,s as Pe,Q as fe,p as Ue,b as ie,a as we,r as ke,C as Qe}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BZM5yIkc.js";import{w as Be}from"../chunks/entry.A4mufpR3.js";import{A as je,Q as pe}from"../chunks/QueryViewer.DLzsR8kl.js";import{h as se,p as ze}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Oe}from"../chunks/stores.B3R6wMJc.js";import{B as de}from"../chunks/BigValue.UslTZH1r.js";function Ge(u){let t,a=w.title+"",e;return{c(){t=L("h1"),e=R(a),this.h()},l(i){t=H(i,"H1",{class:!0});var l=Re(t);e=q(l,a),l.forEach(o),this.h()},h(){$(t,"class","title")},m(i,l){c(i,t,l),re(t,e)},p:ee,d(i){i&&o(t)}}}function Ye(u){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ee,p:ee,d:ee}}function Ze(u){let t,a,e,i,l;return document.title=t=w.title,{c(){a=E(),e=L("meta"),i=E(),l=L("meta"),this.h()},l(r){a=C(r),e=H(r,"META",{property:!0,content:!0}),i=C(r),l=H(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n;$(e,"property","og:title"),$(e,"content",((r=w.og)==null?void 0:r.title)??w.title),$(l,"name","twitter:title"),$(l,"content",((n=w.og)==null?void 0:n.title)??w.title)},m(r,n){c(r,a,n),c(r,e,n),c(r,i,n),c(r,l,n)},p(r,n){n&0&&t!==(t=w.title)&&(document.title=t)},d(r){r&&(o(a),o(e),o(i),o(l))}}}function Ke(u){var l,r;let t,a,e=(w.description||((l=w.og)==null?void 0:l.description))&&Xe(),i=((r=w.og)==null?void 0:r.image)&&Je();return{c(){e&&e.c(),t=E(),i&&i.c(),a=ne()},l(n){e&&e.l(n),t=C(n),i&&i.l(n),a=ne()},m(n,_){e&&e.m(n,_),c(n,t,_),i&&i.m(n,_),c(n,a,_)},p(n,_){var d,b;(w.description||(d=w.og)!=null&&d.description)&&e.p(n,_),(b=w.og)!=null&&b.image&&i.p(n,_)},d(n){n&&(o(t),o(a)),e&&e.d(n),i&&i.d(n)}}}function Xe(u){let t,a,e,i,l;return{c(){t=L("meta"),a=E(),e=L("meta"),i=E(),l=L("meta"),this.h()},l(r){t=H(r,"META",{name:!0,content:!0}),a=C(r),e=H(r,"META",{property:!0,content:!0}),i=C(r),l=H(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n,_;$(t,"name","description"),$(t,"content",w.description??((r=w.og)==null?void 0:r.description)),$(e,"property","og:description"),$(e,"content",((n=w.og)==null?void 0:n.description)??w.description),$(l,"name","twitter:description"),$(l,"content",((_=w.og)==null?void 0:_.description)??w.description)},m(r,n){c(r,t,n),c(r,a,n),c(r,e,n),c(r,i,n),c(r,l,n)},p:ee,d(r){r&&(o(t),o(a),o(e),o(i),o(l))}}}function Je(u){let t,a,e;return{c(){t=L("meta"),a=E(),e=L("meta"),this.h()},l(i){t=H(i,"META",{property:!0,content:!0}),a=C(i),e=H(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;$(t,"property","og:image"),$(t,"content",we((i=w.og)==null?void 0:i.image)),$(e,"name","twitter:image"),$(e,"content",we((l=w.og)==null?void 0:l.image))},m(i,l){c(i,t,l),c(i,a,l),c(i,e,l)},p:ee,d(i){i&&(o(t),o(a),o(e))}}}function ge(u){let t,a;return t=new pe({props:{queryID:"freshness",queryResult:u[0]}}),{c(){j(t.$$.fragment)},l(e){B(t.$$.fragment,e)},m(e,i){Q(t,e,i),a=!0},p(e,i){const l={};i[0]&1&&(l.queryResult=e[0]),t.$set(l)},i(e){a||(T(t.$$.fragment,e),a=!0)},o(e){D(t.$$.fragment,e),a=!1},d(e){U(t,e)}}}function $e(u){var g,A,z,Y;let t,a,e=u[3]((g=u[0][0])==null?void 0:g.results_updated)+"",i,l,r=((A=u[0][0])==null?void 0:A.districts)+"",n,_,d=u[3]((z=u[0][0])==null?void 0:z.oldest_district_update)+"",b,f,h,m=((Y=u[0][0])==null?void 0:Y.tcp_districts)&&Ce(u);return{c(){t=L("b"),a=R("VEC results as at "),i=R(e),l=R(", the latest update across "),n=R(r),_=R(" districts' first preferences (oldest "),b=R(d),f=R(")"),m&&m.c(),h=R(".")},l(v){t=H(v,"B",{});var y=Re(t);a=q(y,"VEC results as at "),i=q(y,e),y.forEach(o),l=q(v,", the latest update across "),n=q(v,r),_=q(v," districts' first preferences (oldest "),b=q(v,d),f=q(v,")"),m&&m.l(v),h=q(v,".")},m(v,y){c(v,t,y),re(t,a),re(t,i),c(v,l,y),c(v,n,y),c(v,_,y),c(v,b,y),c(v,f,y),m&&m.m(v,y),c(v,h,y)},p(v,y){var P,V,Z,N;y[0]&1&&e!==(e=v[3]((P=v[0][0])==null?void 0:P.results_updated)+"")&&x(i,e),y[0]&1&&r!==(r=((V=v[0][0])==null?void 0:V.districts)+"")&&x(n,r),y[0]&1&&d!==(d=v[3]((Z=v[0][0])==null?void 0:Z.oldest_district_update)+"")&&x(b,d),(N=v[0][0])!=null&&N.tcp_districts?m?m.p(v,y):(m=Ce(v),m.c(),m.m(h.parentNode,h)):m&&(m.d(1),m=null)},d(v){v&&(o(t),o(l),o(n),o(_),o(b),o(f),o(h)),m&&m.d(v)}}}function Ce(u){let t,a=u[0][0].tcp_districts+"",e,i,l=u[3](u[0][0].oldest_tcp_update)+"",r,n;return{c(){t=R(", and "),e=R(a),i=R(" districts' 2CP counts (oldest "),r=R(l),n=R(")")},l(_){t=q(_,", and "),e=q(_,a),i=q(_," districts' 2CP counts (oldest "),r=q(_,l),n=q(_,")")},m(_,d){c(_,t,d),c(_,e,d),c(_,i,d),c(_,r,d),c(_,n,d)},p(_,d){d[0]&1&&a!==(a=_[0][0].tcp_districts+"")&&x(e,a),d[0]&1&&l!==(l=_[3](_[0][0].oldest_tcp_update)+"")&&x(r,l)},d(_){_&&(o(t),o(e),o(i),o(r),o(n))}}}function Ee(u){let t,a=u[0][0].declared+"",e,i;return{c(){t=R("Declared: "),e=R(a),i=R(" districts, whose pages show no update time.")},l(l){t=q(l,"Declared: "),e=q(l,a),i=q(l," districts, whose pages show no update time.")},m(l,r){c(l,t,r),c(l,e,r),c(l,i,r)},p(l,r){r[0]&1&&a!==(a=l[0][0].declared+"")&&x(e,a)},d(l){l&&(o(t),o(e),o(i))}}}function We(u){var f,h;let t,a,e=u[3]((f=u[0][0])==null?void 0:f.checked)+"",i,l,r,n="CC BY 4.0",_,d=(!u[0][0]||u[0][0].results_updated)&&$e(u),b=((h=u[0][0])==null?void 0:h.declared)&&Ee(u);return{c(){d&&d.c(),t=E(),b&&b.c(),a=R(" Last checked "),i=R(e),l=R("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),r=L("a"),r.textContent=n,_=R("."),this.h()},l(m){d&&d.l(m),t=C(m),b&&b.l(m),a=q(m," Last checked "),i=q(m,e),l=q(m,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),r=H(m,"A",{href:!0,"data-svelte-h":!0}),le(r)!=="svelte-1p77iu5"&&(r.textContent=n),_=q(m,"."),this.h()},h(){$(r,"href","https://www.vec.vic.gov.au/Legal")},m(m,g){d&&d.m(m,g),c(m,t,g),b&&b.m(m,g),c(m,a,g),c(m,i,g),c(m,l,g),c(m,r,g),c(m,_,g)},p(m,g){var A,z;!m[0][0]||m[0][0].results_updated?d?d.p(m,g):(d=$e(m),d.c(),d.m(t.parentNode,t)):d&&(d.d(1),d=null),(A=m[0][0])!=null&&A.declared?b?b.p(m,g):(b=Ee(m),b.c(),b.m(a.parentNode,a)):b&&(b.d(1),b=null),g[0]&1&&e!==(e=m[3]((z=m[0][0])==null?void 0:z.checked)+"")&&x(i,e)},d(m){m&&(o(t),o(a),o(i),o(l),o(r),o(_)),d&&d.d(m),b&&b.d(m)}}}function Te(u){let t,a;return t=new pe({props:{queryID:"summary",queryResult:u[1]}}),{c(){j(t.$$.fragment)},l(e){B(t.$$.fragment,e)},m(e,i){Q(t,e,i),a=!0},p(e,i){const l={};i[0]&2&&(l.queryResult=e[1]),t.$set(l)},i(e){a||(T(t.$$.fragment,e),a=!0)},o(e){D(t.$$.fragment,e),a=!1},d(e){U(t,e)}}}function qe(u){let t,a;return t=new pe({props:{queryID:"parties",queryResult:u[2]}}),{c(){j(t.$$.fragment)},l(e){B(t.$$.fragment,e)},m(e,i){Q(t,e,i),a=!0},p(e,i){const l={};i[0]&4&&(l.queryResult=e[2]),t.$set(l)},i(e){a||(T(t.$$.fragment,e),a=!0)},o(e){D(t.$$.fragment,e),a=!1},d(e){U(t,e)}}}function xe(u){let t,a,e,i,l,r,n,_,d,b;return t=new ie({props:{id:"party"}}),e=new ie({props:{id:"candidates",title:"Candidates"}}),l=new ie({props:{id:"votes",fmt:"num0"}}),n=new ie({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),d=new ie({props:{id:"leads",title:"Leads"}}),{c(){j(t.$$.fragment),a=E(),j(e.$$.fragment),i=E(),j(l.$$.fragment),r=E(),j(n.$$.fragment),_=E(),j(d.$$.fragment)},l(f){B(t.$$.fragment,f),a=C(f),B(e.$$.fragment,f),i=C(f),B(l.$$.fragment,f),r=C(f),B(n.$$.fragment,f),_=C(f),B(d.$$.fragment,f)},m(f,h){Q(t,f,h),c(f,a,h),Q(e,f,h),c(f,i,h),Q(l,f,h),c(f,r,h),Q(n,f,h),c(f,_,h),Q(d,f,h),b=!0},p:ee,i(f){b||(T(t.$$.fragment,f),T(e.$$.fragment,f),T(l.$$.fragment,f),T(n.$$.fragment,f),T(d.$$.fragment,f),b=!0)},o(f){D(t.$$.fragment,f),D(e.$$.fragment,f),D(l.$$.fragment,f),D(n.$$.fragment,f),D(d.$$.fragment,f),b=!1},d(f){f&&(o(a),o(i),o(r),o(_)),U(t,f),U(e,f),U(l,f),U(n,f),U(d,f)}}}function et(u){let t,a,e,i,l,r,n,_,d,b="Legislative Assembly first preferences and two-candidate-preferred (2CP) counts from the Victorian Electoral Commission's results by voting centre, with first preference swings since 2022.",f,h,m='<li class="markdown"><a href="/vic-election-2026/districts/" class="markdown">Districts</a>: one page per district with its two-candidate-preferred and first preference results, map, competition, swing and voting centres.</li> <li class="markdown">Statewide:<ul class="markdown"><li class="markdown"><a href="/vic-election-2026/statewide/competition/" class="markdown">Competition</a>: every candidate&#39;s share by district or election-day voting centre, alphabetically or by a party&#39;s best first.</li> <li class="markdown"><a href="/vic-election-2026/statewide/first-preferences/" class="markdown">First preferences</a>: each candidate&#39;s votes, share and swing from 2022 by district or by voting centre and vote type, or each one&#39;s leading candidate or biggest gain or loss.</li> <li class="markdown"><a href="/vic-election-2026/statewide/map/" class="markdown">Maps</a>: election-day voting centre catchments or whole districts, shaded by leading party, a party&#39;s share or swing, or the biggest gain or loss; or districts by their two-candidate-preferred leader.</li> <li class="markdown"><a href="/vic-election-2026/statewide/swing/" class="markdown">Swings</a>: each candidate&#39;s swing by voting centre or district, against their party&#39;s 2022 share or another party&#39;s 2026 share.</li> <li class="markdown"><a href="/vic-election-2026/statewide/two-candidate-preferred/" class="markdown">Two-candidate preferred</a>: each district&#39;s 2CP leader and margin, and districts ahead by party beside its first preference share.</li></ul></li>',g,A,z='<a href="#statewide">Statewide</a>',Y,v,y,P,V,Z,N,O,I,J=`First preferences by party across every district. "Leads" counts districts where the party's candidate is ahead on first preferences, which isn't the same as winning the seat once preferences are distributed.`,W,K,G,te,k=typeof w<"u"&&w.title&&w.hide_title!==!0&&Ge();function oe(s,p){return typeof w<"u"&&w.title?Ze:Ye}let ae=oe()(u),X=typeof w=="object"&&Ke(),S=u[0]&&ge(u);n=new je({props:{status:"info",$$slots:{default:[We]},$$scope:{ctx:u}}});let F=u[1]&&Te(u);y=new de({props:{data:u[1],value:"formal",title:"Formal votes counted",fmt:"num0"}}),V=new de({props:{data:u[1],value:"informal_rate",title:"Informal",fmt:"pct1"}}),N=new de({props:{data:u[1],value:"reporting",title:"Voting centres reporting",fmt:"pct1"}});let M=u[2]&&qe(u);return G=new Ve({props:{data:u[2],rows:"50",$$slots:{default:[xe]},$$scope:{ctx:u}}}),{c(){k&&k.c(),t=E(),ae.c(),a=L("meta"),e=L("meta"),X&&X.c(),i=ne(),l=E(),S&&S.c(),r=E(),j(n.$$.fragment),_=E(),d=L("p"),d.textContent=b,f=E(),h=L("ul"),h.innerHTML=m,g=E(),A=L("h2"),A.innerHTML=z,Y=E(),F&&F.c(),v=E(),j(y.$$.fragment),P=E(),j(V.$$.fragment),Z=E(),j(N.$$.fragment),O=E(),I=L("p"),I.textContent=J,W=E(),M&&M.c(),K=E(),j(G.$$.fragment),this.h()},l(s){k&&k.l(s),t=C(s);const p=Fe("svelte-2igo1p",document.head);ae.l(p),a=H(p,"META",{name:!0,content:!0}),e=H(p,"META",{name:!0,content:!0}),X&&X.l(p),i=ne(),p.forEach(o),l=C(s),S&&S.l(s),r=C(s),B(n.$$.fragment,s),_=C(s),d=H(s,"P",{class:!0,"data-svelte-h":!0}),le(d)!=="svelte-1lp3irv"&&(d.textContent=b),f=C(s),h=H(s,"UL",{class:!0,"data-svelte-h":!0}),le(h)!=="svelte-q54m0q"&&(h.innerHTML=m),g=C(s),A=H(s,"H2",{class:!0,id:!0,"data-svelte-h":!0}),le(A)!=="svelte-ra0toq"&&(A.innerHTML=z),Y=C(s),F&&F.l(s),v=C(s),B(y.$$.fragment,s),P=C(s),B(V.$$.fragment,s),Z=C(s),B(N.$$.fragment,s),O=C(s),I=H(s,"P",{class:!0,"data-svelte-h":!0}),le(I)!=="svelte-8k6mo5"&&(I.textContent=J),W=C(s),M&&M.l(s),K=C(s),B(G.$$.fragment,s),this.h()},h(){$(a,"name","twitter:card"),$(a,"content","summary_large_image"),$(e,"name","twitter:site"),$(e,"content","@evidence_dev"),$(d,"class","markdown"),$(h,"class","markdown"),$(A,"class","markdown"),$(A,"id","statewide"),$(I,"class","markdown")},m(s,p){k&&k.m(s,p),c(s,t,p),ae.m(document.head,null),re(document.head,a),re(document.head,e),X&&X.m(document.head,null),re(document.head,i),c(s,l,p),S&&S.m(s,p),c(s,r,p),Q(n,s,p),c(s,_,p),c(s,d,p),c(s,f,p),c(s,h,p),c(s,g,p),c(s,A,p),c(s,Y,p),F&&F.m(s,p),c(s,v,p),Q(y,s,p),c(s,P,p),Q(V,s,p),c(s,Z,p),Q(N,s,p),c(s,O,p),c(s,I,p),c(s,W,p),M&&M.m(s,p),c(s,K,p),Q(G,s,p),te=!0},p(s,p){typeof w<"u"&&w.title&&w.hide_title!==!0&&k.p(s,p),ae.p(s,p),typeof w=="object"&&X.p(s,p),s[0]?S?(S.p(s,p),p[0]&1&&T(S,1)):(S=ge(s),S.c(),T(S,1),S.m(r.parentNode,r)):S&&(ce(),D(S,1,1,()=>{S=null}),me());const _e={};p[0]&1|p[1]&1&&(_e.$$scope={dirty:p,ctx:s}),n.$set(_e),s[1]?F?(F.p(s,p),p[0]&2&&T(F,1)):(F=Te(s),F.c(),T(F,1),F.m(v.parentNode,v)):F&&(ce(),D(F,1,1,()=>{F=null}),me());const ve={};p[0]&2&&(ve.data=s[1]),y.$set(ve);const he={};p[0]&2&&(he.data=s[1]),V.$set(he);const be={};p[0]&2&&(be.data=s[1]),N.$set(be),s[2]?M?(M.p(s,p),p[0]&4&&T(M,1)):(M=qe(s),M.c(),T(M,1),M.m(K.parentNode,K)):M&&(ce(),D(M,1,1,()=>{M=null}),me());const ue={};p[0]&4&&(ue.data=s[2]),p[1]&1&&(ue.$$scope={dirty:p,ctx:s}),G.$set(ue)},i(s){te||(T(S),T(n.$$.fragment,s),T(F),T(y.$$.fragment,s),T(V.$$.fragment,s),T(N.$$.fragment,s),T(M),T(G.$$.fragment,s),te=!0)},o(s){D(S),D(n.$$.fragment,s),D(F),D(y.$$.fragment,s),D(V.$$.fragment,s),D(N.$$.fragment,s),D(M),D(G.$$.fragment,s),te=!1},d(s){s&&(o(t),o(l),o(r),o(_),o(d),o(f),o(h),o(g),o(A),o(Y),o(v),o(P),o(Z),o(O),o(I),o(W),o(K)),k&&k.d(s),ae.d(s),o(a),o(e),X&&X.d(s),o(i),S&&S.d(s),U(n,s),F&&F.d(s),U(y,s),U(V,s),U(N,s),M&&M.d(s),U(G,s)}}}const w={title:"Victorian state election 2026"};function tt(u,t,a){let e,i;ye(u,Oe,k=>a(18,e=k)),ye(u,ke,k=>a(24,i=k));let{data:l}=t,{data:r={},customFormattingSettings:n,__db:_,inputs:d}=l;Me(ke,i="6666cd76f96956469e7be39d750cc7d9",i);let b=Ne(Be(d));Ae(b.subscribe(k=>d=k)),De(Qe,{getCustomFormats:()=>n.customFormats||[]});const f=(k,oe)=>ze(_.query,k,{query_name:oe});Pe(f),e.params,Ie(()=>!0);let h={initialData:void 0,initialError:void 0},m=se`select * from vec.freshness`,g="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?h.initialError=r.freshness_data:h.initialData=r.freshness_data,r.freshness_columns&&(h.knownColumns=r.freshness_columns));let A,z=!1;const Y=fe.createReactive({callback:k=>{a(0,A=k)},execFn:f},{id:"freshness",...h});Y(g,{noResolve:m,...h}),globalThis[Symbol.for("freshness")]={get value(){return A}};let v={initialData:void 0,initialError:void 0},y=se`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`,P=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`;r.summary_data&&(r.summary_data instanceof Error?v.initialError=r.summary_data:v.initialData=r.summary_data,r.summary_columns&&(v.knownColumns=r.summary_columns));let V,Z=!1;const N=fe.createReactive({callback:k=>{a(1,V=k)},execFn:f},{id:"summary",...v});N(P,{noResolve:y,...v}),globalThis[Symbol.for("summary")]={get value(){return V}};let O={initialData:void 0,initialError:void 0},I=se`with ranked as (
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
order by votes desc`;r.parties_data&&(r.parties_data instanceof Error?O.initialError=r.parties_data:O.initialData=r.parties_data,r.parties_columns&&(O.knownColumns=r.parties_columns));let W,K=!1;const G=fe.createReactive({callback:k=>{a(2,W=k)},execFn:f},{id:"parties",...O});G(J,{noResolve:I,...O}),globalThis[Symbol.for("parties")]={get value(){return W}};const te=k=>k?new Date(k).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return u.$$set=k=>{"data"in k&&a(4,l=k.data)},u.$$.update=()=>{u.$$.dirty[0]&16&&a(5,{data:r={},customFormattingSettings:n,__db:_}=l,r),u.$$.dirty[0]&32&&Ue.set(Object.keys(r).length>0),u.$$.dirty[0]&262144&&e.params,u.$$.dirty[0]&960&&(m||!z?m||(Y(g,{noResolve:m,...h}),a(9,z=!0)):Y(g,{noResolve:m})),u.$$.dirty[0]&15360&&(y||!Z?y||(N(P,{noResolve:y,...v}),a(13,Z=!0)):N(P,{noResolve:y})),u.$$.dirty[0]&245760&&(I||!K?I||(G(J,{noResolve:I,...O}),a(17,K=!0)):G(J,{noResolve:I}))},a(7,m=se`select * from vec.freshness`),a(8,g="select * from vec.freshness"),a(11,y=se`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),a(12,P=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),a(15,I=se`with ranked as (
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
order by votes desc`),a(16,J=`with ranked as (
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
order by votes desc`),[A,V,W,te,l,r,h,m,g,z,v,y,P,Z,O,I,J,K,e]}class ct extends He{constructor(t){super(),Le(this,t,tt,et,Se,{data:4},null,[-1,-1])}}export{ct as component};
