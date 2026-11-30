var $=function(i){return document.getElementById(i)};
function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a}
var done={1:0,2:0,3:0,4:0};
function mark(n){done[n]=1;$("t"+n).classList.add("ok");var k=0;for(var i in done)k+=done[i];$("bar").style.width=k*25+"%"}
function tab(n){for(var i=1;i<=5;i++){$("p"+i).classList.toggle("hide",i!=n);$("t"+i).classList.toggle("on",i==n)}if(n==5)rk()}

/* ===== Neraca (SVG) ===== */
function pan(bags,blks,side){
  var it=[],i,x=-85,r=0;
  for(i=0;i<bags;i++)it.push(0);for(i=0;i<blks;i++)it.push(1);
  var s='<line x1="0" y1="0" x2="-85" y2="95" class="st"/><line x1="0" y1="0" x2="85" y2="95" class="st"/><rect x="-92" y="95" width="184" height="7" rx="3" class="pt"/>';
  it.forEach(function(t,k){
    var w=t?24:38;if(x+w>88){x=-85;r++}
    var y=95-(r+1)*30;
    if(t)s+='<rect x="'+x+'" y="'+y+'" width="24" height="27" rx="4" class="bk" data-s="'+side+'"/><text class="w" x="'+(x+12)+'" y="'+(y+19)+'">1</text>';
    else s+='<rect x="'+x+'" y="'+y+'" width="38" height="27" rx="8" class="bg"/><text x="'+(x+19)+'" y="'+(y+19)+'">🍊?</text>';
    x+=w+3});
  return s}
function Scale(id,cb){
  var el=$(id);
  el.innerHTML='<svg viewBox="0 0 600 270" class="sv"><polygon points="300,70 270,245 330,245" class="stand"/><rect x="235" y="245" width="130" height="10" rx="4" class="stand"/><g class="beam" style="transform-origin:300px 70px"><line x1="110" y1="70" x2="490" y2="70" class="bm"/><g transform="translate(110,70)"><g class="pl"></g></g><g transform="translate(490,70)"><g class="pr"></g></g></g><circle cx="300" cy="70" r="9" class="pv"/></svg>';
  el.querySelector("svg").onclick=function(e){var s=e.target.getAttribute("data-s");if(s&&cb)cb(s)};
  this.draw=function(a,b,c,x){
    var ang=Math.max(-14,Math.min(14,(c-(a*x+b))*2.5));
    el.querySelector(".beam").style.transform="rotate("+ang+"deg)";
    el.querySelector(".pl").style.transform="rotate("+(-ang)+"deg)";
    el.querySelector(".pr").style.transform="rotate("+(-ang)+"deg)";
    el.querySelector(".pl").innerHTML=pan(a,b,"L");
    el.querySelector(".pr").innerHTML=pan(0,c,"R")}}

/* ===== Tahap 1: masalah kontekstual (model informal) ===== */
var s1,sc1;
function new1(){var x=rnd(2,8),b=rnd(1,6);s1={x:x,b:b,c:x+b,b0:b,c0:x+b};$("a1").value="";$("f1").textContent="";draw1("Neraca sedang seimbang. Ketuk balok biru untuk mengambilnya, lalu amati apa yang terjadi.")}
function draw1(m){sc1.draw(1,s1.b,s1.c,s1.x);$("m1").textContent=m}
function reset1(){s1.b=s1.b0;s1.c=s1.c0;draw1("Diulang. Coba cara lain!")}
function clk1(side){
  if(side=="L"&&s1.b>0)s1.b--;else if(side=="R"&&s1.c>0)s1.c--;else return;
  var m;
  if(s1.x+s1.b!=s1.c)m="Neraca miring! Apa yang harus kamu lakukan supaya seimbang lagi?";
  else if(s1.b==0)m="Seimbang, dan kantong jeruk sendirian di kiri! Ada berapa balok di kanan?";
  else m="Masih seimbang. Teruskan sampai kantong jeruk sendirian di kiri.";
  draw1(m)}
function chk1(){
  if($("a1").value==="")return;
  if(!R.ok1)R.a1++;
  if(+$("a1").value==s1.x){R.ok1=1;$("f1").innerHTML='<span class="g">Benar! Satu kantong = '+s1.x+' balok = '+s1.x*100+' gram. Kamu menemukan: lakukan hal yang sama di kedua sisi.</span>';mark(1)}
  else $("f1").innerHTML='<span class="r">Belum tepat. Ambil balok dari kedua sisi dengan jumlah sama, lalu hitung sisanya.</span>';
  push()}

