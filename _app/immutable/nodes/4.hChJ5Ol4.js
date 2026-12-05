import{s as Te,d as m,i as f,a as se,b as g,c as $,h as qe,e as I,f as ne,g as ie,j as k,k as H,l as be,m as Re,o as Se,n as Fe,p as Me,q as le,r as Ee,t as Y,u as Z,v as W}from"../chunks/scheduler.CXAyqPyF.js";import{S as Ae,i as De,d as z,t as F,a as C,c as me,m as B,b as j,e as x,g as ce}from"../chunks/index.BB8uZ8k6.js";import{D as Ie,e as He,s as Le,Q as fe,p as Ve,C as ae,a as ge,r as $e,b as Ne}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CBTnDttH.js";import{w as Ue}from"../chunks/entry.D3sidryg.js";import{A as Qe,Q as de}from"../chunks/QueryViewer.rw1yg-FF.js";import{h as te,p as ze}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Be}from"../chunks/stores.BxnD4q_I.js";import{B as pe}from"../chunks/BigValue.BZ7LWHv-.js";function je(c){let s,a=h.title+"",t;return{c(){s=H("h1"),t=Z(a),this.h()},l(i){s=I(i,"H1",{class:!0});var l=Ee(s);t=Y(l,a),l.forEach(m),this.h()},h(){g(s,"class","title")},m(i,l){f(i,s,l),se(s,t)},p:W,d(i){i&&m(s)}}}function xe(c){return{c(){this.h()},l(s){this.h()},h(){document.title="Evidence"},m:W,p:W,d:W}}function Oe(c){let s,a,t,i,l;return document.title=s=h.title,{c(){a=k(),t=H("meta"),i=k(),l=H("meta"),this.h()},l(r){a=$(r),t=I(r,"META",{property:!0,content:!0}),i=$(r),l=I(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n;g(t,"property","og:title"),g(t,"content",((r=h.og)==null?void 0:r.title)??h.title),g(l,"name","twitter:title"),g(l,"content",((n=h.og)==null?void 0:n.title)??h.title)},m(r,n){f(r,a,n),f(r,t,n),f(r,i,n),f(r,l,n)},p(r,n){n&0&&s!==(s=h.title)&&(document.title=s)},d(r){r&&(m(a),m(t),m(i),m(l))}}}function Pe(c){var l,r;let s,a,t=(h.description||((l=h.og)==null?void 0:l.description))&&Ge(),i=((r=h.og)==null?void 0:r.image)&&Ye();return{c(){t&&t.c(),s=k(),i&&i.c(),a=ne()},l(n){t&&t.l(n),s=$(n),i&&i.l(n),a=ne()},m(n,y){t&&t.m(n,y),f(n,s,y),i&&i.m(n,y),f(n,a,y)},p(n,y){var b,M;(h.description||(b=h.og)!=null&&b.description)&&t.p(n,y),(M=h.og)!=null&&M.image&&i.p(n,y)},d(n){n&&(m(s),m(a)),t&&t.d(n),i&&i.d(n)}}}function Ge(c){let s,a,t,i,l;return{c(){s=H("meta"),a=k(),t=H("meta"),i=k(),l=H("meta"),this.h()},l(r){s=I(r,"META",{name:!0,content:!0}),a=$(r),t=I(r,"META",{property:!0,content:!0}),i=$(r),l=I(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n,y;g(s,"name","description"),g(s,"content",h.description??((r=h.og)==null?void 0:r.description)),g(t,"property","og:description"),g(t,"content",((n=h.og)==null?void 0:n.description)??h.description),g(l,"name","twitter:description"),g(l,"content",((y=h.og)==null?void 0:y.description)??h.description)},m(r,n){f(r,s,n),f(r,a,n),f(r,t,n),f(r,i,n),f(r,l,n)},p:W,d(r){r&&(m(s),m(a),m(t),m(i),m(l))}}}function Ye(c){let s,a,t;return{c(){s=H("meta"),a=k(),t=H("meta"),this.h()},l(i){s=I(i,"META",{property:!0,content:!0}),a=$(i),t=I(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;g(s,"property","og:image"),g(s,"content",ge((i=h.og)==null?void 0:i.image)),g(t,"name","twitter:image"),g(t,"content",ge((l=h.og)==null?void 0:l.image))},m(i,l){f(i,s,l),f(i,a,l),f(i,t,l)},p:W,d(i){i&&(m(s),m(a),m(t))}}}function ke(c){let s,a;return s=new de({props:{queryID:"freshness",queryResult:c[0]}}),{c(){x(s.$$.fragment)},l(t){j(s.$$.fragment,t)},m(t,i){B(s,t,i),a=!0},p(t,i){const l={};i[0]&1&&(l.queryResult=t[0]),s.$set(l)},i(t){a||(C(s.$$.fragment,t),a=!0)},o(t){F(s.$$.fragment,t),a=!1},d(t){z(s,t)}}}function Ze(c){var A,R,Q,V;let s,a,t=c[3]((A=c[0][0])==null?void 0:A.results_updated)+"",i,l,r=((R=c[0][0])==null?void 0:R.districts)+"",n,y,b=c[3]((Q=c[0][0])==null?void 0:Q.oldest_district_update)+"",M,o,d=c[3]((V=c[0][0])==null?void 0:V.checked)+"",D,L,w,X="CC BY 4.0",U;return{c(){s=H("b"),a=Z("VEC results as at "),i=Z(t),l=Z(", the latest update across "),n=Z(r),y=Z(" districts (oldest "),M=Z(b),o=Z("). Last checked "),D=Z(d),L=Z("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),w=H("a"),w.textContent=X,U=Z("."),this.h()},l(p){s=I(p,"B",{});var _=Ee(s);a=Y(_,"VEC results as at "),i=Y(_,t),_.forEach(m),l=Y(p,", the latest update across "),n=Y(p,r),y=Y(p," districts (oldest "),M=Y(p,b),o=Y(p,"). Last checked "),D=Y(p,d),L=Y(p,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),w=I(p,"A",{href:!0,"data-svelte-h":!0}),ie(w)!=="svelte-1p77iu5"&&(w.textContent=X),U=Y(p,"."),this.h()},h(){g(w,"href","https://www.vec.vic.gov.au/Legal")},m(p,_){f(p,s,_),se(s,a),se(s,i),f(p,l,_),f(p,n,_),f(p,y,_),f(p,M,_),f(p,o,_),f(p,D,_),f(p,L,_),f(p,w,_),f(p,U,_)},p(p,_){var N,S,P,G;_[0]&1&&t!==(t=p[3]((N=p[0][0])==null?void 0:N.results_updated)+"")&&le(i,t),_[0]&1&&r!==(r=((S=p[0][0])==null?void 0:S.districts)+"")&&le(n,r),_[0]&1&&b!==(b=p[3]((P=p[0][0])==null?void 0:P.oldest_district_update)+"")&&le(M,b),_[0]&1&&d!==(d=p[3]((G=p[0][0])==null?void 0:G.checked)+"")&&le(D,d)},d(p){p&&(m(s),m(l),m(n),m(y),m(M),m(o),m(D),m(L),m(w),m(U))}}}function we(c){let s,a;return s=new de({props:{queryID:"summary",queryResult:c[1]}}),{c(){x(s.$$.fragment)},l(t){j(s.$$.fragment,t)},m(t,i){B(s,t,i),a=!0},p(t,i){const l={};i[0]&2&&(l.queryResult=t[1]),s.$set(l)},i(t){a||(C(s.$$.fragment,t),a=!0)},o(t){F(s.$$.fragment,t),a=!1},d(t){z(s,t)}}}function Ce(c){let s,a;return s=new de({props:{queryID:"parties",queryResult:c[2]}}),{c(){x(s.$$.fragment)},l(t){j(s.$$.fragment,t)},m(t,i){B(s,t,i),a=!0},p(t,i){const l={};i[0]&4&&(l.queryResult=t[2]),s.$set(l)},i(t){a||(C(s.$$.fragment,t),a=!0)},o(t){F(s.$$.fragment,t),a=!1},d(t){z(s,t)}}}function Ke(c){let s,a,t,i,l,r,n,y,b,M;return s=new ae({props:{id:"party"}}),t=new ae({props:{id:"candidates",title:"Candidates"}}),l=new ae({props:{id:"votes",fmt:"num0"}}),n=new ae({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),b=new ae({props:{id:"leads",title:"Leads"}}),{c(){x(s.$$.fragment),a=k(),x(t.$$.fragment),i=k(),x(l.$$.fragment),r=k(),x(n.$$.fragment),y=k(),x(b.$$.fragment)},l(o){j(s.$$.fragment,o),a=$(o),j(t.$$.fragment,o),i=$(o),j(l.$$.fragment,o),r=$(o),j(n.$$.fragment,o),y=$(o),j(b.$$.fragment,o)},m(o,d){B(s,o,d),f(o,a,d),B(t,o,d),f(o,i,d),B(l,o,d),f(o,r,d),B(n,o,d),f(o,y,d),B(b,o,d),M=!0},p:W,i(o){M||(C(s.$$.fragment,o),C(t.$$.fragment,o),C(l.$$.fragment,o),C(n.$$.fragment,o),C(b.$$.fragment,o),M=!0)},o(o){F(s.$$.fragment,o),F(t.$$.fragment,o),F(l.$$.fragment,o),F(n.$$.fragment,o),F(b.$$.fragment,o),M=!1},d(o){o&&(m(a),m(i),m(r),m(y)),z(s,o),z(t,o),z(l,o),z(n,o),z(b,o)}}}function Xe(c){let s,a,t,i,l,r,n,y,b,M="Legislative Assembly first preferences from the Victorian Electoral Commission's results by voting centre, with swings since 2022.",o,d,D='<li class="markdown"><a href="/vic-election-2026/first-preferences/by-district/" class="markdown">First preferences by district</a>: each district&#39;s totals over every vote type, with the swing from its 2022 result, or each district&#39;s leading candidate or biggest gain or loss.</li> <li class="markdown"><a href="/vic-election-2026/first-preferences/by-centre/" class="markdown">First preferences by voting centre</a>: the same for each voting centre and vote type, filterable by district, party, candidate and vote type.</li> <li class="markdown"><a href="/vic-election-2026/map/" class="markdown">Results map</a>: election-day voting centre catchments or whole districts, shaded by leading party, a party&#39;s share or swing, or the biggest gain or loss.</li> <li class="markdown"><a href="/vic-election-2026/swing/" class="markdown">Swing scatter</a>: each candidate&#39;s swing by voting centre or district, against their party&#39;s 2022 share or another party&#39;s 2026 share.</li> <li class="markdown"><a href="/vic-election-2026/quality/" class="markdown">Data quality</a>: the checks every load passes, and counts worth a second look.</li>',L,w,X='<a href="#statewide">Statewide</a>',U,A,R,Q,V,p,_,N,S,P=`First preferences by party across every district. "Leads" counts districts where the party's candidate is ahead on first preferences, which isn't the same as winning the seat once preferences are distributed.`,G,K,O,ee,v=typeof h<"u"&&h.title&&h.hide_title!==!0&&je();function oe(e,u){return typeof h<"u"&&h.title?Oe:xe}let re=oe()(c),J=typeof h=="object"&&Pe(),E=c[0]&&ke(c);n=new Qe({props:{status:"info",$$slots:{default:[Ze]},$$scope:{ctx:c}}});let T=c[1]&&we(c);R=new pe({props:{data:c[1],value:"formal",title:"Formal votes counted",fmt:"num0"}}),V=new pe({props:{data:c[1],value:"informal_rate",title:"Informal",fmt:"pct1"}}),_=new pe({props:{data:c[1],value:"reporting",title:"Voting centres reporting",fmt:"pct1"}});let q=c[2]&&Ce(c);return O=new Ie({props:{data:c[2],rows:"50",$$slots:{default:[Ke]},$$scope:{ctx:c}}}),{c(){v&&v.c(),s=k(),re.c(),a=H("meta"),t=H("meta"),J&&J.c(),i=ne(),l=k(),E&&E.c(),r=k(),x(n.$$.fragment),y=k(),b=H("p"),b.textContent=M,o=k(),d=H("ul"),d.innerHTML=D,L=k(),w=H("h2"),w.innerHTML=X,U=k(),T&&T.c(),A=k(),x(R.$$.fragment),Q=k(),x(V.$$.fragment),p=k(),x(_.$$.fragment),N=k(),S=H("p"),S.textContent=P,G=k(),q&&q.c(),K=k(),x(O.$$.fragment),this.h()},l(e){v&&v.l(e),s=$(e);const u=qe("svelte-2igo1p",document.head);re.l(u),a=I(u,"META",{name:!0,content:!0}),t=I(u,"META",{name:!0,content:!0}),J&&J.l(u),i=ne(),u.forEach(m),l=$(e),E&&E.l(e),r=$(e),j(n.$$.fragment,e),y=$(e),b=I(e,"P",{class:!0,"data-svelte-h":!0}),ie(b)!=="svelte-ksmcfb"&&(b.textContent=M),o=$(e),d=I(e,"UL",{class:!0,"data-svelte-h":!0}),ie(d)!=="svelte-1wkpzrv"&&(d.innerHTML=D),L=$(e),w=I(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ie(w)!=="svelte-ra0toq"&&(w.innerHTML=X),U=$(e),T&&T.l(e),A=$(e),j(R.$$.fragment,e),Q=$(e),j(V.$$.fragment,e),p=$(e),j(_.$$.fragment,e),N=$(e),S=I(e,"P",{class:!0,"data-svelte-h":!0}),ie(S)!=="svelte-8k6mo5"&&(S.textContent=P),G=$(e),q&&q.l(e),K=$(e),j(O.$$.fragment,e),this.h()},h(){g(a,"name","twitter:card"),g(a,"content","summary_large_image"),g(t,"name","twitter:site"),g(t,"content","@evidence_dev"),g(b,"class","markdown"),g(d,"class","markdown"),g(w,"class","markdown"),g(w,"id","statewide"),g(S,"class","markdown")},m(e,u){v&&v.m(e,u),f(e,s,u),re.m(document.head,null),se(document.head,a),se(document.head,t),J&&J.m(document.head,null),se(document.head,i),f(e,l,u),E&&E.m(e,u),f(e,r,u),B(n,e,u),f(e,y,u),f(e,b,u),f(e,o,u),f(e,d,u),f(e,L,u),f(e,w,u),f(e,U,u),T&&T.m(e,u),f(e,A,u),B(R,e,u),f(e,Q,u),B(V,e,u),f(e,p,u),B(_,e,u),f(e,N,u),f(e,S,u),f(e,G,u),q&&q.m(e,u),f(e,K,u),B(O,e,u),ee=!0},p(e,u){typeof h<"u"&&h.title&&h.hide_title!==!0&&v.p(e,u),re.p(e,u),typeof h=="object"&&J.p(e,u),e[0]?E?(E.p(e,u),u[0]&1&&C(E,1)):(E=ke(e),E.c(),C(E,1),E.m(r.parentNode,r)):E&&(ce(),F(E,1,1,()=>{E=null}),me());const _e={};u[0]&1|u[1]&1&&(_e.$$scope={dirty:u,ctx:e}),n.$set(_e),e[1]?T?(T.p(e,u),u[0]&2&&C(T,1)):(T=we(e),T.c(),C(T,1),T.m(A.parentNode,A)):T&&(ce(),F(T,1,1,()=>{T=null}),me());const he={};u[0]&2&&(he.data=e[1]),R.$set(he);const ve={};u[0]&2&&(ve.data=e[1]),V.$set(ve);const ye={};u[0]&2&&(ye.data=e[1]),_.$set(ye),e[2]?q?(q.p(e,u),u[0]&4&&C(q,1)):(q=Ce(e),q.c(),C(q,1),q.m(K.parentNode,K)):q&&(ce(),F(q,1,1,()=>{q=null}),me());const ue={};u[0]&4&&(ue.data=e[2]),u[1]&1&&(ue.$$scope={dirty:u,ctx:e}),O.$set(ue)},i(e){ee||(C(E),C(n.$$.fragment,e),C(T),C(R.$$.fragment,e),C(V.$$.fragment,e),C(_.$$.fragment,e),C(q),C(O.$$.fragment,e),ee=!0)},o(e){F(E),F(n.$$.fragment,e),F(T),F(R.$$.fragment,e),F(V.$$.fragment,e),F(_.$$.fragment,e),F(q),F(O.$$.fragment,e),ee=!1},d(e){e&&(m(s),m(l),m(r),m(y),m(b),m(o),m(d),m(L),m(w),m(U),m(A),m(Q),m(p),m(N),m(S),m(G),m(K)),v&&v.d(e),re.d(e),m(a),m(t),J&&J.d(e),m(i),E&&E.d(e),z(n,e),T&&T.d(e),z(R,e),z(V,e),z(_,e),q&&q.d(e),z(O,e)}}}const h={title:"Victorian state election 2026"};function Je(c,s,a){let t,i;be(c,Be,v=>a(18,t=v)),be(c,$e,v=>a(24,i=v));let{data:l}=s,{data:r={},customFormattingSettings:n,__db:y,inputs:b}=l;Re($e,i="6666cd76f96956469e7be39d750cc7d9",i);let M=He(Ue(b));Se(M.subscribe(v=>b=v)),Fe(Ne,{getCustomFormats:()=>n.customFormats||[]});const o=(v,oe)=>ze(y.query,v,{query_name:oe});Le(o),t.params,Me(()=>!0);let d={initialData:void 0,initialError:void 0},D=te`select * from vec.freshness`,L="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?d.initialError=r.freshness_data:d.initialData=r.freshness_data,r.freshness_columns&&(d.knownColumns=r.freshness_columns));let w,X=!1;const U=fe.createReactive({callback:v=>{a(0,w=v)},execFn:o},{id:"freshness",...d});U(L,{noResolve:D,...d}),globalThis[Symbol.for("freshness")]={get value(){return w}};let A={initialData:void 0,initialError:void 0},R=te`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`,Q=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`;r.summary_data&&(r.summary_data instanceof Error?A.initialError=r.summary_data:A.initialData=r.summary_data,r.summary_columns&&(A.knownColumns=r.summary_columns));let V,p=!1;const _=fe.createReactive({callback:v=>{a(1,V=v)},execFn:o},{id:"summary",...A});_(Q,{noResolve:R,...A}),globalThis[Symbol.for("summary")]={get value(){return V}};let N={initialData:void 0,initialError:void 0},S=te`with ranked as (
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
order by votes desc`,P=`with ranked as (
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
order by votes desc`;r.parties_data&&(r.parties_data instanceof Error?N.initialError=r.parties_data:N.initialData=r.parties_data,r.parties_columns&&(N.knownColumns=r.parties_columns));let G,K=!1;const O=fe.createReactive({callback:v=>{a(2,G=v)},execFn:o},{id:"parties",...N});O(P,{noResolve:S,...N}),globalThis[Symbol.for("parties")]={get value(){return G}};const ee=v=>v?new Date(v).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return c.$$set=v=>{"data"in v&&a(4,l=v.data)},c.$$.update=()=>{c.$$.dirty[0]&16&&a(5,{data:r={},customFormattingSettings:n,__db:y}=l,r),c.$$.dirty[0]&32&&Ve.set(Object.keys(r).length>0),c.$$.dirty[0]&262144&&t.params,c.$$.dirty[0]&960&&(D||!X?D||(U(L,{noResolve:D,...d}),a(9,X=!0)):U(L,{noResolve:D})),c.$$.dirty[0]&15360&&(R||!p?R||(_(Q,{noResolve:R,...A}),a(13,p=!0)):_(Q,{noResolve:R})),c.$$.dirty[0]&245760&&(S||!K?S||(O(P,{noResolve:S,...N}),a(17,K=!0)):O(P,{noResolve:S}))},a(7,D=te`select * from vec.freshness`),a(8,L="select * from vec.freshness"),a(11,R=te`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),a(12,Q=`select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality`),a(15,S=te`with ranked as (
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
order by votes desc`),a(16,P=`with ranked as (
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
order by votes desc`),[w,V,G,ee,l,r,d,D,L,X,A,R,Q,p,N,S,P,K,t]}class ot extends Ae{constructor(s){super(),De(this,s,Je,Xe,Te,{data:4},null,[-1,-1])}}export{ot as component};
