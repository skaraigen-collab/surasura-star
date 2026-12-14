
/* スラスラスター v1.0／ひらがな・カタカナ混合音読
   v4.1演出：問題→最初の○×→○ならマイク＋録音「いくぞー！」＋正解読み上げ→最後の○×
   最初の×は旧仕様（正解音声→いくぞー！→正解音声、後で再出題）
   最初の○までの時間が設定値を超え、最後が○ならその場でもう一度（1回のみ）。
   初期100問：混合二語文・三語文・短文。5セット/日、前回分の復習4語＋新出4語。
   BGM・正解音：オリジナルシンセ音源 / 動画から抽出した録音「いくぞー！」内蔵。
*/
(() => {
'use strict';
try { if ('audioSession' in navigator) navigator.audioSession.type = 'ambient'; } catch (_) {}
const $ = id => document.getElementById(id);
const clone = x => JSON.parse(JSON.stringify(x));
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'surasura_star_mixed_v1';
const CATALOG = 'mixed_reading_v1_100';
const MIC_URL = 'https://i.postimg.cc/mrtdvb58/a-clean-isolated-illustration-on-a-white-backgrou.png';
const CUE_B64 = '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';

/* ひらがな・カタカナ混合の音読用初期問題（仮カリキュラム） */
const baseLevels=[{"id":"mix01","name":"ふたつのことば①","cat":"mixed","items":[{"id":"mix01_01","text":"あかい　バス","read":"あかい バス"},{"id":"mix01_02","text":"あおい　クレヨン","read":"あおい クレヨン"},{"id":"mix01_03","text":"しろい　シャツ","read":"しろい シャツ"},{"id":"mix01_04","text":"くろい　ランドセル","read":"くろい ランドセル"},{"id":"mix01_05","text":"きいろい　レモン","read":"きいろい レモン"},{"id":"mix01_06","text":"おおきな　ボール","read":"おおきな ボール"},{"id":"mix01_07","text":"ちいさな　コップ","read":"ちいさな コップ"},{"id":"mix01_08","text":"ながい　リボン","read":"ながい リボン"},{"id":"mix01_09","text":"まるい　クッキー","read":"まるい クッキー"},{"id":"mix01_10","text":"やわらかい　パン","read":"やわらかい パン"},{"id":"mix01_11","text":"あまい　ケーキ","read":"あまい ケーキ"},{"id":"mix01_12","text":"つめたい　アイス","read":"つめたい アイス"},{"id":"mix01_13","text":"あつい　スープ","read":"あつい スープ"},{"id":"mix01_14","text":"はやい　ロケット","read":"はやい ロケット"},{"id":"mix01_15","text":"かわいい　パンダ","read":"かわいい パンダ"},{"id":"mix01_16","text":"きれいな　ガラス","read":"きれいな ガラス"},{"id":"mix01_17","text":"みじかい　スカート","read":"みじかい スカート"},{"id":"mix01_18","text":"おもい　バッグ","read":"おもい バッグ"},{"id":"mix01_19","text":"おいしい　チーズ","read":"おいしい チーズ"},{"id":"mix01_20","text":"ふわふわの　タオル","read":"ふわふわの タオル"}],"count":7,"order":"random","thresholds":[2.5,4,6]},{"id":"mix02","name":"ふたつのことば②","cat":"mixed","items":[{"id":"mix02_01","text":"パンを　たべる","read":"パンを たべる"},{"id":"mix02_02","text":"ジュースを　のむ","read":"ジュースを のむ"},{"id":"mix02_03","text":"ボールを　なげる","read":"ボールを なげる"},{"id":"mix02_04","text":"バスに　のる","read":"バスに のる"},{"id":"mix02_05","text":"テレビを　みる","read":"テレビを みる"},{"id":"mix02_06","text":"ピアノを　ひく","read":"ピアノを ひく"},{"id":"mix02_07","text":"ペンで　かく","read":"ペンで かく"},{"id":"mix02_08","text":"ドアを　あける","read":"ドアを あける"},{"id":"mix02_09","text":"ノートを　ひらく","read":"ノートを ひらく"},{"id":"mix02_10","text":"シャツを　きる","read":"シャツを きる"},{"id":"mix02_11","text":"ベルトを　しめる","read":"ベルトを しめる"},{"id":"mix02_12","text":"スープを　つくる","read":"スープを つくる"},{"id":"mix02_13","text":"プリンを　かう","read":"プリンを かう"},{"id":"mix02_14","text":"カメラで　とる","read":"カメラで とる"},{"id":"mix02_15","text":"ラジオを　きく","read":"ラジオを きく"},{"id":"mix02_16","text":"プールで　およぐ","read":"プールで およぐ"},{"id":"mix02_17","text":"ダンスを　おどる","read":"ダンスを おどる"},{"id":"mix02_18","text":"ゲームで　あそぶ","read":"ゲームで あそぶ"},{"id":"mix02_19","text":"マスクを　つける","read":"マスクを つける"},{"id":"mix02_20","text":"ゴミを　ひろう","read":"ゴミを ひろう"}],"count":7,"order":"random","thresholds":[2.5,4,6]},{"id":"mix03","name":"みっつのことば①","cat":"mixed","items":[{"id":"mix03_01","text":"ママが　パンを　やく","read":"ママが パンを やく"},{"id":"mix03_02","text":"パパが　バスに　のる","read":"パパが バスに のる"},{"id":"mix03_03","text":"ぼくは　アイスを　たべる","read":"ぼくは アイスを たべる"},{"id":"mix03_04","text":"いぬが　ボールを　おう","read":"いぬが ボールを おう"},{"id":"mix03_05","text":"ねこが　ソファで　ねる","read":"ねこが ソファで ねる"},{"id":"mix03_06","text":"あかい　バスが　くる","read":"あかい バスが くる"},{"id":"mix03_07","text":"おおきな　トラックが　とおる","read":"おおきな トラックが とおる"},{"id":"mix03_08","text":"パンダが　ささを　たべる","read":"パンダが ささを たべる"},{"id":"mix03_09","text":"ちいさな　コップで　のむ","read":"ちいさな コップで のむ"},{"id":"mix03_10","text":"おいしい　スープを　つくる","read":"おいしい スープを つくる"},{"id":"mix03_11","text":"あまい　プリンを　たべる","read":"あまい プリンを たべる"},{"id":"mix03_12","text":"しろい　シャツを　きる","read":"しろい シャツを きる"},{"id":"mix03_13","text":"きいろい　ペンで　かく","read":"きいろい ペンで かく"},{"id":"mix03_14","text":"あおい　リボンを　むすぶ","read":"あおい リボンを むすぶ"},{"id":"mix03_15","text":"くつを　ロッカーに　いれる","read":"くつを ロッカーに いれる"},{"id":"mix03_16","text":"ゆびで　ボタンを　おす","read":"ゆびで ボタンを おす"},{"id":"mix03_17","text":"うみに　ヨットが　うかぶ","read":"うみに ヨットが うかぶ"},{"id":"mix03_18","text":"へやで　ピアノを　ひく","read":"へやで ピアノを ひく"},{"id":"mix03_19","text":"みんなで　ダンスを　する","read":"みんなで ダンスを する"},{"id":"mix03_20","text":"ともだちと　カードで　あそぶ","read":"ともだちと カードで あそぶ"}],"count":7,"order":"random","thresholds":[2.5,4,6]},{"id":"mix04","name":"みっつのことば②","cat":"mixed","items":[{"id":"mix04_01","text":"ママと　スーパーへ　いく","read":"ママと スーパーへ いく"},{"id":"mix04_02","text":"パパと　プールへ　いく","read":"パパと プールへ いく"},{"id":"mix04_03","text":"バスで　こうえんへ　いく","read":"バスで こうえんへ いく"},{"id":"mix04_04","text":"ミルクと　パンを　だす","read":"ミルクと パンを だす"},{"id":"mix04_05","text":"バナナを　おさらに　のせる","read":"バナナを おさらに のせる"},{"id":"mix04_06","text":"タオルで　かおを　ふく","read":"タオルで かおを ふく"},{"id":"mix04_07","text":"クレヨンで　はなを　かく","read":"クレヨンで はなを かく"},{"id":"mix04_08","text":"ノートに　なまえを　かく","read":"ノートに なまえを かく"},{"id":"mix04_09","text":"カメラで　そらを　とる","read":"カメラで そらを とる"},{"id":"mix04_10","text":"ホテルで　よく　ねる","read":"ホテルで よく ねる"},{"id":"mix04_11","text":"テーブルに　おさらを　おく","read":"テーブルに おさらを おく"},{"id":"mix04_12","text":"レストランで　カレーを　たべる","read":"レストランで カレーを たべる"},{"id":"mix04_13","text":"ピンクの　はなを　かう","read":"ピンクの はなを かう"},{"id":"mix04_14","text":"トマトを　はんぶんに　きる","read":"トマトを はんぶんに きる"},{"id":"mix04_15","text":"ベッドで　ほんを　よむ","read":"ベッドで ほんを よむ"},{"id":"mix04_16","text":"ドアの　まえで　まつ","read":"ドアの まえで まつ"},{"id":"mix04_17","text":"ロケットが　そらへ　とぶ","read":"ロケットが そらへ とぶ"},{"id":"mix04_18","text":"シールを　ノートに　はる","read":"シールを ノートに はる"},{"id":"mix04_19","text":"スプーンで　スープを　のむ","read":"スプーンで スープを のむ"},{"id":"mix04_20","text":"ポストに　てがみを　いれる","read":"ポストに てがみを いれる"}],"count":7,"order":"random","thresholds":[2.5,4,6]},{"id":"mix05","name":"みじかい ぶん","cat":"mixed","items":[{"id":"mix05_01","text":"きょうは　ママと　スーパーに　いく。","read":"きょうは ママと スーパーに いく。"},{"id":"mix05_02","text":"パパと　おおきな　プールで　およぐ。","read":"パパと おおきな プールで およぐ。"},{"id":"mix05_03","text":"あしたは　バスで　えんに　いく。","read":"あしたは バスで えんに いく。"},{"id":"mix05_04","text":"あさごはんに　パンと　チーズを　たべる。","read":"あさごはんに パンと チーズを たべる。"},{"id":"mix05_05","text":"こうえんで　ともだちと　ボールで　あそぶ。","read":"こうえんで ともだちと ボールで あそぶ。"},{"id":"mix05_06","text":"ねこが　ソファの　うえで　ねている。","read":"ねこが ソファの うえで ねている。"},{"id":"mix05_07","text":"あかい　トラックが　みちを　はしる。","read":"あかい トラックが みちを はしる。"},{"id":"mix05_08","text":"レモンを　きって　ジュースを　つくる。","read":"レモンを きって ジュースを つくる。"},{"id":"mix05_09","text":"えんぴつと　ノートを　バッグに　いれる。","read":"えんぴつと ノートを バッグに いれる。"},{"id":"mix05_10","text":"おおきな　ケーキを　みんなで　たべる。","read":"おおきな ケーキを みんなで たべる。"},{"id":"mix05_11","text":"パンダが　のんびり　ささを　たべている。","read":"パンダが のんびり ささを たべている。"},{"id":"mix05_12","text":"ピアノの　おとが　へやから　きこえる。","read":"ピアノの おとが へやから きこえる。"},{"id":"mix05_13","text":"ママが　おいしい　カレーを　つくった。","read":"ママが おいしい カレーを つくった。"},{"id":"mix05_14","text":"きれいな　リボンを　プレゼントに　つける。","read":"きれいな リボンを プレゼントに つける。"},{"id":"mix05_15","text":"ホテルの　ベッドで　ぐっすり　ねむる。","read":"ホテルの ベッドで ぐっすり ねむる。"},{"id":"mix05_16","text":"スーパーで　バナナと　トマトを　かう。","read":"スーパーで バナナと トマトを かう。"},{"id":"mix05_17","text":"ラジオから　たのしい　うたが　きこえる。","read":"ラジオから たのしい うたが きこえる。"},{"id":"mix05_18","text":"カメラを　もって　おでかけを　する。","read":"カメラを もって おでかけを する。"},{"id":"mix05_19","text":"おふろの　あとに　タオルで　からだを　ふく。","read":"おふろの あとに タオルで からだを ふく。"},{"id":"mix05_20","text":"テレビを　けして　パジャマに　きがえる。","read":"テレビを けして パジャマに きがえる。"}],"count":7,"order":"random","thresholds":[2.5,4,6]}];
const defaultSettings={voice:true,resultVoice:true,timer:false,rate:0.95,voiceURI:'',slowSec:3.5,bgmLevel:0.06,bgmDefaultRevision:1};
function normalizeSettings(settings){const src=settings||{};const out={...defaultSettings,...src};if(!src.bgmDefaultRevision&&Number(src.bgmLevel)===.04)out.bgmLevel=.06;out.bgmDefaultRevision=1;return out;}
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{};}catch(_){}
let data={levels:clone(baseLevels),records:[],settings:clone(defaultSettings),current:'mix01',...saved};
if(!Array.isArray(data.levels))data.levels=[];if(!Array.isArray(data.records))data.records=[];
data.settings=normalizeSettings(saved.settings);
/* ===== Google account sync (isolated per app and account) ===== */
const APP_ID='surasura-star', CLOUD_KEY=APP_ID+':cloud:';
const firebaseConfig={apiKey:'AIzaSyClX1vzLw0IwXLQdPqXutwUf2LRWK9khyU',authDomain:'learning-games-52903.firebaseapp.com',projectId:'learning-games-52903',storageBucket:'learning-games-52903.firebasestorage.app',messagingSenderId:'549307980261',appId:'1:549307980261:web:ce91736f108649539df70c'};
let sdk=null,auth=null,db=null,account=null,authReady=false,busy=false,syncStarting=false,syncTimer=0;
let guestData=null;
function blankData(){return {levels:clone(baseLevels),records:[],settings:clone(defaultSettings),current:'mix01',levelCatalogVersion:CATALOG};}
function validData(d){if(!d||!Array.isArray(d.levels)||!d.levels.length||!Array.isArray(d.records)||d.levels.some(l=>!l||typeof l.id!=='string'||!Array.isArray(l.items)))throw Error('Invalid data');return {...d,settings:normalizeSettings(d.settings)};}
function readCache(uid){try{const c=JSON.parse(localStorage.getItem(CLOUD_KEY+uid)||'null');return c&&Number.isInteger(c.rev)&&c.rev>=0?{...c,data:validData(c.data)}:null;}catch(_){return null;}}
function storeAccount(a){try{localStorage.setItem(CLOUD_KEY+a.uid,JSON.stringify({rev:a.rev,dirty:a.dirty,data}));a.localError=false;return true;}catch(e){a.localError=true;console.warn(e);return false;}}
function persist(){
 if(!account){guestData=data;try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){console.warn('保存失敗',e);}return;}
 const a=account;if(!a.ready)return;
 a.dirty=true;a.seq++;storeAccount(a);
 if(!a.conflict){clearTimeout(syncTimer);syncTimer=setTimeout(()=>flushCloud(),300);}syncUI();
}
function syncUI(){
 const a=account;
 $('sync-status').textContent=!authReady?'接続確認中…':!a?(sdk?'未ログイン・端末に保存':'クラウド接続不可・端末に保存'):a.conflict?'別端末と記録が異なります。バックアップ後、クラウドの記録を読み込んでください。':a.loading?'クラウドの記録を確認中…':a.localError?'端末への保存失敗。同期・バックアップを確認してください。':a.error?'同期に失敗しました。今すぐ同期を押してください。':!a.ready?'記録を読み込み中…':a.dirty||a.flushing?'クラウドに保存中…':'✓ クラウド同期済み';
 $('sync-account').textContent=a?(a.email||'Googleアカウントでログイン中'):'同じGoogleアカウントで別の端末から学習できます。';
 $('sync-login').hidden=!!a;$('sync-login').disabled=!authReady||!sdk||busy;
 $('sync-logout').hidden=!a;$('sync-logout').disabled=busy||!!a?.loading||!!a?.flushing;
 $('sync-retry').hidden=!a;$('sync-retry').disabled=busy||!!a?.loading||!!a?.flushing||!!a?.conflict;
 $('sync-recover').hidden=!a?.conflict;$('sync-recover').disabled=busy||!!a?.flushing;
 $('sync-backup').disabled=!authReady||busy||!!a?.loading||!!(a&&!a.ready);
}
function cloudDoc(a){return sdk.doc(db,'users',a.uid,'apps',APP_ID);}
function decodeCloud(snap){const x=snap.data();if(!x||!Number.isInteger(x.rev)||x.rev<1||typeof x.payload!=='string')throw Error('Invalid cloud save');return {rev:x.rev,data:validData(JSON.parse(x.payload))};}
function refreshCloudView(){if(page==='quiz'||run||syncStarting)return;if(account&&!account.ready){syncUI();return;}if(page==='home')updateHome();else if(page==='levels')renderLevels();else if(page==='records')renderRecords();else if(page==='mistakes')renderMistakes();else if(page==='settings')renderSettings();syncUI();}
async function loadCloud(a,refresh=true){
 if(account!==a||a.loading||a.flushing)return false;a.loading=true;a.error=false;syncUI();
 try{
  const snap=await sdk.getDocFromServer(cloudDoc(a));if(account!==a)return false;
  if(snap.exists()){
   const remote=decodeCloud(snap);
   if(a.dirty&&a.rev!==remote.rev){a.conflict=true;a.ready=true;return false;}
   if(!a.dirty){data=remote.data;a.rev=remote.rev;}
  }else if(a.rev!==0){a.conflict=true;a.ready=true;return false;}
  else if(!a.dirty){
   if(!a.cached&&guestData&&confirm('この端末のスラスラスターの記録を引き継ぎますか？\nキャンセルすると新規記録で開始します。元の端末記録は残ります。'))data=clone(guestData);
   a.dirty=true;a.seq++;
  }
  a.ready=true;a.cached=true;storeAccount(a);
  reconcileLevels();if(!data.levels.some(l=>l.id===data.current)){data.current=data.levels[0].id;persist();}
  if(refresh)refreshCloudView();return true;
 }catch(e){a.error=true;console.warn(e);return false;}finally{a.loading=false;if(account===a)syncUI();}
}
async function flushCloud(){
 const a=account;if(!a)return true;if(a.flushing)return a.flushing;if(!a.ready||a.conflict)return false;if(!a.dirty)return !a.error;
 clearTimeout(syncTimer);a.error=false;
 a.flushing=(async()=>{try{
  while(account===a&&a.dirty&&!a.conflict){
   const seq=a.seq,rev=a.rev,payload=JSON.stringify(data);
   if(new TextEncoder().encode(payload).length>900000)throw Error('Record too large');
   const newRev=await sdk.runTransaction(db,async tx=>{const ref=cloudDoc(a),snap=await tx.get(ref);const actual=snap.exists()?decodeCloud(snap).rev:0;if(actual!==rev)throw Error('idol-sync-conflict');tx.set(ref,{rev:rev+1,payload,updatedAt:sdk.serverTimestamp()});return rev+1;});
   if(account!==a)return false;a.rev=newRev;a.dirty=a.seq!==seq;storeAccount(a);
  }return !a.conflict;
 }catch(e){if(e.message==='idol-sync-conflict')a.conflict=true;else a.error=true;if(account===a)storeAccount(a);console.warn(e);return false;}})();
 syncUI();try{return await a.flushing;}finally{a.flushing=null;if(account===a)syncUI();}
}
async function syncNow(refresh=true){const a=account;if(!a)return authReady;if(a.loading||a.conflict)return false;if(a.flushing)await a.flushing;if(account!==a||a.conflict)return false;if(!a.ready||!a.dirty){if(!await loadCloud(a,refresh))return false;}if(account!==a)return false;if(a.dirty&&!await flushCloud())return false;return !a.error&&!a.conflict;}
function syncCanEdit(){return authReady&&!busy&&!syncStarting&&(!account||account.ready&&!account.loading&&!account.conflict);}
function syncAbortQuiz(){if(run||page==='quiz'){cancelSequence();stopBgm();run=null;$('clearOverlay').classList.remove('visible');showPage('sync',{force:true});}}
async function onAuth(user){
 if(authReady&&account&&user?.uid===account.uid){busy=false;syncUI();return;}
 const returnHome=!busy&&page==='home'&&!run;
 clearTimeout(syncTimer);syncAbortQuiz();
 if(!user){account=null;data=guestData||blankData();authReady=true;busy=false;refreshCloudView();return;}
 guestData=guestData||data;
 const cached=readCache(user.uid);const a={uid:user.uid,email:user.email,rev:cached?.rev||0,dirty:!!cached?.dirty,cached:!!cached,seq:0,ready:false,error:false,localError:false,loading:false,conflict:false,flushing:null};
 account=a;data=cached?.data||blankData();authReady=true;
 // Keep account data off the learning screen until the initial server read is complete.
 if(page!=='sync')showPage('sync',{force:true});syncUI();
 if(await loadCloud(a)&&a.dirty)await flushCloud();if(account===a){busy=false;syncUI();if(returnHome&&a.ready&&!a.conflict&&!a.error&&page==='sync')showPage('home',{force:true});}
}
async function initSync(){
 syncUI();
 $('sync-login').onclick=async()=>{if(!authReady||!sdk||busy||run||syncStarting)return;busy=true;syncUI();try{await sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider());}catch(e){busy=false;syncUI();alert('Googleログインに失敗しました。Safariのポップアップ設定をご確認ください。\n'+(e.code||''));}};
 $('sync-retry').onclick=async()=>{if(busy||run||syncStarting)return;busy=true;syncUI();try{await syncNow();}finally{busy=false;syncUI();}};
 $('sync-backup').onclick=exportData;
 $('sync-logout').onclick=async()=>{if(busy||run||syncStarting||!account||!confirm('ログアウトしますか？ 学習記録はクラウドに残ります。'))return;busy=true;syncUI();try{if(!await syncNow()){alert('記録保護のため同期後にログアウトしてください。');return;}await sdk.signOut(auth);}catch(e){alert('ログアウトに失敗しました。');}finally{busy=false;syncUI();}};
 $('sync-recover').onclick=async()=>{const a=account;if(!a?.conflict||busy||run||syncStarting||!confirm('端末の記録をバックアップし、クラウドの記録を読み込みますか？ 自動統合はされません。'))return;busy=true;syncUI();try{const snap=await sdk.getDocFromServer(cloudDoc(a));if(account!==a)return;const remote=snap.exists()?decodeCloud(snap):{rev:0,data:blankData()};localStorage.setItem(CLOUD_KEY+a.uid+':conflict:'+Date.now(),JSON.stringify(data));exportData();data=remote.data;a.rev=remote.rev;a.dirty=!snap.exists();a.conflict=false;a.ready=true;a.error=false;a.seq++;storeAccount(a);reconcileLevels();refreshCloudView();if(a.dirty)await flushCloud();}catch(e){console.warn(e);alert('記録の保護のため読み込みを中止しました。');}finally{busy=false;syncUI();}};
 try{const root='https://www.gstatic.com/firebasejs/12.11.0/';const [app,authLib,store]=await Promise.all([import(root+'firebase-app.js'),import(root+'firebase-auth.js'),import(root+'firebase-firestore.js')]);sdk={...authLib,...store};const instance=app.initializeApp(firebaseConfig);auth=sdk.getAuth(instance);db=sdk.getFirestore(instance);sdk.onAuthStateChanged(auth,u=>onAuth(u).catch(e=>{console.warn(e);busy=false;authReady=true;syncUI();}),e=>{console.warn(e);sdk=null;authReady=true;syncUI();});}catch(e){console.warn(e);sdk=null;authReady=true;syncUI();}
}
function refreshForeground(){if(account&&!run&&!syncStarting&&!busy&&!account.conflict&&['home','levels','records','mistakes','sync'].includes(page))syncNow();}