/* ===== Tahap 2: model matematika (model untuk) ===== */
var s2,sc2;
function L(a,b){return (a>1?a:"")+"x"+(b?" + "+b:"")}
function E(a,b,c){return L(a,b)+" = "+c}
function new2(){var x=rnd(2,9),a=rnd(2,4),b=rnd(1,8);s2={x:x,a:a,b:b,c:a*x+b,log:[]};s2.log.push(E(a,b,s2.c));draw2("Neraca seimbang. Ada "+a+" kantong sama berat. Apa yang kamu lakukan lebih dulu?")}
function draw2(m){
  sc2.draw(s2.a,s2.b,s2.c,s2.x);
  $("eq2").textContent=E(s2.a,s2.b,s2.c);
  $("log2").innerHTML=s2.log.join("<br>");
  $("m2").textContent=m;
  if(s2.a==1&&s2.b==0&&!R.ok2){R.ok2=1;mark(2);push()}}
function er(m){if(!R.ok2)R.err2++;draw2(m)}
function op2(k){
  var s=s2,n=+$(k?"n2":"n1").value;
  if(s.a==1&&s.b==0)return draw2("Sudah selesai! Coba Soal baru.");
  if(!(n>=1)||n%1)return er("Masukkan bilangan bulat positif.");
  if(!k){
    if(n>s.b)return er("Di ruas kiri hanya ada "+s.b+" balok, tidak bisa dikurangi "+n+".");
    s.log.push(L(s.a,s.b)+" − "+n+" = "+s.c+" − "+n);
    s.b-=n;s.c-=n;
  }else{
    if(n<2)return er("Bagilah dengan bilangan lebih dari 1.");
    if(s.b>0)return er("Masih ada "+s.b+" balok di kiri. Singkirkan dulu, baru bagi.");
    if(s.a%n||s.c%n)return er("Tidak habis dibagi "+n+". Coba bilangan lain.");
    s.log.push(L(s.a,0)+" ÷ "+n+" = "+s.c+" ÷ "+n);
    s.a/=n;s.c/=n;
  }
  s.log.push(s.a==1&&s.b==0?"x = "+s.c:E(s.a,s.b,s.c));
  draw2(s.a==1&&s.b==0?"Ketemu! x = "+s.c+". Satu kantong beratnya "+s.c+" × 100 g = "+s.c*100+" gram.":"Neraca tetap seimbang. Lanjutkan!")}

/* ===== Tahap 3: soal cerita kontekstual ===== */
var T=[
["Bu Sari membeli {a} kg jeruk dengan harga per kg sama, ditambah ongkos kirim Rp{b}.000. Total yang dibayar Rp{c}.000.","Berapa harga 1 kg jeruk?","ribu rupiah"],
["Pak Budi menaruh {a} karung beras yang sama berat di gerobak yang sudah berisi {b} kg sayur. Berat seluruh muatan {c} kg.","Berapa berat satu karung beras?","kg"],
["Rina punya tabungan Rp{b}.000. Setiap minggu ia menabung sama besar selama {a} minggu. Sekarang uangnya Rp{c}.000.","Berapa tabungan Rina per minggu?","ribu rupiah"]];
var q,ok3=0;
function new3(){
  var t=T[rnd(0,2)],x=rnd(2,9),a=rnd(2,5),b=rnd(2,9),c=a*x+b;
  var f=function(s){return s.replace(/\{a\}/g,a).replace(/\{b\}/g,b).replace(/\{c\}/g,c)};
  q={x:x,done:0,got:0};
  $("st3").textContent=f(t[0]);$("qs3").textContent=t[1]+" (misalkan x = jawabannya)";$("un3").textContent=t[2];
  var o=[{t:a+"x + "+b+" = "+c,k:1},{t:a+"x − "+b+" = "+c,k:0},{t:(a+b)+"x = "+c,k:0}].sort(function(){return Math.random()-.5});
  $("op3").innerHTML="";
  o.forEach(function(e){var bt=document.createElement("button");bt.className="opt";bt.textContent=e.t;bt.onclick=function(){
    if(e.k){bt.classList.add("sel");$("s3b").classList.remove("hide");$("f3").innerHTML='<span class="g">Model tepat! Sekarang selesaikan.</span>'}
    else{if(ok3<3)R.w3++;sv();$("f3").innerHTML='<span class="r">Belum tepat. Baca ceritanya lagi: mana yang dikalikan x, mana yang ditambahkan?</span>'}};
    $("op3").appendChild(bt)});
  $("s3b").classList.add("hide");$("a3").value="";$("f3").textContent="";sc3()}
