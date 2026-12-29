from pathlib import Path
import re,base64
p=Path('dist')
s=(p/'index.html').read_text().replace('<meta charset="utf-8" />','').replace('<html lang="en">','<html lang="en"><meta charset="utf-8">')
s=re.sub('<script type="module" crossorigin src="(.*?)"></script>',lambda m:'<script type="module">'+(p/m[1].lstrip('./')).read_text().replace('</script','<\\/script')+'</script>',s)
s=re.sub('<link rel="stylesheet" crossorigin href="(.*?)">',lambda m:'<style>'+(p/m[1].lstrip('./')).read_text()+'</style>',s)
for img in p.glob("assets/*.webp"):
 s=s.replace("./"+img.name,"data:image/webp;base64,"+base64.b64encode(img.read_bytes()).decode())
for name,mime in [('case-en.mp3','audio/mpeg'),('case-hi.mp3','audio/mpeg'),('mystery.mp4','video/mp4'),('launch.mp4','video/mp4'),('checkpoint2.mp4','video/mp4'),('noto-sans-devanagari.woff2','font/woff2')]:
 s=s.replace('/'+name,'data:'+mime+';base64,'+base64.b64encode((p/name).read_bytes()).decode())
Path('Taxshila.html').write_text(s)
