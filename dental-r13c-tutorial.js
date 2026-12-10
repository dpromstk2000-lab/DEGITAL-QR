/* Dedicated read-only owner demo. Never call business APIs or submit forms. */
(()=>{'use strict';
if(document.documentElement.dataset.dentalReadonly!=='1')return;
const $=s=>document.querySelector(s),nav=window.DENTAL_DEMO_NAV;
if(!nav)return;
const steps=[
 ['dashboard','#summary [data-kpi="reservations_total"]','本日の予約','予約件数から予約一覧を確認できます。'],
 ['calendar','#dentalCalendar [data-mode="month"]','予約カレンダー','月間・週間・日別の表示を切り替えます。'],
 ['today','#reservationList .owner-card-title','予約一覧','予約日時・患者・診療内容を確認します。'],
 ['today','#reservationList [data-staff-for]','担当者・診療台','割当の入力欄です。DEMOでは保存しません。'],
 ['urgent','#urgentList .owner-card-title','当日急患受付','受付内容と対応状態を確認します。診断を行う画面ではありません。'],
 ['queue','#queueList .owner-queue-number','来院受付・待ち列','受付番号と診療状況を確認します。'],
 ['phone','#patientQuery','既存患者検索','氏名・電話番号・診察券番号で検索する場所です。'],
 ['phone','#bookingMenu','電話・窓口予約','診療メニューを選択する場所です。'],
 ['phone','#bookingDate','予約日と空き時間','予約日を選び、空き枠を確認する流れです。'],
 ['phone','#walkInName','予約なし窓口受付','患者名を確認して窓口受付する場所です。登録は行いません。']];
const card=document.createElement('section');card.id='ds-tutorial-card';card.hidden=true;card.setAttribute('role','region');card.setAttribute('aria-label','医院管理チュートリアル');
card.innerHTML='<header id="ds-tutorial-handle" tabindex="0" aria-label="説明カード移動。矢印キーでも移動できます。"><strong id="ds-step"></strong><button type="button" data-tut="close">閉じる</button></header><div class="ds-tutorial-body"><h2 id="ds-tut-title"></h2><p id="ds-tut-copy"></p><small>閲覧専用｜登録・更新・送信なし</small></div><footer><button type="button" data-tut="prev">前へ</button><button type="button" data-tut="next">次へ</button></footer>';
const highlight=document.createElement('div');highlight.id='ds-tutorial-highlight';highlight.hidden=true;document.body.append(highlight,card);
let state=null,index=0,target=null,drag=null,manual=null;
const gap=10,clamp=(n,a,b)=>Math.min(Math.max(a,n),Math.max(a,b));
function overlap(a,b){return a.left<b.right+4&&a.right>b.left-4&&a.top<b.bottom+4&&a.bottom>b.top-4;}
function layout(wish){if(!state||!target||!target.isConnected)return;const r=target.getBoundingClientRect(),v={w:innerWidth,h:innerHeight};highlight.style.cssText=`left:${Math.max(0,r.left-4)}px;top:${Math.max(0,r.top-4)}px;width:${Math.min(v.w,r.right+4)-Math.max(0,r.left-4)}px;height:${Math.min(v.h,r.bottom+4)-Math.max(0,r.top-4)}px`;const c=card.getBoundingClientRect(),w=c.width,h=c.height;
 const candidates=[wish||{x:r.left,y:r.bottom+gap},{x:r.right+gap,y:r.top},{x:r.left-w-gap,y:r.top},{x:r.left,y:r.top-h-gap},{x:r.left,y:gap},{x:r.left,y:v.h-h-gap}].map(p=>({x:clamp(p.x,gap,v.w-w-gap),y:clamp(p.y,gap,v.h-h-gap)}));
 const pick=candidates.find(p=>!overlap({left:p.x,right:p.x+w,top:p.y,bottom:p.y+h},r))||candidates[candidates.length-1];card.style.left=pick.x+'px';card.style.top=pick.y+'px';
}
function show(){const [tab,selector,title,copy]=steps[index];nav.set(tab);target=$(selector);if(!target||!target.getClientRects().length){finish();document.getElementById('ds-demo-banner').textContent='対象を表示できないためチュートリアルを終了しました。閲覧専用DEMO';return false;}manual=null;card.hidden=false;highlight.hidden=false;$('#ds-step').textContent=`STEP ${index+1} / ${steps.length}`;$('#ds-tut-title').textContent=title;$('#ds-tut-copy').textContent=copy;card.querySelector('[data-tut=prev]').disabled=index===0;card.querySelector('[data-tut=next]').textContent=index===steps.length-1?'完了':'次へ';target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});layout();return true;}
function start(){if(state)finish();state={nav:nav.get(),active:document.activeElement};index=0;if(show())card.querySelector('[data-tut=next]').focus({preventScroll:true});}
function finish(restore=true){if(!state)return;const s=state;state=null;target=null;drag=null;manual=null;card.hidden=true;highlight.hidden=true;if(restore){nav.restore(s.nav);if(s.active?.isConnected)s.active.focus({preventScroll:true});window.scrollTo(0,s.nav.y);}}
card.addEventListener('click',e=>{const k=e.target.closest('[data-tut]')?.dataset.tut;if(k==='close')finish();if(k==='prev'&&index>0){index--;show();}if(k==='next'){if(index===steps.length-1)finish();else{index++;show();}}});
const handle=$('#ds-tutorial-handle');handle.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button!==0)return;const r=card.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};handle.setPointerCapture(e.pointerId);e.preventDefault();});handle.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;manual={x:e.clientX-drag.x,y:e.clientY-drag.y};layout(manual);});for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,()=>{drag=null;});handle.addEventListener('keydown',e=>{const delta={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(!delta)return;e.preventDefault();const r=card.getBoundingClientRect();manual={x:r.left+delta[0],y:r.top+delta[1]};layout(manual);});
window.addEventListener('resize',()=>layout(manual));window.addEventListener('scroll',()=>layout(manual),{passive:true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state&&!$('#ds-dialog')?.open){e.preventDefault();finish();}});
// Stop stale overlays on manual navigation. Intercept all existing write controls and live links.
document.addEventListener('click',e=>{const el=e.target.closest('button,a');if(!el)return;if(el.matches('[data-demo-disabled], [data-assign], [data-res-status], [data-request-action], [data-urgent-save], [data-queue-status], form button[type=submit]')){e.preventDefault();e.stopImmediatePropagation();return;}if(state&&(el.matches('[data-nav], [data-kpi], #dentalBack, #logoutButton, [data-mode], [data-cal]')))finish(false);},true);
document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();},true);
window.DENTAL_DEMO_TUTORIAL={start,finish};
if(new URLSearchParams(location.search).get('tutorial')==='1'){const wait=()=>{if($('#summary [data-kpi]')&&$('#appView:not(.hidden)'))start();else requestAnimationFrame(wait);};requestAnimationFrame(wait);}
})();
