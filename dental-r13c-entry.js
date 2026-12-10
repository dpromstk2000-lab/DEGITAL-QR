/* DPRO DENTAL R13C candidate: additive frontend navigation only.
 * Existing authenticated views are not altered; tutorial opens dedicated static read-only demonstration.
 * No API, storage, credential handling, auto-click of business operations or redirects. */
(()=>{'use strict';
const file=document.currentScript?.dataset.dentalPage||location.pathname.split('/').pop(), config={
 'hybrid-owner.html':{role:'owner',top:'#summary',before:true,nav:'.dental-side-bottom',dashboard:true},
 'hybrid-owner-ipad.html':{role:'ipad',top:'#summary',before:true,nav:'.dental-side-bottom'},
 'hybrid-owner-settings.html':{role:'admin',top:'#mainMessage',before:false,nav:'.owner-settings-nav'},
 'owner.html':{role:'owner',top:'[data-owner-panel="today"] .owner-panel-head',before:false,nav:'.owner-left-menu'},
 'doctor.html':{role:'doctor',top:'[data-owner-panel="today"] .owner-panel-head',before:false,nav:'.owner-left-menu'},
 'admin.html':{role:'admin',top:'#ownerMainHero',before:false,nav:'.admin35-nav'},
 'scan-ipad.html':{role:'ipad',top:'header.topbar',before:false,nav:'header.topbar',afterNav:true},
 'scan-pc.html':{role:'reception',top:'header.topbar',before:false,nav:'header.topbar',afterNav:true},
 'scan.html':{role:'reception',top:'header.top-bar',before:false,nav:'header.top-bar',afterNav:true},
 'hybrid.html':{role:'patient',top:'#patientSummary',before:false,nav:'main.page'},
 'member.html':{role:'patient',top:'.hero-head',before:false,nav:'#app'},
 'reservation.html':{role:'patient',nav:'main.page'},'urgent.html':{role:'patient',nav:'main.page'},'reservation-status.html':{role:'patient',nav:'main.page'},'checkin.html':{role:'patient',nav:'main.page'}
}[file];if(!config)return;
const dedicated=location.pathname.endsWith('/dental-r13c-demo.html')&&document.documentElement.dataset.dentalReadonly==='1'&&!!window.DENTAL_DEMO_TUTORIAL;
const node=(t,c,txt)=>{const x=document.createElement(t);if(c)x.className=c;if(txt!==undefined)x.textContent=txt;return x;};
const button=(c,txt)=>{const b=node('button',c,txt);b.type='button';b.dataset.keepEnabled='1';b.classList.add('keep');return b;};
function card(kind,title,purpose,detail,path){const inline=kind==='green'&&dedicated;const x=inline?button(`ds-card ds-${kind}`,''):node('a',`ds-card ds-${kind}`);if(inline){x.addEventListener('click',()=>{const d=x.closest('dialog');if(d?.open)d.close();window.DENTAL_DEMO_TUTORIAL.start();});}else{x.href=kind==='green'?'dental-r13c-demo.html?tutorial=1':path+'?role='+encodeURIComponent(config.role)+'&opened=1';x.target='_blank';x.rel='noopener noreferrer';}x.append(node('span','ds-symbol',kind==='blue'?'▤':kind==='green'?'▷':'▣'),node('strong','',title),node('span','',purpose+'｜'+detail),node('small','',inline?'この画面で開始':kind==='green'?'別タブで開く ↗／医院管理PC・閲覧専用':'別タブで開く ↗'));return x;}
function cards(){const wrap=node('div','ds-cards');wrap.append(card('blue','役割別操作ガイド','調べる','必要な業務の手順を確認','dental-r13c-guide.html'),card('green','体験型チュートリアル','覚える','実際の画面で操作を学ぶ','dental-r13c-demo.html'),card('yellow','印刷用操作マニュアル','印刷する','かんたん操作・詳細操作','dental-r13c-print.html'));return wrap;}
function boot(){if(document.getElementById('ds-dialog'))return;const nav=document.querySelector(config.nav),top=config.top?document.querySelector(config.top):null;if(!nav)return;
const dialog=node('dialog');dialog.id='ds-dialog';dialog.setAttribute('aria-labelledby','ds-dialog-title');const h=node('div','ds-dialog-head'),title=node('h2','','操作サポート'),close=button('ds-close','閉じる');title.id='ds-dialog-title';h.append(title,close);dialog.append(h,node('p','','目的に合わせてお選びください。'),cards());document.body.append(dialog);
let trigger=null;const entry=button('ds-menu','操作サポート');entry.id='ds-support-entry';entry.setAttribute('aria-haspopup','dialog');entry.setAttribute('aria-controls',dialog.id);entry.setAttribute('data-keep-enabled','1');if(config.afterNav)nav.insertAdjacentElement('afterend',entry);else nav.append(entry);
if(top){const panel=node('section','ds-support');panel.id='ds-support-top';panel.setAttribute('aria-label','操作サポート');panel.append(node('h2','','操作サポート'),node('p','','目的に合わせてお選びください。'),cards());top.insertAdjacentElement(config.before?'beforebegin':'afterend',panel);if(config.dashboard){const sync=()=>{panel.hidden=top.classList.contains('hidden')||top.hidden;};sync();new MutationObserver(sync).observe(top,{attributes:true,attributeFilter:['class','hidden']});}}
// Only the exact old guide link already identified in the current Hybrid left navigation is hidden.
if(file==='hybrid-owner.html'||file==='hybrid-owner-ipad.html'){nav.querySelectorAll('a[href="guide-center.html"][data-guide="1"]').forEach(a=>a.hidden=true);}
entry.addEventListener('click',()=>{trigger=document.activeElement;if(!dialog.open)dialog.showModal();});close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('click',e=>{if(e.target.closest('a.ds-card'))dialog.close();});dialog.addEventListener('close',()=>{if(trigger&&trigger.isConnected)trigger.focus({preventScroll:true});trigger=null;});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
