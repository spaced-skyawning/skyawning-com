# 기존 홈페이지 복제본의 검색(SEO) 설정 고치기: 제목·설명·canonical·og·sitemap
import os, re, sys, html
ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SITE = 'https://xn--vj1b521ahjcg6b85o.com'   # 스카이어닝.com
DESC = '스카이어닝 전문 시공 스페이스D. 자동 개폐형 스카이어닝·시스템 파고라·외부 블라인드 시공, 2026년 현재 시공 현장 2,000곳 돌파. 방문 실측 상담 1668-3034'
PAGE_T = {
 'index.html': '스카이어닝 전문 시공 스페이스D | 자동 개폐형 스카이어닝·시스템 파고라',
 'page/greetings.html': '회사소개 | 스카이어닝 전문 시공 스페이스D',
 'page/business1.html': '사업소개 | 스카이어닝 전문 시공 스페이스D',
 'page/product1.html': '스카이어닝 제품정보 | 자동 개폐형 스카이어닝 - 스페이스D',
 'page/product2.html': '시스템 파고라 제품정보 | 스카이어닝 파고라 - 스페이스D',
 'page/product3.html': '외부 블라인드 제품정보 | 스카이어닝 전문 스페이스D',
 'page/product4.html': '스카이어닝 원단 | 스카이어닝 전문 스페이스D',
}
BOARD = {'case1': '스카이어닝 시공사례', 'case2': '파고라 시스템 시공사례', 'case3': '외부 블라인드 시공사례'}

def url_of(rel):
    if rel == 'index.html': return SITE + '/'
    if rel.endswith('/index.html'): return SITE + '/' + rel[:-10]
    return SITE + '/' + rel

def set_meta(h, attr, key, val):
    pat = re.compile(r'<meta\s+%s="%s"\s+content="[^"]*"\s*/?>' % (attr, re.escape(key)), re.I)
    tag = '<meta %s="%s" content="%s">' % (attr, key, html.escape(val, quote=True))
    if pat.search(h): return pat.sub(lambda m: tag, h, count=1)
    return h.replace('</head>', tag + '\n</head>', 1)

urls = []
for dp, dn, fn in os.walk(ROOT):
    if '/.git' in dp or '/_tools' in dp: continue
    for f in fn:
        if not f.endswith('.html'): continue
        p = os.path.join(dp, f); rel = os.path.relpath(p, ROOT).replace(os.sep, '/')
        h = open(p, encoding='utf-8', errors='replace').read()
        u = url_of(rel); urls.append(u)
        m = re.search(r'<title>(.*?)</title>', h, re.S); t = (m.group(1).strip() if m else '')
        if rel in PAGE_T: nt = PAGE_T[rel]
        else:
            mm = re.match(r'bbs/(case\d)/', rel)
            board = BOARD.get(mm.group(1), '시공사례') if mm else ''
            if re.match(r'bbs/case\d/(index|page\d+)\.html$', rel):
                n = re.search(r'page(\d+)', rel); n = n.group(1) if n else '1'
                nt = f'{board} {n}페이지 | 스카이어닝 전문 시공 스페이스D'
            elif mm:
                name = html.unescape(t).split(' > ')[0].strip() or board
                nt = f'{name} - {board} | 스카이어닝 스페이스D'
            else:
                nt = t or '스카이어닝 전문 시공 스페이스D'
        ntx = html.escape(nt, quote=False)
        if m: h = h[:m.start()] + f'<title>{ntx}</title>' + h[m.end():]
        h = re.sub(r'<link\s+rel="canonical"\s+href="[^"]*"\s*/?>', f'<link rel="canonical" href="{u}">', h, flags=re.I)
        if 'rel="canonical"' not in h: h = h.replace('</head>', f'<link rel="canonical" href="{u}">\n</head>', 1)
        d = DESC if (rel in PAGE_T or not rel.startswith('bbs/')) else f'{nt}. ' + DESC
        h = set_meta(h, 'name', 'description', d)
        h = set_meta(h, 'name', 'keyword', '스카이어닝,어닝,전동어닝,시스템파고라,파고라,루프어닝,테라스어닝,스페이스D')
        h = set_meta(h, 'property', 'og:title', nt)
        h = set_meta(h, 'property', 'og:description', d)
        h = set_meta(h, 'property', 'og:url', u)
        h = set_meta(h, 'name', 'twitter:description', d)
        h = re.sub(r'content="http://www\.xn--9t4b21gu7gw5b85a\.kr/', f'content="{SITE}/', h)
        open(p, 'w', encoding='utf-8').write(h)

urls.sort(key=lambda x: (x.count('/'), x))
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n')
open(os.path.join(ROOT, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
print(len(urls), 'pages')
