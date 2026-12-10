/* =========================================================
  STEP DENTAL-HYBRID-3
  DPRO 歯科ハイブリッド 医院管理画面 共通処理
========================================================= */
(function(){
  "use strict";
  const API='';const CLINIC_CODE='dental_readonly_fixture';let demoSession='DEMO-READONLY';
  const labels={
    reservation:{pending:"医院確認待ち",confirmed:"予約確定",arrived:"到着済み",waiting:"診療待ち",in_treatment:"診療中",payment_waiting:"会計待ち",completed:"完了",cancel_requested:"取消確認中",cancelled:"取消済み",no_show:"未受診"},
    urgent:{pending:"医院確認待ち",reviewing:"確認中",call_required:"電話確認",come_now:"すぐ来院",come_at:"指定時刻来院",unavailable:"本日対応困難",arrived:"到着済み",waiting:"診療待ち",in_treatment:"診療中",payment_waiting:"会計待ち",completed:"完了",cancelled:"取消済み"},
    queue:{waiting:"待機中",called:"呼出中",in_room:"診療室案内",in_treatment:"診療中",payment_waiting:"会計待ち",completed:"完了",cancelled:"取消済み",no_show:"未受診"},
    source:{line:"LINE",web:"Web",phone:"電話",counter:"窓口",admin:"管理",import:"取込",reservation:"予約",urgent:"急患",walk_in:"窓口"},
    symptom:{severe_pain:"強い痛み",swelling:"腫れ",filling_lost:"詰め物・被せ物脱落",tooth_broken:"歯の破折",bleeding:"出血",trauma:"外傷",denture_problem:"入れ歯",post_treatment_problem:"治療後トラブル",other:"その他"},
    triage:{routine:"通常",soon:"早め",priority:"優先",emergency_referral:"救急・専門紹介"}
  };
  function clean(v){return String(v??"").trim()}
  function esc(v){return String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}
  function getParam(name){return new URLSearchParams(location.search).get(name)||""}
  function today(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}
  function formatDate(v){if(!v)return"未定";const x=String(v).slice(0,10).split("-").map(Number);if(x.length!==3)return String(v);const d=new Date(Date.UTC(x[0],x[1]-1,x[2]));return`${x[0]}/${String(x[1]).padStart(2,"0")}/${String(x[2]).padStart(2,"0")}(${["日","月","火","水","木","金","土"][d.getUTCDay()]})`}
  function formatTime(v){return v?String(v).slice(0,5):"未定"}
  function formatDateTime(v){if(!v)return"未設定";const d=new Date(v);return new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(d)}
  function normalizePhone(v){let s=clean(v).normalize("NFKC").replace(/[^\d+]/g,"");if(s.startsWith("+81"))s=`0${s.slice(3)}`;return s.replace(/\D/g,"")}
  function phone(v){const n=normalizePhone(v);if(n.length===11)return`${n.slice(0,3)}-${n.slice(3,7)}-${n.slice(7)}`;if(n.length===10)return`${n.slice(0,2)}-${n.slice(2,6)}-${n.slice(6)}`;return clean(v)}
  function getAdminCode(){return demoSession}function setAdminCode(){demoSession='DEMO-READONLY'}function clearAdminCode(){demoSession=''}
  async function api(path,{method='GET',params={},body}={}){
   if(method!=='GET'||body!==undefined)throw Error('閲覧専用DEMO：保存・登録・送信は実行できません。');
   const clinic={id:'fixture-clinic',clinic_code:CLINIC_CODE,clinic_name:'DPRO 歯科｜架空医院（閲覧専用）'},date=params.date||today();
   const reservation={id:'fixture-r1',clinic_id:clinic.id,appointment_date:date,start_time:'09:00',patient_name:'架空患者 A',reservation_no:'DEMO-001',menu_name:'定期検診',source:'web',status:'confirmed',staff_id:'fixture-staff',staff_name:'担当 A',resource_id:'fixture-chair'};
   const staff=[{id:'fixture-staff',staff_name:'担当 A',is_bookable:true}],resources=[{id:'fixture-chair',resource_name:'診療台 A'}],menus=[{id:'fixture-menu',menu_name:'定期検診',duration_minutes:30,phone_booking_enabled:true}];
   if(path==='/api/hybrid/owner/master-data')return {ok:true,clinic,staff,resources,menus,settings:{}};
   if(path==='/api/hybrid/owner/today')return {ok:true,clinic,date,counts:{reservations_total:1,reservations_pending:0,urgent_total:1,urgent_pending:1,queue_waiting:1,in_treatment:0},reservations:[reservation],urgent_requests:[{id:'fixture-u1',patient_name:'架空患者 B',request_no:'DEMO-U01',symptom_category:'filling_lost',symptom_detail:'架空の受付例',status:'pending',pain_scale:2}],queue_entries:[{id:'fixture-q1',patient_name:'架空患者 C',queue_number:1,source_type:'reservation',status:'waiting',member_no:'DEMO-C'}]};
   if(path==='/api/hybrid/owner/reservations'){const d=today(),rows=d>=params.date_from&&d<=params.date_to?[{...reservation,appointment_date:d}]:[];return {ok:true,clinic,date_from:params.date_from,date_to:params.date_to,count:rows.length,reservations:rows};}
   if(path==='/api/hybrid/owner/patients/search')return {ok:true,patients:[]};
   if(path==='/api/hybrid/public/slots')return {ok:true,slots:[{time:'09:00',remaining_capacity:1},{time:'09:30',remaining_capacity:1}]};
   throw Error('閲覧専用DEMO：許可されていない操作です。');
  }
  function badge(status,kind="reservation"){const label=labels[kind]?.[status]||status||"未設定";const cls=["completed","confirmed"].includes(status)?"good":["cancelled","no_show","unavailable"].includes(status)?"bad":["pending","call_required","payment_waiting"].includes(status)?"warn":"info";return`<span class="owner-badge ${cls}">${esc(label)}</span>`}
  function show(el,type,text){if(!el)return;el.className=`owner-message show ${type||"info"}`;el.textContent=text}
  function clear(el){if(!el)return;el.className="owner-message";el.textContent=""}
  function optionRows(rows,valueKey,labelKey,selected="",blank="未割当"){return`<option value="">${esc(blank)}</option>`+(rows||[]).map(x=>`<option value="${esc(x[valueKey])}" ${String(x[valueKey])===String(selected)?"selected":""}>${esc(x[labelKey])}</option>`).join("")}
  window.DPRO_DENTAL_OWNER={API,CLINIC_CODE,labels,clean,esc,getParam,today,formatDate,formatTime,formatDateTime,phone,getAdminCode,setAdminCode,clearAdminCode,api,badge,show,clear,optionRows};
})();
