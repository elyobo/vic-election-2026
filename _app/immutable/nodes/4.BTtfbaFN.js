import{s as qe,d as o,i as d,a as re,b as w,c as $,h as Re,e as L,f as ne,g as le,j as k,k as V,l as ye,m as Se,o as Fe,n as Me,p as Ae,q as se,r as Te,t as A,u as D,v as ee}from"../chunks/scheduler.TmVIr6Aq.js";import{S as De,i as Ie,d as O,t as S,a as C,c as me,m as G,b as Y,e as Z,g as ce}from"../chunks/index.0-1nZap1.js";import{D as He,e as Le,s as Ve,Q as fe,p as Ne,b as ie,a as ge,r as we,C as Pe}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BZ9iHMwm.js";import{w as Ue}from"../chunks/entry.CoZ8awTu.js";import{A as Qe,Q as pe}from"../chunks/QueryViewer.Dp083PXe.js";import{h as te,p as Be}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as je}from"../chunks/stores.SR7ozdAp.js";import{B as de}from"../chunks/BigValue.B6_o5acf.js";function ze(c){let s,a=g.title+"",e;return{c(){s=V("h1"),e=D(a),this.h()},l(i){s=L(i,"H1",{class:!0});var l=Te(s);e=A(l,a),l.forEach(o),this.h()},h(){w(s,"class","title")},m(i,l){d(i,s,l),re(s,e)},p:ee,d(i){i&&o(s)}}}function Oe(c){return{c(){this.h()},l(s){this.h()},h(){document.title="Evidence"},m:ee,p:ee,d:ee}}function Ge(c){let s,a,e,i,l;return document.title=s=g.title,{c(){a=k(),e=V("meta"),i=k(),l=V("meta"),this.h()},l(r){a=$(r),e=L(r,"META",{property:!0,content:!0}),i=$(r),l=L(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n;w(e,"property","og:title"),w(e,"content",((r=g.og)==null?void 0:r.title)??g.title),w(l,"name","twitter:title"),w(l,"content",((n=g.og)==null?void 0:n.title)??g.title)},m(r,n){d(r,a,n),d(r,e,n),d(r,i,n),d(r,l,n)},p(r,n){n&0&&s!==(s=g.title)&&(document.title=s)},d(r){r&&(o(a),o(e),o(i),o(l))}}}function Ye(c){var l,r;let s,a,e=(g.description||((l=g.og)==null?void 0:l.description))&&Ze(),i=((r=g.og)==null?void 0:r.image)&&Ke();return{c(){e&&e.c(),s=k(),i&&i.c(),a=ne()},l(n){e&&e.l(n),s=$(n),i&&i.l(n),a=ne()},m(n,p){e&&e.m(n,p),d(n,s,p),i&&i.m(n,p),d(n,a,p)},p(n,p){var _,F;(g.description||(_=g.og)!=null&&_.description)&&e.p(n,p),(F=g.og)!=null&&F.image&&i.p(n,p)},d(n){n&&(o(s),o(a)),e&&e.d(n),i&&i.d(n)}}}function Ze(c){let s,a,e,i,l;return{c(){s=V("meta"),a=k(),e=V("meta"),i=k(),l=V("meta"),this.h()},l(r){s=L(r,"META",{name:!0,content:!0}),a=$(r),e=L(r,"META",{property:!0,content:!0}),i=$(r),l=L(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n,p;w(s,"name","description"),w(s,"content",g.description??((r=g.og)==null?void 0:r.description)),w(e,"property","og:description"),w(e,"content",((n=g.og)==null?void 0:n.description)??g.description),w(l,"name","twitter:description"),w(l,"content",((p=g.og)==null?void 0:p.description)??g.description)},m(r,n){d(r,s,n),d(r,a,n),d(r,e,n),d(r,i,n),d(r,l,n)},p:ee,d(r){r&&(o(s),o(a),o(e),o(i),o(l))}}}function Ke(c){let s,a,e;return{c(){s=V("meta"),a=k(),e=V("meta"),this.h()},l(i){s=L(i,"META",{property:!0,content:!0}),a=$(i),e=L(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;w(s,"property","og:image"),w(s,"content",ge((i=g.og)==null?void 0:i.image)),w(e,"name","twitter:image"),w(e,"content",ge((l=g.og)==null?void 0:l.image))},m(i,l){d(i,s,l),d(i,a,l),d(i,e,l)},p:ee,d(i){i&&(o(s),o(a),o(e))}}}function $e(c){let s,a;return s=new pe({props:{queryID:"freshness",queryResult:c[0]}}),{c(){Z(s.$$.fragment)},l(e){Y(s.$$.fragment,e)},m(e,i){G(s,e,i),a=!0},p(e,i){const l={};i[0]&1&&(l.queryResult=e[0]),s.$set(l)},i(e){a||(C(s.$$.fragment,e),a=!0)},o(e){S(s.$$.fragment,e),a=!1},d(e){O(s,e)}}}function ke(c){let s,a=c[0][0].tcp_districts+"",e,i,l=c[3](c[0][0].oldest_tcp_update)+"",r,n;return{c(){s=D(", and "),e=D(a),i=D(" districts' 2CP counts (oldest "),r=D(l),n=D(")")},l(p){s=A(p,", and "),e=A(p,a),i=A(p," districts' 2CP counts (oldest "),r=A(p,l),n=A(p,")")},m(p,_){d(p,s,_),d(p,e,_),d(p,i,_),d(p,r,_),d(p,n,_)},p(p,_){_[0]&1&&a!==(a=p[0][0].tcp_districts+"")&&se(e,a),_[0]&1&&l!==(l=p[3](p[0][0].oldest_tcp_update)+"")&&se(r,l)},d(p){p&&(o(s),o(e),o(i),o(r),o(n))}}}function Xe(c){var j,P,X,U,Q;let s,a,e=c[3]((j=c[0][0])==null?void 0:j.results_updated)+"",i,l,r=((P=c[0][0])==null?void 0:P.districts)+"",n,p,_=c[3]((X=c[0][0])==null?void 0:X.oldest_district_update)+"",F,m,h,I=c[3]((U=c[0][0])==null?void 0:U.checked)+"",H,M,N,K="CC BY 4.0",R,v=((Q=c[0][0])==null?void 0:Q.tcp_districts)&&ke(c);return{c(){s=V("b"),a=D("VEC results as at "),i=D(e),l=D(", the latest update across "),n=D(r),p=D(" districts' first preferences (oldest "),F=D(_),m=D(")"),v&&v.c(),h=D(". Last checked "),H=D(I),M=D("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),N=V("a"),N.textContent=K,R=D("."),this.h()},l(u){s=L(u,"B",{});var y=Te(s);a=A(y,"VEC results as at "),i=A(y,e),y.forEach(o),l=A(u,", the latest update across "),n=A(u,r),p=A(u," districts' first preferences (oldest "),F=A(u,_),m=A(u,")"),v&&v.l(u),h=A(u,". Last checked "),H=A(u,I),M=A(u,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),N=L(u,"A",{href:!0,"data-svelte-h":!0}),le(N)!=="svelte-1p77iu5"&&(N.textContent=K),R=A(u,"."),this.h()},h(){w(N,"href","https://www.vec.vic.gov.au/Legal")},m(u,y){d(u,s,y),re(s,a),re(s,i),d(u,l,y),d(u,n,y),d(u,p,y),d(u,F,y),d(u,m,y),v&&v.m(u,y),d(u,h,y),d(u,H,y),d(u,M,y),d(u,N,y),d(u,R,y)},p(u,y){var J,z,B,W,b;y[0]&1&&e!==(e=u[3]((J=u[0][0])==null?void 0:J.results_updated)+"")&&se(i,e),y[0]&1&&r!==(r=((z=u[0][0])==null?void 0:z.districts)+"")&&se(n,r),y[0]&1&&_!==(_=u[3]((B=u[0][0])==null?void 0:B.oldest_district_update)+"")&&se(F,_),(W=u[0][0])!=null&&W.tcp_districts?v?v.p(u,y):(v=ke(u),v.c(),v.m(h.parentNode,h)):v&&(v.d(1),v=null),y[0]&1&&I!==(I=u[3]((b=u[0][0])==null?void 0:b.checked)+"")&&se(H,I)},d(u){u&&(o(s),o(l),o(n),o(p),o(F),o(m),o(h),o(H),o(M),o(N),o(R)),v&&v.d(u)}}}function Ce(c){let s,a;return s=new pe({props:{queryID:"summary",queryResult:c[1]}}),{c(){Z(s.$$.fragment)},l(e){Y(s.$$.fragment,e)},m(e,i){G(s,e,i),a=!0},p(e,i){const l={};i[0]&2&&(l.queryResult=e[1]),s.$set(l)},i(e){a||(C(s.$$.fragment,e),a=!0)},o(e){S(s.$$.fragment,e),a=!1},d(e){O(s,e)}}}function Ee(c){let s,a;return s=new pe({props:{queryID:"parties",queryResult:c[2]}}),{c(){Z(s.$$.fragment)},l(e){Y(s.$$.fragment,e)},m(e,i){G(s,e,i),a=!0},p(e,i){const l={};i[0]&4&&(l.queryResult=e[2]),s.$set(l)},i(e){a||(C(s.$$.fragment,e),a=!0)},o(e){S(s.$$.fragment,e),a=!1},d(e){O(s,e)}}}function Je(c){let s,a,e,i,l,r,n,p,_,F;return s=new ie({props:{id:"party"}}),e=new ie({props:{id:"candidates",title:"Candidates"}}),l=new ie({props:{id:"votes",fmt:"num0"}}),n=new ie({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),_=new ie({props:{id:"leads",title:"Leads"}}),{c(){Z(s.$$.fragment),a=k(),Z(e.$$.fragment),i=k(),Z(l.$$.fragment),r=k(),Z(n.$$.fragment),p=k(),Z(_.$$.fragment)},l(m){Y(s.$$.fragment,m),a=$(m),Y(e.$$.fragment,m),i=$(m),Y(l.$$.fragment,m),r=$(m),Y(n.$$.fragment,m),p=$(m),Y(_.$$.fragment,m)},m(m,h){G(s,m,h),d(m,a,h),G(e,m,h),d(m,i,h),G(l,m,h),d(m,r,h),G(n,m,h),d(m,p,h),G(_,m,h),F=!0},p:ee,i(m){F||(C(s.$$.fragment,m),C(e.$$.fragment,m),C(l.$$.fragment,m),C(n.$$.fragment,m),C(_.$$.fragment,m),F=!0)},o(m){S(s.$$.fragment,m),S(e.$$.fragment,m),S(l.$$.fragment,m),S(n.$$.fragment,m),S(_.$$.fragment,m),F=!1},d(m){m&&(o(a),o(i),o(r),o(p)),O(s,m),O(e,m),O(l,m),O(n,m),O(_,m)}}}function We(c){let s,a,e,i,l,r,n,p,_,F="Legislative Assembly first preferences and two-candidate-preferred (2CP) counts from the Victorian Electoral Commission's results by voting centre, with first preference swings since 2022.",m,h,I='<li class="markdown"><a href="/vic-election-2026/districts/" class="markdown">Districts</a>: one page per district with its two-candidate-preferred and first preference results, map, competition, swing and voting centres.</li> <li class="markdown">Statewide:<ul class="markdown"><li class="markdown"><a href="/vic-election-2026/statewide/competition/" class="markdown">Competition</a>: every candidate&#39;s share by district or election-day voting centre, alphabetically or by a party&#39;s best first.</li> <li class="markdown"><a href="/vic-election-2026/statewide/first-preferences/" class="markdown">First preferences</a>: each candidate&#39;s votes, share and swing from 2022 by district or by voting centre and vote type, or each one&#39;s leading candidate or biggest gain or loss.</li> <li class="markdown"><a href="/vic-election-2026/statewide/map/" class="markdown">Maps</a>: election-day voting centre catchments or whole districts, shaded by leading party, a party&#39;s share or swing, or the biggest gain or loss; or districts by their two-candidate-preferred leader.</li> <li class="markdown"><a href="/vic-election-2026/statewide/swing/" class="markdown">Swings</a>: each candidate&#39;s swing by voting centre or district, against their party&#39;s 2022 share or another party&#39;s 2026 share.</li> <li class="markdown"><a href="/vic-election-2026/statewide/two-candidate-preferred/" class="markdown">Two-candidate preferred</a>: each district&#39;s 2CP leader and margin, and districts ahead by party beside its first preference share.</li></ul></li>',H,M,N='<a href="#statewide">Statewide</a>',K,R,v,j,P,X,U,Q,u,y=`First preferences by party across every district. "Leads" counts districts where the party's candidate is ahead on first preferences, which isn't the same as winning the seat once preferences are distributed.`,J,z,B,W,b=typeof g<"u"&&g.title&&g.hide_title!==!0&&ze();function oe(t,f){return typeof g<"u"&&g.title?Ge:Oe}let ae=oe()(c),x=typeof g=="object"&&Ye(),E=c[0]&&$e(c);n=new Qe({props:{status:"info",$$slots:{default:[Xe]},$$scope:{ctx:c}}});let T=c[1]&&Ce(c);v=new de({props:{data:c[1],value:"formal",title:"Formal votes counted",fmt:"num0"}}),P=new de({props:{data:c[1],value:"informal_rate",title:"Informal",fmt:"pct1"}}),U=new de({props:{data:c[1],value:"reporting",title:"Voting centres reporting",fmt:"pct1"}});let q=c[2]&&Ee(c);return B=new He({props:{data:c[2],rows:"50",$$slots:{default:[Je]},$$scope:{ctx:c}}}),{c(){b&&b.c(),s=k(),ae.c(),a=V("meta"),e=V("meta"),x&&x.c(),i=ne(),l=k(),E&&E.c(),r=k(),Z(n.$$.fragment),p=k(),_=V("p"),_.textContent=F,m=k(),h=V("ul"),h.innerHTML=I,H=k(),M=V("h2"),M.innerHTML=N,K=k(),T&&T.c(),R=k(),Z(v.$$.fragment),j=k(),Z(P.$$.fragment),X=k(),Z(U.$$.fragment),Q=k(),u=V("p"),u.textContent=y,J=k(),q&&q.c(),z=k(),Z(B.$$.fragment),this.h()},l(t){b&&b.l(t),s=$(t);const f=Re("svelte-2igo1p",document.head);ae.l(f),a=L(f,"META",{name:!0,content:!0}),e=L(f,"META",{name:!0,content:!0}),x&&x.l(f),i=ne(),f.forEach(o),l=$(t),E&&E.l(t),r=$(t),Y(n.$$.fragment,t),p=$(t),_=L(t,"P",{class:!0,"data-svelte-h":!0}),le(_)!=="svelte-1lp3irv"&&(_.textContent=F),m=$(t),h=L(t,"UL",{class:!0,"data-svelte-h":!0}),le(h)!=="svelte-q54m0q"&&(h.innerHTML=I),H=$(t),M=L(t,"H2",{class:!0,id:!0,"data-svelte-h":!0}),le(M)!=="svelte-ra0toq"&&(M.innerHTML=N),K=$(t),T&&T.l(t),R=$(t),Y(v.$$.fragment,t),j=$(t),Y(P.$$.fragment,t),X=$(t),Y(U.$$.fragment,t),Q=$(t),u=L(t,"P",{class:!0,"data-svelte-h":!0}),le(u)!=="svelte-8k6mo5"&&(u.textContent=y),J=$(t),q&&q.l(t),z=$(t),Y(B.$$.fragment,t),this.h()},h(){w(a,"name","twitter:card"),w(a,"content","summary_large_image"),w(e,"name","twitter:site"),w(e,"content","@evidence_dev"),w(_,"class","markdown"),w(h,"class","markdown"),w(M,"class","markdown"),w(M,"id","statewide"),w(u,"class","markdown")},m(t,f){b&&b.m(t,f),d(t,s,f),ae.m(document.head,null),re(document.head,a),re(document.head,e),x&&x.m(document.head,null),re(document.head,i),d(t,l,f),E&&E.m(t,f),d(t,r,f),G(n,t,f),d(t,p,f),d(t,_,f),d(t,m,f),d(t,h,f),d(t,H,f),d(t,M,f),d(t,K,f),T&&T.m(t,f),d(t,R,f),G(v,t,f),d(t,j,f),G(P,t,f),d(t,X,f),G(U,t,f),d(t,Q,f),d(t,u,f),d(t,J,f),q&&q.m(t,f),d(t,z,f),G(B,t,f),W=!0},p(t,f){typeof g<"u"&&g.title&&g.hide_title!==!0&&b.p(t,f),ae.p(t,f),typeof g=="object"&&x.p(t,f),t[0]?E?(E.p(t,f),f[0]&1&&C(E,1)):(E=$e(t),E.c(),C(E,1),E.m(r.parentNode,r)):E&&(ce(),S(E,1,1,()=>{E=null}),me());const _e={};f[0]&1|f[1]&1&&(_e.$$scope={dirty:f,ctx:t}),n.$set(_e),t[1]?T?(T.p(t,f),f[0]&2&&C(T,1)):(T=Ce(t),T.c(),C(T,1),T.m(R.parentNode,R)):T&&(ce(),S(T,1,1,()=>{T=null}),me());const he={};f[0]&2&&(he.data=t[1]),v.$set(he);const ve={};f[0]&2&&(ve.data=t[1]),P.$set(ve);const be={};f[0]&2&&(be.data=t[1]),U.$set(be),t[2]?q?(q.p(t,f),f[0]&4&&C(q,1)):(q=Ee(t),q.c(),C(q,1),q.m(z.parentNode,z)):q&&(ce(),S(q,1,1,()=>{q=null}),me());const ue={};f[0]&4&&(ue.data=t[2]),f[1]&1&&(ue.$$scope={dirty:f,ctx:t}),B.$set(ue)},i(t){W||(C(E),C(n.$$.fragment,t),C(T),C(v.$$.fragment,t),C(P.$$.fragment,t),C(U.$$.fragment,t),C(q),C(B.$$.fragment,t),W=!0)},o(t){S(E),S(n.$$.fragment,t),S(T),S(v.$$.fragment,t),S(P.$$.fragment,t),S(U.$$.fragment,t),S(q),S(B.$$.fragment,t),W=!1},d(t){t&&(o(s),o(l),o(r),o(p),o(_),o(m),o(h),o(H),o(M),o(K),o(R),o(j),o(X),o(Q),o(u),o(J),o(z)),b&&b.d(t),ae.d(t),o(a),o(e),x&&x.d(t),o(i),E&&E.d(t),O(n,t),T&&T.d(t),O(v,t),O(P,t),O(U,t),q&&q.d(t),O(B,t)}}}const g={title:"Victorian state election 2026"};function xe(c,s,a){let e,i;ye(c,je,b=>a(18,e=b)),ye(c,we,b=>a(24,i=b));let{data:l}=s,{data:r={},customFormattingSettings:n,__db:p,inputs:_}=l;Se(we,i="6666cd76f96956469e7be39d750cc7d9",i);let F=Le(Ue(_));Fe(F.subscribe(b=>_=b)),Me(Pe,{getCustomFormats:()=>n.customFormats||[]});const m=(b,oe)=>Be(p.query,b,{query_name:oe});Ve(m),e.params,Ae(()=>!0);let h={initialData:void 0,initialError:void 0},I=te`select * from vec.freshness`,H="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?h.initialError=r.freshness_data:h.initialData=r.freshness_data,r.freshness_columns&&(h.knownColumns=r.freshness_columns));let M,N=!1;const K=fe.createReactive({callback:b=>{a(0,M=b)},execFn:m},{id:"freshness",...h});K(H,{noResolve:I,...h}),globalThis[Symbol.for("freshness")]={get value(){return M}};let R={initialData:void 0,initialError:void 0},v=te`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`,j=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`;r.summary_data&&(r.summary_data instanceof Error?R.initialError=r.summary_data:R.initialData=r.summary_data,r.summary_columns&&(R.knownColumns=r.summary_columns));let P,X=!1;const U=fe.createReactive({callback:b=>{a(1,P=b)},execFn:m},{id:"summary",...R});U(j,{noResolve:v,...R}),globalThis[Symbol.for("summary")]={get value(){return P}};let Q={initialData:void 0,initialError:void 0},u=te`with ranked as (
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
order by votes desc`,y=`with ranked as (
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
order by votes desc`;r.parties_data&&(r.parties_data instanceof Error?Q.initialError=r.parties_data:Q.initialData=r.parties_data,r.parties_columns&&(Q.knownColumns=r.parties_columns));let J,z=!1;const B=fe.createReactive({callback:b=>{a(2,J=b)},execFn:m},{id:"parties",...Q});B(y,{noResolve:u,...Q}),globalThis[Symbol.for("parties")]={get value(){return J}};const W=b=>b?new Date(b).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return c.$$set=b=>{"data"in b&&a(4,l=b.data)},c.$$.update=()=>{c.$$.dirty[0]&16&&a(5,{data:r={},customFormattingSettings:n,__db:p}=l,r),c.$$.dirty[0]&32&&Ne.set(Object.keys(r).length>0),c.$$.dirty[0]&262144&&e.params,c.$$.dirty[0]&960&&(I||!N?I||(K(H,{noResolve:I,...h}),a(9,N=!0)):K(H,{noResolve:I})),c.$$.dirty[0]&15360&&(v||!X?v||(U(j,{noResolve:v,...R}),a(13,X=!0)):U(j,{noResolve:v})),c.$$.dirty[0]&245760&&(u||!z?u||(B(y,{noResolve:u,...Q}),a(17,z=!0)):B(y,{noResolve:u}))},a(7,I=te`select * from vec.freshness`),a(8,H="select * from vec.freshness"),a(11,v=te`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),a(12,j=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),a(15,u=te`with ranked as (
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
order by votes desc`),a(16,y=`with ranked as (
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
order by votes desc`),[M,P,J,W,l,r,h,I,H,N,R,v,j,X,Q,u,y,z,e]}class ut extends De{constructor(s){super(),Ie(this,s,xe,We,qe,{data:4},null,[-1,-1])}}export{ut as component};