guestData=data;
function reconcileLevels(){
  const previous=Array.isArray(data.levels)?data.levels:[];
  if(data.levelCatalogVersion===CATALOG&&baseLevels.every(l=>previous.some(p=>p.id===l.id)))return;
  data.levels=baseLevels.map(def=>{
    const old=previous.find(l=>l.id===def.id);
    if(!old)return clone(def);
    const merged={...clone(def),...clone(old)};
    return merged;
  });
  // 混合音読の追加レベルを保持する。
  data.levels.push(...previous.filter(l=>l.cat==='mixed'&&!baseLevels.some(def=>def.id===l.id)));
  data.levelCatalogVersion=CATALOG;persist();
}
reconcileLevels();if(!data.levels.some(l=>l.id===data.current))data.current=data.levels[0].id;
const current=()=>data.levels.find(l=>l.id===data.current)||data.levels[0];


/* ===== 画面・固定マイク ===== */
let page='home',run=null,sequence=0,clockSeq=0,voiceTask=null;
function createOverlay(){
  if(!$('idol-mic-style')){
    const st=document.createElement('style');st.id='idol-mic-style';st.textContent=`
      #idol-mic-overlay{position:fixed!important;left:50%!important;bottom:calc(env(safe-area-inset-bottom) + 12px)!important;z-index:2147483640!important;pointer-events:none!important;display:flex!important;align-items:flex-end;justify-content:center;min-width:125px;max-width:45vw;height:min(220px,36dvh);opacity:0;visibility:hidden;transform:translate(-50%,65px) scale(.9);transition:opacity .18s ease,transform .24s ease,visibility .18s ease}
      #idol-mic-overlay.mic-visible{opacity:1!important;visibility:visible!important;transform:translate(-50%,0) scale(1)!important}
      #idol-mic-overlay img{display:block;max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 6px 12px #0003)}
      #idol-mic-overlay .mic-fallback{display:none;font-size:86px}
      #idol-voice-recovery{position:fixed;bottom:calc(env(safe-area-inset-bottom) + 135px);left:50%;transform:translateX(-50%);z-index:2147483641;display:none;gap:8px;max-width:94vw;padding:10px;border-radius:16px;background:#fffef9;box-shadow:0 4px 16px #0003}
      #idol-voice-recovery button{border:0;border-radius:12px;padding:12px 15px;background:#ff1686;color:white;font-weight:900;font-size:15px}
    `;document.head.append(st);
  }
  document.querySelectorAll('#answer-mic').forEach(e=>e.remove());
  if(!$('idol-mic-overlay')){
    const div=document.createElement('div');div.id='idol-mic-overlay';div.setAttribute('aria-hidden','true');
    const img=document.createElement('img');img.src=MIC_URL;img.alt='';
    const fallback=document.createElement('span');fallback.className='mic-fallback';fallback.textContent='🎤';
    img.onerror=()=>{img.style.display='none';fallback.style.display='block';};div.append(img,fallback);document.body.append(div);
  }
  if(!$('idol-judge-style')){
    const st=document.createElement('style');st.id='idol-judge-style';st.textContent=`
      #game-buttons .judge-btn:disabled{opacity:.42;filter:grayscale(.4)}
      #idol-voice-recovery{display:none;position:fixed;bottom:calc(env(safe-area-inset-bottom) + 135px);
       left:50%;transform:translateX(-50%);z-index:2147483641;gap:8px;max-width:94vw;
       padding:10px;border-radius:16px;background:#fffef9;box-shadow:0 4px 16px #0003}
      #idol-voice-recovery button{border:0;border-radius:12px;padding:12px 15px;background:#ff1686;
       color:white;font-weight:900;font-size:15px}
    `;document.head.append(st);
  }
  $('idol-listen-button')?.remove(); // v4.5の手動読み上げボタンは使わない
  if(!$('idol-voice-recovery')){
    const p=document.createElement('div');p.id='idol-voice-recovery';
    const replay=document.createElement('button');replay.id='idol-voice-replay';replay.textContent='🔊 もういちど';
    const skip=document.createElement('button');skip.id='idol-voice-skip';skip.textContent='すすむ';
    p.append(replay,skip);document.body.append(p);
  }
}
const showMic=()=> $('idol-mic-overlay')?.classList.add('mic-visible');
const hideMic=()=> $('idol-mic-overlay')?.classList.remove('mic-visible');
function showButtons(show){const el=$('game-buttons');el.classList.remove('hidden');el.style.visibility=show?'visible':'hidden';el.style.pointerEvents=show?'auto':'none';}
function hideRecovery(){if($('idol-voice-recovery'))$('idol-voice-recovery').style.display='none';}
function showRecovery(replay,skip){
  $('idol-voice-recovery').style.display='flex';
  $('idol-voice-replay').onclick=replay;
  $('idol-voice-skip').onclick=skip;
}


