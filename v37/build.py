from pathlib import Path
p=Path
s=p('base.html').read_text().splitlines(True)
def part(a,b):return ''.join(s[a-1:b])
html=part(1,638).replace('V3.5桌面提示修订','V3.7 好戏连台')+p('style.css').read_text()+part(639,640)+ '<section id="room">'+'<div id="art"></div>'+'<div class="table-stage"><div id="bowls" class="table"></div>'+part(648,648)+'</div>'+p('screen.html').read_text()+'<script>\n'+part(1277,1277)+part(1328,1331)+p('engine.js').read_text()+p('sound.js').read_text()+p('screen.js').read_text()+'</script></body></html>'
import base64
for name in ["art.png","food.png","theme.mp3"]:
 html=html.replace("@"+name,base64.b64encode(p(name).read_bytes()).decode())
p('web/index.html').write_text(html)
