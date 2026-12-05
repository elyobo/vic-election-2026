import{s as fe,d,i as u,a as O,b as T,c as A,h as ue,e as x,f as Y,g as ce,j as F,k as I,l as ee,m as me,o as _e,n as he,p as ve,q as z,r as de,t as M,u as R,v as U}from"../chunks/scheduler.TmVIr6Aq.js";import{S as be,i as ye,d as V,t as D,a as q,c as te,m as j,b as G,e as H,g as re}from"../chunks/index.0-1nZap1.js";import{D as ge,e as $e,s as ke,Q as se,p as we,b as Q,a as ie,r as ae,C as Ce}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CODVa5n2.js";import{w as Ee}from"../chunks/entry.B_QAMfVf.js";import{A as Te,Q as pe}from"../chunks/QueryViewer.jDGfg_2r.js";import{h as B,p as Pe}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Se}from"../chunks/stores.CUX78nTa.js";function Ae(f){let t,a=v.title+"",e;return{c(){t=I("h1"),e=R(a),this.h()},l(i){t=x(i,"H1",{class:!0});var l=de(t);e=M(l,a),l.forEach(d),this.h()},h(){T(t,"class","title")},m(i,l){u(i,t,l),O(t,e)},p:U,d(i){i&&d(t)}}}function Fe(f){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:U,p:U,d:U}}function Me(f){let t,a,e,i,l;return document.title=t=v.title,{c(){a=F(),e=I("meta"),i=F(),l=I("meta"),this.h()},l(r){a=A(r),e=x(r,"META",{property:!0,content:!0}),i=A(r),l=x(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n;T(e,"property","og:title"),T(e,"content",((r=v.og)==null?void 0:r.title)??v.title),T(l,"name","twitter:title"),T(l,"content",((n=v.og)==null?void 0:n.title)??v.title)},m(r,n){u(r,a,n),u(r,e,n),u(r,i,n),u(r,l,n)},p(r,n){n&0&&t!==(t=v.title)&&(document.title=t)},d(r){r&&(d(a),d(e),d(i),d(l))}}}function Re(f){var l,r;let t,a,e=(v.description||((l=v.og)==null?void 0:l.description))&&qe(),i=((r=v.og)==null?void 0:r.image)&&De();return{c(){e&&e.c(),t=F(),i&&i.c(),a=Y()},l(n){e&&e.l(n),t=A(n),i&&i.l(n),a=Y()},m(n,p){e&&e.m(n,p),u(n,t,p),i&&i.m(n,p),u(n,a,p)},p(n,p){var _,P;(v.description||(_=v.og)!=null&&_.description)&&e.p(n,p),(P=v.og)!=null&&P.image&&i.p(n,p)},d(n){n&&(d(t),d(a)),e&&e.d(n),i&&i.d(n)}}}function qe(f){let t,a,e,i,l;return{c(){t=I("meta"),a=F(),e=I("meta"),i=F(),l=I("meta"),this.h()},l(r){t=x(r,"META",{name:!0,content:!0}),a=A(r),e=x(r,"META",{property:!0,content:!0}),i=A(r),l=x(r,"META",{name:!0,content:!0}),this.h()},h(){var r,n,p;T(t,"name","description"),T(t,"content",v.description??((r=v.og)==null?void 0:r.description)),T(e,"property","og:description"),T(e,"content",((n=v.og)==null?void 0:n.description)??v.description),T(l,"name","twitter:description"),T(l,"content",((p=v.og)==null?void 0:p.description)??v.description)},m(r,n){u(r,t,n),u(r,a,n),u(r,e,n),u(r,i,n),u(r,l,n)},p:U,d(r){r&&(d(t),d(a),d(e),d(i),d(l))}}}function De(f){let t,a,e;return{c(){t=I("meta"),a=F(),e=I("meta"),this.h()},l(i){t=x(i,"META",{property:!0,content:!0}),a=A(i),e=x(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;T(t,"property","og:image"),T(t,"content",ie((i=v.og)==null?void 0:i.image)),T(e,"name","twitter:image"),T(e,"content",ie((l=v.og)==null?void 0:l.image))},m(i,l){u(i,t,l),u(i,a,l),u(i,e,l)},p:U,d(i){i&&(d(t),d(a),d(e))}}}function ne(f){let t,a;return t=new pe({props:{queryID:"freshness",queryResult:f[0]}}),{c(){H(t.$$.fragment)},l(e){G(t.$$.fragment,e)},m(e,i){j(t,e,i),a=!0},p(e,i){const l={};i&1&&(l.queryResult=e[0]),t.$set(l)},i(e){a||(q(t.$$.fragment,e),a=!0)},o(e){D(t.$$.fragment,e),a=!1},d(e){V(t,e)}}}function le(f){let t,a=f[0][0].tcp_districts+"",e,i,l=f[2](f[0][0].oldest_tcp_update)+"",r,n;return{c(){t=R(", and "),e=R(a),i=R(" districts' 2CP counts (oldest "),r=R(l),n=R(")")},l(p){t=M(p,", and "),e=M(p,a),i=M(p," districts' 2CP counts (oldest "),r=M(p,l),n=M(p,")")},m(p,_){u(p,t,_),u(p,e,_),u(p,i,_),u(p,r,_),u(p,n,_)},p(p,_){_&1&&a!==(a=p[0][0].tcp_districts+"")&&z(e,a),_&1&&l!==(l=p[2](p[0][0].oldest_tcp_update)+"")&&z(r,l)},d(p){p&&(d(t),d(e),d(i),d(r),d(n))}}}function xe(f){var y,$,o,m,N;let t,a,e=f[2]((y=f[0][0])==null?void 0:y.results_updated)+"",i,l,r=(($=f[0][0])==null?void 0:$.districts)+"",n,p,_=f[2]((o=f[0][0])==null?void 0:o.oldest_district_update)+"",P,C,k,b=f[2]((m=f[0][0])==null?void 0:m.checked)+"",E,s,g,L="CC BY 4.0",S,h=((N=f[0][0])==null?void 0:N.tcp_districts)&&le(f);return{c(){t=I("b"),a=R("VEC results as at "),i=R(e),l=R(", the latest update across "),n=R(r),p=R(" districts' first preferences (oldest "),P=R(_),C=R(")"),h&&h.c(),k=R(". Last checked "),E=R(b),s=R("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),g=I("a"),g.textContent=L,S=R("."),this.h()},l(c){t=x(c,"B",{});var w=de(t);a=M(w,"VEC results as at "),i=M(w,e),w.forEach(d),l=M(c,", the latest update across "),n=M(c,r),p=M(c," districts' first preferences (oldest "),P=M(c,_),C=M(c,")"),h&&h.l(c),k=M(c,". Last checked "),E=M(c,b),s=M(c,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),g=x(c,"A",{href:!0,"data-svelte-h":!0}),ce(g)!=="svelte-1p77iu5"&&(g.textContent=L),S=M(c,"."),this.h()},h(){T(g,"href","https://www.vec.vic.gov.au/Legal")},m(c,w){u(c,t,w),O(t,a),O(t,i),u(c,l,w),u(c,n,w),u(c,p,w),u(c,P,w),u(c,C,w),h&&h.m(c,w),u(c,k,w),u(c,E,w),u(c,s,w),u(c,g,w),u(c,S,w)},p(c,w){var Z,K,X,J,W;w&1&&e!==(e=c[2]((Z=c[0][0])==null?void 0:Z.results_updated)+"")&&z(i,e),w&1&&r!==(r=((K=c[0][0])==null?void 0:K.districts)+"")&&z(n,r),w&1&&_!==(_=c[2]((X=c[0][0])==null?void 0:X.oldest_district_update)+"")&&z(P,_),(J=c[0][0])!=null&&J.tcp_districts?h?h.p(c,w):(h=le(c),h.c(),h.m(k.parentNode,k)):h&&(h.d(1),h=null),w&1&&b!==(b=c[2]((W=c[0][0])==null?void 0:W.checked)+"")&&z(E,b)},d(c){c&&(d(t),d(l),d(n),d(p),d(P),d(C),d(k),d(E),d(s),d(g),d(S)),h&&h.d(c)}}}function oe(f){let t,a;return t=new pe({props:{queryID:"districts",queryResult:f[1]}}),{c(){H(t.$$.fragment)},l(e){G(t.$$.fragment,e)},m(e,i){j(t,e,i),a=!0},p(e,i){const l={};i&2&&(l.queryResult=e[1]),t.$set(l)},i(e){a||(q(t.$$.fragment,e),a=!0)},o(e){D(t.$$.fragment,e),a=!1},d(e){V(t,e)}}}function Ie(f){let t,a,e,i,l,r,n,p,_,P,C,k,b,E;return t=new Q({props:{id:"district"}}),e=new Q({props:{id:"candidate",title:"Leading",colGroup:"First preferences"}}),l=new Q({props:{id:"party",colGroup:"First preferences"}}),n=new Q({props:{id:"share_cell",title:"Share",contentType:"html",align:"right",colGroup:"First preferences"}}),_=new Q({props:{id:"tcp_candidate",title:"Leading",colGroup:"2CP"}}),C=new Q({props:{id:"tcp_party",title:"Party",colGroup:"2CP"}}),b=new Q({props:{id:"tcp_share_cell",title:"Share",contentType:"html",align:"right",colGroup:"2CP"}}),{c(){H(t.$$.fragment),a=F(),H(e.$$.fragment),i=F(),H(l.$$.fragment),r=F(),H(n.$$.fragment),p=F(),H(_.$$.fragment),P=F(),H(C.$$.fragment),k=F(),H(b.$$.fragment)},l(s){G(t.$$.fragment,s),a=A(s),G(e.$$.fragment,s),i=A(s),G(l.$$.fragment,s),r=A(s),G(n.$$.fragment,s),p=A(s),G(_.$$.fragment,s),P=A(s),G(C.$$.fragment,s),k=A(s),G(b.$$.fragment,s)},m(s,g){j(t,s,g),u(s,a,g),j(e,s,g),u(s,i,g),j(l,s,g),u(s,r,g),j(n,s,g),u(s,p,g),j(_,s,g),u(s,P,g),j(C,s,g),u(s,k,g),j(b,s,g),E=!0},p:U,i(s){E||(q(t.$$.fragment,s),q(e.$$.fragment,s),q(l.$$.fragment,s),q(n.$$.fragment,s),q(_.$$.fragment,s),q(C.$$.fragment,s),q(b.$$.fragment,s),E=!0)},o(s){D(t.$$.fragment,s),D(e.$$.fragment,s),D(l.$$.fragment,s),D(n.$$.fragment,s),D(_.$$.fragment,s),D(C.$$.fragment,s),D(b.$$.fragment,s),E=!1},d(s){s&&(d(a),d(i),d(r),d(p),d(P),d(k)),V(t,s),V(e,s),V(l,s),V(n,s),V(_,s),V(C,s),V(b,s)}}}function Ve(f){let t,a,e,i,l,r,n,p,_,P='Every district, with its leading candidate on first preferences and on the <a href="/vic-election-2026/statewide/two-candidate-preferred/" class="markdown">two-candidate-preferred</a> (2CP) count, each over every vote type. 2CP share is of the two candidates&#39; votes; districts where the VEC hasn&#39;t published a 2CP count have no 2CP columns filled. Pick one for its results, map, competition, swing and voting centres together.',C,k,b,E,s=typeof v<"u"&&v.title&&v.hide_title!==!0&&Ae();function g(o,m){return typeof v<"u"&&v.title?Me:Fe}let S=g()(f),h=typeof v=="object"&&Re(),y=f[0]&&ne(f);n=new Te({props:{status:"info",$$slots:{default:[xe]},$$scope:{ctx:f}}});let $=f[1]&&oe(f);return b=new ge({props:{data:f[1],link:"link",search:"true",rows:"100",$$slots:{default:[Ie]},$$scope:{ctx:f}}}),{c(){s&&s.c(),t=F(),S.c(),a=I("meta"),e=I("meta"),h&&h.c(),i=Y(),l=F(),y&&y.c(),r=F(),H(n.$$.fragment),p=F(),_=I("p"),_.innerHTML=P,C=F(),$&&$.c(),k=F(),H(b.$$.fragment),this.h()},l(o){s&&s.l(o),t=A(o);const m=ue("svelte-2igo1p",document.head);S.l(m),a=x(m,"META",{name:!0,content:!0}),e=x(m,"META",{name:!0,content:!0}),h&&h.l(m),i=Y(),m.forEach(d),l=A(o),y&&y.l(o),r=A(o),G(n.$$.fragment,o),p=A(o),_=x(o,"P",{class:!0,"data-svelte-h":!0}),ce(_)!=="svelte-14nxcyr"&&(_.innerHTML=P),C=A(o),$&&$.l(o),k=A(o),G(b.$$.fragment,o),this.h()},h(){T(a,"name","twitter:card"),T(a,"content","summary_large_image"),T(e,"name","twitter:site"),T(e,"content","@evidence_dev"),T(_,"class","markdown")},m(o,m){s&&s.m(o,m),u(o,t,m),S.m(document.head,null),O(document.head,a),O(document.head,e),h&&h.m(document.head,null),O(document.head,i),u(o,l,m),y&&y.m(o,m),u(o,r,m),j(n,o,m),u(o,p,m),u(o,_,m),u(o,C,m),$&&$.m(o,m),u(o,k,m),j(b,o,m),E=!0},p(o,[m]){typeof v<"u"&&v.title&&v.hide_title!==!0&&s.p(o,m),S.p(o,m),typeof v=="object"&&h.p(o,m),o[0]?y?(y.p(o,m),m&1&&q(y,1)):(y=ne(o),y.c(),q(y,1),y.m(r.parentNode,r)):y&&(re(),D(y,1,1,()=>{y=null}),te());const N={};m&33554433&&(N.$$scope={dirty:m,ctx:o}),n.$set(N),o[1]?$?($.p(o,m),m&2&&q($,1)):($=oe(o),$.c(),q($,1),$.m(k.parentNode,k)):$&&(re(),D($,1,1,()=>{$=null}),te());const c={};m&2&&(c.data=o[1]),m&33554432&&(c.$$scope={dirty:m,ctx:o}),b.$set(c)},i(o){E||(q(y),q(n.$$.fragment,o),q($),q(b.$$.fragment,o),E=!0)},o(o){D(y),D(n.$$.fragment,o),D($),D(b.$$.fragment,o),E=!1},d(o){o&&(d(t),d(l),d(r),d(p),d(_),d(C),d(k)),s&&s.d(o),S.d(o),d(a),d(e),h&&h.d(o),d(i),y&&y.d(o),V(n,o),$&&$.d(o),V(b,o)}}}const v={title:"Districts"};function je(f,t,a){let e,i;ee(f,Se,c=>a(13,e=c)),ee(f,ae,c=>a(19,i=c));let{data:l}=t,{data:r={},customFormattingSettings:n,__db:p,inputs:_}=l;me(ae,i="5fdc19cfcd3103f7fbe9e19a10cbf426",i);let P=$e(Ee(_));_e(P.subscribe(c=>_=c)),he(Ce,{getCustomFormats:()=>n.customFormats||[]});const C=(c,w)=>Pe(p.query,c,{query_name:w});ke(C),e.params,ve(()=>!0);let k={initialData:void 0,initialError:void 0},b=B`select * from vec.freshness`,E="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?k.initialError=r.freshness_data:k.initialData=r.freshness_data,r.freshness_columns&&(k.knownColumns=r.freshness_columns));let s,g=!1;const L=se.createReactive({callback:c=>{a(0,s=c)},execFn:C},{id:"freshness",...k});L(E,{noResolve:b,...k}),globalThis[Symbol.for("freshness")]={get value(){return s}};let S={initialData:void 0,initialError:void 0},h=B`with ranked as (
    select *, row_number() over (partition by district order by votes desc) as place
    from vec.district_results
),
tcp as (
    select *, votes / tcp_votes as share, row_number() over (partition by district order by votes desc) as place
    from vec.tcp_results
    where section is null and tcp_votes > 0
)
select
    r.district,
    '/districts/' || r.slug || '/' as link,
    r.candidate,
    r.party,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * r.votes / r.formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || r.colour || ' '
        || round(15 + 85 * least(r.votes / r.formal / 0.6, 1)) || '%, transparent)'
        || case when r.votes / r.formal >= 0.3 then ';color:' || r.ink else '' end || '">'
        || printf('%.1f%%', 100 * r.votes / r.formal) || '</div>' as share_cell,
    t.candidate as tcp_candidate,
    t.party as tcp_party,
    -- 2CP cells shade from 50% to 75%, as on the 2CP page.
    '<span hidden>' || lpad(round(1000 * t.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || t.colour || ' '
        || round(15 + 85 * least(greatest((t.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when t.share >= 0.625 then ';color:' || t.ink else '' end || '">'
        || printf('%.1f%%', 100 * t.share) || '</div>' as tcp_share_cell
from ranked r
left join tcp t on t.district = r.district and t.place = 1
where r.place = 1 and r.formal > 0
order by r.district`,y=`with ranked as (
    select *, row_number() over (partition by district order by votes desc) as place
    from vec.district_results
),
tcp as (
    select *, votes / tcp_votes as share, row_number() over (partition by district order by votes desc) as place
    from vec.tcp_results
    where section is null and tcp_votes > 0
)
select
    r.district,
    '/districts/' || r.slug || '/' as link,
    r.candidate,
    r.party,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * r.votes / r.formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || r.colour || ' '
        || round(15 + 85 * least(r.votes / r.formal / 0.6, 1)) || '%, transparent)'
        || case when r.votes / r.formal >= 0.3 then ';color:' || r.ink else '' end || '">'
        || printf('%.1f%%', 100 * r.votes / r.formal) || '</div>' as share_cell,
    t.candidate as tcp_candidate,
    t.party as tcp_party,
    -- 2CP cells shade from 50% to 75%, as on the 2CP page.
    '<span hidden>' || lpad(round(1000 * t.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || t.colour || ' '
        || round(15 + 85 * least(greatest((t.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when t.share >= 0.625 then ';color:' || t.ink else '' end || '">'
        || printf('%.1f%%', 100 * t.share) || '</div>' as tcp_share_cell
from ranked r
left join tcp t on t.district = r.district and t.place = 1
where r.place = 1 and r.formal > 0
order by r.district`;r.districts_data&&(r.districts_data instanceof Error?S.initialError=r.districts_data:S.initialData=r.districts_data,r.districts_columns&&(S.knownColumns=r.districts_columns));let $,o=!1;const m=se.createReactive({callback:c=>{a(1,$=c)},execFn:C},{id:"districts",...S});m(y,{noResolve:h,...S}),globalThis[Symbol.for("districts")]={get value(){return $}};const N=c=>c?new Date(c).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return f.$$set=c=>{"data"in c&&a(3,l=c.data)},f.$$.update=()=>{f.$$.dirty&8&&a(4,{data:r={},customFormattingSettings:n,__db:p}=l,r),f.$$.dirty&16&&we.set(Object.keys(r).length>0),f.$$.dirty&8192&&e.params,f.$$.dirty&480&&(b||!g?b||(L(E,{noResolve:b,...k}),a(8,g=!0)):L(E,{noResolve:b})),f.$$.dirty&7680&&(h||!o?h||(m(y,{noResolve:h,...S}),a(12,o=!0)):m(y,{noResolve:h}))},a(6,b=B`select * from vec.freshness`),a(7,E="select * from vec.freshness"),a(10,h=B`with ranked as (
    select *, row_number() over (partition by district order by votes desc) as place
    from vec.district_results
),
tcp as (
    select *, votes / tcp_votes as share, row_number() over (partition by district order by votes desc) as place
    from vec.tcp_results
    where section is null and tcp_votes > 0
)
select
    r.district,
    '/districts/' || r.slug || '/' as link,
    r.candidate,
    r.party,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * r.votes / r.formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || r.colour || ' '
        || round(15 + 85 * least(r.votes / r.formal / 0.6, 1)) || '%, transparent)'
        || case when r.votes / r.formal >= 0.3 then ';color:' || r.ink else '' end || '">'
        || printf('%.1f%%', 100 * r.votes / r.formal) || '</div>' as share_cell,
    t.candidate as tcp_candidate,
    t.party as tcp_party,
    -- 2CP cells shade from 50% to 75%, as on the 2CP page.
    '<span hidden>' || lpad(round(1000 * t.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || t.colour || ' '
        || round(15 + 85 * least(greatest((t.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when t.share >= 0.625 then ';color:' || t.ink else '' end || '">'
        || printf('%.1f%%', 100 * t.share) || '</div>' as tcp_share_cell
from ranked r
left join tcp t on t.district = r.district and t.place = 1
where r.place = 1 and r.formal > 0
order by r.district`),a(11,y=`with ranked as (
    select *, row_number() over (partition by district order by votes desc) as place
    from vec.district_results
),
tcp as (
    select *, votes / tcp_votes as share, row_number() over (partition by district order by votes desc) as place
    from vec.tcp_results
    where section is null and tcp_votes > 0
)
select
    r.district,
    '/districts/' || r.slug || '/' as link,
    r.candidate,
    r.party,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * r.votes / r.formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || r.colour || ' '
        || round(15 + 85 * least(r.votes / r.formal / 0.6, 1)) || '%, transparent)'
        || case when r.votes / r.formal >= 0.3 then ';color:' || r.ink else '' end || '">'
        || printf('%.1f%%', 100 * r.votes / r.formal) || '</div>' as share_cell,
    t.candidate as tcp_candidate,
    t.party as tcp_party,
    -- 2CP cells shade from 50% to 75%, as on the 2CP page.
    '<span hidden>' || lpad(round(1000 * t.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || t.colour || ' '
        || round(15 + 85 * least(greatest((t.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when t.share >= 0.625 then ';color:' || t.ink else '' end || '">'
        || printf('%.1f%%', 100 * t.share) || '</div>' as tcp_share_cell
from ranked r
left join tcp t on t.district = r.district and t.place = 1
where r.place = 1 and r.formal > 0
order by r.district`),[s,$,N,l,r,k,b,E,g,S,h,y,o,e]}class Oe extends be{constructor(t){super(),ye(this,t,je,Ve,fe,{data:3})}}export{Oe as component};
