import{s as rt,d as u,b as B,i as p,a as Re,c as R,h as st,e as te,f as Se,g as et,v as Ie,j as E,k as re,l as Ue,m as at,o as it,n as nt,p as lt,q as Ee,r as G,t as Y,u as ae}from"../chunks/scheduler.BWtsWM2N.js";import{S as ot,i as ft,d as q,t as v,a as $,c as ge,m as T,b as C,e as S,g as ye}from"../chunks/index.CNoBcPJm.js";import{e as dt,s as ct,Q as ke,p as ut,D as tt,a as Be,b as Z,r as Oe,C as mt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.dOERMqaJ.js";import{w as pt}from"../chunks/entry.v3ytE-Dz.js";import{A as _t,Q as qe}from"../chunks/QueryViewer.DHx1NTS3.js";import{h as se,p as $t}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{D as Ce,a as _e}from"../chunks/Dropdown.C_e2lTe1.js";import{p as ht}from"../chunks/stores.Bk18RQnz.js";import{S as vt}from"../chunks/Slider.BuQN83ws.js";function wt(o){let t,s=N.title+"",e;return{c(){t=re("h1"),e=Y(s),this.h()},l(i){t=te(i,"H1",{class:!0});var a=Ie(t);e=G(a,s),a.forEach(u),this.h()},h(){B(t,"class","title")},m(i,a){p(i,t,a),Re(t,e)},p:ae,d(i){i&&u(t)}}}function gt(o){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ae,p:ae,d:ae}}function yt(o){let t,s,e,i,a;return document.title=t=N.title,{c(){s=E(),e=re("meta"),i=E(),a=re("meta"),this.h()},l(l){s=R(l),e=te(l,"META",{property:!0,content:!0}),i=R(l),a=te(l,"META",{name:!0,content:!0}),this.h()},h(){var l,c;B(e,"property","og:title"),B(e,"content",((l=N.og)==null?void 0:l.title)??N.title),B(a,"name","twitter:title"),B(a,"content",((c=N.og)==null?void 0:c.title)??N.title)},m(l,c){p(l,s,c),p(l,e,c),p(l,i,c),p(l,a,c)},p(l,c){c&0&&t!==(t=N.title)&&(document.title=t)},d(l){l&&(u(s),u(e),u(i),u(a))}}}function bt(o){var a,l;let t,s,e=(N.description||((a=N.og)==null?void 0:a.description))&&kt(),i=((l=N.og)==null?void 0:l.image)&&Rt();return{c(){e&&e.c(),t=E(),i&&i.c(),s=Se()},l(c){e&&e.l(c),t=R(c),i&&i.l(c),s=Se()},m(c,w){e&&e.m(c,w),p(c,t,w),i&&i.m(c,w),p(c,s,w)},p(c,w){var n,k;(N.description||(n=N.og)!=null&&n.description)&&e.p(c,w),(k=N.og)!=null&&k.image&&i.p(c,w)},d(c){c&&(u(t),u(s)),e&&e.d(c),i&&i.d(c)}}}function kt(o){let t,s,e,i,a;return{c(){t=re("meta"),s=E(),e=re("meta"),i=E(),a=re("meta"),this.h()},l(l){t=te(l,"META",{name:!0,content:!0}),s=R(l),e=te(l,"META",{property:!0,content:!0}),i=R(l),a=te(l,"META",{name:!0,content:!0}),this.h()},h(){var l,c,w;B(t,"name","description"),B(t,"content",N.description??((l=N.og)==null?void 0:l.description)),B(e,"property","og:description"),B(e,"content",((c=N.og)==null?void 0:c.description)??N.description),B(a,"name","twitter:description"),B(a,"content",((w=N.og)==null?void 0:w.description)??N.description)},m(l,c){p(l,t,c),p(l,s,c),p(l,e,c),p(l,i,c),p(l,a,c)},p:ae,d(l){l&&(u(t),u(s),u(e),u(i),u(a))}}}function Rt(o){let t,s,e;return{c(){t=re("meta"),s=E(),e=re("meta"),this.h()},l(i){t=te(i,"META",{property:!0,content:!0}),s=R(i),e=te(i,"META",{name:!0,content:!0}),this.h()},h(){var i,a;B(t,"property","og:image"),B(t,"content",Be((i=N.og)==null?void 0:i.image)),B(e,"name","twitter:image"),B(e,"content",Be((a=N.og)==null?void 0:a.image))},m(i,a){p(i,t,a),p(i,s,a),p(i,e,a)},p:ae,d(i){i&&(u(t),u(s),u(e))}}}function Qe(o){let t,s;return t=new qe({props:{queryID:"freshness",queryResult:o[1]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&2&&(a.queryResult=e[1]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function ze(o){var L,I,M,h;let t,s,e=o[8]((L=o[1][0])==null?void 0:L.results_updated)+"",i,a,l=((I=o[1][0])==null?void 0:I.districts)+"",c,w,n=o[8]((M=o[1][0])==null?void 0:M.oldest_district_update)+"",k,g,D,y=((h=o[1][0])==null?void 0:h.tcp_districts)&&je(o);return{c(){t=re("b"),s=Y("VEC results as at "),i=Y(e),a=Y(", the latest update across "),c=Y(l),w=Y(" districts' first preferences (oldest "),k=Y(n),g=Y(")"),y&&y.c(),D=Y(".")},l(_){t=te(_,"B",{});var b=Ie(t);s=G(b,"VEC results as at "),i=G(b,e),b.forEach(u),a=G(_,", the latest update across "),c=G(_,l),w=G(_," districts' first preferences (oldest "),k=G(_,n),g=G(_,")"),y&&y.l(_),D=G(_,".")},m(_,b){p(_,t,b),Re(t,s),Re(t,i),p(_,a,b),p(_,c,b),p(_,w,b),p(_,k,b),p(_,g,b),y&&y.m(_,b),p(_,D,b)},p(_,b){var V,f,F,d;b[0]&2&&e!==(e=_[8]((V=_[1][0])==null?void 0:V.results_updated)+"")&&Ee(i,e),b[0]&2&&l!==(l=((f=_[1][0])==null?void 0:f.districts)+"")&&Ee(c,l),b[0]&2&&n!==(n=_[8]((F=_[1][0])==null?void 0:F.oldest_district_update)+"")&&Ee(k,n),(d=_[1][0])!=null&&d.tcp_districts?y?y.p(_,b):(y=je(_),y.c(),y.m(D.parentNode,D)):y&&(y.d(1),y=null)},d(_){_&&(u(t),u(a),u(c),u(w),u(k),u(g),u(D)),y&&y.d(_)}}}function je(o){let t,s=o[1][0].tcp_districts+"",e,i,a=o[8](o[1][0].oldest_tcp_update)+"",l,c;return{c(){t=Y(", and "),e=Y(s),i=Y(" districts' 2CP counts (oldest "),l=Y(a),c=Y(")")},l(w){t=G(w,", and "),e=G(w,s),i=G(w," districts' 2CP counts (oldest "),l=G(w,a),c=G(w,")")},m(w,n){p(w,t,n),p(w,e,n),p(w,i,n),p(w,l,n),p(w,c,n)},p(w,n){n[0]&2&&s!==(s=w[1][0].tcp_districts+"")&&Ee(e,s),n[0]&2&&a!==(a=w[8](w[1][0].oldest_tcp_update)+"")&&Ee(l,a)},d(w){w&&(u(t),u(e),u(i),u(l),u(c))}}}function Ge(o){let t,s=o[1][0].declared+"",e,i;return{c(){t=Y("Declared: "),e=Y(s),i=Y(" districts, whose pages show no update time.")},l(a){t=G(a,"Declared: "),e=G(a,s),i=G(a," districts, whose pages show no update time.")},m(a,l){p(a,t,l),p(a,e,l),p(a,i,l)},p(a,l){l[0]&2&&s!==(s=a[1][0].declared+"")&&Ee(e,s)},d(a){a&&(u(t),u(e),u(i))}}}function Ye(o){let t;return{c(){t=Y("Counts are provisional.")},l(s){t=G(s,"Counts are provisional.")},m(s,e){p(s,t,e)},d(s){s&&u(t)}}}function Et(o){var y,L,I,M;let t,s,e=o[8]((y=o[1][0])==null?void 0:y.checked)+"",i,a,l,c,w="CC BY 4.0",n,k=(!o[1][0]||o[1][0].results_updated)&&ze(o),g=((L=o[1][0])==null?void 0:L.declared)&&Ge(o),D=(((I=o[1][0])==null?void 0:I.districts)||((M=o[1][0])==null?void 0:M.tcp_districts))&&Ye();return{c(){k&&k.c(),t=E(),g&&g.c(),s=Y(" Site updated from the VEC "),i=Y(e),a=Y(". "),D&&D.c(),l=Y(" Results © Victorian Electoral Commission, "),c=re("a"),c.textContent=w,n=Y("."),this.h()},l(h){k&&k.l(h),t=R(h),g&&g.l(h),s=G(h," Site updated from the VEC "),i=G(h,e),a=G(h,". "),D&&D.l(h),l=G(h," Results © Victorian Electoral Commission, "),c=te(h,"A",{href:!0,"data-svelte-h":!0}),et(c)!=="svelte-1p77iu5"&&(c.textContent=w),n=G(h,"."),this.h()},h(){B(c,"href","https://www.vec.vic.gov.au/Legal")},m(h,_){k&&k.m(h,_),p(h,t,_),g&&g.m(h,_),p(h,s,_),p(h,i,_),p(h,a,_),D&&D.m(h,_),p(h,l,_),p(h,c,_),p(h,n,_)},p(h,_){var b,V,f,F;!h[1][0]||h[1][0].results_updated?k?k.p(h,_):(k=ze(h),k.c(),k.m(t.parentNode,t)):k&&(k.d(1),k=null),(b=h[1][0])!=null&&b.declared?g?g.p(h,_):(g=Ge(h),g.c(),g.m(s.parentNode,s)):g&&(g.d(1),g=null),_[0]&2&&e!==(e=h[8]((V=h[1][0])==null?void 0:V.checked)+"")&&Ee(i,e),(f=h[1][0])!=null&&f.districts||(F=h[1][0])!=null&&F.tcp_districts?D||(D=Ye(),D.c(),D.m(l.parentNode,l)):D&&(D.d(1),D=null)},d(h){h&&(u(t),u(s),u(i),u(a),u(l),u(c),u(n)),k&&k.d(h),g&&g.d(h),D&&D.d(h)}}}function Ze(o){let t,s;return t=new qe({props:{queryID:"districts",queryResult:o[2]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&4&&(a.queryResult=e[2]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Ke(o){let t,s;return t=new qe({props:{queryID:"parties",queryResult:o[3]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&8&&(a.queryResult=e[3]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Xe(o){let t,s;return t=new qe({props:{queryID:"candidates",queryResult:o[4]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&16&&(a.queryResult=e[4]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Je(o){let t,s;return t=new qe({props:{queryID:"sections",queryResult:o[5]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&32&&(a.queryResult=e[5]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function qt(o){let t,s,e,i;return t=new _e({props:{value:"district",valueLabel:"Districts"}}),e=new _e({props:{value:"centre",valueLabel:"Voting centres"}}),{c(){S(t.$$.fragment),s=E(),S(e.$$.fragment)},l(a){C(t.$$.fragment,a),s=R(a),C(e.$$.fragment,a)},m(a,l){T(t,a,l),p(a,s,l),T(e,a,l),i=!0},p:ae,i(a){i||($(t.$$.fragment,a),$(e.$$.fragment,a),i=!0)},o(a){v(t.$$.fragment,a),v(e.$$.fragment,a),i=!1},d(a){a&&u(s),q(t,a),q(e,a)}}}function Tt(o){let t,s;return t=new _e({props:{value:"%",valueLabel:"All districts"}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p:ae,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Ct(o){let t,s;return t=new _e({props:{value:"%",valueLabel:"All parties"}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p:ae,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function St(o){let t,s;return t=new _e({props:{value:"%",valueLabel:"All candidates"}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p:ae,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Dt(o){let t,s;return t=new _e({props:{value:"%",valueLabel:"All vote types"}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p:ae,i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Ft(o){let t,s,e,i,a,l,c,w;return t=new _e({props:{value:"all",valueLabel:"Every candidate"}}),e=new _e({props:{value:"lead",valueLabel:"Leading candidate"}}),a=new _e({props:{value:"gain",valueLabel:"Biggest gain"}}),c=new _e({props:{value:"loss",valueLabel:"Biggest loss"}}),{c(){S(t.$$.fragment),s=E(),S(e.$$.fragment),i=E(),S(a.$$.fragment),l=E(),S(c.$$.fragment)},l(n){C(t.$$.fragment,n),s=R(n),C(e.$$.fragment,n),i=R(n),C(a.$$.fragment,n),l=R(n),C(c.$$.fragment,n)},m(n,k){T(t,n,k),p(n,s,k),T(e,n,k),p(n,i,k),T(a,n,k),p(n,l,k),T(c,n,k),w=!0},p:ae,i(n){w||($(t.$$.fragment,n),$(e.$$.fragment,n),$(a.$$.fragment,n),$(c.$$.fragment,n),w=!0)},o(n){v(t.$$.fragment,n),v(e.$$.fragment,n),v(a.$$.fragment,n),v(c.$$.fragment,n),w=!1},d(n){n&&(u(s),u(i),u(l)),q(t,n),q(e,n),q(a,n),q(c,n)}}}function We(o){let t,s;return t=new qe({props:{queryID:"district_shares",queryResult:o[6]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&64&&(a.queryResult=e[6]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function xe(o){let t,s;return t=new qe({props:{queryID:"centre_shares",queryResult:o[7]}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&128&&(a.queryResult=e[7]),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function At(o){let t,s;return t=new tt({props:{data:o[6],search:"true",rows:"50",link:"link",$$slots:{default:[Nt]},$$scope:{ctx:o}}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&64&&(a.data=e[6]),i[1]&16777216&&(a.$$scope={dirty:i,ctx:e}),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function It(o){let t,s;return t=new tt({props:{data:o[7],search:"true",rows:"50",$$slots:{default:[Vt]},$$scope:{ctx:o}}}),{c(){S(t.$$.fragment)},l(e){C(t.$$.fragment,e)},m(e,i){T(t,e,i),s=!0},p(e,i){const a={};i[0]&128&&(a.data=e[7]),i[1]&16777216&&(a.$$scope={dirty:i,ctx:e}),t.$set(a)},i(e){s||($(t.$$.fragment,e),s=!0)},o(e){v(t.$$.fragment,e),s=!1},d(e){q(t,e)}}}function Nt(o){let t,s,e,i,a,l,c,w,n,k,g,D,y,L,I,M,h,_,b,V;return t=new Z({props:{id:"candidate"}}),e=new Z({props:{id:"party"}}),a=new Z({props:{id:"district"}}),c=new Z({props:{id:"ranking",title:"Rank"}}),n=new Z({props:{id:"votes",fmt:"num0"}}),g=new Z({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),y=new Z({props:{id:"reporting",title:"Counts reporting",fmt:"pct0"}}),I=new Z({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),h=new Z({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),b=new Z({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),{c(){S(t.$$.fragment),s=E(),S(e.$$.fragment),i=E(),S(a.$$.fragment),l=E(),S(c.$$.fragment),w=E(),S(n.$$.fragment),k=E(),S(g.$$.fragment),D=E(),S(y.$$.fragment),L=E(),S(I.$$.fragment),M=E(),S(h.$$.fragment),_=E(),S(b.$$.fragment)},l(f){C(t.$$.fragment,f),s=R(f),C(e.$$.fragment,f),i=R(f),C(a.$$.fragment,f),l=R(f),C(c.$$.fragment,f),w=R(f),C(n.$$.fragment,f),k=R(f),C(g.$$.fragment,f),D=R(f),C(y.$$.fragment,f),L=R(f),C(I.$$.fragment,f),M=R(f),C(h.$$.fragment,f),_=R(f),C(b.$$.fragment,f)},m(f,F){T(t,f,F),p(f,s,F),T(e,f,F),p(f,i,F),T(a,f,F),p(f,l,F),T(c,f,F),p(f,w,F),T(n,f,F),p(f,k,F),T(g,f,F),p(f,D,F),T(y,f,F),p(f,L,F),T(I,f,F),p(f,M,F),T(h,f,F),p(f,_,F),T(b,f,F),V=!0},p:ae,i(f){V||($(t.$$.fragment,f),$(e.$$.fragment,f),$(a.$$.fragment,f),$(c.$$.fragment,f),$(n.$$.fragment,f),$(g.$$.fragment,f),$(y.$$.fragment,f),$(I.$$.fragment,f),$(h.$$.fragment,f),$(b.$$.fragment,f),V=!0)},o(f){v(t.$$.fragment,f),v(e.$$.fragment,f),v(a.$$.fragment,f),v(c.$$.fragment,f),v(n.$$.fragment,f),v(g.$$.fragment,f),v(y.$$.fragment,f),v(I.$$.fragment,f),v(h.$$.fragment,f),v(b.$$.fragment,f),V=!1},d(f){f&&(u(s),u(i),u(l),u(w),u(k),u(D),u(L),u(M),u(_)),q(t,f),q(e,f),q(a,f),q(c,f),q(n,f),q(g,f),q(y,f),q(I,f),q(h,f),q(b,f)}}}function Vt(o){let t,s,e,i,a,l,c,w,n,k,g,D,y,L,I,M,h,_,b,V,f,F;return t=new Z({props:{id:"candidate"}}),e=new Z({props:{id:"party"}}),a=new Z({props:{id:"district"}}),c=new Z({props:{id:"venue",title:"Voting centre"}}),n=new Z({props:{id:"ranking",title:"Rank"}}),g=new Z({props:{id:"votes",fmt:"num0"}}),y=new Z({props:{id:"formal",title:"Formal votes",fmt:"num0"}}),I=new Z({props:{id:"share_cell",title:"Share",contentType:"html",align:"right"}}),h=new Z({props:{id:"prior_share",title:"2022",fmt:"pct1"}}),b=new Z({props:{id:"swing",title:"Swing",fmt:"+0.0;-0.0;0.0"}}),f=new Z({props:{id:"prior_venue",title:"2022 centre"}}),{c(){S(t.$$.fragment),s=E(),S(e.$$.fragment),i=E(),S(a.$$.fragment),l=E(),S(c.$$.fragment),w=E(),S(n.$$.fragment),k=E(),S(g.$$.fragment),D=E(),S(y.$$.fragment),L=E(),S(I.$$.fragment),M=E(),S(h.$$.fragment),_=E(),S(b.$$.fragment),V=E(),S(f.$$.fragment)},l(d){C(t.$$.fragment,d),s=R(d),C(e.$$.fragment,d),i=R(d),C(a.$$.fragment,d),l=R(d),C(c.$$.fragment,d),w=R(d),C(n.$$.fragment,d),k=R(d),C(g.$$.fragment,d),D=R(d),C(y.$$.fragment,d),L=R(d),C(I.$$.fragment,d),M=R(d),C(h.$$.fragment,d),_=R(d),C(b.$$.fragment,d),V=R(d),C(f.$$.fragment,d)},m(d,A){T(t,d,A),p(d,s,A),T(e,d,A),p(d,i,A),T(a,d,A),p(d,l,A),T(c,d,A),p(d,w,A),T(n,d,A),p(d,k,A),T(g,d,A),p(d,D,A),T(y,d,A),p(d,L,A),T(I,d,A),p(d,M,A),T(h,d,A),p(d,_,A),T(b,d,A),p(d,V,A),T(f,d,A),F=!0},p:ae,i(d){F||($(t.$$.fragment,d),$(e.$$.fragment,d),$(a.$$.fragment,d),$(c.$$.fragment,d),$(n.$$.fragment,d),$(g.$$.fragment,d),$(y.$$.fragment,d),$(I.$$.fragment,d),$(h.$$.fragment,d),$(b.$$.fragment,d),$(f.$$.fragment,d),F=!0)},o(d){v(t.$$.fragment,d),v(e.$$.fragment,d),v(a.$$.fragment,d),v(c.$$.fragment,d),v(n.$$.fragment,d),v(g.$$.fragment,d),v(y.$$.fragment,d),v(I.$$.fragment,d),v(h.$$.fragment,d),v(b.$$.fragment,d),v(f.$$.fragment,d),F=!1},d(d){d&&(u(s),u(i),u(l),u(w),u(k),u(D),u(L),u(M),u(_),u(V)),q(t,d),q(e,d),q(a,d),q(c,d),q(n,d),q(g,d),q(y,d),q(I,d),q(h,d),q(b,d),q(f,d)}}}function Lt(o){let t,s,e,i,a,l,c,w,n,k=`Legislative Assembly first preferences, one row per candidate in each district (the VEC's published totals over every vote type, which the load checks the centres add up to) or at each voting centre and vote type (section subtotals excluded). Share is of formal votes. Swing is the change in share, in percentage points, since 2022: from the district's 2022 result (the boundaries haven't changed), or at the same place, for election-day centres in the same building as a 2022 one, else with the same name (within 1 km), else the nearest within 300 m, each 2022 centre matched at most once, and declaration votes by type. Parties match by registered name, independents by name. Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. Early and postal votes are counted later than election-day votes, so swings can shift during the count. Rank is the candidate's place by votes in the district or at the centre. Counts reporting is the share of a district's centres and vote types with any votes; some, such as "Other early votes", may stay at zero. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per district or centre: the candidate with the most votes, or whose share rose or fell most among those with a 2022 comparison. The party and candidate filters then pick the districts or centres where that party or candidate leads, or gained or lost most.`,g,D,y,L,I,M,h,_,b,V,f,F,d,A,J,de,$e,le,he,W,x,ce,ve,ue,me,K,X,oe,pe,ie=typeof N<"u"&&N.title&&N.hide_title!==!0&&wt();function De(r,m){return typeof N<"u"&&N.title?yt:gt}let ne=De()(o),ee=typeof N=="object"&&bt(),O=o[1]&&Qe(o);c=new _t({props:{status:"info",$$slots:{default:[Et]},$$scope:{ctx:o}}});let Q=o[2]&&Ze(o),z=o[3]&&Ke(o),P=o[4]&&Xe(o),H=o[5]&&Je(o);M=new Ce({props:{name:"level",title:"Rows",defaultValue:"district",$$slots:{default:[qt]},$$scope:{ctx:o}}}),_=new Ce({props:{name:"district",data:o[2],value:"value",label:"label",title:"District",defaultValue:"%",$$slots:{default:[Tt]},$$scope:{ctx:o}}}),V=new Ce({props:{name:"party",data:o[3],value:"value",label:"label",title:"Party",defaultValue:"%",$$slots:{default:[Ct]},$$scope:{ctx:o}}}),d=new Ce({props:{name:"candidate",data:o[4],value:"value",label:"label",title:"Candidate",defaultValue:"%",$$slots:{default:[St]},$$scope:{ctx:o}}}),J=new Ce({props:{name:"section",data:o[5],value:"value",label:"label",title:"Vote type",defaultValue:"%",$$slots:{default:[Dt]},$$scope:{ctx:o}}}),le=new Ce({props:{name:"show",title:"Show",defaultValue:"all",$$slots:{default:[Ft]},$$scope:{ctx:o}}}),x=new vt({props:{name:"min_formal",title:"Minimum formal votes",min:"0",max:"2000",step:"50",defaultValue:"0"}});let U=o[6]&&We(o),j=o[7]&&xe(o);const Te=[It,At],fe=[];function Ae(r,m){return r[0].level.value==="centre"?0:1}return K=Ae(o),X=fe[K]=Te[K](o),{c(){ie&&ie.c(),t=E(),ne.c(),s=re("meta"),e=re("meta"),ee&&ee.c(),i=Se(),a=E(),O&&O.c(),l=E(),S(c.$$.fragment),w=E(),n=re("p"),n.textContent=k,g=E(),Q&&Q.c(),D=E(),z&&z.c(),y=E(),P&&P.c(),L=E(),H&&H.c(),I=E(),S(M.$$.fragment),h=E(),S(_.$$.fragment),b=E(),S(V.$$.fragment),f=E(),F=re("span"),S(d.$$.fragment),A=E(),S(J.$$.fragment),$e=E(),S(le.$$.fragment),he=E(),W=re("span"),S(x.$$.fragment),ve=E(),U&&U.c(),ue=E(),j&&j.c(),me=E(),X.c(),oe=Se(),this.h()},l(r){ie&&ie.l(r),t=R(r);const m=st("svelte-2igo1p",document.head);ne.l(m),s=te(m,"META",{name:!0,content:!0}),e=te(m,"META",{name:!0,content:!0}),ee&&ee.l(m),i=Se(),m.forEach(u),a=R(r),O&&O.l(r),l=R(r),C(c.$$.fragment,r),w=R(r),n=te(r,"P",{class:!0,"data-svelte-h":!0}),et(n)!=="svelte-1evw9b9"&&(n.textContent=k),g=R(r),Q&&Q.l(r),D=R(r),z&&z.l(r),y=R(r),P&&P.l(r),L=R(r),H&&H.l(r),I=R(r),C(M.$$.fragment,r),h=R(r),C(_.$$.fragment,r),b=R(r),C(V.$$.fragment,r),f=R(r),F=te(r,"SPAN",{class:!0});var be=Ie(F);C(d.$$.fragment,be),A=R(be),C(J.$$.fragment,be),be.forEach(u),$e=R(r),C(le.$$.fragment,r),he=R(r),W=te(r,"SPAN",{class:!0});var Fe=Ie(W);C(x.$$.fragment,Fe),Fe.forEach(u),ve=R(r),U&&U.l(r),ue=R(r),j&&j.l(r),me=R(r),X.l(r),oe=Se(),this.h()},h(){B(s,"name","twitter:card"),B(s,"content","summary_large_image"),B(e,"name","twitter:site"),B(e,"content","@evidence_dev"),B(n,"class","markdown"),B(F,"class",de=o[0].level.value==="centre"?"contents":"hidden"),B(W,"class",ce=o[0].level.value==="centre"?"contents":"hidden")},m(r,m){ie&&ie.m(r,m),p(r,t,m),ne.m(document.head,null),Re(document.head,s),Re(document.head,e),ee&&ee.m(document.head,null),Re(document.head,i),p(r,a,m),O&&O.m(r,m),p(r,l,m),T(c,r,m),p(r,w,m),p(r,n,m),p(r,g,m),Q&&Q.m(r,m),p(r,D,m),z&&z.m(r,m),p(r,y,m),P&&P.m(r,m),p(r,L,m),H&&H.m(r,m),p(r,I,m),T(M,r,m),p(r,h,m),T(_,r,m),p(r,b,m),T(V,r,m),p(r,f,m),p(r,F,m),T(d,F,null),Re(F,A),T(J,F,null),p(r,$e,m),T(le,r,m),p(r,he,m),p(r,W,m),T(x,W,null),p(r,ve,m),U&&U.m(r,m),p(r,ue,m),j&&j.m(r,m),p(r,me,m),fe[K].m(r,m),p(r,oe,m),pe=!0},p(r,m){typeof N<"u"&&N.title&&N.hide_title!==!0&&ie.p(r,m),ne.p(r,m),typeof N=="object"&&ee.p(r,m),r[1]?O?(O.p(r,m),m[0]&2&&$(O,1)):(O=Qe(r),O.c(),$(O,1),O.m(l.parentNode,l)):O&&(ye(),v(O,1,1,()=>{O=null}),ge());const be={};m[0]&2|m[1]&16777216&&(be.$$scope={dirty:m,ctx:r}),c.$set(be),r[2]?Q?(Q.p(r,m),m[0]&4&&$(Q,1)):(Q=Ze(r),Q.c(),$(Q,1),Q.m(D.parentNode,D)):Q&&(ye(),v(Q,1,1,()=>{Q=null}),ge()),r[3]?z?(z.p(r,m),m[0]&8&&$(z,1)):(z=Ke(r),z.c(),$(z,1),z.m(y.parentNode,y)):z&&(ye(),v(z,1,1,()=>{z=null}),ge()),r[4]?P?(P.p(r,m),m[0]&16&&$(P,1)):(P=Xe(r),P.c(),$(P,1),P.m(L.parentNode,L)):P&&(ye(),v(P,1,1,()=>{P=null}),ge()),r[5]?H?(H.p(r,m),m[0]&32&&$(H,1)):(H=Je(r),H.c(),$(H,1),H.m(I.parentNode,I)):H&&(ye(),v(H,1,1,()=>{H=null}),ge());const Fe={};m[1]&16777216&&(Fe.$$scope={dirty:m,ctx:r}),M.$set(Fe);const Ne={};m[0]&4&&(Ne.data=r[2]),m[1]&16777216&&(Ne.$$scope={dirty:m,ctx:r}),_.$set(Ne);const Ve={};m[0]&8&&(Ve.data=r[3]),m[1]&16777216&&(Ve.$$scope={dirty:m,ctx:r}),V.$set(Ve);const Le={};m[0]&16&&(Le.data=r[4]),m[1]&16777216&&(Le.$$scope={dirty:m,ctx:r}),d.$set(Le);const Me={};m[0]&32&&(Me.data=r[5]),m[1]&16777216&&(Me.$$scope={dirty:m,ctx:r}),J.$set(Me),(!pe||m[0]&1&&de!==(de=r[0].level.value==="centre"?"contents":"hidden"))&&B(F,"class",de);const He={};m[1]&16777216&&(He.$$scope={dirty:m,ctx:r}),le.$set(He),(!pe||m[0]&1&&ce!==(ce=r[0].level.value==="centre"?"contents":"hidden"))&&B(W,"class",ce),r[6]?U?(U.p(r,m),m[0]&64&&$(U,1)):(U=We(r),U.c(),$(U,1),U.m(ue.parentNode,ue)):U&&(ye(),v(U,1,1,()=>{U=null}),ge()),r[7]?j?(j.p(r,m),m[0]&128&&$(j,1)):(j=xe(r),j.c(),$(j,1),j.m(me.parentNode,me)):j&&(ye(),v(j,1,1,()=>{j=null}),ge());let Pe=K;K=Ae(r),K===Pe?fe[K].p(r,m):(ye(),v(fe[Pe],1,1,()=>{fe[Pe]=null}),ge(),X=fe[K],X?X.p(r,m):(X=fe[K]=Te[K](r),X.c()),$(X,1),X.m(oe.parentNode,oe))},i(r){pe||($(O),$(c.$$.fragment,r),$(Q),$(z),$(P),$(H),$(M.$$.fragment,r),$(_.$$.fragment,r),$(V.$$.fragment,r),$(d.$$.fragment,r),$(J.$$.fragment,r),$(le.$$.fragment,r),$(x.$$.fragment,r),$(U),$(j),$(X),pe=!0)},o(r){v(O),v(c.$$.fragment,r),v(Q),v(z),v(P),v(H),v(M.$$.fragment,r),v(_.$$.fragment,r),v(V.$$.fragment,r),v(d.$$.fragment,r),v(J.$$.fragment,r),v(le.$$.fragment,r),v(x.$$.fragment,r),v(U),v(j),v(X),pe=!1},d(r){r&&(u(t),u(a),u(l),u(w),u(n),u(g),u(D),u(y),u(L),u(I),u(h),u(b),u(f),u(F),u($e),u(he),u(W),u(ve),u(ue),u(me),u(oe)),ie&&ie.d(r),ne.d(r),u(s),u(e),ee&&ee.d(r),u(i),O&&O.d(r),q(c,r),Q&&Q.d(r),z&&z.d(r),P&&P.d(r),H&&H.d(r),q(M,r),q(_,r),q(V,r),q(d),q(J),q(le,r),q(x),U&&U.d(r),j&&j.d(r),fe[K].d(r)}}}const N={title:"First preferences"};function Mt(o,t,s){let e,i;Ue(o,ht,r=>s(39,e=r)),Ue(o,Oe,r=>s(44,i=r));let{data:a}=t,{data:l={},customFormattingSettings:c,__db:w,inputs:n}=a;at(Oe,i="4846e7683baa818e543f7539de1eb35c",i);let k=dt(pt(n));it(k.subscribe(r=>s(0,n=r))),nt(mt,{getCustomFormats:()=>c.customFormats||[]});const g=(r,m)=>$t(w.query,r,{query_name:m});ct(g),e.params,lt(()=>!0);let D={initialData:void 0,initialError:void 0},y=se`select * from vec.freshness`,L="select * from vec.freshness";l.freshness_data&&(l.freshness_data instanceof Error?D.initialError=l.freshness_data:D.initialData=l.freshness_data,l.freshness_columns&&(D.knownColumns=l.freshness_columns));let I,M=!1;const h=ke.createReactive({callback:r=>{s(1,I=r)},execFn:g},{id:"freshness",...D});h(L,{noResolve:y,...D}),globalThis[Symbol.for("freshness")]={get value(){return I}};let _={initialData:void 0,initialError:void 0},b=se`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`,V="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2";l.districts_data&&(l.districts_data instanceof Error?_.initialError=l.districts_data:_.initialData=l.districts_data,l.districts_columns&&(_.knownColumns=l.districts_columns));let f,F=!1;const d=ke.createReactive({callback:r=>{s(2,f=r)},execFn:g},{id:"districts",..._});d(V,{noResolve:b,..._}),globalThis[Symbol.for("districts")]={get value(){return f}};let A={initialData:void 0,initialError:void 0},J=se`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`,de="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2";l.parties_data&&(l.parties_data instanceof Error?A.initialError=l.parties_data:A.initialData=l.parties_data,l.parties_columns&&(A.knownColumns=l.parties_columns));let $e,le=!1;const he=ke.createReactive({callback:r=>{s(3,$e=r)},execFn:g},{id:"parties",...A});he(de,{noResolve:J,...A}),globalThis[Symbol.for("parties")]={get value(){return $e}};let W={initialData:void 0,initialError:void 0},x=se`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${n.district.value}'
order by candidate`,ce=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${n.district.value}'
order by candidate`;l.candidates_data&&(l.candidates_data instanceof Error?W.initialError=l.candidates_data:W.initialData=l.candidates_data,l.candidates_columns&&(W.knownColumns=l.candidates_columns));let ve,ue=!1;const me=ke.createReactive({callback:r=>{s(4,ve=r)},execFn:g},{id:"candidates",...W});me(ce,{noResolve:x,...W}),globalThis[Symbol.for("candidates")]={get value(){return ve}};let K={initialData:void 0,initialError:void 0},X=se`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`,oe="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2";l.sections_data&&(l.sections_data instanceof Error?K.initialError=l.sections_data:K.initialData=l.sections_data,l.sections_columns&&(K.knownColumns=l.sections_columns));let pe,ie=!1;const De=ke.createReactive({callback:r=>{s(5,pe=r)},execFn:g},{id:"sections",...K});De(oe,{noResolve:X,...K}),globalThis[Symbol.for("sections")]={get value(){return pe}};let we={initialData:void 0,initialError:void 0},ne=se`with base as (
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
    '/districts/' || slug || '/' as link,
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
order by key desc`,ee=`with base as (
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
    '/districts/' || slug || '/' as link,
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
order by key desc`;l.district_shares_data&&(l.district_shares_data instanceof Error?we.initialError=l.district_shares_data:we.initialData=l.district_shares_data,l.district_shares_columns&&(we.knownColumns=l.district_shares_columns));let O,Q=!1;const z=ke.createReactive({callback:r=>{s(6,O=r)},execFn:g},{id:"district_shares",...we});z(ee,{noResolve:ne,...we}),globalThis[Symbol.for("district_shares")]={get value(){return O}};let P={initialData:void 0,initialError:void 0},H=se`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${n.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${n.district.value}'
        and section like '${n.section.value}'
        and formal > 0
        and formal >= ${n.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${n.candidate.value}'
    and party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`,U=`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${n.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${n.district.value}'
        and section like '${n.section.value}'
        and formal > 0
        and formal >= ${n.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${n.candidate.value}'
    and party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`;l.centre_shares_data&&(l.centre_shares_data instanceof Error?P.initialError=l.centre_shares_data:P.initialData=l.centre_shares_data,l.centre_shares_columns&&(P.knownColumns=l.centre_shares_columns));let j,Te=!1;const fe=ke.createReactive({callback:r=>{s(7,j=r)},execFn:g},{id:"centre_shares",...P});fe(U,{noResolve:H,...P}),globalThis[Symbol.for("centre_shares")]={get value(){return j}};const Ae=r=>r?new Date(r).toLocaleString("en-AU",{timeZone:"Australia/Melbourne",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}):"…";return o.$$set=r=>{"data"in r&&s(9,a=r.data)},o.$$.update=()=>{o.$$.dirty[0]&512&&s(10,{data:l={},customFormattingSettings:c,__db:w}=a,l),o.$$.dirty[0]&1024&&ut.set(Object.keys(l).length>0),o.$$.dirty[1]&256&&e.params,o.$$.dirty[0]&30720&&(y||!M?y||(h(L,{noResolve:y,...D}),s(14,M=!0)):h(L,{noResolve:y})),o.$$.dirty[0]&491520&&(b||!F?b||(d(V,{noResolve:b,..._}),s(18,F=!0)):d(V,{noResolve:b})),o.$$.dirty[0]&7864320&&(J||!le?J||(he(de,{noResolve:J,...A}),s(22,le=!0)):he(de,{noResolve:J})),o.$$.dirty[0]&1&&s(24,x=se`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${n.district.value}'
order by candidate`),o.$$.dirty[0]&1&&s(25,ce=`select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${n.district.value}'
order by candidate`),o.$$.dirty[0]&125829120&&(x||!ue?x||(me(ce,{noResolve:x,...W}),s(26,ue=!0)):me(ce,{noResolve:x})),o.$$.dirty[0]&2013265920&&(X||!ie?X||(De(oe,{noResolve:X,...K}),s(30,ie=!0)):De(oe,{noResolve:X})),o.$$.dirty[0]&1&&s(32,ne=se`with base as (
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
    '/districts/' || slug || '/' as link,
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
order by key desc`),o.$$.dirty[0]&1&&s(33,ee=`with base as (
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
    '/districts/' || slug || '/' as link,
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
order by key desc`),o.$$.dirty[1]&15&&(ne||!Q?ne||(z(ee,{noResolve:ne,...we}),s(34,Q=!0)):z(ee,{noResolve:ne})),o.$$.dirty[0]&1&&s(36,H=se`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${n.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${n.district.value}'
        and section like '${n.section.value}'
        and formal > 0
        and formal >= ${n.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${n.candidate.value}'
    and party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),o.$$.dirty[0]&1&&s(37,U=`with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${n.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${n.district.value}'
        and section like '${n.section.value}'
        and formal > 0
        and formal >= ${n.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${n.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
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
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${n.candidate.value}'
    and party like '${n.party.value}'
    and ('${n.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc`),o.$$.dirty[1]&240&&(H||!Te?H||(fe(U,{noResolve:H,...P}),s(38,Te=!0)):fe(U,{noResolve:H}))},s(12,y=se`select * from vec.freshness`),s(13,L="select * from vec.freshness"),s(16,b=se`select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2`),s(17,V="select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2"),s(20,J=se`select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2`),s(21,de="select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2"),s(28,X=se`select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2`),s(29,oe="select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2"),[n,I,f,$e,ve,pe,O,j,Ae,a,l,D,y,L,M,_,b,V,F,A,J,de,le,W,x,ce,ue,K,X,oe,ie,we,ne,ee,Q,P,H,U,Te,e]}class Yt extends ot{constructor(t){super(),ft(this,t,Mt,Lt,rt,{data:9},null,[-1,-1])}}export{Yt as component};
