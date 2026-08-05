window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>申论学习</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'仿宋','FangSong','仿宋_GB2312','FangSong_GB2312',serif;background:#f5f0e8;color:#1a1a1a;min-height:100vh;font-weight:bold;}
.topbar{position:fixed;top:0;left:0;right:0;z-index:201;background:#8b1a1a;color:#fff;padding:5px 12px;display:flex;align-items:center;gap:6px;box-shadow:0 2px 8px rgba(0,0,0,0.2);height:36px;}
.nbtn{background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3);width:26px;height:22px;border-radius:3px;cursor:pointer;font-size:14px;font-family:inherit;}
.nbtn:hover{background:rgba(255,255,255,0.3);}
.ndiv{width:1px;height:18px;background:rgba(255,255,255,0.3);margin:0 4px;}
.nlbl{font-size:10px;opacity:.9;}
.ws-drop{position:relative;margin-left:auto;}
.ws-btn{background:#c41e3a;color:#fff;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;font-family:inherit;font-size:12px;}
.ws-btn:hover{background:#a01830;}
.ws-menu{display:none;position:absolute;top:100%;right:0;background:#fff;border:2px solid #c41e3a;border-radius:8px;padding:6px 10px;min-width:160px;box-shadow:0 4px 16px rgba(0,0,0,0.15);z-index:202;}
.ws-menu.show{display:block;}
.ws-menu a{display:block;padding:4px 8px;color:#8b1a1a;text-decoration:none;font-size:13px;border-radius:3px;}
.ws-menu a:hover{background:#fef0f0;}
.main-wrap{margin-top:36px;padding:16px;display:flex;justify-content:center;align-items:flex-start;gap:20px;flex-wrap:wrap;}
.mcard{background:#fff;border:2px solid #d4c5a9;border-radius:12px;padding:20px;width:330px;min-height:380px;box-shadow:0 3px 12px rgba(0,0,0,0.08);display:flex;flex-direction:column;align-items:center;}
.mtitle{font-size:21px;font-weight:bold;color:#8b1a1a;margin-bottom:12px;text-align:center;border-bottom:2px solid #c41e3a;padding-bottom:8px;width:100%;}
.msub{color:#555;font-size:13px;margin-bottom:10px;text-align:center;}
.mbtns{display:flex;gap:12px;margin:8px 0;}
.mbtn{background:#8b1a1a;color:#fff;border:none;padding:9px 22px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:15px;}
.mbtn:hover{background:#a01830;}
.mbtn.gray{background:#888;}.mbtn.gray:hover{background:#666;}
.mat-wrap{padding:0 16px 16px;display:flex;justify-content:center;align-items:flex-start;gap:14px;flex-wrap:wrap;}
.mat-title{width:100%;text-align:center;font-size:15px;font-weight:bold;color:#8b1a1a;margin-bottom:4px;padding-top:6px;border-top:2px dashed #d4c5a9;}
.matcard{background:#fff;border:1.5px solid #c41e3a;border-radius:8px;padding:8px 12px;width:330px;min-height:100px;box-shadow:0 2px 6px rgba(139,26,26,0.06);display:flex;flex-direction:column;align-items:center;position:relative;}
.matcard .mat-tag{position:absolute;top:-9px;left:50%;transform:translateX(-50%);background:#c41e3a;color:#fff;padding:1px 10px;border-radius:7px;font-size:10px;font-weight:bold;}
.matcard .mat-date{font-size:9px;color:#666;margin:3px 0 2px;}
.matcard .mat-content{flex:1;font-size:13px;line-height:1.6;color:#1a1a1a;font-weight:bold;text-align:justify;overflow-y:auto;max-height:55px;white-space:pre-wrap;width:100%;}
.matcard .mat-refresh{margin-top:4px;background:none;border:1px solid #c41e3a;color:#c41e3a;padding:2px 8px;border-radius:8px;cursor:pointer;font-family:inherit;font-size:10px;}
.matcard .mat-refresh:hover{background:#c41e3a;color:#fff;}
.modover{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:200;justify-content:center;align-items:center;}
.modover.on{display:flex;}
.modbox{background:#fff;border-radius:12px;padding:20px;width:94%;max-width:840px;max-height:92vh;overflow-y:auto;box-shadow:0 8px 32px rgba(0,0,0,0.25);position:relative;}
.modbox.full{max-width:98%;width:98%;}
.modcls{position:sticky;top:0;float:right;background:#c41e3a;color:#fff;border:none;width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:16px;line-height:26px;text-align:center;z-index:1;}
.fg{margin-bottom:12px;}
.flbl{display:block;font-weight:bold;margin-bottom:3px;font-size:14px;color:#333;}
.finp,.fta{width:100%;padding:7px 10px;border:1px solid #ccc;border-radius:5px;font-family:inherit;font-size:14px;resize:vertical;}
.finp:focus,.fta:focus{border-color:#8b1a1a;outline:none;}
.fcc{text-align:right;font-size:11px;color:#666;margin-top:2px;}
.msel{position:relative;display:inline-block;}
.msel-tog{background:#fff;border:1px solid #ccc;padding:7px 12px;border-radius:5px;cursor:pointer;font-family:inherit;font-size:13px;min-width:130px;}
.msel-dd{display:none;position:absolute;top:100%;left:0;z-index:10;background:#fff;border:2px solid #8b1a1a;border-radius:8px;padding:6px;min-width:190px;max-height:220px;overflow-y:auto;box-shadow:0 4px 16px rgba(0,0,0,0.15);}
.msel-dd.on{display:block;}
.msel-dd label{display:flex;align-items:center;gap:5px;padding:4px 7px;font-size:13px;cursor:pointer;border-radius:3px;}
.msel-dd label:hover{background:#fef0f0;}
.stags{display:flex;flex-wrap:wrap;gap:3px;margin-top:3px;}
.stag{background:#f0d5d5;color:#8b1a1a;padding:1px 6px;border-radius:10px;font-size:11px;}
.rvwrap{display:flex;width:100%;height:84vh;margin-top:6px;}
.rvL{width:35%;background:#fafaf7;border-right:2px solid #d4c5a9;padding:14px;display:flex;flex-direction:column;overflow-y:auto;border-radius:8px 0 0 8px;}
.rvR{width:65%;padding:14px 18px;overflow-y:auto;background:#fff;border-radius:0 8px 8px 0;}
.sbox{width:100%;padding:9px 12px;border:2px solid #ddd;border-radius:20px;font-family:inherit;font-size:14px;margin-bottom:10px;}
.cnav-i{display:block;padding:7px 12px;cursor:pointer;font-size:14px;border-radius:5px;margin-bottom:2px;color:#333;background:#fff;border:1px solid #eee;}
.cnav-i:hover,.cnav-i.on{background:#fef0f0;color:#8b1a1a;}
.bigcat{font-size:17px;font-weight:bold;color:#8b1a1a;margin:14px 0 8px;padding-bottom:3px;border-bottom:1px solid #d4c5a9;}
.scblock{margin:8px 0 14px;padding:8px 12px;background:#fdfcf9;border-left:3px solid #c41e3a;border-radius:0 6px 6px 0;}
.schdr{display:flex;align-items:baseline;gap:8px;margin-bottom:6px;cursor:pointer;}
.bclbl{font-size:13px;color:#fff;background:#8b1a1a;padding:1px 6px;border-radius:3px;}
.scttl{font-size:15px;font-weight:bold;color:#333;}
.irow{margin:5px 0;padding:3px 8px;font-size:11px;line-height:1.55;position:relative;border-radius:3px;}
.irow:hover{background:#fdf5f5;}
.irow .idx{font-weight:bold;color:#8b1a1a;}
.irow .iacc{color:#333;white-space:pre-wrap;}
.irow .iexp{color:#c41e3a;white-space:pre-wrap;}
.irow .idel{display:none;position:absolute;right:4px;top:2px;background:#c41e3a;color:#fff;border:none;border-radius:3px;padding:0 5px;font-size:10px;cursor:pointer;}
.irow:hover .idel{display:inline-block;}
.hl{background:#fff176;padding:0 2px;border-radius:2px;}
.empty{color:#666;text-align:center;padding:50px;font-size:14px;}
.slwrap{display:flex;width:100%;height:84vh;margin-top:6px;}
.slL{width:30%;background:#fafaf7;border-right:2px solid #d4c5a9;padding:12px;display:flex;flex-direction:column;overflow-y:auto;border-radius:8px 0 0 8px;}
.slR{width:70%;padding:14px 18px;overflow-y:auto;background:#fff;border-radius:0 8px 8px 0;position:relative;}
.slnav-i{display:block;padding:5px 10px;cursor:pointer;font-size:13px;border-radius:4px;margin-bottom:1px;color:#333;background:#fff;border:1px solid #eee;}
.slnav-i:hover,.slnav-i.on{background:#fef0f0;color:#8b1a1a;}
.mtbadge{background:#c41e3a;color:#fff;font-size:9px;padding:0 3px;border-radius:2px;margin-left:3px;}
.qmod{border:2px solid #d4c5a9;border-radius:10px;padding:14px;margin:10px 0;background:#fdfcf9;}
.qttl{font-size:10px;color:#222;margin-bottom:6px;line-height:1.5;white-space:pre-wrap;}
.seclbl{font-size:13px;font-weight:bold;color:#8b1a1a;margin:10px 0 4px;}
.seccnt{font-size:12px;line-height:1.7;white-space:pre-wrap;color:#1a1a1a;}
.grid-wrap{margin:6px 0;overflow-x:auto;}
.agrid{display:grid;grid-template-columns:repeat(25,28px);border:2px solid #c41e3a;background:#fff;width:fit-content;}
.gcell{border:0.5px solid #d4a0a0;width:28px;height:30px;text-align:center;line-height:30px;font-size:13px;color:#1a1a1a;display:flex;align-items:center;justify-content:center;}
.gcell.red{background:#ffcccc;color:#c41e3a;font-weight:bold;}
.gcell.yel{background:#fff5b0;color:#8b6914;font-weight:bold;}
.gcell.blu{background:#cce0ff;color:#2244aa;font-weight:bold;}
.gcell.sel{background:#d4e0ff;outline:1px solid #6688cc;}
.grid-textarea{width:100%;min-height:80px;padding:8px;border:1px solid #ccc;border-radius:5px;font-family:inherit;font-size:14px;line-height:1.8;resize:vertical;margin-top:4px;}
.grid-textarea:focus{border-color:#8b1a1a;outline:none;}
.mark-toolbar{display:flex;align-items:center;gap:4px;margin:4px 0;font-size:10px;}
.mark-toolbar button{padding:2px 8px;border-radius:4px;cursor:pointer;border:1px solid #ccc;font-family:inherit;font-size:10px;}
.mark-toolbar button.red-mark{background:#ffcccc;color:#c41e3a;border-color:#c41e3a;}
.mark-toolbar button.yel-mark{background:#fff5b0;color:#8b6914;border-color:#c49000;}
.mark-toolbar button.blu-mark{background:#cce0ff;color:#2244aa;border-color:#4466cc;}
.mark-toolbar button.on{box-shadow:0 0 0 2px currentColor;}
.tipsp{display:none;position:fixed;right:10px;top:50%;transform:translateY(-50%);background:#fffef5;border:2px solid #c41e3a;border-radius:8px;padding:8px;width:140px;max-height:55vh;overflow-y:auto;z-index:50;box-shadow:0 3px 12px rgba(0,0,0,0.1);}
.tipsp.on{display:block;}
.tipsp-ttl{font-size:11px;font-weight:bold;color:#c41e3a;margin-bottom:4px;text-align:center;border-bottom:1px solid #e8d5d5;padding-bottom:3px;}
.tipit{font-size:9px;color:#c41e3a;font-weight:bold;padding:2px 0;border-bottom:1px dotted #e8d5d5;cursor:pointer;}
.tipadd{width:100%;background:#c41e3a;color:#fff;border:none;border-radius:3px;padding:3px;font-size:10px;cursor:pointer;margin-top:4px;font-family:inherit;}
.bg-popup{display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:400;background:#fff;border:2px solid #8b1a1a;border-radius:12px;padding:18px;width:360px;box-shadow:0 8px 32px rgba(0,0,0,0.3);}
.bg-popup.on{display:block;}
.toast{position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:#333;color:#fff;padding:9px 22px;border-radius:20px;font-size:13px;z-index:999;opacity:0;pointer-events:none;transition:opacity .3s;}
.toast.on{opacity:1;}
@media(max-width:900px){.main-wrap,.mat-wrap{flex-direction:column;align-items:center;}.mcard,.matcard{width:94%;}.rvwrap,.slwrap{flex-direction:column;height:auto;}.rvL,.rvR,.slL,.slR{width:100%;}.agrid{min-width:520px;}}
</style>
</head>
<body>

<div class="topbar">
  <button class="nbtn" onclick="navPage(-1)">←</button>
  <button class="nbtn" onclick="navPage(1)">→</button>
  <span class="nlbl">页面</span><div class="ndiv"></div>
  <button class="nbtn" onclick="undo()">←</button>
  <button class="nbtn" onclick="redo()">→</button>
  <span class="nlbl">操作</span><div class="ndiv"></div>
  <button class="nbtn" onclick="showManual()" style="width:auto;padding:0 10px;font-size:11px;">📖说明书</button>
  <button class="nbtn" onclick="toggleBgSet()" style="width:auto;padding:0 10px;font-size:11px;">🖼背景</button>
  <button class="nbtn" onclick="setupAutoSave(true)" style="width:auto;padding:0 10px;font-size:11px;background:#c41e3a;">💾自动备份</button>
  <input type="file" id="impFile" accept=".json" onchange="importData()" style="display:none;">
  <button class="nbtn" onclick="document.getElementById('impFile').click()" style="width:auto;padding:0 10px;font-size:10px;">📥恢复</button>
  <div class="ws-drop">
    <button class="ws-btn" onclick="toggleWS()">📖 阅读网站</button>
    <div class="ws-menu" id="wsMenu">
      <a href="https://www.people.com.cn/" target="_blank">人民日报</a>
      <a href="https://www.qstheory.cn/" target="_blank">求是网</a>
      <a href="https://www.zuzhirenshi.com/" target="_blank">组织人事报</a>
      <a href="https://www.zj.xinhuanet.com/zjxc.htm" target="_blank">浙江宣传</a>
      <a href="https://xuexi.12371.cn/" target="_blank">学习有理</a>
      <a href="http://www.zjzzgz.gov.cn/" target="_blank">浙江组工</a>
      <a href="https://www.ncss.cn/" target="_blank">国家大学生就业服务平台</a>
      <a href="http://www.sasac.gov.cn/" target="_blank">国资小新</a>
      <a href="https://www.iguopin.com/" target="_blank">国聘网</a>
    </div>
  </div>
</div>

<div class="main-wrap" id="mainWrap">
  <div class="mcard"><div class="mtitle">词句积累</div><div class="msub">积累申论常用词句，分类整理便于查阅</div><div class="mbtns"><button class="mbtn" onclick="openRv('ciju')">查阅复盘</button><button class="mbtn" onclick="openAdd('ciju')">补充</button></div></div>
  <div class="mcard"><div class="mtitle">大申论</div><div class="msub">大申论题目练习、精解与复盘</div><div class="mbtns"><button class="mbtn" onclick="openRv('dashenlun')">复盘</button><button class="mbtn" onclick="openAdd('dashenlun')">题目补充</button></div></div>
  <div class="mcard"><div class="mtitle">小申论</div><div class="msub">小申论题目练习、精解与复盘</div><div class="mbtns"><button class="mbtn" onclick="openRv('xiaoshenlun')">复盘</button><button class="mbtn" onclick="openAdd('xiaoshenlun')">题目补充</button></div></div>
</div>

<div class="mat-wrap" id="matSection">
  <div class="mat-title">每日素材积累（每日自动更新，无限刷新）</div>
  <div class="matcard"><div class="mat-tag">习近平语录</div><div class="mat-date" id="mat1date"></div><div class="mat-content" id="mat1content"></div><button class="mat-refresh" onclick="refreshMat(1)">刷新 <span id="mat1cnt"></span></button></div>
  <div class="matcard"><div class="mat-tag">人民日报/求是金句</div><div class="mat-date" id="mat2date"></div><div class="mat-content" id="mat2content"></div><button class="mat-refresh" onclick="refreshMat(2)">刷新 <span id="mat2cnt"></span></button></div>
  <div class="matcard"><div class="mat-tag">浙江省政府工作报告</div><div class="mat-date" id="mat3date"></div><div class="mat-content" id="mat3content"></div><button class="mat-refresh" onclick="refreshMat(3)">刷新 <span id="mat3cnt"></span></button></div>
</div>

<div style="text-align:center;padding-bottom:14px;">
  <button class="mbtn" onclick="setupAutoSave(true)" style="font-size:16px;padding:10px 30px;background:#c41e3a;">💾 设置自动备份（选桌面/原文件旁，之后全自动）</button>
  <button class="mbtn gray" onclick="oneClickBackup()" style="font-size:13px;padding:6px 16px;margin-left:6px;">手动下载</button>
  <div style="margin-top:6px;font-size:14px;color:#c41e3a;font-weight:bold;">首次点击设置 → 选保存位置 → 之后每次修改自动写入，不用再管。</div>
  <div style="margin-top:6px;font-size:13px;color:#555;" id="statsPanel"></div>
</div>

<div class="modover" id="modOver"><div class="modbox" id="modBox"></div></div>
<div class="tipsp" id="tipsp"><div class="tipsp-ttl">Tips / 补充</div><div id="tipsIn"></div><button class="tipadd" onclick="addTip()">+ 插入Tips</button></div>
<div class="bg-popup" id="bgPopup">
  <h4 style="margin-bottom:8px;color:#8b1a1a;">背景图设置</h4>
  <div style="margin-bottom:6px;"><input id="bgUrl" class="finp" placeholder="输入图片URL..." style="font-size:12px;"></div>
  <div style="margin-bottom:8px;"><input type="file" id="bgFile" accept="image/*" onchange="handleBgFile()" style="font-size:12px;"></div>
  <div style="text-align:center;display:flex;gap:6px;justify-content:center;"><button class="mbtn" style="font-size:12px;padding:4px 14px;" onclick="applyBg()">应用</button><button class="mbtn gray" style="font-size:12px;padding:4px 14px;" onclick="removeBg()">清除</button><button class="mbtn gray" style="font-size:12px;padding:4px 14px;" onclick="toggleBgSet()">关闭</button></div>
</div>
<div class="toast" id="toast"></div>

<script>
document.getElementById('modOver').addEventListener('click',function(e){if(e.target===this)closeMod();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMod();});
document.addEventListener('click',function(e){
  if(!e.target.closest('.ws-drop'))document.getElementById('wsMenu').classList.remove('show');
  var dds=document.querySelectorAll('.msel-dd.on');for(var i=0;i<dds.length;i++){if(!e.target.closest('.msel'))dds[i].classList.remove('on');}
});
</script>

<script>
// === DATA ===
var SK='sl_v6';
function ld(){try{var d=JSON.parse(localStorage.getItem(SK));if(d&&(d.ciju||d.dashenlun||d.xiaoshenlun))return d;}catch(e){}// Try migrate from old keys
var oldKeys=['shenlun_v5','shenlun_v4','shenlun_v3','shenlun_v2'];for(var i=0;i<oldKeys.length;i++){try{var od=JSON.parse(localStorage.getItem(oldKeys[i]));if(od&&(od.ciju||od.dashenlun||od.xiaoshenlun)){sv(od);return od;}}catch(e){}}return{ciju:[],dashenlun:[],xiaoshenlun:[]};}
function sv(d){localStorage.setItem(SK,JSON.stringify(d));autoBackup();autoSaveToFile();updateStats();}
var D=ld();
var hist=[],rstack=[],cView='main',vstack=['main'],fwdViews=[];
var curSL=null,curItem=null,activeCijuFilter=null,activeCijuSearch='';
var selStart=null,selEnd=null,selGrid=null,selTag=null,isSelecting=false,markColor='red';
var fileHandle=null;

var TOPICS=['四个五模板','政治类','经济类','文化类','社会民生类','生态类','科技类','治理类'];
var TYPES=['标题','引言','并列式分论点','自由式分论点','结尾','高分关键词','高分对策','高分背景','高分观点','高分时政案例'];
var NUMS='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';

// === MATERIALS ===
var MT=[
['只要我们坚持道不变、志不改，一以贯之、勠力同心，就一定能够战胜前进中的各种艰难险阻，不断迈向成功的彼岸！','中国式现代化的新征程上，每一个人都是主角，每一份付出都弥足珍贵，每一束光芒都熠熠生辉。','人民永远是我们战胜一切困难挑战的最大依靠。','我们的目标很宏伟，也很朴素，归根到底就是让老百姓过上更好的日子。','前行路上，有风有雨是常态。风雨无阻是心态，风雨兼程是状态。','路虽远，行则将至；事虽难，做则必成。','强国建设、民族复兴的宏伟目标令人鼓舞、催人奋进。','幸福都是奋斗出来的，奋斗本身就是一种幸福。','江山就是人民，人民就是江山。','中华民族伟大复兴不是轻轻松松、敲锣打鼓就能实现的。','新时代的伟大成就是党和人民一道拼出来、干出来、奋斗出来的！','青年强，则国家强。','绿水青山就是金山银山。','惟其艰巨，所以伟大；惟其艰巨，更显荣光。','征程万里风正劲，重任千钧再出发。','让老百姓过上更好的日子，是我们一切工作的出发点和落脚点。','共同富裕是社会主义的本质要求，是中国式现代化的重要特征。','坚持把马克思主义基本原理同中国具体实际相结合、同中华优秀传统文化相结合。','改革开放是决定当代中国命运的关键一招。','全面从严治党永远在路上，党的自我革命永远在路上。','坚定理想信念，补足精神之钙。','人民群众对美好生活的向往，就是我们的奋斗目标。','构建新发展格局，推动高质量发展。','发展全过程人民民主，保障人民当家作主。','坚持全面依法治国，推进法治中国建设。','推进文化自信自强，创造社会主义文化新辉煌。','全面建设社会主义现代化国家，是一项伟大而艰巨的事业。','把坚持党的领导作为根本保证，牢牢把握正确政治方向。','一个民族要走在时代前列，就一刻不能没有理论思维。','实事求是是我们党的基本思想方法、工作方法、领导方法。','人民群众中蕴含着丰富的智慧和无限的创造力。','为中国人民谋幸福，为中华民族谋复兴，是中国共产党人的初心和使命。','方向决定道路，道路决定命运。','信仰、信念、信心，任何时候都至关重要。','创新是引领发展的第一动力，保护知识产权就是保护创新。','坚持山水林田湖草沙一体化保护和系统治理。','空谈误国，实干兴邦。','反腐败斗争必须永远吹冲锋号。','把促进全体人民共同富裕作为为人民谋幸福的着力点。','大时代需要大格局，大格局呼唤大胸怀。','要坚定文化自信，推动中华优秀传统文化创造性转化、创新性发展。','民族要复兴，乡村必振兴。','人不负青山，青山定不负人。','调查研究是我们党的传家宝，是做好各项工作的基本功。','敢于斗争、善于斗争，才能不断夺取新时代伟大斗争的新胜利。','奋斗创造历史，实干成就未来。','伟大梦想不是等得来、喊得来的，而是拼出来、干出来的。','团结就是力量，团结才能胜利。','我们党依靠斗争走到今天，也必然要依靠斗争赢得未来。','人民至上、生命至上。','脱贫摘帽不是终点，而是新生活新奋斗的起点。','现代化不会从天上掉下来，而是要通过发扬历史主动精神干出来。','中国是一个大国，大国的发展必然是全面的发展。','人民群众对美好生活的向往就是我们的奋斗目标。','实施乡村振兴战略，是关系全面建设社会主义现代化国家的全局性、历史性任务。','尊重自然、顺应自然、保护自然是全面建设社会主义现代化国家的内在要求。','人民健康是民族昌盛和国家强盛的重要标志。','形式主义、官僚主义同我们党的性质宗旨和优良作风格格不入。','使命呼唤担当，使命引领未来。','中国式现代化是走和平发展道路的现代化。','旗帜鲜明讲政治是我们党作为马克思主义政党的根本要求。','中国的发展离不开世界，世界的繁荣也需要中国。','我们比历史上任何时期都更接近中华民族伟大复兴的目标。','实现中华民族伟大复兴是近代以来中华民族最伟大的梦想。','改革开放是当代中国最显著的特征、最壮丽的气象。','要围绕满足人民日益增长的美好生活需要，全面推进各项建设。','中华民族迎来了从站起来、富起来到强起来的伟大飞跃。','大力弘扬伟大建党精神，勿忘昨天的苦难辉煌，无愧今天的使命担当。','推进国家安全体系和能力现代化。','坚持和完善一国两制，推进祖国统一。','推动构建人类命运共同体，创造人类文明新形态。','全面加强人民军队党的建设。','坚持敢于斗争，不断增强斗争本领。','发展新质生产力是推动高质量发展的内在要求和重要着力点。','新质生产力已经在实践中形成并展示出对高质量发展的强劲推动力、支撑力。','因地制宜发展新质生产力，不能搞一刀切，不能一哄而上。','人工智能是引领未来的战略性技术，要加快发展新一代人工智能。','推进中国式现代化，必须坚持高质量发展这个新时代的硬道理。','以高质量发展全面推进中国式现代化。','加快实现高水平科技自立自强，是推动高质量发展的必由之路。','把发展新质生产力作为重要着力点，扎实推进高质量发展。','全面深化改革开放，持续增强发展的内生动力和活力。','以科技创新引领现代化产业体系建设。','发展数字经济，抢占未来发展制高点。','推动城乡区域协调发展，畅通国内大循环。','深入实施科教兴国战略、人才强国战略、创新驱动发展战略。','实现碳达峰碳中和是一场广泛而深刻的经济社会系统性变革。','积极稳妥推进碳达峰碳中和，立足我国能源资源禀赋。','完善中国特色现代企业制度，弘扬企业家精神。','促进民营经济发展壮大，激发各类经营主体内生动力和创新活力。','推进高水平对外开放，营造市场化、法治化、国际化一流营商环境。','以人民为中心的发展思想，贯穿于中国式现代化的方方面面。','坚持在发展中保障和改善民生，不断实现人民对美好生活的向往。'],
['脚下沾有多少泥土，心中就沉淀多少真情。','民生无小事，枝叶总关情。','民生无小事，枝叶总关情。','新征程是充满光荣和梦想的远征。','实干成就未来，奋斗创造奇迹。','把人民放在心中最高位置，以百姓心为心。','抓创新就是抓发展，谋创新就是谋未来。','中国式现代化，是中国共产党领导的社会主义现代化。','发展是党执政兴国的第一要务。','治国之道，富民为始。','粮食安全是国之大者，耕地是粮食生产的命根子。','科技是第一生产力、人才是第一资源、创新是第一动力。','文化自信是更基础、更广泛、更深厚的自信。','法治兴则国兴，法治强则国强。','办好中国的事情，关键在党，关键在全面从严治党。','坚持把发展经济的着力点放在实体经济上。','营商环境没有最好，只有更好。','让数据多跑路，让群众少跑腿。','每一个追梦的姿态都将被历史镌刻，每一滴奔跑的汗水都将浇灌出未来。','历史长河波澜壮阔，一代又一代人接续奋斗创造了今天的中国。','点点星火，汇聚成炬，这就是中国力量！','犯其至难而图其至远，路虽远行则将至，事虽难做则必成。','为者常成，行者常至，历史不会辜负实干者。','奋斗是青春最亮丽的底色，行动是青年最有效的磨砺。','厚植家国情怀，涵养进取品格，以奋斗姿态激扬青春。','用汗水浇灌收获，以实干笃定前行。','万众一心加油干，越是艰险越向前。','只争朝夕，不负韶华。','平凡铸就伟大，英雄来自人民。','艰难方显勇毅，磨砺始得玉成。','胸怀千秋伟业，恰是百年风华。','征途漫漫，惟有奋斗。','心有所信，方能行远。','山再高，往上攀总能登顶；路再长，走下去定能到达。','时代是出卷人，我们是答卷人，人民是阅卷人。','新时代属于每一个人，每一个人都是新时代的见证者、开创者、建设者。','惟改革者进，惟创新者强，惟改革创新者胜。','推动高质量发展，必须坚持质量第一、效益优先。','乡村振兴，既要塑形，也要铸魂。','良好的生态环境是最公平的公共产品，是最普惠的民生福祉。','教育是民族振兴、社会进步的重要基石。','就业是最大的民生工程、民心工程、根基工程。','房子是用来住的，不是用来炒的。','国家安全是安邦定国的重要基石。','打铁必须自身硬，全面从严治党永远在路上。','一分部署，九分落实。','真抓才能攻坚克难，实干才能梦想成真。','我们都在努力奔跑，我们都是追梦人。','英雄是民族最闪亮的坐标。','一个有希望的民族不能没有英雄，一个有前途的国家不能没有先锋。','红色基因就是要传承。','撸起袖子加油干，风雨无阻向前行。','崇尚英雄才会产生英雄，争做英雄才能英雄辈出。','历史是由人民书写的，一切成就归功于人民。','团结统一的中华民族是海内外中华儿女共同的根。','博大精深的中华文化是海内外中华儿女共同的魂。','实现中华民族伟大复兴是海内外中华儿女共同的梦。','今天的中国，是充满生机活力的中国。','中国经济韧性强、潜力大、活力足，长期向好的基本面依然不变。','农业强不强、农村美不美、农民富不富，决定着全面小康社会的成色。','城市建设要让居民望得见山、看得见水、记得住乡愁。','让老百姓呼吸上新鲜的空气、喝上干净的水、吃上放心的食物。','没有全民健康，就没有全面小康。','社会保障是民生安全网、社会稳定器。','意识形态工作是为国家立心、为民族立魂的工作。','不敢腐、不能腐、不想腐一体推进。','作风问题无小事，作风建设永远在路上。','节约资源是保护生态环境的根本之策。','把每一件简单的事做好就是不简单，把每一件平凡的事做好就是不平凡。','中国改革开放永不停步。','创新离不开敢为人先的精神，离不开勇立潮头的气魄。','一个国家、一个民族不能没有灵魂。','把蓝图变为现实，是一场新的长征。','从石库门到天安门，从兴业路到复兴路。','改革开放是当代中国最显著的特征。','新质生产力不是另起炉灶，而是传统生产力的能级跃升。','以新促质，以质赋能，新质生产力正重塑中国经济版图。','让新质生产力的发展成果更多更公平地惠及全体人民。','人工智能不是选择题而是必答题，谁能把握机遇谁就能赢得未来。','算力就是国力，数据就是新时代的石油。','从中国制造到中国创造，新质生产力提供核心动能。','数字经济与实体经济深度融合，推动产业迈向全球价值链中高端。','建设全国统一大市场是构建新发展格局的基础支撑。','把恢复和扩大消费摆在优先位置，增强消费对经济发展的基础性作用。','推进新一轮大规模设备更新和消费品以旧换新，有效降低全社会物流成本。','推动大规模回收循环利用，加快构建废弃物循环利用体系。','银发经济是朝阳产业，要大力发展养老金融和养老产业。','低空经济方兴未艾，无人机物流、空中出租车加速走向现实。','首发经济、冰雪经济、银发经济，新消费增长点不断涌现。','一老一小问题是最大的民生，要大力发展普惠托育和养老服务。','城市更新不是大拆大建，而是像绣花一样精细治理。','加强灵活就业和新就业形态劳动者权益保障，让每一个劳动者都有尊严。','房地产发展新模式的核心是租购并举、因城施策。','建立同高质量发展相适应的政府债务管理机制，妥善化解存量债务风险。','做好科技金融、绿色金融、普惠金融、养老金融、数字金融五篇大文章。','种业是农业的芯片，要把种子牢牢攥在自己手里。','中国人的饭碗任何时候都要牢牢端在自己手中。','巩固拓展脱贫攻坚成果同乡村振兴有效衔接，守住不发生规模性返贫底线。','弘扬四下基层优良作风，走好新时代党的群众路线。','枫桥经验历久弥新，基层治理现代化的中国方案。','优化营商环境就是解放生产力、提升竞争力。','让一流营商环境成为高质量发展的金字招牌。','民营企业和民营企业家都是自己人。','法治是最好的营商环境。','以高水平安全保障高质量发展，以新安全格局保障新发展格局。','科技兴则民族兴，科技强则国家强。','改革不停顿，开放不止步。','创新之道，唯在得人。','功以才成，业由才广。'],
['忠实践行八八战略，奋力打造重要窗口，高质量发展建设共同富裕示范区。','以数字经济创新提质一号发展工程为牵引，加快建设数字浙江。','实施营商环境优化提升一号改革工程，打造营商环境最优省。','地瓜经济提能升级一号开放工程，加快建成开放强省。','千村示范、万村整治工程持续深化，绘就千村引领、万村振兴、全域共富、城乡和美新画卷。','以三个一号工程为总牵引，推动共同富裕先行示范。','扎实推动高质量发展建设共同富裕示范区取得新成效。','推进公共服务七优享工程，持续增进民生福祉。','深化千万工程，建设宜居宜业和美乡村。','弘扬红船精神，守好红色根脉，打造新时代文化高地。','坚持创新深化、改革攻坚、开放提升，奋力谱写中国式现代化浙江新篇章。','建设美丽浙江，让绿色成为浙江发展最动人的色彩。','打造三大高地：新时代文化高地、生态文明高地、全过程人民民主实践高地。','以更大力度实施数字经济创新提质一号发展工程。','推进315科技创新体系建设工程。','浙江是中国革命红船起航地、改革开放先行地、习近平新时代中国特色社会主义思想重要萌发地。','干在实处永无止境，走在前列要谋新篇，勇立潮头方显担当。','八八战略是引领浙江发展的总纲领、推进各项工作的总方略。','最多跑一次改革是浙江全面深化改革的牛鼻子。','数字化改革是浙江全面深化改革的总抓手。','共同富裕示范区建设是浙江的光荣使命。','把高质量发展作为首要任务，把缩小三大差距作为主攻方向。','新时代全面展示中国特色社会主义制度优越性的重要窗口。','诗画江南，活力浙江。','坚持跳出浙江发展浙江，以开放促改革促发展。','浙商是浙江的宝贵资源，是浙江发展的生力军。','大力弘扬新时代浙商精神。','浙江有礼，文明先行。','发挥山海资源优势，推动山区26县高质量发展。','念好新时代山海经，推动区域协调发展。','产业大脑加未来工厂，引领制造业数字化转型。','枫桥经验是浙江基层治理的金名片。','坚持和发展新时代枫桥经验。','法治浙江、平安浙江、美丽浙江、清廉浙江一体推进。','绿水青山就是金山银山理念发源地，生态文明建设走在全国前列。','五水共治、三改一拆、四边三化，擦亮生态底色。','宋韵文化传世工程，让千年宋韵在新时代流动起来。','之江文化产业带建设，打造万亿级文化产业集群。','浙江要争创社会主义现代化先行省。','全省域融入长三角一体化发展。','推进杭州宁波双城记，唱好杭甬双城记。','打造全球数字贸易中心，建设数字自贸区。','浙江要在高质量发展中实现中国特色社会主义共同富裕先行。','全面推进新时代文化建设，打造思想高地、精神高地、文明高地。','以文铸魂、以文赋能、以文兴产，推动文化大发展大繁荣。','推动山区海岛县高质量发展，确保共同富裕路上一个都不掉队。','推进健康浙江建设，打造卫生健康事业高质量发展省域样板。','深化新时代教育评价改革，打造美好教育浙江样板。','推进交通强省建设，打造轨道上的浙江。','构建一小时交通圈，推进市市通高铁、县县通高速。','海洋强省建设，推动海洋经济高质量发展。','科技强农、机械强农，推进农业双强行。','完善再分配制度，加大税收、社保、转移支付等调节力度。','健全为民办实事长效机制，用心用情用力解决群众急难愁盼问题。','构建党建统领的整体智治体系，打造新时代党建高地。','深化纪检监察体制改革，建设清廉浙江。','以伟大建党精神和红船精神引领浙江各项事业发展。','推进生态文明建设先行示范，打造人与自然和谐共生的现代化浙江样板。','迭代升级141基层治理体系。','推进浙里办、浙政钉等数字化应用迭代升级。','加快构建一老一小公共服务体系，建设全龄友好型社会。','住房保障体系不断完善，让更多群众实现安居梦。','支持和规范发展新就业形态，促进多渠道灵活就业。','大花园建设让浙江全域成为美丽大花园。','浙东唐诗之路、大运河诗路、钱塘江诗路、瓯江山水诗路。','让数据成为新的生产要素，让数字经济成为浙江的最大优势。','一网通办、一网统管、一网协同，推进省域治理现代化。','四张清单一张网，推进政府职能转变。','浙江是江南文化的发源地，有着深厚的历史文化底蕴。','浙江有礼省域文明实践品牌持续擦亮。','浙江数字经济核心产业增加值占GDP比重居全国前列，打造全球数字变革高地。','推进杭州城西科创大走廊建设，打造面向世界的创新策源地。','宁波舟山港货物吞吐量连续十余年居全球第一。','义新欧班列贯通欧亚大陆，成为一带一路建设的钢铁驼队。','浙江市场主体突破一千万户，平均每七个浙江人就有一个老板。','世界互联网大会乌镇峰会永久举办地，数字文明的浙江窗口。','浙江成为高质量发展建设共同富裕示范区的探路者。','推进扩中提低行动，实施居民收入和中等收入群体双倍增计划。','全域推进未来社区、未来乡村建设，打造共同富裕现代化基本单元。','浙江农村居民人均可支配收入连续多年居全国省区第一。','浙里办注册用户突破一亿，政务服务一网通办走在全国前列。','杭州亚运会让世界看到一个更加开放自信的浙江。','良渚古城遗址成功申遗，实证中华五千年文明史。','中国历代绘画大系编纂完成，展现中华文化博大精深。','浙江着力打造民营经济总部高地，促进民营经济新飞跃。','一键找桩、一键入园、一键入住，浙江数字经济让生活更便捷。','推进跨乡镇土地综合整治，盘活存量建设用地。','建设青年发展型省份，打造近悦远来的人才生态。','浙江深化纪检监察体制改革，清廉浙江建设持续走在全国前列。','推进县乡一体、条抓块统改革，全面提升基层治理效能。','浙里康养让老年人在家门口安享幸福晚年。','浙江倡导简约适度、绿色低碳的生活方式。','水清、岸绿、景美、人和，美丽河湖成为浙江靓丽名片。','实现跨境电商综试区省域全覆盖，数字贸易发展全国领先。','浙江扎实推进碳达峰碳中和工作，加快能源绿色低碳转型。','杭温高铁开通，浙江省域一小时交通圈加速成型。','浙江发布元宇宙产业发展行动计划，抢占数字新赛道。','推进教育科技人才一体化发展，三位一体协同育人。','浙江工业大县超过30个，制造强省建设迈出坚实步伐。','打造最优营商环境省份，让浙江成为投资兴业的沃土。','推进一带一路重要枢纽建设，勇当一带一路排头兵。','浙江自贸试验区赋权扩区，改革开放迈向新高度。','长三角生态绿色一体化发展示范区建设成效显著。','浙江高水平推进文化强省建设，打造社会主义先进文化高地。']
];
var MK='sl_mat_v5';
function lm(){try{return JSON.parse(localStorage.getItem(MK))||{};}catch(e){return{};}}
function sm(s){localStorage.setItem(MK,JSON.stringify(s));}
function ts(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1).toString().padStart(2,'0')+'-'+d.getDate().toString().padStart(2,'0');}
function im(slot){var st=lm(),t=ts(),si='s'+slot;if(!st[si]||st[si].date!==t){var p=MT[slot-1];st[si]={date:t,index:Math.floor(Math.random()*p.length),cnt:0};sm(st);}return st[si];}
function refreshMat(slot){var st=lm(),t=ts(),si='s'+slot,cur=st[si]||{date:t,index:0,cnt:0};if(cur.date!==t)cur={date:t,index:0,cnt:0};var p=MT[slot-1],ni;do{ni=Math.floor(Math.random()*p.length);}while(p.length>1&&ni===cur.index);cur.index=ni;cur.cnt++;st[si]=cur;sm(st);rm(slot);toast('已刷新');}
function rm(slot){var st=lm(),t=ts(),si='s'+slot,cur=st[si]||{date:t,index:0,cnt:0};if(cur.date!==t)cur={date:t,index:0,cnt:0};var p=MT[slot-1];document.getElementById('mat'+slot+'date').textContent=t;document.getElementById('mat'+slot+'content').textContent=p[cur.index];document.getElementById('mat'+slot+'cnt').textContent='('+cur.cnt+'次)';}
function ra(){for(var s=1;s<=3;s++){im(s);rm(s);}}

// === UTILS ===
function gid(){return'x'+Date.now()+'_'+Math.random().toString(36).substr(2,6);}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on');},1600);}
function esc(s){if(!s)return'';return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function trunc(s,n){if(!s)return'';return s.length>n?s.substring(0,n)+'...':s;}
function escRegex(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function w30(s){if(!s)return'';var r='';for(var i=0;i<s.length;i+=30){if(r)r+='\n';r+=s.substring(i,Math.min(i+30,s.length));}return r;}

// === NAV ===
function navPage(d){if(d===-1){if(vstack.length>1){fwdViews.push(vstack.pop());goView(vstack[vstack.length-1]);}}else{if(fwdViews.length>0){var v=fwdViews.pop();vstack.push(v);goView(v);}}}
function pushV(v){if(vstack[vstack.length-1]!==v){vstack.push(v);fwdViews=[];}cView=v;}
function goView(v){cView=v;closeMod();document.getElementById('tipsp').classList.remove('on');if(v==='main'){document.getElementById('mainWrap').style.display='';document.getElementById('matSection').style.display='';}else{var p=v.split('_');if(p[0]==='ciju'&&p[1]==='review')openRv('ciju');else if(p[0]==='ciju'&&p[1]==='add')openAdd('ciju');else if(p[0]==='dashenlun'&&p[1]==='review')openRv('dashenlun');else if(p[0]==='dashenlun'&&p[1]==='add')openAdd('dashenlun');else if(p[0]==='xiaoshenlun'&&p[1]==='review')openRv('xiaoshenlun');else if(p[0]==='xiaoshenlun'&&p[1]==='add')openAdd('xiaoshenlun');}}
function undo(){if(!hist.length){toast('无可撤销');return;}var a=hist.pop();rstack.push(a);rv(a);toast('已撤销');}
function redo(){if(!rstack.length){toast('无可恢复');return;}var a=rstack.pop();hist.push(a);ap(a);toast('已恢复');}
function rv(a){switch(a.t){case'add_c':D.ciju=D.ciju.filter(function(i){return i.id!==a.it.id;});break;case'del_c':D.ciju.push(a.it);break;case'add_s':if(a.st==='dashenlun')D.dashenlun=D.dashenlun.filter(function(i){return i.id!==a.it.id;});else D.xiaoshenlun=D.xiaoshenlun.filter(function(i){return i.id!==a.it.id;});break;case'del_s':if(a.st==='dashenlun')D.dashenlun.push(a.it);else D.xiaoshenlun.push(a.it);break;case'ed_c':var ci=D.ciju.find(function(i){return i.id===a.oid.id;});if(ci)Object.assign(ci,a.oid);break;case'ed_s':var arr=a.st==='dashenlun'?D.dashenlun:D.xiaoshenlun;var si=arr.find(function(i){return i.id===a.oid.id;});if(si)Object.assign(si,a.oid);break;}sv(D);refresh();}
function ap(a){switch(a.t){case'add_c':D.ciju.push(a.it);break;case'del_c':D.ciju=D.ciju.filter(function(i){return i.id!==a.it.id;});break;case'add_s':if(a.st==='dashenlun')D.dashenlun.push(a.it);else D.xiaoshenlun.push(a.it);break;case'del_s':if(a.st==='dashenlun')D.dashenlun=D.dashenlun.filter(function(i){return i.id!==a.it.id;});else D.xiaoshenlun=D.xiaoshenlun.filter(function(i){return i.id!==a.it.id;});break;case'ed_c':var ci=D.ciju.find(function(i){return i.id===a.nd.id;});if(ci)Object.assign(ci,a.nd);break;case'ed_s':var arr=a.st==='dashenlun'?D.dashenlun:D.xiaoshenlun;var si=arr.find(function(i){return i.id===a.nd.id;});if(si)Object.assign(si,a.nd);break;}sv(D);refresh();}
function refresh(){updateStats();if(cView==='main')return;var p=cView.split('_');if(p[0]==='ciju'&&p[1]==='review')renderCR();else if(p[0]==='ciju'&&p[1]==='add')openAdd('ciju');else if(p[0]==='dashenlun'&&p[1]==='review')renderSR();else if(p[0]==='xiaoshenlun'&&p[1]==='review')renderSR();}
function pushH(a){hist.push(a);if(hist.length>50)hist.shift();rstack=[];}

// === WEBSITE ===
function toggleWS(){document.getElementById('wsMenu').classList.toggle('show');}

// === MODAL ===
function openMod(h,full){document.getElementById('modBox').innerHTML=h;document.getElementById('modBox').className='modbox'+(full?' full':'');document.getElementById('modOver').classList.add('on');document.getElementById('mainWrap').style.display='none';document.getElementById('matSection').style.display='none';}
function closeMod(){document.getElementById('modOver').classList.remove('on');document.getElementById('mainWrap').style.display='';document.getElementById('matSection').style.display='';document.getElementById('tipsp').classList.remove('on');}

// === MULTI-SELECT ===
function togMS(id){document.getElementById(id).classList.toggle('on');}
function updMS(cid,hid){var c=document.getElementById(cid),h=document.getElementById(hid),cbs=c.querySelectorAll('input:checked'),vs=[];for(var i=0;i<cbs.length;i++)vs.push(cbs[i].value);h.value=vs.join(',');var te=c.parentElement.querySelector('.stags');if(te)te.innerHTML=vs.map(function(v){return'<span class="stag">'+v+'<span class="rx" onclick="event.stopPropagation();rmTag(\''+cid+'\',\''+hid+'\',\''+v+'\')">x</span></span>';}).join('');}
function rmTag(cid,hid,v){var c=document.getElementById(cid),cb=c.querySelector('input[value="'+v+'"]');if(cb)cb.checked=false;updMS(cid,hid);}

// === ADD ===
function openAdd(type){
  if(type==='ciju'){pushV('ciju_add');var h='<button class="modcls" onclick="closeMod()">x</button><h3 style="margin-bottom:14px;color:#8b1a1a;">词句积累 - 补充</h3>';h+='<div class="fg"><div class="flbl">话题场景 <span style="color:#666;">(最多30字)</span></div><input class="finp" id="aScene" maxlength="30" oninput="cc(\'aScene\',\'sc\',30)"><div class="fcc" id="sc">0/30</div></div>';h+='<div class="fg"><div class="flbl">词句积累 <span style="color:#666;">(最多200字)</span></div><textarea class="fta" id="aAcc" maxlength="200" rows="3" oninput="cc(\'aAcc\',\'ac\',200)"></textarea><div class="fcc" id="ac">0/200</div></div>';h+='<div class="fg"><div class="flbl">心得体会 <span style="color:#666;">(最多100字)</span></div><textarea class="fta" id="aExp" maxlength="100" rows="3" oninput="cc(\'aExp\',\'ec\',100)"></textarea><div class="fcc" id="ec">0/100</div></div>';h+='<div class="fg" style="display:flex;gap:16px;"><div><div class="flbl">选择主题</div><div class="msel"><button class="msel-tog" onclick="togMS(\'tpDD\')">展开 v</button><div class="msel-dd" id="tpDD">';for(var i=0;i<TOPICS.length;i++)h+='<label><input type="checkbox" value="'+TOPICS[i]+'" onchange="updMS(\'tpDD\',\'aTps\')">'+TOPICS[i]+'</label>';h+='</div><input type="hidden" id="aTps"><div class="stags"></div></div></div><div><div class="flbl">类型分类</div><div class="msel"><button class="msel-tog" onclick="togMS(\'tyDD\')">展开 v</button><div class="msel-dd" id="tyDD">';for(var i=0;i<TYPES.length;i++)h+='<label><input type="checkbox" value="'+TYPES[i]+'" onchange="updMS(\'tyDD\',\'aTys\')">'+TYPES[i]+'</label>';h+='</div><input type="hidden" id="aTys"><div class="stags"></div></div></div></div>';h+='<div style="text-align:center;margin-top:14px;"><button class="mbtn" onclick="saveCiju()">保存</button><button class="mbtn gray" style="margin-left:8px;" onclick="closeMod()">取消</button></div>';openMod(h);}
  else{var lb=type==='dashenlun'?'大申论':'小申论';pushV(type+'_add');var h='<button class="modcls" onclick="closeMod()">x</button><h3 style="margin-bottom:14px;color:#8b1a1a;">'+lb+' - 题目补充</h3>';h+='<div class="fg" style="display:flex;gap:14px;"><div style="flex:1;"><div class="flbl">具体类型 <span style="color:#666;">(限50字)</span></div><input class="finp" id="aST" maxlength="50"></div><div style="display:flex;align-items:center;margin-top:14px;"><label style="cursor:pointer;font-size:14px;"><input type="checkbox" id="aMT">设为母题</label></div></div>';h+='<div class="fg"><div class="flbl">题目 <span style="color:#666;">(无字数限制)</span></div><textarea class="fta" id="aQ" rows="4"></textarea></div>';h+='<div class="fg"><div class="flbl">精解 <span style="color:#666;">(无字数限制)</span></div><textarea class="fta" id="aJ" rows="5"></textarea></div>';h+='<div class="fg"><div class="flbl">本人作答 <span style="color:#666;">(无字数限制)</span></div><textarea class="fta" id="aA" rows="6"></textarea></div>';h+='<div style="text-align:center;margin-top:14px;"><button class="mbtn" onclick="saveSL(\''+type+'\')">保存</button><button class="mbtn gray" style="margin-left:8px;" onclick="closeMod()">取消</button></div>';openMod(h);}
}
function cc(iid,cid,mx){var inp=document.getElementById(iid),cnt=document.getElementById(cid);if(inp&&cnt){cnt.textContent=inp.value.length+'/'+mx;}}
function saveCiju(){var sc=document.getElementById('aScene').value.trim(),ac=document.getElementById('aAcc').value.trim(),ex=document.getElementById('aExp').value.trim();var ts=document.getElementById('aTps').value,ys=document.getElementById('aTys').value;if(!ac){toast('请输入词句积累');return;}var it={id:gid(),scene:sc||'',accumulation:ac,experience:ex,topics:ts?ts.split(','):['政治类'],types:ys?ys.split(','):[],ts:Date.now()};D.ciju.push(it);sv(D);pushH({t:'add_c',it:it});toast('保存成功');closeMod();}
function saveSL(st){var sp=document.getElementById('aST').value.trim()||'无',mt=document.getElementById('aMT').checked;var q=document.getElementById('aQ').value.trim(),j=document.getElementById('aJ').value.trim(),a=document.getElementById('aA').value.trim();if(!q){toast('请输入题目');return;}var it={id:gid(),specificType:sp,isMuti:mt,question:q,jingjie:j,answer:a,secondDraft:'',annotations:[],tips:[],ts:Date.now()};if(st==='dashenlun')D.dashenlun.push(it);else D.xiaoshenlun.push(it);sv(D);pushH({t:'add_s',st:st,it:it});toast('保存成功');closeMod();}

// === REVIEW: CIJU ===
function openRv(type){
  if(type==='ciju'){pushV('ciju_review');renderCR();}
  else{curSL=type;curItem=null;pushV(type+'_review');openMod('<button class="modcls" onclick="closeMod()">x</button><div class="slwrap"><div class="slL" id="slL"></div><div class="slR" id="slR"></div></div>',true);document.getElementById('tipsp').classList.add('on');renderSR();}
}
function renderCR(ft,sq){
  try{
  if(ft!==undefined)activeCijuFilter=ft;if(sq!==undefined)activeCijuSearch=sq;
  var ft2=activeCijuFilter||null,sq2=activeCijuSearch||'';
  if(!document.getElementById('cijuL')){
    openMod('<button class="modcls" onclick="closeMod()">x</button><div class="rvwrap"><div class="rvL" id="cijuL"></div><div class="rvR" id="cijuR"></div></div>',true);
  }
  var L=document.getElementById('cijuL'),R=document.getElementById('cijuR');if(!L||!R)return;
  if(!D.ciju.length){R.innerHTML='<div class="empty">暂无内容</div>';L.innerHTML='<div class="empty">数据为空</div>';return;}
  var lh='<input class="sbox" id="cijuSB" placeholder="搜索..." value="'+esc(sq2)+'" oninput="renderCR(null,this.value)"><div class="cnav"><div class="cnav-i'+(ft2?'':' on')+'" onclick="renderCR(null,\''+esc(sq2)+'\')">全部</div>';for(var i=0;i<TOPICS.length;i++)lh+='<div class="cnav-i'+(ft2===TOPICS[i]?' on':'')+'" onclick="renderCR(\''+TOPICS[i]+'\',\''+esc(sq2)+'\')">'+TOPICS[i]+'</div>';lh+='</div>';L.innerHTML=lh;
  var its=D.ciju.filter(function(it){if(ft2&&it.topics.indexOf(ft2)===-1)return false;if(sq2){var q=sq2.toLowerCase();if(it.scene.toLowerCase().indexOf(q)===-1&&it.accumulation.toLowerCase().indexOf(q)===-1&&it.experience.toLowerCase().indexOf(q)===-1){var m=false;for(var j=0;j<it.topics.length;j++)if(it.topics[j].toLowerCase().indexOf(q)!==-1){m=true;break;}for(var j=0;j<it.types.length;j++)if(it.types[j].toLowerCase().indexOf(q)!==-1){m=true;break;}if(!m)return false;}return true;}return true;});
  var grp={};for(var i=0;i<TOPICS.length;i++)grp[TOPICS[i]]={};for(var i=0;i<its.length;i++){var it=its[i];for(var j=0;j<it.topics.length;j++){var tp=it.topics[j];if(!grp[tp])grp[tp]={};var sk=it.scene||'无固定话题小类';if(!grp[tp][sk])grp[tp][sk]=[];grp[tp][sk].push(it);}}
  var rh='<h3 style="color:#8b1a1a;margin-bottom:10px;">词句积累查阅</h3>',has=false;
  for(var i=0;i<TOPICS.length;i++){var tp=TOPICS[i],scs=grp[tp],sks=Object.keys(scs);if(!sks.length)continue;has=true;rh+='<div class="bigcat">'+tp+'</div>';var si=0;
    for(var k=0;k<sks.length;k++){var sk=sks[k];si++;var cits=scs[sk],dsk=sk==='无固定话题小类'?'('+si+')无固定话题小类':'('+si+')'+sk;var scid='sc_'+i+'_'+si;
      rh+='<div class="scblock"><div class="schdr" onclick="togSC(\''+scid+'\')"><span class="bclbl">'+tp+'</span><span class="scttl">'+esc(dsk)+' ('+cits.length+'条)</span></div><div id="'+scid+'" style="display:none;">';
      for(var m=0;m<cits.length;m++){var it=cits[m],nm=NUMS[m]||(m+1);var accTxt=esc(w30(it.accumulation)),expTxt=it.experience?esc(w30(it.experience)):'';if(sq2){var re=new RegExp('('+escRegex(sq2)+')','gi');accTxt=accTxt.replace(re,'<span class="hl">$1</span>');expTxt=expTxt.replace(re,'<span class="hl">$1</span>');}rh+='<div class="irow"><span class="idx">'+nm+'</span><span class="iacc">'+accTxt+'</span>'+(it.experience?'<br><span style="margin-left:18px;"></span><span class="iexp">'+expTxt+'</span>':'')+'<button class="idel" style="right:35px;background:#228B22;" onclick="event.stopPropagation();editCiju(\''+it.id+'\')">编</button><button class="idel" onclick="event.stopPropagation();delCiju(\''+it.id+'\')">删</button></div>';}rh+='</div></div>';}}
  if(!has)rh+='<div class="empty">暂无内容</div>';R.innerHTML=rh;
  }catch(e){alert('查阅复盘出错: '+e.message+'\n行号: '+e.lineNumber);}
}
function togSC(id){var el=document.getElementById(id);if(!el)return;var hdr=el.parentElement.querySelector('.scttl');if(el.style.display==='none'){el.style.display='block';if(hdr)hdr.innerHTML=hdr.innerHTML.replace('(','▼ (').replace('(','▼ (');}else{el.style.display='none';if(hdr)hdr.innerHTML=hdr.innerHTML.replace('▼ (','(').replace('▼ (','(');}}
function editCiju(id){var it=D.ciju.find(function(i){return i.id===id;});if(!it)return;var h='<button class="modcls" onclick="closeMod()">x</button><h3 style="margin-bottom:14px;color:#8b1a1a;">编辑词句积累</h3>';h+='<div class="fg"><div class="flbl">话题场景</div><input class="finp" id="eScene" maxlength="30" value="'+esc(it.scene||'')+'"></div>';h+='<div class="fg"><div class="flbl">词句积累</div><textarea class="fta" id="eAcc" maxlength="200" rows="3">'+esc(it.accumulation||'')+'</textarea></div>';h+='<div class="fg"><div class="flbl">心得体会</div><textarea class="fta" id="eExp" maxlength="100" rows="3">'+esc(it.experience||'')+'</textarea></div>';h+='<div style="text-align:center;margin-top:14px;"><button class="mbtn" onclick="saveEditCiju(\''+id+'\')">保存</button><button class="mbtn gray" style="margin-left:8px;" onclick="closeMod()">取消</button></div>';openMod(h);}
function saveEditCiju(id){var it=D.ciju.find(function(i){return i.id===id;});if(!it)return;var oi=JSON.parse(JSON.stringify(it));it.scene=document.getElementById('eScene').value.trim();it.accumulation=document.getElementById('eAcc').value.trim();it.experience=document.getElementById('eExp').value.trim();if(!it.accumulation){toast('请输入内容');return;}sv(D);pushH({t:'ed_c',oid:oi,nd:JSON.parse(JSON.stringify(it))});toast('已保存');closeMod();renderCR();}
function delCiju(id){var it=D.ciju.find(function(i){return i.id===id;});if(!it)return;if(!confirm('确定删除？'))return;D.ciju=D.ciju.filter(function(i){return i.id!==id;});sv(D);pushH({t:'del_c',it:it});renderCR();toast('已删除');}

// === REVIEW: SL ===
function renderSR(){
  var L=document.getElementById('slL'),R=document.getElementById('slR');if(!L||!R)return;
  var its=(curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun).slice();var tmap={};for(var i=0;i<its.length;i++){var t=its[i].specificType||'无';if(!tmap[t])tmap[t]=[];tmap[t].push(its[i]);}var keys=Object.keys(tmap).sort();
  var lh='<input class="sbox" id="slSB1" placeholder="搜索题目..." oninput="slSearch()"><input class="sbox" id="slSB2" placeholder="搜索类型..." oninput="slSearch()" style="margin-top:2px;"><div class="cnav" style="margin-top:6px;">';
  for(var i=0;i<keys.length;i++){var t=keys[i],muts=tmap[t].filter(function(i){return i.isMuti;}),norms=tmap[t].filter(function(i){return!i.isMuti;});lh+='<div style="font-weight:bold;font-size:13px;padding:6px 0 2px;color:#8b1a1a;">'+esc(t)+' ('+tmap[t].length+')</div>';for(var j=0;j<muts.length;j++)lh+='<div class="slnav-i'+(curItem===muts[j].id?' on':'')+'" onclick="viewSL(\''+muts[j].id+'\')">'+esc(trunc(muts[j].question,18))+'<span class="mtbadge">母</span></div>';for(var j=0;j<norms.length;j++)lh+='<div class="slnav-i'+(curItem===norms[j].id?' on':'')+'" onclick="viewSL(\''+norms[j].id+'\')">'+esc(trunc(norms[j].question,18))+'</div>';}
  if(!keys.length)lh+='<div class="empty">暂无题目</div>';lh+='</div>';L.innerHTML=lh;
  if(curItem){var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===curItem;});if(it)renderSD(it);else curItem=null;}if(!curItem)R.innerHTML='<div class="empty">请从左侧选择题目</div>';renderTips();
}
function slSearch(){var L=document.getElementById('slL');if(!L)return;var q1=(document.getElementById('slSB1')?document.getElementById('slSB1').value:'').toLowerCase(),q2=(document.getElementById('slSB2')?document.getElementById('slSB2').value:'').toLowerCase();var its=(curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun).slice();if(q1)its=its.filter(function(i){return i.question.toLowerCase().indexOf(q1)!==-1||i.jingjie.toLowerCase().indexOf(q1)!==-1||i.answer.toLowerCase().indexOf(q1)!==-1;});if(q2)its=its.filter(function(i){return(i.specificType||'无').toLowerCase().indexOf(q2)!==-1;});var tmap={};for(var i=0;i<its.length;i++){var t=its[i].specificType||'无';if(!tmap[t])tmap[t]=[];tmap[t].push(its[i]);}var keys=Object.keys(tmap).sort();var lh='<input class="sbox" id="slSB1" placeholder="搜索题目..." oninput="slSearch()" value="'+esc(document.getElementById('slSB1')?document.getElementById('slSB1').value:'')+'"><input class="sbox" id="slSB2" placeholder="搜索类型..." oninput="slSearch()" style="margin-top:2px;" value="'+esc(document.getElementById('slSB2')?document.getElementById('slSB2').value:'')+'"><div class="cnav" style="margin-top:6px;">';for(var i=0;i<keys.length;i++){var t=keys[i];lh+='<div style="font-weight:bold;font-size:13px;padding:6px 0 2px;color:#8b1a1a;">'+esc(t)+' ('+tmap[t].length+')</div>';var muts=tmap[t].filter(function(i){return i.isMuti;}),norms=tmap[t].filter(function(i){return!i.isMuti;});for(var j=0;j<muts.length;j++)lh+='<div class="slnav-i'+(curItem===muts[j].id?' on':'')+'" onclick="viewSL(\''+muts[j].id+'\')">'+esc(trunc(muts[j].question,18))+'<span class="mtbadge">母</span></div>';for(var j=0;j<norms.length;j++)lh+='<div class="slnav-i'+(curItem===norms[j].id?' on':'')+'" onclick="viewSL(\''+norms[j].id+'\')">'+esc(trunc(norms[j].question,18))+'</div>';}if(!keys.length)lh+='<div class="empty">无匹配</div>';lh+='</div>';L.innerHTML=lh;}
function viewSL(id){curItem=id;renderSR();}
function renderSD(it){
  var R=document.getElementById('slR');if(!R)return;
  var h='<div class="qmod"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-size:12px;color:#555;">类型:'+esc(it.specificType||'无')+' '+(it.isMuti?'<span class="mtbadge">母</span>':'')+'</span><span style="font-size:10px;color:#666;">'+new Date(it.ts).toLocaleString('zh-CN')+'</span></div>';
  h+='<div class="qttl">'+esc(it.question)+'</div>';
  h+='<div class="seclbl">本人作答 <span id="cntA" style="font-size:11px;color:#888;"></span></div>'+buildMT('A',it.id)+'<div class="grid-wrap"><div class="agrid" id="gridA"></div></div><textarea class="grid-textarea" id="gridTA_A" placeholder="在此正常输入作答，可选中多字、粘贴整段，上方格子自动同步" oninput="gridTAChange(\''+it.id+'\',\'A\')">'+esc(it.answer||'')+'</textarea>';
  h+='<div class="seclbl">精解</div><textarea class="grid-textarea" id="gridTA_J" placeholder="精解内容..." oninput="jjChange(\''+it.id+'\')">'+esc(it.jingjie||'')+'</textarea>';
  h+='<div class="seclbl">素材积累填充</div><input class="sbox" id="matSearch" placeholder="搜索词句积累插入到二稿..." oninput="searchMatForDraft()" style="margin-bottom:4px;"><div id="matResults" style="max-height:120px;overflow-y:auto;font-size:11px;border:1px solid #eee;border-radius:6px;padding:4px;margin-bottom:8px;background:#fafaf7;"></div>';
  h+='<div class="seclbl">二稿 <span id="cntD" style="font-size:11px;color:#888;"></span></div>'+buildMT('D',it.id)+'<div class="grid-wrap"><div class="agrid" id="gridD"></div></div><textarea class="grid-textarea" id="gridTA_D" placeholder="在此正常输入二稿，可选中多字、粘贴整段，上方格子自动同步" oninput="gridTAChange(\''+it.id+'\',\'D\')">'+esc(it.secondDraft||'')+'</textarea>';
  h+='<div style="text-align:center;margin-top:8px;"><button class="mbtn gray" style="font-size:12px;padding:5px 14px;" onclick="delSL(\''+it.id+'\')">删除此题</button> <button class="mbtn gray" style="font-size:12px;padding:5px 14px;background:#228B22;" onclick="printSL(\''+it.id+'\')">打印</button></div></div>';
  R.innerHTML=h;bG('gridA',it.answer||'',it,'A');bG('gridD',it.secondDraft||'',it,'D');
  updateWordCount('A',it.answer||'');updateWordCount('D',it.secondDraft||'');
}
function buildMT(tag,iid){var h='<div class="mark-toolbar">标记:';h+='<button class="red-mark'+(markColor==='red'?' on':'')+'" onclick="setMarkColor(\'red\',\''+tag+'\',\''+iid+'\')">红</button>';h+='<button class="yel-mark'+(markColor==='yel'?' on':'')+'" onclick="setMarkColor(\'yel\',\''+tag+'\',\''+iid+'\')">黄</button>';h+='<button class="blu-mark'+(markColor==='blu'?' on':'')+'" onclick="setMarkColor(\'blu\',\''+tag+'\',\''+iid+'\')">蓝</button>';h+='<button onclick="clearAllMarks(\''+tag+'\',\''+iid+'\')">清</button> | 对齐:';h+='<button onclick="alignText(\''+tag+'\',\''+iid+'\',\'left\')">L</button>';h+='<button onclick="alignText(\''+tag+'\',\''+iid+'\',\'center\')">C</button>';h+='<button onclick="alignText(\''+tag+'\',\''+iid+'\',\'right\')">R</button></div>';return h;}
function bG(gid,txt,it,tag){
  var g=document.getElementById(gid);if(!g)return;
  var raw=txt.split(/\r?\n/);var dLines=[],d2r=[],dCol=[];
  for(var i=0;i<raw.length;i++){var rl=raw[i];if(rl.length===0){dLines.push('');d2r.push(i);dCol.push(0);}else{for(var j=0;j<rl.length;j+=25){dLines.push(rl.substring(j,j+25));d2r.push(i);dCol.push(j);}}}
  var rawSt=[],p=0;for(var i=0;i<raw.length;i++){rawSt[i]=p;p+=raw[i].length+1;}
  var rows=Math.max(3,dLines.length),h='';
  for(var r=0;r<rows;r++){var line=dLines[r]||'',chs=line.split('');var ri=(r<d2r.length)?d2r[r]:0;var co=(r<dCol.length)?dCol[r]:0;var rs=(ri<rawSt.length)?rawSt[ri]:0;
    for(var c=0;c<25;c++){var ch=chs[c]||'',ann=null;if(ch&&it.annotations){var tp=rs+co+c;ann=it.annotations.find(function(a){return tp>=a.start&&tp<=a.end;});}var cls='';if(ann){cls=' '+(ann.color||'red');}var gidx=r*25+c;h+='<div class="gcell'+cls+'" id="'+gid+'_c'+gidx+'" oncontextmenu="event.preventDefault();cellRed3(this)" onmousedown="cellMouseDown(event,this)" onmouseenter="cellMouseEnter(event,this)">'+esc(ch)+'</div>';}}
  g.innerHTML=h;
}
// Grid cell editing
var gridFocusTime=0;
function cellFocus(el){gridFocusTime=Date.now();el.dataset.prevText=el.textContent;}
function cellInput(el){
  var txt=el.textContent;if(txt.length>1){el.textContent=txt.substring(txt.length-1);}
  if(el.textContent!==(el.dataset.prevText||'')){gridSync(el.dataset.gid,el.dataset.tag,el.dataset.iid);}
}
function cellKey(el,ev){
  var gid=el.dataset.gid,idx=parseInt(el.dataset.idx),r=Math.floor(idx/25),c=idx%25;
  var k=ev.key;
  if(k==='ArrowRight'||k==='ArrowLeft'||k==='ArrowUp'||k==='ArrowDown'){
    ev.preventDefault();
    var nr=r,nc=c;
    if(k==='ArrowRight'){nc++;if(nc>=25){nr++;nc=0;}}
    else if(k==='ArrowLeft'){nc--;if(nc<0){nr--;nc=24;}}
    else if(k==='ArrowUp')nr--;
    else if(k==='ArrowDown')nr++;
    if(nr<0)nr=0;
    var nid=gid+'_c'+(nr*25+nc);var nxt=document.getElementById(nid);
    if(nxt){nxt.focus();selectAll(nxt);}
  }else if(k==='Backspace'){
    ev.preventDefault();
    var cur=el.textContent;
    if(cur===''){
      // Move to previous cell and delete its content
      moveToPrev(gid,idx);
    }else{
      el.textContent='';
      gridSync(gid,el.dataset.tag,el.dataset.iid);
      moveToPrev(gid,idx);
    }
  }else if(k==='Delete'){
    ev.preventDefault();
    el.textContent='';
    gridSync(gid,el.dataset.tag,el.dataset.iid);
    // Shift subsequent cells left
    shiftCellsLeft(gid,idx,el.dataset.tag,el.dataset.iid);
  }else if(k==='Enter'){
    ev.preventDefault();
    // Insert newline: clear remaining cells in this row, start new row
    insertNewline(gid,idx,el.dataset.tag,el.dataset.iid);
  }else if(k.length===1&&!ev.ctrlKey&&!ev.metaKey){
    ev.preventDefault();
    el.textContent=k;
    gridSync(gid,el.dataset.tag,el.dataset.iid);
    // Move to next cell
    var nidx=idx+1,nid=gid+'_c'+nidx,nxt=document.getElementById(nid);
    if(nxt){nxt.focus();selectAll(nxt);}
  }
}
function selectAll(el){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);}
function moveToPrev(gid,idx){
  var pid=idx-1;if(pid<0)return;
  var pel=document.getElementById(gid+'_c'+pid);
  if(pel){pel.focus();selectAll(pel);pel.textContent='';gridSync(gid,pel.dataset.tag,pel.dataset.iid);}
}
function shiftCellsLeft(gid,fromIdx,tag,iid){
  var cells=document.querySelectorAll('#'+gid+' .gcell');var shifted=false;
  for(var i=0;i<cells.length;i++){
    var ci=parseInt(cells[i].dataset.idx);
    if(ci>fromIdx){
      var prev=document.getElementById(gid+'_c'+(ci-1));
      if(prev){prev.textContent=cells[i].textContent;cells[i].textContent='';shifted=true;}
    }
  }
  if(shifted)gridSync(gid,tag,iid);
}
function insertNewline(gid,idx,tag,iid){
  // Clear from idx to end of row (next multiple of 25)
  var endOfRow=Math.ceil((idx+1)/25)*25-1;
  for(var i=idx;i<=endOfRow;i++){var cel=document.getElementById(gid+'_c'+i);if(cel)cel.textContent='';}
  gridSync(gid,tag,iid);
  // Focus first cell of next "row" (which will be auto-created if needed)
  rebuildGrid(gid,tag,iid);
  var nextRowStart=endOfRow+1;
  var nxt=document.getElementById(gid+'_c'+nextRowStart);
  if(nxt){nxt.focus();selectAll(nxt);}
}
function gridSync(gid,tag,iid){
  var cells=document.querySelectorAll('#'+gid+' .gcell');
  var lines=[],line='';
  for(var i=0;i<cells.length;i++){
    var ch=cells[i].textContent||'';
    line+=ch;
    if((i+1)%25===0){lines.push(line);line='';}
  }
  if(line)lines.push(line);
  // Trim trailing empty lines
  while(lines.length>1&&lines[lines.length-1].trim()==='')lines.pop();
  var newTxt=lines.join('\n');
  var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(ii){return ii.id===iid;});
  if(!it)return;
  var txtF=tag==='A'?'answer':'secondDraft';
  if(it[txtF]===newTxt)return;
  var oi=JSON.parse(JSON.stringify(it));
  // Update hidden textarea
  var ta=document.getElementById('gridTA_'+tag);if(ta)ta.value=newTxt;
  it[txtF]=newTxt;sv(D);
  pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});
}
function rebuildGrid(gid,tag,iid){
  var ta=document.getElementById('gridTA_'+tag);if(!ta)return;
  var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(ii){return ii.id===iid;});
  if(!it)return;
  var txtF=tag==='A'?'answer':'secondDraft';
  var oldTxt=it[txtF];
  it[txtF]=ta.value;
  bG(gid,it[txtF]||'',it,tag);
}
function gridIdxToTaPos(idx,txt){var raw=txt.split(/\r?\n/);var rawSt=[],p=0;for(var i=0;i<raw.length;i++){rawSt[i]=p;p+=raw[i].length+1;}var r=Math.floor(idx/25),c=idx%25;var tr=0,acc=0;while(tr<raw.length){var rowsNeeded=raw[tr].length===0?1:Math.ceil(raw[tr].length/25);if(acc+rowsNeeded>r)break;acc+=rowsNeeded;tr++;}if(tr>=raw.length)return p;var co=(r-acc)*25+c;if(tr<rawSt.length)return Math.min(rawSt[tr]+co,rawSt[tr]+raw[tr].length-1);return rawSt[rawSt.length-1]+co;}
function gridTAChange(iid,tag){var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===iid;});if(!it)return;var ta=document.getElementById('gridTA_'+tag);if(!ta)return;var txtF=tag==='A'?'answer':'secondDraft',oi=JSON.parse(JSON.stringify(it));it[txtF]=ta.value;sv(D);clearSelection();bG(tag==='A'?'gridA':'gridD',it[txtF]||'',it,tag);pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});updateWordCount(tag,ta.value);}
function updateWordCount(tag,txt){
  var el=document.getElementById('cnt'+tag);if(!el)return;
  if(!txt){el.textContent='(0字)';return;}
  // Count grid rows: each textarea line → ceil(len/25) grid rows, min 1 row for empty line
  var taLines=txt.split(/\r?\n/);
  var gridRows=0;
  for(var i=0;i<taLines.length;i++){
    var len=taLines[i].length;
    gridRows+=Math.max(1,Math.ceil(len/25));
  }
  // Last line's last segment length
  var lastLine=taLines[taLines.length-1];
  var lastSegLen=lastLine.length%25;
  if(lastSegLen===0&&lastLine.length>0)lastSegLen=25;
  if(lastSegLen===0&&taLines.length===1&&lastLine.length===0)lastSegLen=0;
  var empty=25-lastSegLen;
  var total=gridRows*25-empty;
  el.textContent='('+total+'字)';
}
function jjChange(iid){var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===iid;});if(!it)return;var ta=document.getElementById('gridTA_J');if(!ta)return;var oi=JSON.parse(JSON.stringify(it));it.jingjie=ta.value;sv(D);pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});}
function setMarkColor(c,tag,iid){markColor=c;var btns=document.querySelectorAll('.mark-toolbar button.red-mark,.mark-toolbar button.yel-mark,.mark-toolbar button.blu-mark');for(var i=0;i<btns.length;i++)btns[i].classList.remove('on');var active=document.querySelector('.mark-toolbar button.'+(c==='red'?'red-mark':c==='yel'?'yel-mark':'blu-mark'));if(active)active.classList.add('on');if(tag&&iid)markTextInTA(tag,iid);}
function markTextInTA(tag,iid){var ta=document.getElementById('gridTA_'+tag);if(!ta)return;var ss=ta.selectionStart,se=ta.selectionEnd;if(ss===se){toast('请先选中文字');return;}var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===iid;});if(!it)return;if(!it.annotations)it.annotations=[];var oi=JSON.parse(JSON.stringify(it));it.annotations=it.annotations.filter(function(a){return a.end<ss||a.start>se;});it.annotations.push({start:ss,end:se-1,text:'',color:markColor});sv(D);pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});var txtF=tag==='A'?'answer':tag==='D'?'secondDraft':'jingjie';if(tag!=='J')bG(tag==='A'?'gridA':'gridD',it[txtF]||'',it,tag);toast('已标记');}
function clearAllMarks(tag,iid){var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===iid;});if(!it)return;if(!it.annotations||!it.annotations.length){toast('无标记');return;}var ta=document.getElementById('gridTA_'+tag);if(!ta)return;var ss=ta.selectionStart,se=ta.selectionEnd,oi=JSON.parse(JSON.stringify(it));if(ss!==se){it.annotations=it.annotations.filter(function(a){return a.end<ss||a.start>se;});toast('已清除选中区域');}else{if(confirm('清除全部标记？')){it.annotations=[];toast('已清除全部');}else return;}sv(D);pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});var txtF=tag==='A'?'answer':tag==='D'?'secondDraft':'jingjie';if(tag!=='J')bG(tag==='A'?'gridA':'gridD',it[txtF]||'',it,tag);}
function alignText(tag,iid,align){var ta=document.getElementById('gridTA_'+tag);if(!ta)return;var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===iid;});if(!it)return;var txtF=tag==='A'?'answer':tag==='D'?'secondDraft':'jingjie';var ss=ta.selectionStart,se=ta.selectionEnd;if(ss===se){ss=0;se=ta.value.length;}var before=ta.value.substring(0,ss),selected=ta.value.substring(ss,se),after=ta.value.substring(se),lines=selected.split('\n');for(var i=0;i<lines.length;i++){var line=lines[i],len=line.length;if(align==='center'){var pad=Math.floor((25-len)/2);if(pad>0)line=Array(pad+1).join(' ')+line;}else if(align==='right'){var pad=25-len;if(pad>0)line=Array(pad+1).join(' ')+line;}else{line=line.replace(/^ +/,'');}lines[i]=line;}var oi=JSON.parse(JSON.stringify(it));ta.value=before+lines.join('\n')+after;it[txtF]=ta.value;sv(D);if(tag!=='J')bG(tag==='A'?'gridA':'gridD',it[txtF]||'',it,tag);pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});toast(align==='center'?'已居中':align==='right'?'已右对齐':'已左对齐');}
function cellRed3(el){var iid=el.dataset.iid,tag=el.dataset.tag;var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===iid;});if(!it)return;if(!it.annotations)it.annotations=[];var txtF=tag==='A'?'answer':'secondDraft',oi=JSON.parse(JSON.stringify(it));var startIdx,endIdx;if(selStart!==null&&selEnd!==null&&selGrid===el.dataset.gid){startIdx=gridIdxToTaPos(Math.min(selStart,selEnd),it[txtF]||'');endIdx=gridIdxToTaPos(Math.max(selStart,selEnd),it[txtF]||'');clearSelection();}else{var gidx=parseInt(el.dataset.idx);startIdx=gridIdxToTaPos(gidx,it[txtF]||'');endIdx=startIdx;}var hasMarked=false;for(var i=startIdx;i<=endIdx;i++){if(it.annotations.find(function(a){return i>=a.start&&i<=a.end;})){hasMarked=true;break;}}if(hasMarked){it.annotations=it.annotations.filter(function(a){return a.start<startIdx||a.start>endIdx;});}else{it.annotations.push({start:startIdx,end:endIdx,text:'',color:markColor});}sv(D);pushH({t:'ed_s',st:curSL,oid:oi,nd:JSON.parse(JSON.stringify(it))});bG(tag==='A'?'gridA':'gridD',it[txtF]||'',it,tag);}
function cellMouseDown(ev,el){if(ev.button!==0)return;isSelecting=true;selGrid=el.dataset.gid;selTag=el.dataset.tag;selStart=parseInt(el.dataset.idx);selEnd=selStart;clearSelection();el.classList.add('sel');ev.preventDefault();}
function cellMouseEnter(ev,el){if(!isSelecting)return;if(el.dataset.gid!==selGrid)return;selEnd=parseInt(el.dataset.idx);updateSelection();}
document.addEventListener('mouseup',function(){if(isSelecting){isSelecting=false;}});
function updateSelection(){var g=document.getElementById(selGrid);if(!g)return;var cells=g.querySelectorAll('.gcell');var lo=Math.min(selStart,selEnd),hi=Math.max(selStart,selEnd);for(var i=0;i<cells.length;i++){var idx=parseInt(cells[i].dataset.idx);if(idx>=lo&&idx<=hi)cells[i].classList.add('sel');else cells[i].classList.remove('sel');}}
function clearSelection(){selStart=null;selEnd=null;selGrid=null;selTag=null;var sels=document.querySelectorAll('.gcell.sel');for(var i=0;i<sels.length;i++)sels[i].classList.remove('sel');}
function searchMatForDraft(){var q=(document.getElementById('matSearch')?document.getElementById('matSearch').value:'').toLowerCase();var mr=document.getElementById('matResults');if(!mr)return;if(!q){mr.innerHTML='<div style="color:#999;padding:8px;text-align:center;">输入关键词搜索词句积累</div>';return;}var results=D.ciju.filter(function(i){return i.accumulation.toLowerCase().indexOf(q)!==-1||i.scene.toLowerCase().indexOf(q)!==-1||i.experience.toLowerCase().indexOf(q)!==-1||i.topics.some(function(t){return t.toLowerCase().indexOf(q)!==-1;});}).slice(0,15);if(!results.length){mr.innerHTML='<div style="color:#999;padding:8px;text-align:center;">无匹配</div>';return;}var h='';for(var i=0;i<results.length;i++){var r=results[i];h+='<div style="padding:4px 8px;border-bottom:1px dotted #eee;cursor:pointer;display:flex;justify-content:space-between;" onclick="insertMatToDraft(\''+r.id+'\')"><span><span style="background:#f0d5d5;color:#8b1a1a;font-size:9px;padding:0 4px;border-radius:3px;margin-right:4px;">'+(r.scene||r.topics[0]||'无')+'</span>'+esc(r.accumulation.substring(0,45))+'</span><span style="color:#228B22;font-size:10px;">+插入</span></div>';}mr.innerHTML=h;}
function insertMatToDraft(id){var it=D.ciju.find(function(i){return i.id===id;});if(!it)return;var ta=document.getElementById('gridTA_D');if(!ta)return;var insertText=it.accumulation;var ss=ta.selectionStart||ta.value.length;ta.value=ta.value.substring(0,ss)+insertText+ta.value.substring(ss);ta.focus();ta.selectionStart=ta.selectionEnd=ss+insertText.length;gridTAChange(curItem,'D');toast('已插入');}
function delSL(id){var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===id;});if(!it)return;if(!confirm('确定删除？'))return;if(curSL==='dashenlun')D.dashenlun=D.dashenlun.filter(function(i){return i.id!==id;});else D.xiaoshenlun=D.xiaoshenlun.filter(function(i){return i.id!==id;});sv(D);pushH({t:'del_s',st:curSL,it:it});curItem=null;renderSR();toast('已删除');}
function printSL(id){var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===id;});if(!it)return;var w=window.open('','_blank');var h='<!DOCTYPE html><html><head><meta charset="UTF-8"><title>打印</title><style>body{font-family:serif;padding:20px;}h3{text-align:center;}.grid{display:grid;grid-template-columns:repeat(25,24px);border:2px solid #000;width:fit-content;margin:10px auto;}.gc{width:24px;height:26px;border:0.5px solid #999;text-align:center;line-height:26px;font-size:11px;}.lbl{font-weight:bold;margin:8px 0 4px;}</style></head><body>';h+='<h3>'+esc(curSL==='dashenlun'?'大申论':'小申论')+' | '+esc(it.specificType||'无')+(it.isMuti?' [母]':'')+'</h3>';h+='<div style="font-size:12px;">'+esc(it.question)+'</div>';h+='<div class="lbl">作答:</div>'+pG(it.answer||'',it);h+='<div class="lbl">二稿:</div>'+pG(it.secondDraft||'',it);h+='<div class="lbl">精解:</div><div style="white-space:pre-wrap;">'+esc(it.jingjie||'')+'</div>';h+='<script>window.onload=function(){window.print();}</'+'script></body></html>';w.document.write(h);w.document.close();}
function pG(txt,it){var raw=txt.split(/\r?\n/);var dLines=[],d2r=[],dCol=[];for(var i=0;i<raw.length;i++){var rl=raw[i];if(rl.length===0){dLines.push('');d2r.push(i);dCol.push(0);}else{for(var j=0;j<rl.length;j+=25){dLines.push(rl.substring(j,j+25));d2r.push(i);dCol.push(j);}}}var rawSt=[],p=0;for(var i=0;i<raw.length;i++){rawSt[i]=p;p+=raw[i].length+1;}var h='<div class="grid">';for(var r=0;r<Math.max(3,dLines.length);r++){var line=dLines[r]||'',chs=line.split('');var ri=(r<d2r.length)?d2r[r]:0;var co=(r<dCol.length)?dCol[r]:0;var rs=(ri<rawSt.length)?rawSt[ri]:0;for(var c=0;c<25;c++){var ch=chs[c]||'',ann=null;if(ch&&it.annotations){var tp=rs+co+c;ann=it.annotations.find(function(a){return tp>=a.start&&tp<=a.end;});}h+='<div class="gc'+(ann?' red':'')+'">'+esc(ch)+'</div>';}}return h+'</div>';}

// === TIPS ===
function renderTips(){if(!curItem)return;var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===curItem;});if(!it)return;if(!it.tips)it.tips=[];var ti=document.getElementById('tipsIn');if(!ti)return;var h='';for(var i=0;i<it.tips.length;i++)h+='<div class="tipit" onclick="delTip('+i+')">'+esc((it.tips[i].text||'').substring(0,15))+'</div>';ti.innerHTML=h||'<div style="font-size:9px;color:#666;">暂无</div>';}
function addTip(){if(!curItem)return;var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===curItem;});if(!it)return;if(!it.tips)it.tips=[];var txt=prompt('输入Tips（最多15字）:');if(txt&&txt.trim()){it.tips.push({text:txt.trim().substring(0,15)});sv(D);renderTips();toast('已添加');}}
function delTip(idx){if(!curItem)return;var arr=curSL==='dashenlun'?D.dashenlun:D.xiaoshenlun,it=arr.find(function(i){return i.id===curItem;});if(!it)return;if(!it.tips)return;it.tips.splice(idx,1);sv(D);renderTips();}

// === STATS ===
function updateStats(){var sp=document.getElementById('statsPanel');if(!sp)return;var cj=D.ciju.length,ds=D.dashenlun.length,xs=D.xiaoshenlun.length;var totalMarks=0;for(var i=0;i<D.dashenlun.length;i++)totalMarks+=(D.dashenlun[i].annotations||[]).length;for(var i=0;i<D.xiaoshenlun.length;i++)totalMarks+=(D.xiaoshenlun[i].annotations||[]).length;sp.innerHTML='词句:'+cj+' | 大申论:'+ds+'题(母'+D.dashenlun.filter(function(i){return i.isMuti;}).length+') | 小申论:'+xs+'题(母'+D.xiaoshenlun.filter(function(i){return i.isMuti;}).length+') | 标记:'+totalMarks+'处';}

// === BACKGROUND ===
var BGK='sl_bg_v3';
function lbg(){try{return localStorage.getItem(BGK)||'';}catch(e){return'';}}
function sbg(u){localStorage.setItem(BGK,u);}
function abg(){var bg=lbg();if(bg){document.body.style.backgroundImage='url('+bg+')';document.body.style.backgroundSize='contain';document.body.style.backgroundPosition='center';document.body.style.backgroundRepeat='no-repeat';document.body.style.backgroundColor='#fff';}else{document.body.style.backgroundImage='';document.body.style.backgroundColor='#f5f0e8';}}
function toggleBgSet(){var p=document.getElementById('bgPopup');if(p.classList.contains('on'))p.classList.remove('on');else{document.getElementById('bgUrl').value='';document.getElementById('bgFile').value='';p.classList.add('on');}}
function applyBg(){var u=document.getElementById('bgUrl').value.trim();if(u){sbg(u);abg();toggleBgSet();toast('背景已应用');}else{toast('请输入URL或上传图片');}}
function removeBg(){if(confirm('清除背景图？')){sbg('');abg();toggleBgSet();toast('已清除');}}
function handleBgFile(){var f=document.getElementById('bgFile').files[0];if(!f)return;var r=new FileReader();r.onload=function(e){document.getElementById('bgUrl').value=e.target.result;toast('已加载，点应用生效');};r.readAsDataURL(f);}

// === BACKUP ===
function oneClickBackup(){try{var data={ciju:D.ciju,dashenlun:D.dashenlun,xiaoshenlun:D.xiaoshenlun,time:new Date().toISOString(),v:'v1'};var json=JSON.stringify(data,null,2);var blob=new Blob([json],{type:'application/json;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sl_backup_'+ts().replace(/-/g,'')+'.json';document.body.appendChild(a);a.click();document.body.removeChild(a);localStorage.setItem('sl_auto_backup',json);autoSaveToFile();toast('备份完成');}catch(e){toast('备份失败');}}
function importData(){var f=document.getElementById('impFile').files[0];if(!f)return;var reader=new FileReader();reader.onload=function(e){try{var data=JSON.parse(e.target.result);if(!data.ciju&&!data.dashenlun&&!data.xiaoshenlun){toast('无效文件');return;}if(!confirm('确定恢复？'))return;D.ciju=data.ciju||[];D.dashenlun=data.dashenlun||[];D.xiaoshenlun=data.xiaoshenlun||[];sv(D);toast('已恢复，请刷新');setTimeout(function(){location.reload();},1000);}catch(err){toast('解析失败');}};reader.readAsText(f);}
function autoBackup(){try{var bak={ciju:D.ciju,dashenlun:D.dashenlun,xiaoshenlun:D.xiaoshenlun,time:new Date().toISOString(),v:'v1'};localStorage.setItem('sl_auto_backup',JSON.stringify(bak));}catch(e){}}
// IndexedDB for file handle persistence
function saveFH(fh){var r=indexedDB.open('sl_fh',1);r.onupgradeneeded=function(e){e.target.result.createObjectStore('fh');};r.onsuccess=function(e){var tx=e.target.result.transaction('fh','readwrite');tx.objectStore('fh').put(fh,'handle');};}
function loadFH(cb){var r=indexedDB.open('sl_fh',1);r.onupgradeneeded=function(e){e.target.result.createObjectStore('fh');};r.onsuccess=function(e){var tx=e.target.result.transaction('fh','readonly');var req=tx.objectStore('fh').get('handle');req.onsuccess=function(){cb(req.result);};req.onerror=function(){cb(null);};};r.onerror=function(){cb(null);};}
function setupAutoSave(manual){
  if(!window.showSaveFilePicker){if(manual)oneClickBackup();return;}
  var opts={suggestedName:'申论学习_自动备份.json',types:[{description:'JSON',accept:{'application/json':['.json']}}],startIn:'desktop'};
  try{window.showSaveFilePicker(opts).then(function(fh){fileHandle=fh;saveFH(fh);autoSaveToFile();toast('✅ 自动备份已开启！每次修改自动保存');}).catch(function(e){if(e.name!=='AbortError'&&manual)oneClickBackup();});}catch(e){if(manual)oneClickBackup();}
}
function autoSaveToFile(){if(!fileHandle)return;try{var data={ciju:D.ciju,dashenlun:D.dashenlun,xiaoshenlun:D.xiaoshenlun,time:new Date().toISOString(),v:'v1'};fileHandle.createWritable().then(function(w){w.write(JSON.stringify(data,null,2)).then(function(){w.close();});}).catch(function(e){fileHandle=null;});}catch(e){}}
function restoreFH(){loadFH(function(fh){if(fh){fileHandle=fh;autoSaveToFile();}});}

// === MANUAL ===
function showManual(){
  var h='<button class="modcls" onclick="closeMod()">x</button><h2 style="text-align:center;color:#8b1a1a;margin-bottom:14px;">使用说明书</h2>';
  h+='<div style="font-size:15px;line-height:2;max-width:650px;margin:0 auto;">';
  h+='<p><b>一、三大模块</b>：词句积累、大申论、小申论，每个有补充和查阅复盘按钮。</p>';
  h+='<p><b>二、词句积累</b>：补充可填写话题、词句、心得，选择主题和类型。查阅复盘按大类浏览，小类点击展开，支持搜索高亮、编辑、删除。</p>';
  h+='<p><b>三、大/小申论</b>：补充填写题目、精解、作答。复盘时文本框输入，选中文字后点红/黄/蓝直接标色；右键格子批量标色；对齐按钮调节排版；素材搜索框可检索词句积累插入二稿。点击🖨打印按钮可导出PDF。</p>';
  h+='<p><b>四、素材积累</b>：每日自动更新，无限刷新。习近平语录、人民日报/求是金句、浙江省政府工作报告各75条。</p>';
  h+='<p><b>五、自动备份（重要）</b>：首次点击"设置自动备份"，选择保存位置（建议桌面上和原文件放一起）。之后每次修改自动写入该文件，不用再管。换了电脑/手机，把这个备份文件和HTML文件一起拷走，用📥恢复按钮导入即可。</p>';
  h+='<p><b>六、平板使用</b>：传文件到平板，浏览器打开后选添加到主屏幕即可像App使用。</p>';
  h+='<p><b>七、快捷</b>：页面箭头返回/前进 | 操作箭头撤销/恢复 | ESC关闭弹窗 | 选中文字后点颜色直接标记</p></div>';
  openMod(h);
}

// === INIT ===
document.addEventListener('DOMContentLoaded',function(){
  D=ld();abg();ra();updateStats();
  // Auto-restore file handle from IndexedDB
  restoreFH();
  var isEmpty=!D.ciju.length&&!D.dashenlun.length&&!D.xiaoshenlun.length;
  if(isEmpty){var ab=localStorage.getItem('sl_auto_backup');if(ab){try{var abd=JSON.parse(ab);if(abd.ciju&&(abd.ciju.length||abd.dashenlun.length||abd.xiaoshenlun.length)){if(confirm('检测到上次备份，是否恢复？')){D.ciju=abd.ciju||[];D.dashenlun=abd.dashenlun||[];D.xiaoshenlun=abd.xiaoshenlun||[];sv(D);ra();updateStats();}}}catch(e){}}}
  if(!D.ciju.length&&!D.dashenlun.length&&!D.xiaoshenlun.length&&window.showSaveFilePicker){setTimeout(function(){if(confirm('首次使用，是否设置自动备份？（之后每次修改自动保存，无需再操作）'))setupAutoSave(true);},2000);}
  window.addEventListener('beforeunload',function(){autoBackup();try{if(fileHandle)autoSaveToFile();}catch(e){}});
});
</script>
</body>
</html>