function sc3(){$("sc3").textContent="Soal benar: "+ok3+" dari 3 (untuk menyelesaikan tahap ini)"}
function chk3(){
  if($("a3").value==="")return;
  if(+$("a3").value==q.x){
    if(!q.got){q.got=1;ok3++;R.ok3=ok3;sc3();if(ok3>=3)mark(3)}
    $("f3").innerHTML='<span class="g">Benar! x = '+q.x+'.</span>'}
  else{if(ok3<3)R.w3++;$("f3").innerHTML='<span class="r">Belum tepat. Kurangi kedua ruas dulu, lalu bagi.</span>'}
  push()}

/* ===== Tahap 4: kesimpulan ===== */
function chk4(){
  var key={k1:"a",k2:"a",k3:"b",k4:"b"},ok=1;
  for(var k in key)if($(k).value!=key[k])ok=0;
  if(!R.ok4)R.a4++;
  if(ok){R.ok4=1;$("f4").innerHTML='<span class="g">Semua benar! Kamu sudah menemukan konsepnya.</span>';$("sum").classList.remove("hide");mark(4)}
  else $("f4").innerHTML='<span class="r">Masih ada yang belum tepat. Ingat prinsip neraca, lalu coba lagi.</span>';
  push()}

/* ===== Rekap ===== */
var SHEET_URL="";            /* tempel URL Google Apps Script di sini (lihat panduan-rekap.txt) */
var PIN="guru123";           /* kode guru; ganti sesuai keinginan (bukan pengamanan kuat) */
var KEY="plsvRekap",R=null;
function db(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function sv(){if(!R)return;R.upd=new Date().toLocaleString("id-ID");var d=db();d[R.id]=R;try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function sk(r){var a=r.ok1?(r.a1<=1?25:15):0,b=r.ok2?(r.err2==0?25:15):0,c=r.ok3>=3?(r.w3<=2?25:15):r.ok3*5,e=r.ok4?(r.a4<=1?25:15):0;return[a,b,c,e,a+b+c+e]}
function push(){sv();if(!R||!SHEET_URL)return;try{fetch(SHEET_URL,{method:"POST",mode:"no-cors",body:JSON.stringify({id:R.id,nama:R.nama,kelas:R.kelas,s:sk(R),upd:R.upd})})}catch(e){}}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function start(){
  var n=$("nm").value.trim(),k=$("kl").value.trim();
  if(!n||!k){$("idm").textContent="Isi nama dan kelas dulu.";return}
  var id=(n+"|"+k).toLowerCase();
  R=db()[id]||{id:id,nama:n,kelas:k,a1:0,ok1:0,err2:0,ok2:0,w3:0,ok3:0,a4:0,ok4:0};
  ok3=R.ok3;done={1:0,2:0,3:0,4:0};$("bar").style.width="0";
  for(var i=1;i<=4;i++)$("t"+i).classList.remove("ok");
  if(R.ok1)mark(1);if(R.ok2)mark(2);if(R.ok3>=3)mark(3);if(R.ok4)mark(4);
  $("who").textContent=n+" ("+k+")";$("idc").classList.add("hide");$("app").classList.remove("hide");
  sv();new1();new2();new3();tab(1)}
function logout(){R=null;$("app").classList.add("hide");$("idc").classList.remove("hide");$("nm").value="";$("kl").value="";$("idm").textContent="Hasil belajarmu akan dicatat dan masuk ke rekap.";$("tcb").classList.add("hide");$("pinr").classList.remove("hide");$("pin").value="";GR=null;GP=""}
var GR=null,GP="",KKM=70;   /* KKM: batas nilai tuntas, ubah sesuai kebutuhan */
function rows(){if(GR)return GR;var d=db();return Object.keys(d).map(function(k){var r=d[k];return{nama:r.nama,kelas:r.kelas,s:sk(r),upd:r.upd}})}
function view(){var k=$("fk").value;return rows().filter(function(r){return!k||r.kelas==k}).sort(function(a,b){return String(a.nama).localeCompare(String(b.nama))})}
function bukaGuru(){$("tcb").classList.remove("hide");$("pinr").classList.add("hide");rk()}
function ambil(){
  $("pm").textContent="Memuat data dari Google Sheets...";
  fetch(SHEET_URL+"?aksi=rekap&pin="+encodeURIComponent(GP)).then(function(r){return r.json()}).then(function(j){
    if(!j.ok){$("pm").textContent=j.pesan||"Gagal memuat.";return}
    GR=j.rows.map(function(r){r.nama=String(r.nama);r.kelas=String(r.kelas);return r});
    $("pm").textContent="";bukaGuru()
  }).catch(function(){$("pm").textContent="Gagal memuat. Periksa SHEET_URL dan pengaturan deploy (Who has access: Anyone)."})}
function unlock(){GP=$("pin").value;if(SHEET_URL)return ambil();if(GP===PIN){$("pm").textContent="";bukaGuru()}else $("pm").textContent="Kode guru salah."}
function muat(){if(SHEET_URL)ambil();else rk()}
function rk(){
  var s=sk(R),nm=["1 Masalah","2 Model","3 Cerita","4 Simpulan"],st=[R.ok1,R.ok2,R.ok3>=3,R.ok4],i,
  h='<table class="tb"><tr><th>Tahap</th><th>Status</th><th>Skor</th></tr>';
  for(i=0;i<4;i++)h+='<tr><td>'+nm[i]+'</td><td>'+(st[i]?"Selesai":(i==2&&R.ok3?"Proses ("+R.ok3+"/3)":"Belum"))+'</td><td>'+s[i]+' / 25</td></tr>';
  $("mine").innerHTML=h+'<tr><th colspan="2">Nilai akhir</th><th>'+s[4]+' / 100</th></tr></table>';
  var kl=[],sel=$("fk").value;
  rows().forEach(function(r){if(kl.indexOf(r.kelas)<0)kl.push(r.kelas)});kl.sort();
  $("fk").innerHTML='<option value="">Semua kelas</option>'+kl.map(function(k){return'<option'+(k==sel?' selected':'')+'>'+esc(k)+'</option>'}).join('');
  var v=view(),g='<table class="tb"><tr><th>Nama</th><th>Kelas</th><th>T1</th><th>T2</th><th>T3</th><th>T4</th><th>Nilai</th></tr>',sum=0,ok=0;
  v.forEach(function(r){var x=r.s;sum+=+x[4];if(x[4]>=KKM)ok++;g+='<tr><td>'+esc(r.nama)+'</td><td>'+esc(r.kelas)+'</td><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td><td>'+x[3]+'</td><td'+(x[4]<KKM?' class="r"':'')+'><b>'+x[4]+'</b></td></tr>'});
  $("cls").innerHTML=v.length?g+'</table>':"Belum ada data.";
  $("sy").textContent=v.length?v.length+" siswa | rata-rata nilai "+Math.round(sum/v.length)+" | tuntas (nilai "+KKM+" ke atas): "+ok+" siswa":"";
  $("sm").textContent=SHEET_URL?(GR?"Data dari Google Sheets (semua perangkat).":"Terhubung ke Google Sheets."):"Data dari perangkat ini saja (SHEET_URL masih kosong)."}
function kirimSemua(){
  if(!SHEET_URL){$("sm").textContent="SHEET_URL masih kosong. Lihat panduan-rekap.txt.";return}
  var d=db(),ks=Object.keys(d);
  ks.forEach(function(k,i){var r=d[k];setTimeout(function(){try{fetch(SHEET_URL,{method:"POST",mode:"no-cors",body:JSON.stringify({id:r.id,nama:r.nama,kelas:r.kelas,s:sk(r),upd:r.upd})})}catch(e){}},i*400)});
  $("sm").textContent="Mengirim "+ks.length+" data ke Google Sheets. Klik Muat ulang beberapa detik lagi."}
function csv(){
  var o="\ufeffNama;Kelas;Tahap1;Tahap2;Tahap3;Tahap4;Nilai;Terakhir\n",f=function(t){t=String(t).replace(/;/g,",");return /^[=+\-@]/.test(t)?"'"+t:t};
  view().forEach(function(r){var x=r.s;o+=[f(r.nama),f(r.kelas),x[0],x[1],x[2],x[3],x[4],f(r.upd)].join(";")+"\n"});
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([o],{type:"text/csv;charset=utf-8"}));a.download="rekap-plsv.csv";a.click()}
function clr(){if(confirm("Hapus semua data rekap di perangkat ini?")){try{localStorage.removeItem(KEY)}catch(e){}sv();rk()}}

sc1=new Scale("sc1",clk1);sc2=new Scale("sc2");