/* ===== Web Audio: Danmakuは必ずGainNodeを通す ===== */
let ctx=null,bgmGain=null,bgmBuffer=null,bgmLoading=null,bgmSource=null,bgmPos=0,bgmStarted=0,bgmReq=0,bgmKind='',previewing=false;
function bgmVol(){const n=Number(data.settings.bgmLevel);return Number.isFinite(n)?Math.max(0,Math.min(.25,n)):.06;}
function context(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('AudioContext非対応');ctx=new AC();bgmGain=ctx.createGain();bgmGain.gain.value=bgmVol();bgmGain.connect(ctx.destination);}return ctx;}
function ensureAmbient(){try{if(navigator.audioSession&&navigator.audioSession.type!=='ambient')navigator.audioSession.type='ambient';}catch(_){}}
function unlockAudio(){ensureAmbient();try{context().resume()?.catch?.(()=>{});}catch(e){console.warn(e);}}
function restoreBgmAudio(){
  ensureAmbient();
  if(!ctx||!bgmSource||document.hidden||!(page==='quiz'||(page==='settings'&&previewing)))return;
  try{
    if(bgmGain){bgmGain.gain.cancelScheduledValues(ctx.currentTime);bgmGain.gain.setTargetAtTime(bgmVol(),ctx.currentTime,.02);}
    if(ctx.state!=='running'&&ctx.state!=='closed'&&navigator.audioSession?.state!=='interrupted')ctx.resume()?.catch?.(()=>{});
  }catch(e){console.warn('BGM復帰エラー',e);}
}
try{navigator.audioSession?.addEventListener('statechange',()=>{if(navigator.audioSession.state!=='interrupted')restoreBgmAudio();});}catch(_){}
function setBgmStatus(msg){if($('bgm-status'))$('bgm-status').textContent=msg;if($('bgm-preview'))$('bgm-preview').textContent=previewing?'■ 試聴を止める':'▶ BGMを試聴する';}
function setBgmVol(n){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}data.settings.bgmLevel=Math.max(0,Math.min(.25,Number(n)||0));if(ctx)bgmGain.gain.setTargetAtTime(bgmVol(),ctx.currentTime,.02);$('bgm-level-label').textContent=Math.round(bgmVol()*100)+'%';persist();}
// Original 8-bar stage-pop loop. All audio generated locally, no remote fetch.
function makeStarBgm(c){
  const rate=22050,beat=60/124,bars=8,len=Math.round(beat*4*bars*rate);
  const b=c.createBuffer(1,len,rate),out=b.getChannelData(0);
  const chords=[[60,64,67,71],[55,59,62,67],[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,67],[53,57,60,64],[55,59,62,65]];
  const lead=[[76,79,84,79,76,79,81,79],[74,79,83,79,74,76,79,76],[72,76,81,76,72,76,79,76],[72,77,81,77,74,77,79,77],[76,79,84,86,84,79,76,79],[74,79,83,86,83,79,74,79],[77,81,84,81,77,76,74,72],[74,77,79,83,79,77,74,71]];
  function add(n,when,dur,amp,kind){
    const f=440*2**((n-69)/12),offset=Math.round(when*rate),N=Math.round(dur*rate);
    for(let i=0;i<N;i++){const t=i/rate,p=2*Math.PI*f*t;
      const attack=Math.min(1,t/.012),release=Math.max(0,Math.min(1,(dur-t)/.045));
      let wave,env;
      if(kind==='bell'){wave=(Math.sin(p)+.30*Math.sin(p*2)+.12*Math.sin(p*3.01));env=Math.exp(-t*7);}
      else if(kind==='bass'){wave=.8*Math.sin(p)+.20*Math.sin(p*2);env=Math.exp(-t*3);}
      else{wave=.75*Math.sin(p)+.13*Math.sin(p*2)+.09*Math.sin(p*.997);env=.75+.25*Math.exp(-t*3);}
      out[(offset+i)%len]+=amp*wave*attack*release*env;
    }
  }
  let seed=1234567;function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1;}
  function drum(when,kind){const offset=Math.round(when*rate),dur=kind==='kick'?.18:kind==='snare'?.13:.045;
    for(let i=0;i<dur*rate;i++){const t=i/rate;let v=0;
      if(kind==='kick')v=.12*Math.sin(2*Math.PI*(48*t+34*(1-Math.exp(-t*35))/35))*Math.exp(-t*23);
      else if(kind==='snare')v=.038*noise()*Math.exp(-t*31)+.025*Math.sin(2*Math.PI*175*t)*Math.exp(-t*35);
      else v=.025*noise()*Math.exp(-t*70);
      out[(offset+i)%len]+=v*Math.min(1,t/.002);
    }
  }
  for(let bar=0;bar<bars;bar++){
    const start=bar*beat*4,notes=chords[bar];
    notes.forEach(n=>add(n,start,beat*3.96,.043,'pad'));
    for(let k=0;k<8;k++){
      const t=start+k*beat/2;
      add(lead[bar][k],t,beat*.43,.095,'bell');
      add(notes[k%4]+12,t+beat*.12,beat*.31,.025,'bell');
      drum(t,'hat');
      if(k%2===0){add(notes[0]-24,t,beat*.83,.11,'bass');drum(t,k===2||k===6?'snare':'kick');}
    }
  }
  let peak=0;for(const v of out)peak=Math.max(peak,Math.abs(v));if(peak>0){const scale=.82/peak;for(let i=0;i<len;i++)out[i]*=scale;}
  return b;
}
/* Game soundtrack and effects, automatically loaded. */
const STAR_AUDIO={
 bgm:{name:'蒼風の一閃',path:'audio/star-stage-bgm.m4a'},
 slash:{name:'クイズ ピンポン02-2（速・シングル）',url:'https://otologic.jp/sounds/se/pre2/Quiz-Ding_Dong02-2%28Fast-Single%29.mp3'},
 cheer:{name:'歓声 群衆01-6（高・短）',url:'https://otologic.jp/sounds/se/pre2/Cheer-Crowd01-6%28High-Short%29.mp3'}
};
const starBuffers={},starPending={};
function loadStarSound(k){
 if(starBuffers[k])return Promise.resolve(starBuffers[k]);
 if(starPending[k])return starPending[k];
 const spec=STAR_AUDIO[k];
 const p=(async()=>{
  for(const url of [spec.path,spec.url].filter(Boolean)){
   try{
    const res=await fetch(url,{signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(k==='bgm'?20000:5000):undefined});
    if(!res.ok)continue;
    const b=await context().decodeAudioData(await res.arrayBuffer());
    if(!b.duration)continue;
    starBuffers[k]=b;return b;
   }catch(e){console.warn('音源読み込み失敗',k,e);}
  }
  return null;
 })().finally(()=>{delete starPending[k];});
 starPending[k]=p;return p;
}
let cheerSource=null,cheerGain=null,cheerMedia=null;
function stopCheer(){
 if(cheerSource){try{cheerSource.stop();cheerSource.disconnect();cheerGain?.disconnect();}catch(_){}cheerSource=null;cheerGain=null;}
 if(cheerMedia){try{cheerMedia.pause();cheerMedia.currentTime=0;}catch(_){}}
}
function playClearCheer(){
 stopCheer();const b=starBuffers.cheer;
 if(b){try{
  const c=context(),s=c.createBufferSource(),g=c.createGain();c.resume()?.catch?.(()=>{});
  s.buffer=b;g.gain.value=.65;s.connect(g);g.connect(c.destination);cheerSource=s;cheerGain=g;
  s.onended=()=>{try{s.disconnect();g.disconnect();}catch(_){}if(cheerSource===s){cheerSource=null;cheerGain=null;}};s.start();return;
 }catch(_){}}
 try{if(!cheerMedia)cheerMedia=new Audio(STAR_AUDIO.cheer.url);cheerMedia.volume=.65;cheerMedia.play()?.catch?.(()=>{});}catch(_){}
}
let correctMedia=null;
function primeStarAudio(){loadStarSound('bgm');loadStarSound('slash');loadStarSound('cheer');if(!correctMedia){try{correctMedia=new Audio(STAR_AUDIO.slash.url);correctMedia.preload='auto';correctMedia.load();}catch(_){}}if(!cheerMedia){try{cheerMedia=new Audio(STAR_AUDIO.cheer.url);cheerMedia.preload='auto';}catch(_){}}}
function loadBgm(){
  if(bgmBuffer)return Promise.resolve(bgmBuffer);
  if(!bgmLoading)bgmLoading=loadStarSound('bgm').then(b=>{bgmBuffer=b||makeStarBgm(context());bgmKind=b?'soukaze':'star-original';return bgmBuffer;}).catch(e=>{bgmLoading=null;throw e;});
  return bgmLoading;
}
function startBgm(){
  unlockAudio();if(bgmSource){restoreBgmAudio();return;}let c;try{c=context();}catch(e){setBgmStatus('BGM再生に非対応');return;}
  const req=++bgmReq;setBgmStatus('BGMを読み込み中…');
  loadBgm().then(b=>{
    if(req!==bgmReq||bgmSource||!(page==='quiz'||(page==='settings'&&previewing)))return;
    const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(bgmGain);
    const pos=bgmPos%b.duration;bgmStarted=c.currentTime-pos;bgmSource=s;
    s.onended=()=>{if(bgmSource===s)bgmSource=null;try{s.disconnect();}catch(_){}};
    bgmGain.gain.setValueAtTime(bgmVol(),c.currentTime);s.start(0,pos);
    setBgmStatus(bgmKind==='soukaze'?'蒼風の一閃 再生中':'仮BGM 再生中（音源の読み込み失敗）');
  }).catch(e=>{if(req===bgmReq){console.warn(e);setBgmStatus('BGM再生エラー');}});
}
function pauseBgm(){++bgmReq;if(bgmSource&&ctx){bgmPos=Math.max(0,ctx.currentTime-bgmStarted);const s=bgmSource;bgmSource=null;try{s.stop();s.disconnect();}catch(_){}}}
function stopBgm(){pauseBgm();bgmPos=0;previewing=false;if(bgmKind==='star-original'){bgmBuffer=null;bgmLoading=null;}setBgmStatus('BGMを試聴できます');}
function togglePreview(){if(page!=='settings')return;if(previewing)stopBgm();else{previewing=true;startBgm();}}

