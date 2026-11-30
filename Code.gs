/* Tempel seluruh kode ini di Apps Script (Extensions > Apps Script) pada Google Sheet Anda. */
var PIN_GURU="guru123"; // kode guru untuk membuka rekap di website; ganti sesuai keinginan

function doPost(e){
  var lock=LockService.getScriptLock();
  lock.waitLock(20000);
  try{
    var d=JSON.parse(e.postData.contents);
    if(!d.id||!d.s||d.s.length<5)return ContentService.createTextOutput("data tidak valid");
    var ss=SpreadsheetApp.getActiveSpreadsheet();
    var sh=ss.getSheetByName("Rekap")||ss.insertSheet("Rekap");
    if(sh.getLastRow()==0){
      sh.appendRow(["Kunci","Nama","Kelas","Tahap 1","Tahap 2","Tahap 3","Tahap 4","Nilai","Terakhir"]);
      sh.setFrozenRows(1);
      sh.getRange(1,1,1,9).setFontWeight("bold");
      sh.hideColumns(1);
      sh.getRange("I:I").setNumberFormat("@");
    }
    var t=function(x){x=String(x);return /^[=+\-@]/.test(x)?"'"+x:x};
    var row=[t(d.id),t(d.nama),t(d.kelas),d.s[0],d.s[1],d.s[2],d.s[3],d.s[4],String(d.upd)];
    var n=sh.getLastRow(),r=0;
    if(n>1){
      var ids=sh.getRange(2,1,n-1,1).getValues();
      for(var i=0;i<ids.length;i++){if(String(ids[i][0])===row[0]){r=i+2;break}}
    }
    if(r)sh.getRange(r,1,1,row.length).setValues([row]);else sh.appendRow(row);
    return ContentService.createTextOutput("ok");
  }finally{lock.release()}
}
function doGet(e){
  var p=(e&&e.parameter)||{};
  if(p.aksi==="rekap"){
    if(p.pin!==PIN_GURU)return jsonOut({ok:false,pesan:"Kode guru salah."});
    var sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Rekap"),rows=[];
    if(sh&&sh.getLastRow()>1){
      rows=sh.getRange(2,1,sh.getLastRow()-1,9).getValues().map(function(r){
        return{nama:r[1],kelas:r[2],s:[r[3],r[4],r[5],r[6],r[7]],upd:String(r[8])};
      });
    }
    return jsonOut({ok:true,rows:rows});
  }
  return ContentService.createTextOutput("Koneksi rekap PLSV aktif.");
}
function jsonOut(o){
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
