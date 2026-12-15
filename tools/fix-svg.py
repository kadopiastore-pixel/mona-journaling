# ویژگی تکراری xmlns را از آیکون‌ها برمی‌دارد و سالم بودن همه را بررسی می‌کند
import glob,re,sys,xml.dom.minidom as m
X=' xmlns="http://www.w3.org/2000/svg"';n=0;bad=[]
for f in sorted(glob.glob('icons/**/*.svg',recursive=True)):
    s=open(f,encoding='utf8',newline='').read();h=re.match(r'<svg[^>]*>',s)
    if h and h[0].count(X)>1:
        s='<svg'+X+h[0][4:].replace(X,'')+s[h.end():];open(f,'w',encoding='utf8',newline='').write(s);n+=1
    try:
        d=m.parseString(s.encode())
        ids={e.getAttribute('id') for e in d.getElementsByTagName('*') if e.hasAttribute('id')}
        miss=set(re.findall(r'url\(#([^)]+)\)',s))-ids
        if miss:bad.append((f,'ref '+str(list(miss)[:2])))
        if not d.documentElement.hasAttribute('viewBox'):bad.append((f,'viewBox'))
    except Exception as e:bad.append((f,str(e)))
print('fixed',n,'bad',len(bad),bad[:8]);sys.exit(bool(bad))