/* ===== 録音済み「いくぞー！」: Base64→AudioBuffer、別音声として再生 ===== */
let cueBuffer=null,cuePromise=null,cueSource=null;
function loadCue(){
  if(cueBuffer)return Promise.resolve(cueBuffer);
  if(!cuePromise)cuePromise=(async()=>{
    const binary=atob(CUE_B64),bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    cueBuffer=await context().decodeAudioData(bytes.buffer);return cueBuffer;
  })().catch(e=>{cuePromise=null;throw e;});
  return cuePromise;
}
function stopCue(){if(cueSource){const s=cueSource;cueSource=null;s.onended=null;try{s.stop();s.disconnect();}catch(_){}}}
async function playCue(token){
  try{
    const b=await loadCue();if(token!==sequence)return false;
    const c=context();await c.resume();if(token!==sequence)return false;
    stopCue();const s=c.createBufferSource();s.buffer=b;cueSource=s;
    const out=c.createGain();out.gain.value=.85;s.connect(out);out.connect(c.destination);
    return await new Promise(resolve=>{
      let settled=false;
      const watchdog=setTimeout(()=>finish(false),1800);
      const finish=(ok=true)=>{
        if(settled)return;
        settled=true;clearTimeout(watchdog);
        if(cueSource===s)cueSource=null;
        if(!ok)try{s.stop();}catch(_){}
        try{s.disconnect();out.disconnect();}catch(_){}
        resolve(ok);
      };
      s.onended=()=>finish(true);
      try{s.start(0);}catch(_){finish(false);}
    });
  }catch(e){console.warn('録音いくぞー再生エラー',e);return false;}
}

