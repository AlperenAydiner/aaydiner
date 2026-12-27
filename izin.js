// Çerez izni. Google reklam kodu yalnızca "Kabul et" seçilince yüklenir. Seçim tarayıcıda kalır.
(() => {
  const anahtar = 'kurye06-cerez', oku = () => { try { return localStorage.getItem(anahtar) } catch { return null } }
  const yukle = () => {
    const s = document.createElement('script')
    s.async = true; s.crossOrigin = 'anonymous'
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5315823412730465'
    document.head.append(s)
  }
  const sec = deger => {
    const once = oku()
    try { localStorage.setItem(anahtar, deger) } catch {}
    document.getElementById('izin')?.remove()
    if (deger === 'kabul' && once !== 'kabul') yukle()
    if (deger === 'red' && once === 'kabul') {
      for (const ad of ['__gads', '__gpi', '__eoi']) for (const alan of ['', ';domain=.alperenaydiner.com']) document.cookie = ad + '=;max-age=0;path=/' + alan
      location.reload()
    }
  }
  const sor = () => {
    if (document.getElementById('izin')) return
    const kutu = document.createElement('section')
    kutu.id = 'izin'; kutu.setAttribute('aria-label', 'Çerez tercihi')
    kutu.innerHTML = '<p><b>Reklam çerezlerine izin veriyor musun?</b> Kabul edersen Google, reklam göstermek ve ölçmek için çerez kullanabilir. Reddedersen reklam kodu yüklenmez, oyun aynı şekilde çalışır. <a href="/gizlilik.html">Ayrıntılar</a></p><div><button type="button" value="red">Reddet</button><button type="button" value="kabul">Kabul et</button></div>'
    kutu.addEventListener('click', e => { const d = e.target.closest('button')?.value; if (d) sec(d) })
    document.body.append(kutu)
  }
  document.addEventListener('click', e => { if (e.target.closest('.cerez')) sor() })
  const secim = oku()
  if (secim === 'kabul') yukle()
  else if (secim !== 'red') sor()
})()
