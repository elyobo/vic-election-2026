import{s as de,d,i as p,a as z,b as F,c as M,h as fe,e as N,f as Y,g as le,j as R,k as I,l as Z,m as pe,o as ue,n as me,p as _e,q as Q,r as T,t as P,u as U,v as ne}from"../chunks/scheduler.BWtsWM2N.js";import{S as he,i as ve,d as V,t as D,a as q,c as K,m as j,b as G,e as H,g as X}from"../chunks/index.CNoBcPJm.js";import{D as be,e as ye,s as $e,Q as J,p as ge,b as L,a as W,r as x,C as ke}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.dOERMqaJ.js";import{w as we}from"../chunks/entry.v3ytE-Dz.js";import{A as Ce,Q as oe}from"../chunks/QueryViewer.DHx1NTS3.js";import{h as B,p as Ee}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Te}from"../chunks/stores.Bk18RQnz.js";function Pe(f){let t,s=w.title+"",e;return{c(){t=I("h1"),e=P(s),this.h()},l(i){t=N(i,"H1",{class:!0});var a=ne(t);e=T(a,s),a.forEach(d),this.h()},h(){F(t,"class","title")},m(i,a){p(i,t,a),z(t,e)},p:U,d(i){i&&d(t)}}}function Se(f){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:U,p:U,d:U}}function Ae(f){let t,s,e,i,a;return document.title=t=w.title,{c(){s=R(),e=I("meta"),i=R(),a=I("meta"),this.h()},l(r){s=M(r),e=N(r,"META",{property:!0,content:!0}),i=M(r),a=N(r,"META",{name:!0,content:!0}),this.h()},h(){var r,l;F(e,"property","og:title"),F(e,"content",((r=w.og)==null?void 0:r.title)??w.title),F(a,"name","twitter:title"),F(a,"content",((l=w.og)==null?void 0:l.title)??w.title)},m(r,l){p(r,s,l),p(r,e,l),p(r,i,l),p(r,a,l)},p(r,l){l&0&&t!==(t=w.title)&&(document.title=t)},d(r){r&&(d(s),d(e),d(i),d(a))}}}function Fe(f){var a,r;let t,s,e=(w.description||((a=w.og)==null?void 0:a.description))&&Me(),i=((r=w.og)==null?void 0:r.image)&&Re();return{c(){e&&e.c(),t=R(),i&&i.c(),s=Y()},l(l){e&&e.l(l),t=M(l),i&&i.l(l),s=Y()},m(l,u){e&&e.m(l,u),p(l,t,u),i&&i.m(l,u),p(l,s,u)},p(l,u){var h,g;(w.description||(h=w.og)!=null&&h.description)&&e.p(l,u),(g=w.og)!=null&&g.image&&i.p(l,u)},d(l){l&&(d(t),d(s)),e&&e.d(l),i&&i.d(l)}}}function Me(f){let t,s,e,i,a;return{c(){t=I("meta"),s=R(),e=I("meta"),i=R(),a=I("meta"),this.h()},l(r){t=N(r,"META",{name:!0,content:!0}),s=M(r),e=N(r,"META",{property:!0,content:!0}),i=M(r),a=N(r,"META",{name:!0,content:!0}),this.h()},h(){var r,l,u;F(t,"name","description"),F(t,"content",w.description??((r=w.og)==null?void 0:r.description)),F(e,"property","og:description"),F(e,"content",((l=w.og)==null?void 0:l.description)??w.description),F(a,"name","twitter:description"),F(a,"content",((u=w.og)==null?void 0:u.description)??w.description)},m(r,l){p(r,t,l),p(r,s,l),p(r,e,l),p(r,i,l),p(r,a,l)},p:U,d(r){r&&(d(t),d(s),d(e),d(i),d(a))}}}function Re(f){let t,s,e;return{c(){t=I("meta"),s=R(),e=I("meta"),this.h()},l(i){t=N(i,"META",{property:!0,content:!0}),s=M(i),e=N(i,"META",{name:!0,content:!0}),this.h()},h(){var i,a;F(t,"property","og:image"),F(t,"content",W((i=w.og)==null?void 0:i.image)),F(e,"name","twitter:image"),F(e,"content",W((a=w.og)==null?void 0:a.image))},m(i,a){p(i,t,a),p(i,s,a),p(i,e,a)},p:U,d(i){i&&(d(t),d(s),d(e))}}}function ee(f){let t,s;return t=new oe({props:{queryID:"freshness",queryResult:f[0]}}),{c(){H(t.$$.fragment)},l(e){G(t.$$.fragment,e)},m(e,i){j(t,e,i),s=!0},p(e,i){const a={};i&1&&(a.queryResult=e[0]),t.$set(a)},i(e){s||(q(t.$$.fragment,e),s=!0)},o(e){D(t.$$.fragment,e),s=!1},d(e){V(t,e)}}}function te(f){var S,n,E,m;let t,s,e=f[2]((S=f[0][0])==null?void 0:S.results_updated)+"",i,a,r=((n=f[0][0])==null?void 0:n.districts)+"",l,u,h=f[2]((E=f[0][0])==null?void 0:E.oldest_district_update)+"",g,y,v,_=((m=f[0][0])==null?void 0:m.tcp_districts)&&re(f);return{c(){t=I("b"),s=P("VEC results as at "),i=P(e),a=P(", the latest update across "),l=P(r),u=P(" districts' first preferences (oldest "),g=P(h),y=P(")"),_&&_.c(),v=P(".")},l(c){t=N(c,"B",{});var $=ne(t);s=T($,"VEC results as at "),i=T($,e),$.forEach(d),a=T(c,", the latest update across "),l=T(c,r),u=T(c," districts' first preferences (oldest "),g=T(c,h),y=T(c,")"),_&&_.l(c),v=T(c,".")},m(c,$){p(c,t,$),z(t,s),z(t,i),p(c,a,$),p(c,l,$),p(c,u,$),p(c,g,$),p(c,y,$),_&&_.m(c,$),p(c,v,$)},p(c,$){var k,C,o,b;$&1&&e!==(e=c[2]((k=c[0][0])==null?void 0:k.results_updated)+"")&&Q(i,e),$&1&&r!==(r=((C=c[0][0])==null?void 0:C.districts)+"")&&Q(l,r),$&1&&h!==(h=c[2]((o=c[0][0])==null?void 0:o.oldest_district_update)+"")&&Q(g,h),(b=c[0][0])!=null&&b.tcp_districts?_?_.p(c,$):(_=re(c),_.c(),_.m(v.parentNode,v)):_&&(_.d(1),_=null)},d(c){c&&(d(t),d(a),d(l),d(u),d(g),d(y),d(v)),_&&_.d(c)}}}function re(f){let t,s=f[0][0].tcp_districts+"",e,i,a=f[2](f[0][0].oldest_tcp_update)+"",r,l;return{c(){t=P(", and "),e=P(s),i=P(" districts' 2CP counts (oldest "),r=P(a),l=P(")")},l(u){t=T(u,", and "),e=T(u,s),i=T(u," districts' 2CP counts (oldest "),r=T(u,a),l=T(u,")")},m(u,h){p(u,t,h),p(u,e,h),p(u,i,h),p(u,r,h),p(u,l,h)},p(u,h){h&1&&s!==(s=u[0][0].tcp_districts+"")&&Q(e,s),h&1&&a!==(a=u[2](u[0][0].oldest_tcp_update)+"")&&Q(r,a)},d(u){u&&(d(t),d(e),d(i),d(r),d(l))}}}function se(f){let t,s=f[0][0].declared+"",e,i;return{c(){t=P("Declared: "),e=P(s),i=P(" districts, whose pages show no update time.")},l(a){t=T(a,"Declared: "),e=T(a,s),i=T(a," districts, whose pages show no update time.")},m(a,r){p(a,t,r),p(a,e,r),p(a,i,r)},p(a,r){r&1&&s!==(s=a[0][0].declared+"")&&Q(e,s)},d(a){a&&(d(t),d(e),d(i))}}}function ie(f){let t;return{c(){t=P("Counts are provisional.")},l(s){t=T(s,"Counts are provisional.")},m(s,e){p(s,t,e)},d(s){s&&d(t)}}}function qe(f){var _,S,n,E;let t,s,e=f[2]((_=f[0][0])==null?void 0:_.checked)+"",i,a,r,l,u="CC BY 4.0",h,g=(!f[0][0]||f[0][0].results_updated)&&te(f),y=((S=f[0][0])==null?void 0:S.declared)&&se(f),v=(((n=f[0][0])==null?void 0:n.districts)||((E=f[0][0])==null?void 0:E.tcp_districts))&&ie();return{c(){g&&g.c(),t=R(),y&&y.c(),s=P(" Site updated from the VEC "),i=P(e),a=P(". "),v&&v.c(),r=P(" Results © Victorian Electoral Commission, "),l=I("a"),l.textContent=u,h=P("."),this.h()},l(m){g&&g.l(m),t=M(m),y&&y.l(m),s=T(m," Site updated from the VEC "),i=T(m,e),a=T(m,". "),v&&v.l(m),r=T(m," Results © Victorian Electoral Commission, "),l=N(m,"A",{href:!0,"data-svelte-h":!0}),le(l)!=="svelte-1p77iu5"&&(l.textContent=u),h=T(m,"."),this.h()},h(){F(l,"href","https://www.vec.vic.gov.au/Legal")},m(m,c){g&&g.m(m,c),p(m,t,c),y&&y.m(m,c),p(m,s,c),p(m,i,c),p(m,a,c),v&&v.m(m,c),p(m,r,c),p(m,l,c),p(m,h,c)},p(m,c){var $,k,C,o;!m[0][0]||m[0][0].results_updated?g?g.p(m,c):(g=te(m),g.c(),g.m(t.parentNode,t)):g&&(g.d(1),g=null),($=m[0][0])!=null&&$.declared?y?y.p(m,c):(y=se(m),y.c(),y.m(s.parentNode,s)):y&&(y.d(1),y=null),c&1&&e!==(e=m[2]((k=m[0][0])==null?void 0:k.checked)+"")&&Q(i,e),(C=m[0][0])!=null&&C.districts||(o=m[0][0])!=null&&o.tcp_districts?v||(v=ie(),v.c(),v.m(r.parentNode,r)):v&&(v.d(1),v=null)},d(m){m&&(d(t),d(s),d(i),d(a),d(r),d(l),d(h)),g&&g.d(m),y&&y.d(m),v&&v.d(m)}}}function ae(f){let t,s;return t=new oe({props:{queryID:"districts",queryResult:f[1]}}),{c(){H(t.$$.fragment)},l(e){G(t.$$.fragment,e)},m(e,i){j(t,e,i),s=!0},p(e,i){const a={};i&2&&(a.queryResult=e[1]),t.$set(a)},i(e){s||(q(t.$$.fragment,e),s=!0)},o(e){D(t.$$.fragment,e),s=!1},d(e){V(t,e)}}}function De(f){let t,s,e,i,a,r,l,u,h,g,y,v,_,S;return t=new L({props:{id:"district"}}),e=new L({props:{id:"candidate",title:"Leading",colGroup:"First preferences"}}),a=new L({props:{id:"party",colGroup:"First preferences"}}),l=new L({props:{id:"share_cell",title:"Share",contentType:"html",align:"right",colGroup:"First preferences"}}),h=new L({props:{id:"tcp_candidate",title:"Leading",colGroup:"2CP"}}),y=new L({props:{id:"tcp_party",title:"Party",colGroup:"2CP"}}),_=new L({props:{id:"tcp_share_cell",title:"Share",contentType:"html",align:"right",colGroup:"2CP"}}),{c(){H(t.$$.fragment),s=R(),H(e.$$.fragment),i=R(),H(a.$$.fragment),r=R(),H(l.$$.fragment),u=R(),H(h.$$.fragment),g=R(),H(y.$$.fragment),v=R(),H(_.$$.fragment)},l(n){G(t.$$.fragment,n),s=M(n),G(e.$$.fragment,n),i=M(n),G(a.$$.fragment,n),r=M(n),G(l.$$.fragment,n),u=M(n),G(h.$$.fragment,n),g=M(n),G(y.$$.fragment,n),v=M(n),G(_.$$.fragment,n)},m(n,E){j(t,n,E),p(n,s,E),j(e,n,E),p(n,i,E),j(a,n,E),p(n,r,E),j(l,n,E),p(n,u,E),j(h,n,E),p(n,g,E),j(y,n,E),p(n,v,E),j(_,n,E),S=!0},p:U,i(n){S||(q(t.$$.fragment,n),q(e.$$.fragment,n),q(a.$$.fragment,n),q(l.$$.fragment,n),q(h.$$.fragment,n),q(y.$$.fragment,n),q(_.$$.fragment,n),S=!0)},o(n){D(t.$$.fragment,n),D(e.$$.fragment,n),D(a.$$.fragment,n),D(l.$$.fragment,n),D(h.$$.fragment,n),D(y.$$.fragment,n),D(_.$$.fragment,n),S=!1},d(n){n&&(d(s),d(i),d(r),d(u),d(g),d(v)),V(t,n),V(e,n),V(a,n),V(l,n),V(h,n),V(y,n),V(_,n)}}}function Ne(f){let t,s,e,i,a,r,l,u,h,g='Every district, with its leading candidate on first preferences and on the <a href="/vic-election-2026/statewide/two-candidate-preferred/" class="markdown">two-candidate-preferred</a> (2CP) count, each over every vote type. 2CP share is of the two candidates&#39; votes; districts where the VEC hasn&#39;t published a 2CP count have no 2CP columns filled. Pick one for its results, map, competition, swing and voting centres together.',y,v,_,S,n=typeof w<"u"&&w.title&&w.hide_title!==!0&&Pe();function E(o,b){return typeof w<"u"&&w.title?Ae:Se}let c=E()(f),$=typeof w=="object"&&Fe(),k=f[0]&&ee(f);l=new Ce({props:{status:"info",$$slots:{default:[qe]},$$scope:{ctx:f}}});let C=f[1]&&ae(f);return _=new be({props:{data:f[1],link:"link",search:"true",rows:"100",$$slots:{default:[De]},$$scope:{ctx:f}}}),{c(){n&&n.c(),t=R(),c.c(),s=I("meta"),e=I("meta"),$&&$.c(),i=Y(),a=R(),k&&k.c(),r=R(),H(l.$$.fragment),u=R(),h=I("p"),h.innerHTML=g,y=R(),C&&C.c(),v=R(),H(_.$$.fragment),this.h()},l(o){n&&n.l(o),t=M(o);const b=fe("svelte-2igo1p",document.head);c.l(b),s=N(b,"META",{name:!0,content:!0}),e=N(b,"META",{name:!0,content:!0}),$&&$.l(b),i=Y(),b.forEach(d),a=M(o),k&&k.l(o),r=M(o),G(l.$$.fragment,o),u=M(o),h=N(o,"P",{class:!0,"data-svelte-h":!0}),le(h)!=="svelte-14nxcyr"&&(h.innerHTML=g),y=M(o),C&&C.l(o),v=M(o),G(_.$$.fragment,o),this.h()},h(){F(s,"name","twitter:card"),F(s,"content","summary_large_image"),F(e,"name","twitter:site"),F(e,"content","@evidence_dev"),F(h,"class","markdown")},m(o,b){n&&n.m(o,b),p(o,t,b),c.m(document.head,null),z(document.head,s),z(document.head,e),$&&$.m(document.head,null),z(document.head,i),p(o,a,b),k&&k.m(o,b),p(o,r,b),j(l,o,b),p(o,u,b),p(o,h,b),p(o,y,b),C&&C.m(o,b),p(o,v,b),j(_,o,b),S=!0},p(o,[b]){typeof w<"u"&&w.title&&w.hide_title!==!0&&n.p(o,b),c.p(o,b),typeof w=="object"&&$.p(o,b),o[0]?k?(k.p(o,b),b&1&&q(k,1)):(k=ee(o),k.c(),q(k,1),k.m(r.parentNode,r)):k&&(X(),D(k,1,1,()=>{k=null}),K());const O={};b&33554433&&(O.$$scope={dirty:b,ctx:o}),l.$set(O),o[1]?C?(C.p(o,b),b&2&&q(C,1)):(C=ae(o),C.c(),q(C,1),C.m(v.parentNode,v)):C&&(X(),D(C,1,1,()=>{C=null}),K());const A={};b&2&&(A.data=o[1]),b&33554432&&(A.$$scope={dirty:b,ctx:o}),_.$set(A)},i(o){S||(q(k),q(l.$$.fragment,o),q(C),q(_.$$.fragment,o),S=!0)},o(o){D(k),D(l.$$.fragment,o),D(C),D(_.$$.fragment,o),S=!1},d(o){o&&(d(t),d(a),d(r),d(u),d(h),d(y),d(v)),n&&n.d(o),c.d(o),d(s),d(e),$&&$.d(o),d(i),k&&k.d(o),V(l,o),C&&C.d(o),V(_,o)}}}const w={title:"Districts"};function Ie(f,t,s){let e,i;Z(f,Te,A=>s(13,e=A)),Z(f,x,A=>s(19,i=A));let{data:a}=t,{data:r={},customFormattingSettings:l,__db:u,inputs:h}=a;pe(x,i="5fdc19cfcd3103f7fbe9e19a10cbf426",i);let g=ye(we(h));ue(g.subscribe(A=>h=A)),me(ke,{getCustomFormats:()=>l.customFormats||[]});const y=(A,ce)=>Ee(u.query,A,{query_name:ce});$e(y),e.params,_e(()=>!0);let v={initialData:void 0,initialError:void 0},_=B`select * from vec.freshness`,S="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?v.initialError=r.freshness_data:v.initialData=r.freshness_data,r.freshness_columns&&(v.knownColumns=r.freshness_columns));let n,E=!1;const m=J.createReactive({callback:A=>{s(0,n=A)},execFn:y},{id:"freshness",...v});m(S,{noResolve:_,...v}),globalThis[Symbol.for("freshness")]={get value(){return n}};let c={initialData:void 0,initialError:void 0},$=B`with ranked as (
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
order by r.district`,k=`with ranked as (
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
order by r.district`;r.districts_data&&(r.districts_data instanceof Error?c.initialError=r.districts_data:c.initialData=r.districts_data,r.districts_columns&&(c.knownColumns=r.districts_columns));let C,o=!1;const b=J.createReactive({callback:A=>{s(1,C=A)},execFn:y},{id:"districts",...c});b(k,{noResolve:$,...c}),globalThis[Symbol.for("districts")]={get value(){return C}};const O=A=>A?new Date(A).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return f.$$set=A=>{"data"in A&&s(3,a=A.data)},f.$$.update=()=>{f.$$.dirty&8&&s(4,{data:r={},customFormattingSettings:l,__db:u}=a,r),f.$$.dirty&16&&ge.set(Object.keys(r).length>0),f.$$.dirty&8192&&e.params,f.$$.dirty&480&&(_||!E?_||(m(S,{noResolve:_,...v}),s(8,E=!0)):m(S,{noResolve:_})),f.$$.dirty&7680&&($||!o?$||(b(k,{noResolve:$,...c}),s(12,o=!0)):b(k,{noResolve:$}))},s(6,_=B`select * from vec.freshness`),s(7,S="select * from vec.freshness"),s(10,$=B`with ranked as (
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
order by r.district`),s(11,k=`with ranked as (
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
order by r.district`),[n,C,O,a,r,v,_,S,E,c,$,k,o,e]}class ze extends he{constructor(t){super(),ve(this,t,Ie,Ne,de,{data:3})}}export{ze as component};