/* ===== 正解：ジュエルチャイム（ローカル生成） ===== */
let jingleTask=null;
function fallbackJingle(onDone){
  stopJingle();let ended=false,alarm=0;const nodes=[];
  const finish=()=>{if(ended)return;ended=true;clearTimeout(alarm);if(jingleTask===cancel)jingleTask=null;onDone();};
  const cancel=()=>{ended=true;clearTimeout(alarm);for(const [o,g] of nodes){try{o.stop();o.disconnect();g.disconnect();}catch(_){}}};
  jingleTask=cancel;
  try{const c=context();c.resume()?.catch?.(()=>{});const start=c.currentTime+.012;
    [84,88,91,96].forEach((n,i)=>{const t=start+i*.065,f=440*2**((n-69)/12);
      [1,2.01].forEach((mul,j)=>{const o=c.createOscillator(),g=c.createGain(),duration=.24;nodes.push([o,g]);
        o.type='sine';o.frequency.value=f*mul;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(j?.025:.14,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(c.destination);o.onended=()=>{try{o.disconnect();g.disconnect();}catch(_){}};o.start(t);o.stop(t+duration+.01);});
    });
  }catch(e){console.warn('正解音再生失敗',e);}
  alarm=setTimeout(finish,460);
}
function playCorrectMedia(onDone){
  let a=null,done=false,alarm=0;
  const clean=()=>{clearTimeout(alarm);if(a){a.onended=a.onerror=a.onplaying=null;try{a.pause();a.currentTime=0;}catch(_){}}};
  const cancel=()=>{if(done)return;done=true;clean();};
  const finish=(ok)=>{if(done)return;done=true;clean();if(jingleTask===cancel)jingleTask=null;if(ok)onDone();else fallbackJingle(onDone);};
  try{
    ensureAmbient();a=correctMedia||(correctMedia=new Audio(STAR_AUDIO.slash.url));a.volume=.85;
    a.onended=()=>finish(true);a.onerror=()=>finish(false);
    a.onplaying=()=>{clearTimeout(alarm);alarm=setTimeout(()=>finish(true),1500);};
    jingleTask=cancel;alarm=setTimeout(()=>finish(false),450);
    a.currentTime=0;const p=a.play();if(p?.catch)p.catch(()=>finish(false));
  }catch(_){finish(false);}
}
function startJingle(onDone){
 stopJingle();const b=starBuffers.slash;
 if(!b){playCorrectMedia(onDone);return;}
 let s=null,g=null,alarm=0,done=false;
 const clean=()=>{clearTimeout(alarm);if(s){s.onended=null;try{s.stop();s.disconnect();g?.disconnect();}catch(_){}}};
 const cancel=()=>{done=true;clean();};
 const finish=()=>{if(done)return;done=true;clean();if(jingleTask===cancel)jingleTask=null;onDone();};
 try{const c=context();c.resume()?.catch?.(()=>{});s=c.createBufferSource();g=c.createGain();s.buffer=b;g.gain.value=.85;s.connect(g);g.connect(c.destination);jingleTask=cancel;s.onended=finish;s.start();alarm=setTimeout(finish,Math.min(1500,Math.max(350,b.duration*1000+70)));}catch(_){cancel();jingleTask=null;fallbackJingle(onDone);}
}
function stopJingle(){if(typeof jingleTask==='function')jingleTask();jingleTask=null;}

/* ===== 日本語読み上げ：タップで初期化／無音時は再試行 ===== */
const voiceList=()=>('speechSynthesis' in window?speechSynthesis.getVoices():[]);
function selectedVoice(){const vs=voiceList(),v=vs.find(x=>x.voiceURI===data.settings.voiceURI);return v||vs.find(x=>String(x.lang).startsWith('ja')&&/Kyoko|Haruka/.test(x.name))||vs.find(x=>String(x.lang).startsWith('ja'))||null;}
function loadVoices(){const el=$('voice-select');if(!el)return;const list=voiceList().filter(v=>String(v.lang).startsWith('ja')),saved=data.settings.voiceURI;el.innerHTML='<option value="">端末の標準</option>'+list.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)}</option>`).join('');el.value=list.some(v=>v.voiceURI===saved)?saved:'';}
let voicePrimed=false;
function primeSpeechGesture(){
  if(voicePrimed||!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return;
  // iPhoneでは最初のspeak()にタップ操作が必要。ゲーム開始タップで先に許可する。
  try{ensureAmbient();const u=new SpeechSynthesisUtterance(' ');u.lang='ja-JP';u.volume=0;u.rate=2;speechSynthesis.speak(u);voicePrimed=true;}catch(e){console.warn('音声初期化エラー',e);}
}
function cancelVoice(){if(voiceTask){voiceTask.cancel();voiceTask=null;}}
function prepareAnswer(text){
  if(!('SpeechSynthesisUtterance' in window))return null;
  try{
    const utterance=new SpeechSynthesisUtterance(text.replace(/　/g,' ')),v=selectedVoice();
    utterance.lang=v?.lang||'ja-JP';if(v)utterance.voice=v;
    utterance.rate=Number(data.settings.rate)||.95;utterance.pitch=1;utterance.volume=1;
    return utterance;
  }catch(e){console.warn('読み上げ準備エラー',e);return null;}
}
function prepareCurrentReading(){
  const q=run?.queue?.[run.at];
  return data.settings.resultVoice&&q?prepareAnswer(q.read):null;
}
function speakAnswer(text,token,onDone,onFail,prepared=null){
  const utterance=prepared||prepareAnswer(text);
  if(!utterance){onFail();return;}
  let begun=false,done=false,startWatch=0,endWatch=0;
  const clear=()=>{clearTimeout(startWatch);clearTimeout(endWatch);if(voiceTask===task)voiceTask=null;restoreBgmAudio();};
  const task={cancel:()=>{done=true;clear();utterance.onstart=utterance.onend=utterance.onerror=null;}};
  voiceTask=task;
  const valid=()=>!done&&token===sequence&&page==='quiz'&&run?.phase==='feedback';
  utterance.onstart=()=>{if(!valid())return;begun=true;clearTimeout(startWatch);endWatch=setTimeout(()=>{if(valid()){done=true;clear();onFail();}},Math.max(5200,text.length*550));};
  utterance.onend=()=>{if(!valid())return;done=true;clear();if(begun)onDone();else onFail();};
  utterance.onerror=e=>{if(!valid())return;console.warn('読み上げエラー',e.error);done=true;clear();onFail();};
  startWatch=setTimeout(()=>{if(valid()&&!begun){done=true;clear();onFail();}},2200);
  try{ensureAmbient();speechSynthesis.speak(utterance);}catch(e){console.warn(e);done=true;clear();onFail();}
}
function cancelSequence({speech=true}={}){
  stopCheer();
  ++sequence;cancelVoice();stopCue();stopJingle();hideMic();hideRecovery();
  if(speech&&'speechSynthesis' in window){try{speechSynthesis.cancel();}catch(_){}}
}

/* ===== タイマーとゲーム画面 ===== */
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const itemKey=q=>q.text+'\u0001'+q.read;
const signature=a=>a.map(itemKey).sort().join('|');
/* ===== 1日5セット／20語ずつ自動進行（日本時間） =====
 * 1レベル20語を5セットに分けて新出4語ずつ。
 * 次の学習日には直前の20語から4語＋新しい20語から4語。
 * 5セット終了後は当日ロック、翌日にだけ次の学習単位へ。
 * 休んだ日や、5セット未完了の日はスキップしない。
 */

const DAILY_VERSION='five_sets_8_questions_mixed_v1';
const SESSIONS_PER_DAY=5, NEW_WORDS_PER_LESSON=20;
function japanDate(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const d=Object.fromEntries(parts.filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
  return `${d.year}-${d.month}-${d.day}`;
}
function dailyPacks(){
  const packs=[];
  for(const l of data.levels){
    for(let n=0;n<l.items.length;n+=NEW_WORDS_PER_LESSON){
      packs.push({key:`${l.id}@${n}`,levelId:l.id,levelName:l.name,
        items:l.items.slice(n,n+NEW_WORDS_PER_LESSON),offset:n,
        part:Math.floor(n/NEW_WORDS_PER_LESSON)+1,
        partTotal:Math.ceil(l.items.length/NEW_WORDS_PER_LESSON)});
    }
  }
  return packs;
}
// 新出: 文字グループ順で4単語ずつ。例: 1セット目「あ」の4単語、2セット目「い」の4単語。
function splitNewFive(items){
  return Array.from({length:SESSIONS_PER_DAY},(_,i)=>items.slice(i*4,(i+1)*4));
}
// 復習: 前日の全20単語をシャッフルし、重複なしで5セットに振り分ける。
function splitReviewFive(items){
  const mixed=shuffle(items);
  return Array.from({length:SESSIONS_PER_DAY},(_,i)=>mixed.slice(i*4,(i+1)*4));
}
function makeDailyPlan(packs,index){
  const now=packs[index],prev=index?packs[index-1]:null;
  const newer=splitNewFive(now?.items||[]),older=splitReviewFive(prev?.items||[]);
  return Array.from({length:SESSIONS_PER_DAY},(_,i)=>{
    // 新出4語を続けてから、ランダムに選ばれた前回の復習4語。
    const set=[...newer[i],...older[i]];
    // 小規模なカスタム単語集でも、5セットの進行が止まらないようにする。
    if(!set.length){const candidates=[...(now?.items||[]),...(prev?.items||[])];
      if(candidates.length)set.push(clone(candidates[i%candidates.length]));}
    return clone(set);
  });
}
function initialDaily(index,oldLockDate=''){
  const packs=dailyPacks();
  const i=Math.max(0,Math.min(index,packs.length));
  return {version:DAILY_VERSION,stageIndex:i,stageKey:packs[i]?.key||'final_review',
    completedSets:0,completedOn:'',lockDate:oldLockDate,
    sets:makeDailyPlan(packs,i),startedOn:japanDate(),finished:false};
}
function ensureDaily(){
  const packs=dailyPacks();
  if(!packs.length)return null;
  let p=data.dailyMode;
  if(!p||p.version!==DAILY_VERSION||!Array.isArray(p.sets)||p.sets.length!==SESSIONS_PER_DAY){
    // v4.3からの移行では、済んだセット・本日終了済みのロックを保持。
    const old=p;
    const matched=old?.stageKey?packs.findIndex(x=>x.key===old.stageKey):-1;
    const fallbackIdx=Math.max(0,packs.findIndex(x=>x.levelId===data.current));
    const idx=old?.stageKey==='final_review'?packs.length:matched>=0?matched:fallbackIdx;
    p=initialDaily(idx,old?.lockDate||'');
    if(old?.stageKey && (packs[p.stageIndex]?.key||'final_review')===old.stageKey){
      const n=Math.max(0,Math.min(SESSIONS_PER_DAY,Number(old.completedSets)||0));
      p.completedSets=n;p.completedOn=old.completedOn||'';p.startedOn=old.startedOn||japanDate();
      // 残りの出題計画は新しい語彙データと○×方式で再作成。
    }
    data.dailyMode=p;persist();
  }
  const expected=packs[p.stageIndex]?.key||'final_review';
  if(p.stageKey!==expected){
    const idx=Math.max(0,packs.findIndex(x=>x.levelId===data.current));
    p=initialDaily(idx,p.lockDate||'');data.dailyMode=p;persist();
  }
  const today=japanDate();
  // 当日中は何度アプリを開いても進めない。翌日になって初めて切り替える。
  if(p.completedSets>=SESSIONS_PER_DAY&&p.completedOn&&p.completedOn<today){
    if(p.stageIndex<packs.length){
      p=initialDaily(p.stageIndex+1,p.lockDate);data.dailyMode=p;
    }else{p.finished=true;}
    persist();
  }
  const active=packs[p.stageIndex]||packs[packs.length-1];
  if(data.current!==active.levelId){data.current=active.levelId;persist();}
  return p;
}
function lessonDoneToday(p){return !p||p.finished||p.lockDate===japanDate()||p.completedSets>=SESSIONS_PER_DAY;}
function stageCaption(p){
  const packs=dailyPacks();
  if(p?.finished)return 'ぜんぶ クリア！';
  if(p?.stageIndex===packs.length)return 'さいごの ふくしゅう';
  const pack=packs[p?.stageIndex||0];
  return (pack?.levelName||'')+(pack?.partTotal>1?` (${pack.part}/${pack.partTotal})`:'');
}
function chooseLevelForTomorrow(levelId){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}
  const packs=dailyPacks();const idx=packs.findIndex(p=>p.levelId===levelId);
  if(idx<0)return;
  const old=ensureDaily();
  if(old?.stageIndex===idx)return;
  if(!confirm('レベルを変更すると、今のステージの進み具合がリセットされます。変更しますか？'))return;
  const lock=old?.lockDate||'';
  data.current=levelId;
  data.dailyMode=initialDaily(idx,lock);
  persist();updateHome();renderLevels();
}
const sec=ms=>(Math.max(0,ms)/1000).toFixed(2);
function readableTime(ms){const cs=Math.round(ms/10),s=Math.floor(cs/100),m=Math.floor(s/60);return m?`${m}分${String(s%60).padStart(2,'0')}秒${String(cs%100).padStart(2,'0')}`:`${String(s).padStart(2,'0')}秒${String(cs%100).padStart(2,'0')}`;}
function pauseTimer(){if(run?.phase==='question'&&run.startedAt!==null){run.elapsed+=performance.now()-run.startedAt;run.startedAt=null;run.paused=true;}}
function resumeTimer(){if(run?.phase==='question'&&run.paused){run.startedAt=performance.now();run.paused=false;}}
function updateClock(token){if(token!==clockSeq||page!=='quiz'||run?.phase!=='question')return;if(data.settings.timer){const ms=run.elapsed+(run.startedAt==null?0:performance.now()-run.startedAt);$('live-clock').textContent=sec(ms)+'秒';}requestAnimationFrame(()=>updateClock(token));}
function setJudgementEnabled(enabled){
  showButtons(enabled);
  $('btn-yes').disabled=!enabled;$('btn-no').disabled=!enabled;
}
function refreshCard(){
  hideMic();hideRecovery();if(!run||page!=='quiz')return;
  const q=run.queue[run.at];$('letter').textContent=q.text;
  $('letter').className='letter sentence'+(q.text.length>22?' extra-long':q.text.length>13?' very-long':q.text.length>7?' long':'');
  $('answer-reveal').textContent='';$('speaking-message').textContent='';$('btn-next').classList.add('hidden');
  $('remaining').textContent=`のこり ${run.queue.length-run.at}/${run.queue.length}もん`;
  $('game-level').textContent=run.review?'ふくしゅう':run.levelName;
  $('live-clock').classList.toggle('hidden',!data.settings.timer);
  run.elapsed=0;run.startedAt=null;run.paused=false;run.phase='question';
  run.firstMs=null;run.speechHeard=false;
  $('live-clock').textContent='0.00秒';
  setJudgementEnabled(true);
  // v4.1どおり、問題が出た時点でタイマーを開始する。出題時に「いくぞー」は鳴らさない。
  const stamp=++clockSeq;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(page==='quiz'&&run?.phase==='question'){
      run.startedAt=performance.now();updateClock(stamp);
    }
  }));
}

async function startGame(review=false){
  primeStarAudio();
  if(!syncCanEdit()){alert('メニューの「ログイン・同期」を確認してください。');return;}
  // Warm up the original audio/voice path inside the direct tap, before network I/O.
  unlockAudio();primeSpeechGesture();
  const original=account,originPage=page;
  if(account){syncStarting=true;try{if(!await syncNow(false)){alert('学習記録を同期してください。');return;}}finally{syncStarting=false;}}
  if(account!==original||page!==originPage)return;
  const progress=ensureDaily();
  if(lessonDoneToday(progress)){
    alert(progress?.finished?'ぜんぶ クリア！':'きょうの5セットは おしまい！ あした また あそぼうね。');
    showPage('home',{force:true});return;
  }
  const level=current();
  const pool=review?getReviewItems():progress.sets[progress.completedSets];
  if(!pool?.length){alert('出題できる問題がありません。');return;}
  const queue=review?shuffle(pool).slice(0,Math.min(level.count,pool.length)):clone(pool);
  cancelSequence();unlockAudio();primeSpeechGesture();loadCue().catch(e=>console.warn('いくぞーMP3の準備失敗',e));
  const sessionNum=progress.completedSets+1;
  run={levelId:review?'review':level.id,levelName:review?'ふくしゅう':`${stageCaption(progress)} ／ ${sessionNum}セットめ`,
    review,queue:clone(queue),at:0,initialCount:queue.length,setSignature:signature(queue),poolSignature:signature(pool),
    entries:[],elapsed:0,startedAt:null,paused:false,phase:'question',thresholds:clone(level.thresholds||[2.5,4,6]),
    dailyStage:progress.stageIndex,dailySet:sessionNum};
  showPage('quiz',{force:true});refreshCard();startBgm();
}
function nextCard(){
  cancelSequence({speech:false});if(!run)return;
  run.at++;if(run.at>=run.queue.length)finishGame();else refreshCard();
}
function recordFinal(ok,fromFirstNo=false){
  if(!run||page!=='quiz')return;
  const q=run.queue[run.at],ms=run.firstMs;
  const limitMs=Math.max(.1,Number(data.settings.slowSec)||3.5)*1000;
  const slowAgain=ok&&!fromFirstNo&&ms>limitMs&&!q.isRetry&&!q.isSlowRetry;
  run.entries.push({id:q.id,text:q.text,read:q.read,ok,ms:Math.round(ms),
    audioConfirmed:!!run.speechHeard,slowTriggered:slowAgain,slowRetry:!!q.isSlowRetry,
    firstNo:fromFirstNo});
  if(slowAgain)run.queue.splice(run.at+1,0,{...q,isSlowRetry:true});
  if(!ok)run.queue.push({...q,isRetry:true});
  return slowAgain;
}
// TTSが鳴らない端末では再生ボタンでリトライでき、スキップもできる。
function playReading(token,done,prepared=null){
  if(token!==sequence||page!=='quiz'||run?.phase!=='feedback')return;
  const q=run.queue[run.at];
  if(!data.settings.resultVoice){done(false);return;}
  speakAnswer(q.read,token,()=>{hideRecovery();done(true);},()=>{
    if(token!==sequence||page!=='quiz'||run?.phase!=='feedback')return;
    showRecovery(()=>{
      if(token!==sequence||run?.phase!=='feedback')return;
      hideRecovery();cancelVoice();
      try{speechSynthesis.cancel();}catch(_){}
      primeSpeechGesture();playReading(token,done);
    },()=>{hideRecovery();cancelVoice();done(false);});
  },prepared);
}
function firstYes(){
  if(!run||run.phase!=='question')return;
  // 最初の○は仮の回答。正誤はまだ記録しない。時間だけ保存する。
  const ms=run.elapsed+(run.startedAt===null?0:performance.now()-run.startedAt);
  run.firstMs=Math.round(ms);run.elapsed=0;run.startedAt=null;++clockSeq;
  run.phase='feedback';run.firstNoRecorded=false;setJudgementEnabled(false);showMic();
  $('speaking-message').textContent='いくぞー！';
  const token=++sequence;
  (async()=>{
    await playCue(token);
    if(token!==sequence||run?.phase!=='feedback'||page!=='quiz')return;
    $('speaking-message').textContent='こたえの おとを きいてね！';
    playReading(token,heard=>{
      if(token!==sequence||run?.phase!=='feedback'||page!=='quiz')return;
      run.speechHeard=heard;hideMic();run.phase='confirm';
      $('speaking-message').textContent=heard?'あってたら ○、ちがったら ×！':'おとが でなかったよ。ききなおしてね。';
      setJudgementEnabled(true);
      if(!heard){
        // 再生エラーの場合にも、確認前のまま先へ進ませないようにする。
        // ○×は表示するが、誤判定を避けたい場合は再生ボタンを使える。
        showRecovery(()=>{
          if(run?.phase!=='confirm'||page!=='quiz')return;
          hideRecovery();run.phase='feedback';setJudgementEnabled(false);
          const retryToken=++sequence;
          playReading(retryToken,reheard=>{
            if(retryToken!==sequence||run?.phase!=='feedback')return;
            run.speechHeard=reheard;run.phase='confirm';
            $('speaking-message').textContent=reheard?'あってたら ○、ちがったら ×！':'おとが でなかったよ。○×で すすめるよ。';
            setJudgementEnabled(true);
          });
        },hideRecovery);
      }
    });
  })();
}
function firstNo(){
  if(!run||run.phase!=='question')return;
  const ms=run.elapsed+(run.startedAt===null?0:performance.now()-run.startedAt);
  run.firstMs=Math.round(ms);run.elapsed=0;run.startedAt=null;++clockSeq;
  run.phase='feedback';run.firstNoRecorded=true;setJudgementEnabled(false);
  recordFinal(false,true);
  $('speaking-message').textContent='あとで もういちど！';
  const token=++sequence;
  const valid=()=>token===sequence&&run?.phase==='feedback'&&page==='quiz';
  // v4.1の×演出：正解音声 → 録音「いくぞー！」 → 正解音声。
  const finish=()=>{if(!valid())return;hideMic();nextCard();};
  const cueThenRead=async()=>{
    if(!valid())return;
    const prepared=prepareCurrentReading();
    showMic();await playCue(token);if(!valid())return;
    playReading(token,()=>finish(),prepared);
  };
  if(data.settings.resultVoice)playReading(token,()=>cueThenRead());
  else cueThenRead();
}
function confirmAnswer(ok){
  if(!run||run.phase!=='confirm'||page!=='quiz')return;
  hideRecovery();setJudgementEnabled(false);
  const slowAgain=recordFinal(ok);
  run.phase='feedback';run.firstNoRecorded=true;
  $('speaking-message').textContent=slowAgain?'もういっかい おなじことば！':ok?'せいかい！':'あとで もういちど！';
  const token=++sequence;
  const go=()=>{if(token===sequence&&run?.phase==='feedback'&&page==='quiz')nextCard();};
  if(ok)startJingle(go);else setTimeout(go,350);
}
function answer(ok){
  if(!run||page!=='quiz'||run.paused||$('btn-yes').disabled)return;
  primeSpeechGesture();
  if(run.phase==='question'){if(ok)firstYes();else firstNo();}
  else if(run.phase==='confirm')confirmAnswer(ok);
}
function rank(r){const n=r.entries.length;if(!n)return 0;const good=r.entries.filter(e=>e.ok).length,avg=r.entries.reduce((a,e)=>a+e.ms,0)/n/1000,[a,b,c]=r.thresholds||[2.5,4,6];return good===n&&avg<=a?3:good/n>=.85&&avg<=b?2:good/n>=.7&&avg<=c?1:0;}
function refreshStats(r){r.totalMs=r.entries.reduce((x,e)=>x+e.ms,0);r.correct=r.entries.filter(e=>e.ok).length;r.stars=rank(r);return r;}
function finishGame(){
  if(!run)return;
  run.phase='ended';stopBgm();hideMic();hideRecovery();
  const r=refreshStats({id:'r'+Date.now()+'_'+Math.random().toString(36).slice(2,7),at:new Date().toISOString(),
    levelId:run.levelId,levelName:run.levelName,review:run.review,initialCount:run.initialCount,
    signature:run.setSignature,poolSignature:run.poolSignature,thresholds:clone(run.thresholds),entries:clone(run.entries),
    dailyStage:run.dailyStage,dailySet:run.dailySet});
  data.records.unshift(r);
  if(!run.review){
    const p=data.dailyMode;
    if(p&&p.stageIndex===run.dailyStage&&p.completedSets===run.dailySet-1){
      p.completedSets++;
      if(p.completedSets>=SESSIONS_PER_DAY){p.completedOn=japanDate();p.lockDate=p.completedOn;}
    }
  }
  persist();
  $('clear-stars').textContent='★'.repeat(r.stars)+'☆'.repeat(3-r.stars);
  $('clearTime').textContent=readableTime(r.totalMs);
  $('result-detail').textContent='';$('result-detail').style.display='none';
  const done=!run.review&&data.dailyMode?.completedSets>=SESSIONS_PER_DAY;
  $('restartBtn').textContent=done?'きょうは おしまい':'つぎのセット';
  $('clearOverlay').classList.add('visible');
  playClearCheer();$('clearOverlay').focus({preventScroll:true});
}
function endResult(home){
  stopCheer();
  $('clearOverlay').classList.remove('visible');cancelSequence();run=null;
  if(home||lessonDoneToday(ensureDaily()))showPage('home',{force:true});
  else startGame();
}

/* ===== 画面遷移／メニュー ===== */

const pageIds={levels:'levels',quiz:'quiz',records:'logs',mistakes:'wrong',settings:'edit',sync:'sync'};
function updateHome(){
  const p=ensureDaily(),l=current();
  $('home-lv').textContent=data.levels.indexOf(l)+1;
  $('home-next').textContent=p?.finished?'ぜんぶ クリア！':lessonDoneToday(p)?'きょうは おしまい（5/5）':`きょう ${p.completedSets}/5 セット`;
  $('home-count').textContent=stageCaption(p);
  $('btn-start').disabled=lessonDoneToday(p);
  $('btn-start-level').disabled=lessonDoneToday(p);
}
function closeMenu(resume=false){$('nav-menu').classList.remove('open');$('nav-menu').setAttribute('aria-hidden','true');if(resume&&page==='quiz'&&!document.hidden){resumeTimer();startBgm();}}
function showPage(target,{force=false}={}){
  if(target!=='sync'&&target!=='quiz'&&account&&(!account.ready||account.conflict||account.loading||busy)){target='sync';}
  if(target!=='quiz'&&page==='quiz'&&run?.phase==='ended'){$('clearOverlay').classList.remove('visible');run=null;cancelSequence();}
  if(page==='quiz'&&target!=='quiz'&&run?.phase!=='ended'&&!force){pauseTimer();cancelSequence();run=null;}
  $('pause-cover').classList.add('hidden');closeMenu();page=target;
  if(target!=='quiz')stopBgm();
  document.body.className='is-'+(target==='quiz'?'game':target);
  $('home-shell').classList.toggle('hidden',target!=='home');$('calc-shell').classList.toggle('hidden',target==='home');
  for(const [key,id] of Object.entries(pageIds))$('page-'+id)?.classList.toggle('hidden',key!==target);
  if(target==='home')updateHome();if(target==='levels')renderLevels();if(target==='records')renderRecords();if(target==='mistakes')renderMistakes();if(target==='settings')renderSettings();if(target==='sync')syncUI();
  location.hash=target==='home'?'home':target;window.scrollTo(0,0);
}
function menuToggle(){const el=$('nav-menu'),open=el.classList.toggle('open');el.setAttribute('aria-hidden',String(open));if(page==='quiz'){if(open){pauseTimer();pauseBgm();}else{resumeTimer();startBgm();}}}
function renderLevels(){const root=$('level-grid');root.innerHTML=data.levels.map((l,i)=>{const perfect=data.records.filter(r=>r.levelId===l.id&&r.poolSignature===signature(l.items)&&r.correct===r.entries?.length&&r.entries?.length===l.count),best=perfect.length?Math.min(...perfect.map(r=>r.totalMs)):null;return `<button class="level-pick ${l.id===data.current?'selected':''}" data-pick="${esc(l.id)}"><strong>Lv.${i+1}</strong><span>${esc(l.name)}</span><small>${l.items.length}語 登録 ｜ ${best==null?'きろくなし':'最速 '+sec(best)+'秒'}</small></button>`;}).join('');root.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{chooseLevelForTomorrow(b.dataset.pick);}));}

/* ===== 苦手問題と成績 ===== */
function summarize(){const allowed=new Set(data.levels.flatMap(l=>l.items.map(itemKey)));const m=new Map();for(const r of data.records)for(const e of r.entries||[]){const k=itemKey(e);if(!allowed.has(k))continue;if(!m.has(k))m.set(k,{text:e.text,read:e.read,total:0,wrong:0,times:[]});const f=m.get(k);f.total++;if(e.ok)f.times.push(e.ms);else f.wrong++;}return [...m.values()];}
function median(a){const b=[...a].sort((x,y)=>x-y);return b.length%2?b[(b.length-1)/2]:(b[b.length/2-1]+b[b.length/2])/2;}
function reviewRows(){return summarize().map(f=>({...f,med:f.times.length>=3?median(f.times.slice(-3)):null})).filter(f=>f.wrong>0||(f.med!==null&&f.med>data.settings.slowSec*1000));}
function getReviewItems(){return reviewRows().map(f=>({id:'review_'+f.text,text:f.text,read:f.read}));}
function renderMistakes(){const rows=reviewRows().sort((a,b)=>b.wrong-a.wrong);$('mistakes-list').innerHTML=rows.length?rows.map(f=>`<div class="mistake-row"><div><div class="char">${esc(f.text)} <span class="smallnote">${esc(f.read)}</span></div><div class="smallnote">${f.total}回出題 ／ × ${f.wrong}回</div></div><strong>${f.med===null?'—':sec(f.med)+'秒'}</strong></div>`).join(''):'<p class="help">まだ苦手文字の記録がありません。</p>';$('start-review').disabled=!rows.length;}
function renderRecords(){const allowed=new Set(data.levels.map(l=>l.id)),records=data.records.filter(r=>allowed.has(r.levelId)||(r.levelId==='review'&&r.entries?.some(e=>data.levels.some(l=>l.items.some(q=>itemKey(q)===itemKey(e)))))),full=records.filter(r=>r.correct===r.entries?.length&&!r.review);$('summary-records').innerHTML=`<p class="help">プレイ ${records.length}回 ｜ 全問正解 ${full.length}回</p>`;$('records-list').innerHTML=records.length?records.slice(0,200).map(r=>`<div class="record-card"><div class="record-head"><strong>${esc(r.levelName||'ゲーム')}</strong><span>${'★'.repeat(r.stars||0)}${'☆'.repeat(3-(r.stars||0))}</span></div><div class="record-meta">${new Date(r.at).toLocaleString('ja-JP')} ｜ ${sec(r.totalMs)}秒 ｜ ${r.correct}/${r.entries.length}問正解</div><details><summary>1問ずつ見る・○×を訂正する</summary><div class="record-detail">${r.entries.map((e,i)=>`<div class="record-q"><div><strong>${esc(e.text)}</strong><br><small>${esc(e.read)}</small></div><div>${sec(e.ms)}秒</div><button data-record="${esc(r.id)}" data-i="${i}">${e.ok?'○':'×'} 訂正</button></div>`).join('')}</div></details></div>`).join(''):'<p class="help">まだ記録がありません。</p>';$('records-list').querySelectorAll('[data-record]').forEach(b=>b.addEventListener('click',()=>{const r=data.records.find(x=>x.id===b.dataset.record),e=r?.entries[Number(b.dataset.i)];if(e){e.ok=!e.ok;refreshStats(r);persist();renderRecords();}}));}

/* ===== SETTINGS／編集 ===== */
function fillEditor(){const l=data.levels.find(x=>x.id===$('edit-level').value)||current();$('edit-name').value=l.name;$('edit-cat').value=l.cat;$('edit-count').value=l.count;$('edit-questions').value=l.items.map(q=>q.text+','+q.read).join('\n');$('edit-order').value=l.order||'random';[$('star3').value,$('star2').value,$('star1').value]=l.thresholds||[2.5,4,6];}
function renderSettings(){const s=$('edit-level'),v=s.value||data.current;s.innerHTML=data.levels.map((l,i)=>`<option value="${esc(l.id)}">Lv.${i+1} ${esc(l.name)}</option>`).join('');s.value=data.levels.some(l=>l.id===v)?v:data.current;fillEditor();$('voice-enabled').checked=!!data.settings.voice;$('result-voice').checked=!!data.settings.resultVoice;$('show-timer').checked=!!data.settings.timer;$('voice-rate').value=data.settings.rate;$('rate-label').textContent=data.settings.rate+'倍';$('slow-sec').value=data.settings.slowSec;if($('bgm-volume'))$('bgm-volume').value=Math.round(bgmVol()*100);if($('bgm-level-label'))$('bgm-level-label').textContent=Math.round(bgmVol()*100)+'%';loadVoices();}
function getThresholds(){const t=[$('star3').value,$('star2').value,$('star1').value].map(Number);if(t.some(n=>!Number.isFinite(n)||n<=0)||t[0]>t[1]||t[1]>t[2]){alert('★3 ≦ ★2 ≦ ★1 にしてください。');return null;}return t;}
function saveLevel(){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}const l=data.levels.find(x=>x.id===$('edit-level').value);if(!l)return;const name=$('edit-name').value.trim(),lines=$('edit-questions').value.trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean),items=[];for(const line of lines){const [text,...tail]=line.split(/[,，|｜]/),read=tail.join(',').trim();if(!text?.trim()||!read)return alert('問題は「文字,読み」で入力してください。');if(items.some(x=>x.text===text.trim()&&x.read===read))return alert('同じ問題が重複しています。');items.push({id:'q_'+items.length+'_'+text.trim(),text:text.trim(),read});}const count=Number($('edit-count').value),t=getThresholds();if(!t)return;if(!name||!items.length||!Number.isInteger(count)||count<1||count>items.length)return alert('レベル名・出題数を確認してください。');Object.assign(l,{name,cat:'mixed',count,items,order:$('edit-order').value,thresholds:t});persist();updateHome();alert('レベルを保存しました！');}
function saveThresholds(){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}const l=data.levels.find(x=>x.id===$('edit-level').value),t=getThresholds();if(l&&t){l.thresholds=t;persist();alert('保存しました！');}}
function settingsChanged(){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}Object.assign(data.settings,{voice:$('voice-enabled').checked,resultVoice:$('result-voice').checked,timer:$('show-timer').checked,rate:Number($('voice-rate').value),voiceURI:$('voice-select').value,slowSec:Math.max(.1,Number($('slow-sec').value)||3.5)});$('rate-label').textContent=data.settings.rate+'倍';persist();}
function addLevel(){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}const l={...clone(baseLevels[0]),id:'custom_'+Date.now(),name:'あたらしいレベル '+(data.levels.length+1)};data.levels.push(l);persist();renderSettings();$('edit-level').value=l.id;fillEditor();}
function deleteLevel(){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}if(data.levels.length<2||!confirm('このレベルを削除しますか？'))return;const id=$('edit-level').value;data.levels=data.levels.filter(l=>l.id!==id);if(data.current===id)data.current=data.levels[0].id;persist();renderSettings();}
function resetLevel(){if(!syncCanEdit()){alert('ログイン・同期を確認してください。');return;}const id=$('edit-level').value,l=baseLevels.find(x=>x.id===id);if(!l)return alert('追加したレベルは初期化できません。');if(!confirm('初期状態に戻しますか？'))return;data.levels[data.levels.findIndex(x=>x.id===id)]=clone(l);persist();fillEditor();}
function exportData(){const b=new Blob([JSON.stringify({type:'surasura_star',data},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='surasura_star_backup_'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function importData(file){if(!file||!syncCanEdit())return;const originalAccount=account;file.text().then(s=>{if(account!==originalAccount||!syncCanEdit())throw Error('Account changed');const obj=JSON.parse(s);if(obj.type&&obj.type!=='surasura_star')throw Error('別アプリのバックアップ');const d=obj.type==='surasura_star'?obj.data:obj;if(!Array.isArray(d?.levels)||!Array.isArray(d?.records))throw Error('形式エラー');if(!confirm('現在の設定と記録を置き換えますか？'))return;data={...data,...d,settings:normalizeSettings(d.settings),levelCatalogVersion:''};reconcileLevels();persist();showPage('records',{force:true});alert('復元しました！');}).catch(()=>alert('バックアップを読み込めませんでした。'));}


function buildSettings(){
  $('edit-cat').innerHTML='<option value="mixed">ひらがな・カタカナ混合</option>';
  $('edit-cat').value='mixed';
  // 以前の版と同じくresult-voiceを正解の音声ON/OFFにする
  $('edit-questions').placeholder='あかい バス,あかい バス\nパンを たべる,パンを たべる';
  document.querySelectorAll('#page-edit .help').forEach(el=>{
    if(el.textContent.includes('漢字や言葉は'))el.textContent='ひらがな・カタカナの文章と読みを入力してね。';
  });
  // 慣れるまで基準を設定で変更可能にする（初期値3.5秒）。
  const slowInput=$('slow-sec');
  const slowLabel=document.querySelector('label[for="slow-sec"]');
  if(slowLabel)slowLabel.textContent='ゆっくり○なら直後にもう一度出題する基準（秒）';
  const unused=$('voice-enabled')?.closest('label');if(unused)unused.style.display='none';
  const input=$('result-voice'),label=input?.closest('label');if(label){label.textContent='';label.append(input,document.createTextNode(' 答え合わせの音声（おすすめ）'));}
  const block=$('voice-select').closest('.settings-block');
  if(!$('bgm-volume')){const box=document.createElement('div');box.style.cssText='margin-top:14px;display:flex;flex-direction:column;gap:8px';box.innerHTML=`<label for="bgm-volume">BGM音量：<b id="bgm-level-label">${Math.round(bgmVol()*100)}%</b></label><input id="bgm-volume" type="range" min="0" max="20" step="1" value="${Math.round(bgmVol()*100)}">`;block.append(box);$('bgm-volume').addEventListener('input',e=>setBgmVol(Number(e.target.value)/100));}
  if(!$('bgm-preview')){const b=document.createElement('button');b.id='bgm-preview';b.className='btn';b.type='button';b.textContent='▶ BGMを試聴する';b.onclick=togglePreview;block.append(b);}
  if(!$('bgm-status')){const p=document.createElement('p');p.id='bgm-status';p.className='help';block.append(p);}
  const old=$('otologic-credit');if(old)old.style.display='none';
  document.querySelectorAll('#page-edit .help').forEach(el=>{if(el.textContent.includes('読み上げが動かない時は「つぎへ」'))el.textContent='読み上げが動かなくても○×で進めます。';});
  if(!$('bgm-danmaku-credit')){const p=document.createElement('p');p.id='bgm-danmaku-credit';p.className='help';p.innerHTML='音源：蒼風の一閃 / Hiraoka Kotaro（Prismatic Tone）、クイズ ピンポン02-2、歓声 群衆01-6 / OtoLogic（CC BY 4.0）。';block.append(p);}
}
function bind(){
  $('btn-start').onclick=()=>startGame();$('btn-start-level').onclick=()=>startGame();
  $('home-select-level').onclick=()=>showPage('levels');$('home-select-level').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPage('levels');}};
  $('btn-yes').onclick=()=>answer(true);$('btn-no').onclick=()=>answer(false);$('btn-next').onclick=()=>{};
  $('restartBtn').onclick=()=>endResult(false);$('result-home').onclick=()=>endResult(true);
  $('clearOverlay').onclick=e=>{if(run?.phase==='ended'&&!e.target.closest('button'))endResult(false);};
  $('clearOverlay').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&run?.phase==='ended'){e.preventDefault();endResult(false);}};
  document.querySelector('.hamburger-btn').onclick=menuToggle;
  $('nav-menu').onclick=e=>{if(e.target===$('nav-menu'))closeMenu(true);};
  document.querySelectorAll('#nav-menu [data-target]').forEach(b=>b.onclick=()=>{const target={'#home':'home','#edit':'settings','#logs':'records','#wrong':'mistakes','#sync':'sync'}[b.dataset.target];if(target)showPage(target);});
  $('resume-btn').onclick=()=>{$('pause-cover').classList.add('hidden');resumeTimer();startBgm();};
  $('quit-btn').onclick=()=>{run=null;cancelSequence();showPage('home',{force:true});};
  $('start-review').onclick=()=>startGame(true);
  $('edit-level').onchange=fillEditor;$('save-level').onclick=saveLevel;$('save-thresholds').onclick=saveThresholds;$('add-level').onclick=addLevel;$('delete-level').onclick=deleteLevel;$('reset-level').onclick=resetLevel;
  ['voice-enabled','result-voice','show-timer','voice-rate','voice-select','slow-sec'].forEach(id=>$(id).onchange=settingsChanged);
  $('voice-rate').oninput=()=>{$('rate-label').textContent=$('voice-rate').value+'倍';};
  $('export-json').onclick=exportData;$('import-json').onclick=()=>$('import-file').click();$('import-file').onchange=e=>importData(e.target.files?.[0]);
  $('clear-records').onclick=()=>{if(!syncCanEdit())return;if(confirm(account?'クラウドを含む記録をすべて削除しますか？':'記録をすべて削除しますか？')){data.records=[];persist();alert('削除しました');}};
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      pauseBgm();
      if(run?.phase==='question'&&page==='quiz'){pauseTimer();$('pause-cover').classList.remove('hidden');}
      if(run?.phase==='confirm'&&page==='quiz'){
        // 自己判定を待つ画面はそのまま保持する。
      }
      if(run?.phase==='feedback'&&page==='quiz'){
        // 最初の○で読み上げ中なら、未判定のまま問題を飛ばさず同じ問題をやり直す。
        const alreadyRecorded=!!run.firstNoRecorded;
        cancelSequence();run.pendingAfterVisibility=alreadyRecorded?'next':'restart';
      }
    }else if(run?.pendingAfterVisibility&&run.phase==='feedback'&&page==='quiz'){
      const action=run.pendingAfterVisibility;run.pendingAfterVisibility=false;
      if(action==='next')nextCard();else refreshCard();
    }
  });
  window.addEventListener('pagehide',()=>{if(page==='quiz')pauseTimer();});
  if('speechSynthesis' in window)speechSynthesis.addEventListener?.('voiceschanged',loadVoices);
}

/* ===== v4.8: 指定された表示だけ／録音再生の改修 ===== */
{
  // 元の問題画面に余計な案内文を出さない。
  const st=document.createElement('style');
  st.id='idol-v48-clean';
  st.textContent=`
    #page-quiz #speaking-message,
    #page-quiz #answer-reveal,
    #page-quiz #game-level,
    #page-quiz .game-foot { display:none!important; }
  `;
  document.head.appendChild(st);

  const previousButtons=setJudgementEnabled;
  setJudgementEnabled=function(enabled){
    previousButtons(enabled);
    const first=run?.phase==='question';
    const yes=$('btn-yes'),no=$('btn-no');
    yes.textContent=first?'よめる':'○';
    no.textContent=first?'よめない':'×';
    yes.setAttribute('aria-label',first?'よめる':'○');
    no.setAttribute('aria-label',first?'よめない':'×');
    yes.style.fontSize=first?'clamp(24px,6vw,34px)':'75px';
    no.style.fontSize=first?'clamp(24px,6vw,34px)':'75px';
  };

  // 録音データをURLに変換して事前準備。
  // Web Audioを第一候補にし、失敗時だけメディア再生→音声合成へ切り替える。
  const fixedB64=CUE_B64;
  const bytes=Uint8Array.from(atob(fixedB64),x=>x.charCodeAt(0));
  const cueUrl=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
  const warmAudio=new Audio(cueUrl);
  warmAudio.preload='auto';
  try{warmAudio.load();}catch(_){}
  const originalStopCue=stopCue;
  let liveCue=null;
  // Keep the configured BGM volume while the recorded cue plays.
  stopCue=function(){
    if(liveCue){const active=liveCue;liveCue=null;active.cancel();}
    originalStopCue();
  };
  // Trim only quiet trailing audio and retain a small natural pause.
  function cueEndTime(b){
    const sr=b.sampleRate,win=Math.max(1,Math.round(sr*.01)),channels=Array.from({length:b.numberOfChannels},(_,i)=>b.getChannelData(i));
    const levels=[];let max=0;
    for(let i=0;i<b.length;i+=win){
      let sum=0,n=0;for(const ch of channels)for(let j=i;j<Math.min(i+win,b.length);j++){sum+=ch[j]*ch[j];n++;}
      const rms=Math.sqrt(sum/Math.max(1,n));levels.push(rms);max=Math.max(max,rms);
    }
    if(max<.005)return b.duration;
    const threshold=Math.max(.0005,max*.008);
    let last=levels.length-1;
    while(last>=0&&levels[last]<threshold)last--;
    if(last<0)return b.duration;
    const end=Math.min(b.duration,((last+1)*win)/sr+.045);
    return b.duration-end>.035?end:b.duration;
  }
  let cueDuration=0;
  loadCue=function(){
    if(cueBuffer)return Promise.resolve(cueBuffer);
    if(!cuePromise)cuePromise=context().decodeAudioData(bytes.slice().buffer).then(b=>{
      cueDuration=cueEndTime(b);cueBuffer=b;return b;
    }).catch(e=>{cuePromise=null;throw e;});
    return cuePromise;
  };
  playCue=function(token){
    if(token!==sequence)return Promise.resolve(false);
    stopCue();
    ensureAmbient();
    return new Promise(resolve=>{
      let ended=false,source=null,gain=null,media=null,utterance=null;
      let watchdog=null;
      const finish=ok=>{
        if(ended)return;
        ended=true;
        clearTimeout(watchdog);
        if(media){media.onended=null;media.onerror=null;try{media.pause();}catch(_){}}
        if(source){source.onended=null;try{source.stop();}catch(_){}try{source.disconnect();gain?.disconnect();}catch(_){}}
        if(utterance){utterance.onend=null;utterance.onerror=null;}
        if(liveCue?.cancel===cancel)liveCue=null;
        restoreBgmAudio();
        resolve(ok);
      };
      const cancel=()=>finish(false);
      liveCue={cancel};
      watchdog=setTimeout(()=>finish(false),3600);
      function synthFallback(){
        if(ended||token!==sequence)return finish(false);
        if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return finish(false);
        try{
          utterance=new SpeechSynthesisUtterance('いくぞー');
          utterance.lang='ja-JP';utterance.rate=1.15;utterance.volume=1;
          const v=selectedVoice();if(v)utterance.voice=v;
          utterance.onend=()=>finish(true);
          utterance.onerror=()=>finish(false);
          ensureAmbient();speechSynthesis.speak(utterance);
        }catch(e){console.warn('合図の代替音声も失敗',e);finish(false);}
      }
      function mediaFallback(){
        if(ended||token!==sequence)return finish(false);
        try{
          media=new Audio(cueUrl);
          media.preload='auto';media.volume=1;
          media.onended=()=>finish(true);
          media.onerror=()=>synthFallback();
          ensureAmbient();const p=media.play();
          if(p?.catch)p.catch(()=>synthFallback());
        }catch(e){console.warn('録音のメディア再生失敗',e);synthFallback();}
      }
      // 直前のゲーム開始操作で録音の読み込みを開始済み。
      // バッファがあれば「よめる」のタップ処理内で再生する。
      if(cueBuffer){
        try{
          const c=context();
          const resumed=c.resume();if(resumed?.catch)resumed.catch(()=>{});
          source=c.createBufferSource();source.buffer=cueBuffer;
          gain=c.createGain();gain.gain.value=1;
          source.connect(gain);gain.connect(c.destination);
          source.onended=()=>finish(true);
          source.start(0,0,cueDuration||cueBuffer.duration);
          // iPhoneで音声コンテキストが停止したままなら別方式へ切り替える。
          setTimeout(()=>{
            if(!ended&&c.state==='suspended'){
              try{source.stop();source.disconnect();gain.disconnect();}catch(_){}
              source.onended=null;source=null;gain=null;
              mediaFallback();
            }
          },350);
          return;
        }catch(e){console.warn('録音のWeb Audio再生失敗',e);}
      }
      mediaFallback();
    });
  };
}
createOverlay();
buildSettings();

// 音源変更に合わせ、設定画面のクレジットも修正。
if($('bgm-danmaku-credit')){
  $('bgm-danmaku-credit').textContent='音源：蒼風の一閃 / Hiraoka Kotaro（Prismatic Tone）、クイズ ピンポン02-2、歓声 群衆01-6 / OtoLogic（CC BY 4.0）。';
}
bind();
showPage('home',{force:true});
  
/* ===== v4.10：読み上げ後は自動で次へ ===== */
firstYes = function(){
  if(!run||run.phase!=='question'||page!=='quiz')return;

  // 「よめる」を押した時点で正解を確定
  const ms=run.elapsed+
    (run.startedAt===null?0:performance.now()-run.startedAt);

  run.firstMs=Math.round(ms);
  run.elapsed=0;
  run.startedAt=null;
  ++clockSeq;

  run.phase='feedback';
  run.firstNoRecorded=true;

  setJudgementEnabled(false);
  hideRecovery();
  showMic();

  $('speaking-message').textContent='';

  // 正解を記録。3.5秒超なら直後の再出題も予約
  recordFinal(true);
  const entry=run.entries[run.entries.length-1];

  const token=++sequence;
  const prepared=prepareCurrentReading();

  (async()=>{
    try{
      await playCue(token);
    }catch(e){
      console.warn('合図再生エラー',e);
    }

    if(token!==sequence||
       page!=='quiz'||
       run?.phase!=='feedback')return;

    // 正しい読み上げが終わったら自動で次の問題
    playReading(token,heard=>{
      if(token!==sequence||
         page!=='quiz'||
         run?.phase!=='feedback')return;

      run.speechHeard=heard;
      if(entry)entry.audioConfirmed=!!heard;
   
hideMic();
startJingle(() => nextCard());

    },prepared);
  })();
};

document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshForeground();});
window.addEventListener('online',()=>{if(account?.dirty)flushCloud();else refreshForeground();});
initSync();
})();

