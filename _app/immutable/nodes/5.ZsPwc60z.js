import{s as ce,d,i as m,a as z,b as A,c as F,h as de,e as D,f as Y,g as ae,j as M,k as I,l as Z,m as pe,o as fe,n as ue,p as me,q as Q,r as P,t as S,u as U,v as le}from"../chunks/scheduler.BWtsWM2N.js";import{S as _e,i as he,d as N,t as q,a as R,c as K,m as V,b as j,e as G,g as X}from"../chunks/index.CNoBcPJm.js";import{D as ve,e as be,s as ye,Q as x,p as ge,b as L,a as J,r as W,C as $e}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BZM5yIkc.js";import{w as ke}from"../chunks/entry.A4mufpR3.js";import{A as we,Q as ne}from"../chunks/QueryViewer.DLzsR8kl.js";import{h as B,p as Ce}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Ee}from"../chunks/stores.B3R6wMJc.js";function Te(f){let t,i=g.title+"",e;return{c(){t=I("h1"),e=S(i),this.h()},l(s){t=D(s,"H1",{class:!0});var a=le(t);e=P(a,i),a.forEach(d),this.h()},h(){A(t,"class","title")},m(s,a){m(s,t,a),z(t,e)},p:U,d(s){s&&d(t)}}}function Pe(f){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:U,p:U,d:U}}function Se(f){let t,i,e,s,a;return document.title=t=g.title,{c(){i=M(),e=I("meta"),s=M(),a=I("meta"),this.h()},l(r){i=F(r),e=D(r,"META",{property:!0,content:!0}),s=F(r),a=D(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;A(e,"property","og:title"),A(e,"content",((r=g.og)==null?void 0:r.title)??g.title),A(a,"name","twitter:title"),A(a,"content",((o=g.og)==null?void 0:o.title)??g.title)},m(r,o){m(r,i,o),m(r,e,o),m(r,s,o),m(r,a,o)},p(r,o){o&0&&t!==(t=g.title)&&(document.title=t)},d(r){r&&(d(i),d(e),d(s),d(a))}}}function Ae(f){var a,r;let t,i,e=(g.description||((a=g.og)==null?void 0:a.description))&&Fe(),s=((r=g.og)==null?void 0:r.image)&&Me();return{c(){e&&e.c(),t=M(),s&&s.c(),i=Y()},l(o){e&&e.l(o),t=F(o),s&&s.l(o),i=Y()},m(o,u){e&&e.m(o,u),m(o,t,u),s&&s.m(o,u),m(o,i,u)},p(o,u){var p,v;(g.description||(p=g.og)!=null&&p.description)&&e.p(o,u),(v=g.og)!=null&&v.image&&s.p(o,u)},d(o){o&&(d(t),d(i)),e&&e.d(o),s&&s.d(o)}}}function Fe(f){let t,i,e,s,a;return{c(){t=I("meta"),i=M(),e=I("meta"),s=M(),a=I("meta"),this.h()},l(r){t=D(r,"META",{name:!0,content:!0}),i=F(r),e=D(r,"META",{property:!0,content:!0}),s=F(r),a=D(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,u;A(t,"name","description"),A(t,"content",g.description??((r=g.og)==null?void 0:r.description)),A(e,"property","og:description"),A(e,"content",((o=g.og)==null?void 0:o.description)??g.description),A(a,"name","twitter:description"),A(a,"content",((u=g.og)==null?void 0:u.description)??g.description)},m(r,o){m(r,t,o),m(r,i,o),m(r,e,o),m(r,s,o),m(r,a,o)},p:U,d(r){r&&(d(t),d(i),d(e),d(s),d(a))}}}function Me(f){let t,i,e;return{c(){t=I("meta"),i=M(),e=I("meta"),this.h()},l(s){t=D(s,"META",{property:!0,content:!0}),i=F(s),e=D(s,"META",{name:!0,content:!0}),this.h()},h(){var s,a;A(t,"property","og:image"),A(t,"content",J((s=g.og)==null?void 0:s.image)),A(e,"name","twitter:image"),A(e,"content",J((a=g.og)==null?void 0:a.image))},m(s,a){m(s,t,a),m(s,i,a),m(s,e,a)},p:U,d(s){s&&(d(t),d(i),d(e))}}}function ee(f){let t,i;return t=new ne({props:{queryID:"freshness",queryResult:f[0]}}),{c(){G(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,s){V(t,e,s),i=!0},p(e,s){const a={};s&1&&(a.queryResult=e[0]),t.$set(a)},i(e){i||(R(t.$$.fragment,e),i=!0)},o(e){q(t.$$.fragment,e),i=!1},d(e){N(t,e)}}}function te(f){var y,n,C,H;let t,i,e=f[2]((y=f[0][0])==null?void 0:y.results_updated)+"",s,a,r=((n=f[0][0])==null?void 0:n.districts)+"",o,u,p=f[2]((C=f[0][0])==null?void 0:C.oldest_district_update)+"",v,E,$,l=((H=f[0][0])==null?void 0:H.tcp_districts)&&re(f);return{c(){t=I("b"),i=S("VEC results as at "),s=S(e),a=S(", the latest update across "),o=S(r),u=S(" districts' first preferences (oldest "),v=S(p),E=S(")"),l&&l.c(),$=S(".")},l(_){t=D(_,"B",{});var b=le(t);i=P(b,"VEC results as at "),s=P(b,e),b.forEach(d),a=P(_,", the latest update across "),o=P(_,r),u=P(_," districts' first preferences (oldest "),v=P(_,p),E=P(_,")"),l&&l.l(_),$=P(_,".")},m(_,b){m(_,t,b),z(t,i),z(t,s),m(_,a,b),m(_,o,b),m(_,u,b),m(_,v,b),m(_,E,b),l&&l.m(_,b),m(_,$,b)},p(_,b){var k,w,c,h;b&1&&e!==(e=_[2]((k=_[0][0])==null?void 0:k.results_updated)+"")&&Q(s,e),b&1&&r!==(r=((w=_[0][0])==null?void 0:w.districts)+"")&&Q(o,r),b&1&&p!==(p=_[2]((c=_[0][0])==null?void 0:c.oldest_district_update)+"")&&Q(v,p),(h=_[0][0])!=null&&h.tcp_districts?l?l.p(_,b):(l=re(_),l.c(),l.m($.parentNode,$)):l&&(l.d(1),l=null)},d(_){_&&(d(t),d(a),d(o),d(u),d(v),d(E),d($)),l&&l.d(_)}}}function re(f){let t,i=f[0][0].tcp_districts+"",e,s,a=f[2](f[0][0].oldest_tcp_update)+"",r,o;return{c(){t=S(", and "),e=S(i),s=S(" districts' 2CP counts (oldest "),r=S(a),o=S(")")},l(u){t=P(u,", and "),e=P(u,i),s=P(u," districts' 2CP counts (oldest "),r=P(u,a),o=P(u,")")},m(u,p){m(u,t,p),m(u,e,p),m(u,s,p),m(u,r,p),m(u,o,p)},p(u,p){p&1&&i!==(i=u[0][0].tcp_districts+"")&&Q(e,i),p&1&&a!==(a=u[2](u[0][0].oldest_tcp_update)+"")&&Q(r,a)},d(u){u&&(d(t),d(e),d(s),d(r),d(o))}}}function se(f){let t,i=f[0][0].declared+"",e,s;return{c(){t=S("Declared: "),e=S(i),s=S(" districts, whose pages show no update time.")},l(a){t=P(a,"Declared: "),e=P(a,i),s=P(a," districts, whose pages show no update time.")},m(a,r){m(a,t,r),m(a,e,r),m(a,s,r)},p(a,r){r&1&&i!==(i=a[0][0].declared+"")&&Q(e,i)},d(a){a&&(d(t),d(e),d(s))}}}function Re(f){var E,$;let t,i,e=f[2]((E=f[0][0])==null?void 0:E.checked)+"",s,a,r,o="CC BY 4.0",u,p=(!f[0][0]||f[0][0].results_updated)&&te(f),v=(($=f[0][0])==null?void 0:$.declared)&&se(f);return{c(){p&&p.c(),t=M(),v&&v.c(),i=S(" Last checked "),s=S(e),a=S("; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),r=I("a"),r.textContent=o,u=S("."),this.h()},l(l){p&&p.l(l),t=F(l),v&&v.l(l),i=P(l," Last checked "),s=P(l,e),a=P(l,"; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, "),r=D(l,"A",{href:!0,"data-svelte-h":!0}),ae(r)!=="svelte-1p77iu5"&&(r.textContent=o),u=P(l,"."),this.h()},h(){A(r,"href","https://www.vec.vic.gov.au/Legal")},m(l,y){p&&p.m(l,y),m(l,t,y),v&&v.m(l,y),m(l,i,y),m(l,s,y),m(l,a,y),m(l,r,y),m(l,u,y)},p(l,y){var n,C;!l[0][0]||l[0][0].results_updated?p?p.p(l,y):(p=te(l),p.c(),p.m(t.parentNode,t)):p&&(p.d(1),p=null),(n=l[0][0])!=null&&n.declared?v?v.p(l,y):(v=se(l),v.c(),v.m(i.parentNode,i)):v&&(v.d(1),v=null),y&1&&e!==(e=l[2]((C=l[0][0])==null?void 0:C.checked)+"")&&Q(s,e)},d(l){l&&(d(t),d(i),d(s),d(a),d(r),d(u)),p&&p.d(l),v&&v.d(l)}}}function ie(f){let t,i;return t=new ne({props:{queryID:"districts",queryResult:f[1]}}),{c(){G(t.$$.fragment)},l(e){j(t.$$.fragment,e)},m(e,s){V(t,e,s),i=!0},p(e,s){const a={};s&2&&(a.queryResult=e[1]),t.$set(a)},i(e){i||(R(t.$$.fragment,e),i=!0)},o(e){q(t.$$.fragment,e),i=!1},d(e){N(t,e)}}}function qe(f){let t,i,e,s,a,r,o,u,p,v,E,$,l,y;return t=new L({props:{id:"district"}}),e=new L({props:{id:"candidate",title:"Leading",colGroup:"First preferences"}}),a=new L({props:{id:"party",colGroup:"First preferences"}}),o=new L({props:{id:"share_cell",title:"Share",contentType:"html",align:"right",colGroup:"First preferences"}}),p=new L({props:{id:"tcp_candidate",title:"Leading",colGroup:"2CP"}}),E=new L({props:{id:"tcp_party",title:"Party",colGroup:"2CP"}}),l=new L({props:{id:"tcp_share_cell",title:"Share",contentType:"html",align:"right",colGroup:"2CP"}}),{c(){G(t.$$.fragment),i=M(),G(e.$$.fragment),s=M(),G(a.$$.fragment),r=M(),G(o.$$.fragment),u=M(),G(p.$$.fragment),v=M(),G(E.$$.fragment),$=M(),G(l.$$.fragment)},l(n){j(t.$$.fragment,n),i=F(n),j(e.$$.fragment,n),s=F(n),j(a.$$.fragment,n),r=F(n),j(o.$$.fragment,n),u=F(n),j(p.$$.fragment,n),v=F(n),j(E.$$.fragment,n),$=F(n),j(l.$$.fragment,n)},m(n,C){V(t,n,C),m(n,i,C),V(e,n,C),m(n,s,C),V(a,n,C),m(n,r,C),V(o,n,C),m(n,u,C),V(p,n,C),m(n,v,C),V(E,n,C),m(n,$,C),V(l,n,C),y=!0},p:U,i(n){y||(R(t.$$.fragment,n),R(e.$$.fragment,n),R(a.$$.fragment,n),R(o.$$.fragment,n),R(p.$$.fragment,n),R(E.$$.fragment,n),R(l.$$.fragment,n),y=!0)},o(n){q(t.$$.fragment,n),q(e.$$.fragment,n),q(a.$$.fragment,n),q(o.$$.fragment,n),q(p.$$.fragment,n),q(E.$$.fragment,n),q(l.$$.fragment,n),y=!1},d(n){n&&(d(i),d(s),d(r),d(u),d(v),d($)),N(t,n),N(e,n),N(a,n),N(o,n),N(p,n),N(E,n),N(l,n)}}}function De(f){let t,i,e,s,a,r,o,u,p,v='Every district, with its leading candidate on first preferences and on the <a href="/vic-election-2026/statewide/two-candidate-preferred/" class="markdown">two-candidate-preferred</a> (2CP) count, each over every vote type. 2CP share is of the two candidates&#39; votes; districts where the VEC hasn&#39;t published a 2CP count have no 2CP columns filled. Pick one for its results, map, competition, swing and voting centres together.',E,$,l,y,n=typeof g<"u"&&g.title&&g.hide_title!==!0&&Te();function C(c,h){return typeof g<"u"&&g.title?Se:Pe}let _=C()(f),b=typeof g=="object"&&Ae(),k=f[0]&&ee(f);o=new we({props:{status:"info",$$slots:{default:[Re]},$$scope:{ctx:f}}});let w=f[1]&&ie(f);return l=new ve({props:{data:f[1],link:"link",search:"true",rows:"100",$$slots:{default:[qe]},$$scope:{ctx:f}}}),{c(){n&&n.c(),t=M(),_.c(),i=I("meta"),e=I("meta"),b&&b.c(),s=Y(),a=M(),k&&k.c(),r=M(),G(o.$$.fragment),u=M(),p=I("p"),p.innerHTML=v,E=M(),w&&w.c(),$=M(),G(l.$$.fragment),this.h()},l(c){n&&n.l(c),t=F(c);const h=de("svelte-2igo1p",document.head);_.l(h),i=D(h,"META",{name:!0,content:!0}),e=D(h,"META",{name:!0,content:!0}),b&&b.l(h),s=Y(),h.forEach(d),a=F(c),k&&k.l(c),r=F(c),j(o.$$.fragment,c),u=F(c),p=D(c,"P",{class:!0,"data-svelte-h":!0}),ae(p)!=="svelte-14nxcyr"&&(p.innerHTML=v),E=F(c),w&&w.l(c),$=F(c),j(l.$$.fragment,c),this.h()},h(){A(i,"name","twitter:card"),A(i,"content","summary_large_image"),A(e,"name","twitter:site"),A(e,"content","@evidence_dev"),A(p,"class","markdown")},m(c,h){n&&n.m(c,h),m(c,t,h),_.m(document.head,null),z(document.head,i),z(document.head,e),b&&b.m(document.head,null),z(document.head,s),m(c,a,h),k&&k.m(c,h),m(c,r,h),V(o,c,h),m(c,u,h),m(c,p,h),m(c,E,h),w&&w.m(c,h),m(c,$,h),V(l,c,h),y=!0},p(c,[h]){typeof g<"u"&&g.title&&g.hide_title!==!0&&n.p(c,h),_.p(c,h),typeof g=="object"&&b.p(c,h),c[0]?k?(k.p(c,h),h&1&&R(k,1)):(k=ee(c),k.c(),R(k,1),k.m(r.parentNode,r)):k&&(X(),q(k,1,1,()=>{k=null}),K());const O={};h&33554433&&(O.$$scope={dirty:h,ctx:c}),o.$set(O),c[1]?w?(w.p(c,h),h&2&&R(w,1)):(w=ie(c),w.c(),R(w,1),w.m($.parentNode,$)):w&&(X(),q(w,1,1,()=>{w=null}),K());const T={};h&2&&(T.data=c[1]),h&33554432&&(T.$$scope={dirty:h,ctx:c}),l.$set(T)},i(c){y||(R(k),R(o.$$.fragment,c),R(w),R(l.$$.fragment,c),y=!0)},o(c){q(k),q(o.$$.fragment,c),q(w),q(l.$$.fragment,c),y=!1},d(c){c&&(d(t),d(a),d(r),d(u),d(p),d(E),d($)),n&&n.d(c),_.d(c),d(i),d(e),b&&b.d(c),d(s),k&&k.d(c),N(o,c),w&&w.d(c),N(l,c)}}}const g={title:"Districts"};function Ie(f,t,i){let e,s;Z(f,Ee,T=>i(13,e=T)),Z(f,W,T=>i(19,s=T));let{data:a}=t,{data:r={},customFormattingSettings:o,__db:u,inputs:p}=a;pe(W,s="5fdc19cfcd3103f7fbe9e19a10cbf426",s);let v=be(ke(p));fe(v.subscribe(T=>p=T)),ue($e,{getCustomFormats:()=>o.customFormats||[]});const E=(T,oe)=>Ce(u.query,T,{query_name:oe});ye(E),e.params,me(()=>!0);let $={initialData:void 0,initialError:void 0},l=B`select * from vec.freshness`,y="select * from vec.freshness";r.freshness_data&&(r.freshness_data instanceof Error?$.initialError=r.freshness_data:$.initialData=r.freshness_data,r.freshness_columns&&($.knownColumns=r.freshness_columns));let n,C=!1;const H=x.createReactive({callback:T=>{i(0,n=T)},execFn:E},{id:"freshness",...$});H(y,{noResolve:l,...$}),globalThis[Symbol.for("freshness")]={get value(){return n}};let _={initialData:void 0,initialError:void 0},b=B`with ranked as (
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
order by r.district`;r.districts_data&&(r.districts_data instanceof Error?_.initialError=r.districts_data:_.initialData=r.districts_data,r.districts_columns&&(_.knownColumns=r.districts_columns));let w,c=!1;const h=x.createReactive({callback:T=>{i(1,w=T)},execFn:E},{id:"districts",..._});h(k,{noResolve:b,..._}),globalThis[Symbol.for("districts")]={get value(){return w}};const O=T=>T?new Date(T).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return f.$$set=T=>{"data"in T&&i(3,a=T.data)},f.$$.update=()=>{f.$$.dirty&8&&i(4,{data:r={},customFormattingSettings:o,__db:u}=a,r),f.$$.dirty&16&&ge.set(Object.keys(r).length>0),f.$$.dirty&8192&&e.params,f.$$.dirty&480&&(l||!C?l||(H(y,{noResolve:l,...$}),i(8,C=!0)):H(y,{noResolve:l})),f.$$.dirty&7680&&(b||!c?b||(h(k,{noResolve:b,..._}),i(12,c=!0)):h(k,{noResolve:b}))},i(6,l=B`select * from vec.freshness`),i(7,y="select * from vec.freshness"),i(10,b=B`with ranked as (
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
order by r.district`),i(11,k=`with ranked as (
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
order by r.district`),[n,w,O,a,r,$,l,y,C,_,b,k,c,e]}class Ue extends _e{constructor(t){super(),he(this,t,Ie,De,ce,{data:3})}}export{Ue as component};
