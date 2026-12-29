from pathlib import Path
import base64,zipfile
p=Path('docs')
s=(p/'index.html').read_text()
css=(p/'style.css').read_text()
s=s.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
for f in ['art','audio','exercises','app']:
 t=(p/(f+'.js')).read_text().replace('src="player.png"','src="data:image/png;base64,'+base64.b64encode((p/'player.png').read_bytes()).decode()+'"')
 t=t.replace('href="design.html" target="_blank"','href="#research" onclick="openGuide(event)"')
 s=s.replace(f'<script src="{f}.js"></script>','<script>'+t+'</script>')
d=(p/'design.html').read_text().replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
Path('Offbeat-design.html').write_text(d.replace('href="./"','href="Offbeat.html"'))
s=s.replace('</body>', '''<script>function openGuide(event){event.preventDefault();const w=window.open();if(w){w.document.write(atob("'''+base64.b64encode(d.replace('href="./"','href="#" onclick="window.close()"').encode()).decode()+'''").split("").map(x=>"%"+x.charCodeAt(0).toString(16).padStart(2,"0")).join("").replace(/.+/,s=>decodeURIComponent(s)));w.document.close()}}</script></body>''')
Path('Offbeat.html').write_text(s)
with zipfile.ZipFile('Offbeat-source.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in p.iterdir():z.write(f)
