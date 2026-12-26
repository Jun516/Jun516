"""Export GitHub-safe linked images from the actual Pages components.

Run manually with Python Playwright, Chromium and Noto Sans CJK installed.
The renderer fulfills requests locally. It does not need a token or live data.
"""
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
import shutil
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/doodle"
SITE = ROOT / "dashboard"
ORIGIN = "https://preview.invalid"
STYLE = """
body,html {background: transparent !important}
header,footer,.project-actions, .buttons a, #calendar .section-link {display:none}
main.wrap {width:880px}
.hero {width:880px;grid-template-columns:50% 50%;gap:0;min-height:0;
 padding:23px 23px 23px 33px;background-color:var(--paper);
 background-image:radial-gradient(var(--dot) 1px,transparent 1.1px);background-size:17px 17px;
 border-radius:18px;overflow:hidden}
.hero-copy {padding:6px 0 0}
.hero-picture {width:100%;margin:0}
.greeting {font-size:65px}
.job {font-size:24px;margin-top:8px}
.bio {font-size:17px;margin-top:9px;max-width:370px;line-height:1.68}
.buttons {margin:19px 0 3px;width:fit-content}
.ink-btn {background:var(--solid);color:white;padding:8px 17px;transform:rotate(-1deg)}
.try {font-size:20px;top:-3px;left:calc(100% + 30px)}
.try svg{width:55px}
.hero.small {width:440px;display:flex;flex-direction:column;text-align:center;gap:15px;padding:25px 14px 19px}
.small .hero-picture {width:310px}
.small .greeting{font-size:61px;margin:auto}
.small .job{margin-top:10px}
.small .buttons{margin:16px auto 4px}
.small .try{display:none}
.small .bio {max-width:390px; font-size:18px}
.headrow{width:fit-content;margin:0;padding:4px 10px 5px 4px}
.title{font-size:23px;gap:9px}
.caption{font-size:22px}
.title svg{width:29px;height:30px}
.headrow a{display:none}
.block{margin:0 0 30px}
.cards{display:flex;gap:0;padding:0}
.paper {padding:21px 8px 11px 6px;width:272px;display:flex}
.note {width:100%;padding:21px 14px 14px}
.note::before {height:23px;top:-12px;width:34%;left:33%}
.note .logo{font-size:17px;gap:6px}
.note .logo img{width:28px;height:28px}
.note .merged{font-size:12.5px;gap:4px}
.note .merged svg{width:14px;height:14px}
.card-head{gap:5px}
.desc{font-size:15px;line-height:1.65;margin:12px 0 15px}
.meta,.read{font-size:13px;gap:5px}
.card-foot{padding-top:11px}
.projects{display:flex;gap:0}
.holder{padding:4px 9px 9px 4px;display:flex;width:410px}
.project{width:100%;padding:14px 15px 15px 6px;gap:4px}
.project h3{font-size:25px}
.project p{font-size:15px;line-height:1.6;margin:4px 0 0}
.sticker{width:37%}
"""

def route_assets(route):
    req = urlsplit(route.request.url)
    path = (SITE / req.path.lstrip("/")).resolve()
    if path.is_dir():
        path /= "index.html"
    if req.netloc != "preview.invalid" or not path.is_relative_to(SITE) or not path.is_file():
        route.abort()
        return
    route.fulfill(path=path, content_type=mimetypes.guess_type(str(path))[0] or "application/octet-stream")

def export(page, lang):
    page.goto(ORIGIN + "/doodle/?lang=" + lang, wait_until="networkidle")
    page.add_style_tag(content=STYLE)
    page.evaluate("""async () => {
      for (const c of document.querySelectorAll('.note, .project')) {
        const wrap = document.createElement('div');
        if(c.classList.contains('note')) {
          const style=getComputedStyle(c);
          for (const token of ['--angle','--slip','--tape','--tilt'])
            c.style.setProperty(token,style.getPropertyValue(token));
          wrap.className='paper';
        } else {
          const sticker=c.querySelector('.sticker');
          const style=getComputedStyle(sticker);
          sticker.style.backgroundPosition=style.backgroundPosition;
          sticker.style.transform=style.transform;
          wrap.className='holder';
        }
        c.before(wrap); wrap.append(c);
      }
      await document.fonts.ready;
      await Promise.all([...document.images].map(img=>img.decode()));
    }""")
    def shot(selector, name):
        page.locator(selector).screenshot(path=str(OUT/f"{name}-{lang}.png"),
                                          omit_background=True,animations="disabled")
    for n,name in enumerate(("deerflow","qwen","opensandbox"),1):
        shot(f".paper:nth-child({n})",name)
    for n,name in enumerate(("repopilot","finmate"),1):
        shot(f".holder:nth-child({n})",name)
    for theme in ("light","dark"):
        page.evaluate("dark=>document.documentElement.classList.toggle('night',dark)",theme=="dark")
        for name in ("contributions","projects","calendar"):
            shot(f"#{name} .headrow",f"{name}-{theme}")
        shot(".hero",f"hello-{theme}")
        page.evaluate("document.querySelector('.hero').classList.add('small')")
        shot(".hero",f"mobile-{theme}")
        page.evaluate("document.querySelector('.hero').classList.remove('small')")

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=shutil.which("chromium"))
        page=browser.new_page(viewport={"width":1440,"height":1600},device_scale_factor=2,
                              reduced_motion="reduce")
        page.route("**/*",route_assets)
        for lang in ("zh","en"):
            export(page,lang)
        browser.close()
