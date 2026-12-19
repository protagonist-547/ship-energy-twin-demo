import{K as I,r as N,M as K,s as R,j,m as O,N as A,h as F}from"./index-D_5I5QZs.js";import"./react-CD7IMEbV.js";import"./scene-CS0V1jhy.js";import"./charts-B24fZ1cg.js";const p=a=>a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),n=(a,i=2)=>a!=null&&Number.isFinite(a)?a.toFixed(i):"—",L={normal:"正常",warning:"预警",fault:"故障",offline:"离线"},M=`
*{box-sizing:border-box}
body{margin:auto;max-width:1070px;padding:30px 4%;font:14px/1.65 system-ui,"Microsoft YaHei",sans-serif;color:#153246;background:#f4f8fa;font-variant-numeric:tabular-nums}
header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;background:#0b2538;color:#fff;padding:24px;border-radius:10px}
header span{color:#74dfef;letter-spacing:.08em}header small{color:#c5dce9}
a{color:#082c40;text-decoration:none;background:#86e4f4;padding:9px 15px;border-radius:6px}
h1,h2,p{margin:0}h1{font-size:24px;font-weight:600}h2{font-size:17px;margin:24px 0 10px;border-left:3px solid #0087a1;padding-left:10px}
section,article{background:#fff;border:1px solid #d5e2e9;margin:8px 0;padding:14px 18px;border-radius:8px;break-inside:avoid}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:14px}
.grid b{display:block;font:600 21px/1.5 Consolas,monospace;color:#064a63}small,footer{color:#4c697c;font-size:13px}
.fault{color:#b42937}.warning{color:#995305}.offline{color:#587284}strong{color:#006880}
table{border-collapse:collapse;width:100%;background:white}td,th{padding:12px 10px;text-align:left;border-bottom:1px solid #d5e2e9}th{background:#173b51;color:white;font-weight:500}
tr{break-inside:avoid}td:first-child{width:19%}td small{display:inline-block;padding-right:13px}td b{display:block}
footer{margin:18px 0 0}article p{padding:3px 0}ul{padding-left:20px;margin:5px 0}li{overflow-wrap:anywhere}
@media(max-width:600px){body{padding:14px;font-size:13px}h1{font-size:20px}td,th{padding:8px 5px}td:first-child{width:24%}td:last-child{width:50%}small{font-size:12px}}
@media print{body{padding:0;background:white}a{display:none}h2{break-after:avoid}header,th{color:#10374d;background:white}header span,header small{color:#376784}}
`;function U(a){const{frame:i,diagnoses:m,startedAt:g}=a,{health:b,power:s,activeAlarms:S,deviceStates:v}=I(a),w=e=>F(e,g),y=Object.values(m).flat().map(e=>{const t=e.deviceId,o=N.get(t),c=K(t,e.faultModeId),$=(c==null?void 0:c.name)??"待核查候选",h=o==null?void 0:o.parts.get(e.partId),l=e.evidence.map(d=>{const r=o==null?void 0:o.metrics.get(d.metric),u=(r==null?void 0:r.unit)??"";return`<li>${p((r==null?void 0:r.label)??d.metric)}&ensp;${n(d.value)} ${u}&ensp;参考 ${n(d.expected)} ${u}${d.sampleCount?"&ensp;窗口样本 "+d.sampleCount:""}</li>`});return`<article><b>${p(t)} · ${p($)}</b>&ensp;<strong>规则匹配度 ${n(e.confidence*100,1)}%</strong>
      <p>${(h==null?void 0:h.name)??"部位待定位"}${c!=null&&c.ambiguityGroup?" · 同组候选，现有测点无法唯一判定":""}
      ${v[t]!=="live"?" · 过期记录":""}</p>
      <ul>${l.join("")}</ul><small>核查建议&ensp;${e.advice.map(p).join("。")||"—"}</small></article>`}),z=R.map(e=>{const t=i.devices[e.id],o=v[e.id]==="live",c=t?o?t.status==="normal"&&t.opState==="standby"?"备用":L[t.status]:"过期末值":"缺测",$=o&&e.metrics.some(l=>j(l,t.opState)&&Number.isFinite(t.values[l.key])),h=e.metrics.map(l=>{const d=t==null?void 0:t.values[l.key],r=t&&j(l,t.opState),u=r&&o&&Number.isFinite(d)?O(l,d):"normal";return`<small class="${u}">${l.label} ${n(d)} ${l.unit}${r?u!=="normal"?"（测点越限）":"":"（未评估）"}</small>`});return`<tr data-device="${e.id}"><td><b>${e.id}</b>${e.name}</td><td class="${o?t.status:"offline"}">${c}</td>
      <td>${$?n(t.health,1):"—"}</td><td>${h.join("")}</td></tr>`}),x=S.map(e=>`<li class="${e.level}">${w(e.raisedAt)} · ${p(e.deviceId)} ·
    ${e.metric?"测点越限":e.faultModeId?"规则推断":"设备状态"} · ${L[e.level]} · ${p(e.message)}
    ${e.ackedAt===void 0?"（未确认）":"（已确认）"}</li>`),k=s.balanceResidualKw,f=i.maneuver,C=f&&f.progress<1?" → "+A[f.targetMode]+" · "+n(f.progress*100,0)+"%":"";return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
    <title>凌沧 Lyncan · 诊断快照</title><style>${M}</style></head>
    <body><header><div><span>凌沧 Lyncan&ensp;/&ensp;船舶能源质量诊断系统</span><h1>诊断快照 · ${A[i.mode]}${C}</h1>
    <small>${a.replay?"历史回放":"仿真演示"} · ${w(i.t)}&ensp;导出于 ${p(a.exportedAt)}</small></div>
    <a download="Lyncan-${i.t}.json" href="data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(a))}">下载原始快照</a></header>
    <section class="grid"><div>综合健康 / 100<b>${n(b.score,1)}</b></div><div>在线设备<b>${b.onlineCount} / ${b.total}</b></div>
    <div>活动告警<b>${x.length}</b></div><div>规则候选<b>${y.length}</b></div></section>
    <h2>功率平衡账 · kW${s.state!=="live"?"（含缺测或过期末值）":""}</h2>
    <section><div class="grid"><div>供电输入<b>${n(s.sourceInputKw)}</b></div><div>终端负载<b>${n(s.terminalLoadKw)}</b></div>
    <div>储能充电<b>${n(s.chargingDcKw)}</b></div><div>电转换损耗<b>${n(s.conversionLossKw)}</b></div>
    <div>守恒残差<b>${k===null?"—":k.toExponential(3)}</b></div></div>
    <small>残差 = 供电输入 − 终端负载 − 储能充电 − 电转换损耗。终端负载计至设备输入端，电转换损耗不含推进电机自身损耗。岸电输入与电池直流功率由交流支路及配置效率折算。计算采用未舍入数值。</small></section>
    <h2>活动告警</h2><section>${x.length?"<ul>"+x.join("")+"</ul>":"本帧无活动告警"}</section>
    <h2>规则推断与测点证据</h2><p>规则匹配度表示观测与诊断规则的符合程度，不能解释为故障概率。</p>
    ${y.join("")||"<section>本帧无规则候选</section>"}
    <h2>设备测点</h2><table><thead><tr><th>设备</th><th>状态</th><th>健康度</th><th>读数</th></tr></thead><tbody>${z.join("")}</tbody></table>
    <footer>仅供仿真演示。船型尺度参考 KCS，机舱为示意布局。缺少有效依据的结果显示为“—”。</footer></body></html>`}function J(a,i){const m=i==="html",g=new Blob([m?U(a):JSON.stringify(a,null,2)],{type:m?"text/html;charset=utf-8":"application/json;charset=utf-8"}),b=URL.createObjectURL(g),s=document.createElement("a");s.href=b,s.download="凌沧-诊断快照-"+a.frame.t+"."+i,s.click(),window.setTimeout(()=>URL.revokeObjectURL(b),1500)}export{J as downloadSnapshot,U as renderReport};
