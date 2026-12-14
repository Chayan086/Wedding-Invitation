/* ============================================================
   Wedding invitation website – script.js
   Main sections:
   1. Page content and photo carousel
   2. Decorative wedding animations
   3. Invitation loading and opening interaction
   4. Scroll effects and invitation reveal
   5. Wedding countdown and language switching
   6. Background music controls
   ============================================================ */

// ------------------------------------------------------------
// 1–5. Main invitation interactions
// ------------------------------------------------------------
const $ = i => document.getElementById(i)
              , tr = (a, b) => {
                try {
                    a()
                } catch (e) {
                    b && b()
                }
            }
            ;
            const F = [{
                n: "শুভ বিবাহ · Wedding",
                d: "Thursday, 29 April 2027",
                t: "Time to be confirmed",
                p: "Namkhana",
                c: "",
                sw: "#d4b483",
                ic: "❦"
            }, {
                n: "শুভ বৌভাত · Reception",
                d: "Saturday, 1 May 2027",
                t: "From 5 PM onwards",
                p: "Midnapore",
                c: "",
                sw: "linear-gradient(135deg,#6e1f2f 50%,#d4b483 50%)",
                ic: "❦"
            }];
            const P = [["https://uploads.onecompiler.io/45bhukbby/1796760512601/IMG_20261024_192633891.jpg", "Side by side", "50% 30%"], ["https://uploads.onecompiler.io/45bhukbby/1796760543009/IMG_20261125_175149306.jpg", "Eyes only for you", "40% 30%"], ["https://uploads.onecompiler.io/45bhukbby/1796760552532/IMG_20261011_205503769.jpg", "A night to remember", "35% 35%"], ["https://uploads.onecompiler.io/45bhukbby/1796760531216/file_000000007d708211a9938619691d4d27.png", "Hand in hand", "50% 45%"]];

            $("c2").innerHTML = P.map(p => `<div class="ph"><img src="${p[0]}" style="object-position:${p[2]}" alt="${p[1]}"><p>${p[1]}</p></div>`).join("");
            function car(r, dt) {
                const cs = [...r.children]
                  , n = cs.length;
                let i = 0
                  , sx = null;
                if (n > 1)
                    dt.innerHTML = "<i></i>".repeat(n);
                function ly() {
                    cs.forEach( (c, k) => {
                        let d = k - i;
                        if (d > n / 2)
                            d -= n;
                        if (d < -n / 2)
                            d += n;
                        const a = Math.abs(d);
                        c.style.transform = `translate3d(${d * 58}%,0,${-a * 90}px) rotateY(${-d * 28}deg) scale(${1 - a * .12})`;
                        c.style.opacity = a > 1.5 ? 0 : 1 - a * .4;
                        c.style.zIndex = 10 - a;
                        c.classList.toggle("sd", a > 0)
                    }
                    );
                    [...dt.children].forEach( (x, k) => x.classList.toggle("on", k == i))
                }
                const num = r.id.slice(-1);
                $("prev" + num).onclick = () => {
                    i = (i + n - 1) % n;
                    ly()
                }
                ;
                $("next" + num).onclick = () => {
                    i = (i + 1) % n;
                    ly()
                }
                ;
                r.addEventListener("pointerdown", e => sx = e.clientX);
                r.addEventListener("pointercancel", () => sx = null);
                r.addEventListener("pointerup", e => {
                    if (sx == null)
                        return;
                    const d = e.clientX - sx;
                    sx = null;
                    if (Math.abs(d) > 35 && n > 1) {
                        i = (i + (d < 0 ? 1 : -1) + n) % n;
                        ly()
                    }
                }
                );
                ly()
            }
            car($("c2"), $("d2"));
            // Staggered vertical floral torans, each threaded through its centre
            const hg = $("hg")
              , ss = [];
            [[5, 8, 2], [20, 15, 3], [35, 8, 2], [50, 18, 4], [65, 8, 2], [80, 15, 3], [95, 8, 2]].forEach( ([x,L,n], k) => {
                const s = document.createElement("div");
                s.className = "s";
                s.style.left = x + "%";
                let layers = '';
                for (let j = 0; j < n; j++) {
                    let y = 5 + j * 47
                      , flip = j % 2 ? -1 : 1;
                    let petals = '';
                    for (let q = 0; q < 12; q++)
                        petals += `<ellipse cx="20" cy="-5" rx="4.5" ry="6" fill="${q % 2 ? '#ffbf32' : '#e99012'}" transform="rotate(${q * 30} 20 0)"/>`;
                    layers += `<g transform="translate(0 ${y})">${petals}<circle cx="20" cy="0" r="5" fill="#ffd65b"/><g transform="translate(20 13) scale(${flip} 1)"><path d="M-19 -3 Q-5 -10 0 -2 Q10 -4 20 7 Q5 12 0 3 Q-12 7 -19 -3Z" fill="url(#leaf${k})" stroke="#53772c" stroke-width=".6"/><path d="M-17 -3 Q0 0 18 7" stroke="#c3d47c" fill="none" stroke-width=".7"/></g><path d="M20 23 C9 16 5 28 2 30 C12 34 22 29 20 23 M20 23 C31 16 35 28 38 30 C28 34 18 29 20 23" fill="#43862d" stroke="#234d20" stroke-width=".6"/><ellipse cx="20" cy="39" rx="9" ry="7" fill="url(#lemon${k})" stroke="#b38b17" stroke-width=".6"/></g>`;
                }
                const H = n * 47 + 8;
                s.innerHTML = `<b style="height:${L}px"></b><svg class="auspicious-hanging" style="top:${L}px;height:${H * .65}px;width:26px;left:-13px" viewBox="0 -6 40 ${H + 6}" aria-hidden="true"><defs><linearGradient id="leaf${k}"><stop stop-color="#a5bb55"/><stop offset="1" stop-color="#24551f"/></linearGradient><radialGradient id="lemon${k}" cx=".32" cy=".25"><stop stop-color="#fff28b"/><stop offset=".65" stop-color="#e9c62c"/><stop offset="1" stop-color="#b38b17"/></radialGradient></defs><path d="M20 -6V${H - 2}" stroke="#d4b483" fill="none"/>${layers}</svg>`;
                hg.appendChild(s);
                ss.push(s)
            }
            );
            const rz = [...document.querySelectorAll(".rz")];
            function px() {
                const y = scrollY;
                ss.forEach( (s, k) => s.style.transform = `rotate(${Math.sin(y / 90 + k) * 5}deg)`);
                rz.forEach( (r, k) => r.style.transform = `translate3d(0,${Math.sin(y / 260 + k * 1.7) * 44}px,0)`)
            }
            let tk = 0;
            addEventListener("scroll", () => {
                if (!tk) {
                    tk = 1;
                    requestAnimationFrame( () => {
                        tk = 0;
                        px()
                    }
                    )
                }
            }
            , {
                passive: true
            });
            px();
            // petals
            function petals() {
                if (document.querySelector('.pt'))
                    return;
                for (let k = 0; k < 34; k++) {
                    const p = document.createElement('span');
                    const kind = k < 9 ? 'marigold' : k < 17 ? 'mango' : 'spark';
                    p.className = 'pt ' + kind;
                    p.setAttribute('aria-hidden', 'true');
                    p.style.cssText = `--l:${Math.random() * 100}%;--d:${10 + Math.random() * 12}s;--dl:${-Math.random() * 20}s;--dx:${(Math.random() - .5) * 150}px;--sz:${16 + Math.random() * 13}px`;
                    if (kind === 'marigold')
                        p.innerHTML = '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="10" rx="7" ry="10" fill="#f5a623" transform="rotate(0 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#e88713" transform="rotate(30 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#ffc24a" transform="rotate(60 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#f5a623" transform="rotate(90 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#e88713" transform="rotate(120 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#ffc24a" transform="rotate(150 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#f5a623" transform="rotate(180 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#e88713" transform="rotate(210 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#ffc24a" transform="rotate(240 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#f5a623" transform="rotate(270 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#e88713" transform="rotate(300 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="10" fill="#ffc24a" transform="rotate(330 20 20)"/><circle cx="20" cy="20" r="9" fill="#e78c14"/><circle cx="20" cy="20" r="5" fill="#ffd56a"/></svg>';
                    if (kind === 'mango')
                        p.innerHTML = '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M5 35 Q0 10 35 3 Q37 27 5 35Z" fill="#66863d" stroke="#b4a75a" stroke-width=".7"/><path d="M3 38 Q17 20 35 3 M12 27 L8 16 M18 21 L28 24 M24 14 L21 8" fill="none" stroke="#c5c986" stroke-width=".9"/></svg>';
                    document.body.appendChild(p)
                }
            }
            function ty(el, d) {
                const t = el.dataset.t;
                if (document.documentElement.lang !== "en") {
                    el.textContent = t;
                    return
                }
                el.textContent = "";
                [...t].forEach( (c, i) => {
                    const s = document.createElement("span");
                    s.textContent = c;
                    s.style.cssText = "opacity:0;filter:blur(4px);transition:opacity .4s,filter .4s;display:inline-block;white-space:pre";
                    el.appendChild(s);
                    setTimeout( () => {
                        s.style.opacity = 1;
                        s.style.filter = "none"
                    }
                    , d + i * 75)
                }
                )
            }
            // loader + open
            let rdy = 0;
            const cv = $("cv");
            Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, ...["data:image/jpeg;base64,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", ...P.map(p => p[0])].map(s => {
                const m = new Image();
                m.src = s;
                return m.decode ? m.decode().catch( () => 0) : 0
            }
            )]), new Promise(r => setTimeout(r, 5000))]).then( () => {
                rdy = 1;
                $("ld").style.display = "none";
                $("hint").style.opacity = 1
            }
            );
            cv.tabIndex = 0;
            cv.setAttribute("role", "button");
            cv.setAttribute("aria-label", "Open invitation");
            cv.addEventListener("keydown", e => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    cv.click()
                }
            }
            );
            cv.addEventListener("click", () => {
                if (!rdy || cv.classList.contains("zm"))
                    return;
                cv.classList.add("zm");
                setTimeout( () => {
                    cv.remove();
                    document.body.classList.remove("lk");
                    document.body.classList.add("on");
                    $("pg").classList.add("on");
                    petals();
                    ty($("n1"), 200);
                    ty($("n2"), 200 + 14 * 75 + 700)
                }
                , 1200)
            }
            );
            // observers
            const io = new IntersectionObserver(es => es.forEach(e => {
                const t = e.target;
                if (t.tagName == "SECTION")
                    t.classList.toggle("off", !e.isIntersecting);
                if (e.isIntersecting) {
                    t.querySelectorAll?.(".bi").forEach( (b, k) => setTimeout( () => b.classList.add("on"), k * 250));
                    if (t.classList.contains("mc"))
                        t.classList.add("on")
                }
            }
            ),{
                threshold: .2
            });
            document.querySelectorAll("section,.mc").forEach(s => io.observe(s));
            // tassel
            let rv = 0;
            function reveal() {
                if (rv)
                    return;
                rv = 1;
                $("sc").classList.add("on");
                $("fg").style.display = "none";
                const b = document.createElement("div");
                b.className = "bu";
                for (let k = 0; k < 26; k++) {
                    const s = document.createElement("s")
                      , a = Math.random() * 6.28
                      , r = 90 + Math.random() * 130;
                    s.style.cssText = `--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r + 60}px;animation-delay:${.5 + Math.random() * .4}s`;
                    b.appendChild(s)
                }
                $("sw").appendChild(b);
                setTimeout( () => b.remove(), 3000)
            }
            $("unroll").onclick = reveal;
            const ta = $("tas");
            let y0 = null;
            ta.addEventListener("pointerdown", e => {
                y0 = e.clientY;
                ta.setPointerCapture(e.pointerId)
            }
            );
            ta.addEventListener("pointermove", e => {
                if (y0 == null)
                    return;
                const d = Math.max(0, Math.min(60, e.clientY - y0));
                ta.style.transform = `translateY(${d}px)`;
                if (d > 28)
                    reveal()
            }
            );
            ta.addEventListener("pointerup", e => {
                if (y0 == null)
                    return;
                if (Math.abs(e.clientY - y0) < 5)
                    reveal();
                y0 = null;
                ta.style.transition = "transform .4s";
                ta.style.transform = "";
                setTimeout( () => ta.style.transition = "", 450)
            }
            );
            // countdown
            let lang = "en";
            const T = new Date("2027-04-29T00:00:00+05:30").getTime();
            function cd() {
                let t = Math.floor((T - Date.now()) / 1000);
                const labels = {
                    en: ['days', 'hrs', 'min', 'sec'],
                    bn: ['দিন', 'ঘণ্টা', 'মিনিট', 'সেকেন্ড'],
                    hi: ['दिन', 'घंटे', 'मिनट', 'सेकंड']
                };
                if (t <= 0) {
                    $('cd').textContent = {
                        en: 'The wedding day has arrived!',
                        bn: 'শুভ বিবাহের দিন এসে গেছে!',
                        hi: 'विवाह का शुभ दिन आ गया है!'
                    }[lang];
                    return
                }
                const v = [Math.floor(t / 86400), Math.floor(t % 86400 / 3600), Math.floor(t % 3600 / 60), t % 60];
                const locale = {
                    en: 'en-IN',
                    bn: 'bn-IN',
                    hi: 'hi-IN-u-nu-deva'
                }[lang];
                $('cd').innerHTML = v.map( (n, i) => `<span>${n.toLocaleString(locale, {
                    useGrouping: false
                })}<small>${labels[lang][i]}</small></span>`).join('<span>·</span>')
            }
            cd();
            setInterval(cd, 1000);

            const eventBN = [['শুভ বিবাহ', 'বৃহস্পতিবার, ২৯ এপ্রিল ২০২৭ · ১৫ বৈশাখ ১৪৩৪', 'সময় পরে জানানো হবে', 'নামখানা'], ['শুভ বৌভাত', 'শনিবার, ১ মে ২০২৭ · ১৭ বৈশাখ ১৪৩৪', 'বিকেল ৫টা থেকে', 'মেদিনীপুর']];
            const captions = ['পাশাপাশি', 'শুধু তোমার জন্য', 'একসঙ্গে হাসি', 'স্মরণীয় সন্ধ্যা', 'হাতে হাত'];
            const translations = {
                en: {
                    names: ['Chayan Mandal', 'Monalisha Dhara'],
                    captions: P.map(p => p[1]),
                    title: 'Chayan & Monalisha — Sacred First Look',
                    open: 'Open invitation',
                    ganesha: 'Lord Ganesha',
                    language: 'Language'
                },
                bn: {
                    names: ['চয়ন মন্ডল', 'মোনালিসা ধাড়া'],
                    captions: ['পাশাপাশি', 'শুধু তোমার দিকে চেয়ে', 'একসঙ্গে হাসি', 'স্মরণীয় এক সন্ধ্যা', 'হাতে হাত'],
                    title: 'চয়ন ও মোনালিসা — শুভদৃষ্টি',
                    open: 'আমন্ত্রণপত্র খুলুন',
                    ganesha: 'শ্রী গণেশ',
                    language: 'ভাষা'
                },
                hi: {
                    names: ['चयन मंडल', 'मोनालिसा धारा'],
                    captions: ['साथ-साथ', 'नज़रें बस तुम पर', 'साथ हँसते हुए', 'एक यादगार शाम', 'हाथों में हाथ'],
                    title: 'चयन एवं मोनालिसा — शुभ दृष्टि',
                    open: 'निमंत्रण पत्र खोलें',
                    ganesha: 'श्री गणेश',
                    language: 'भाषा'
                }
            };
            function language(l) {
                lang = l;
                const q = translations[l];
                document.documentElement.lang = l;
                document.querySelectorAll('[data-en]').forEach(e => e.textContent = e.dataset[l]);
                ['en', 'bn', 'hi'].forEach(x => $(x).setAttribute('aria-pressed', String(x === l)));
                ['n1', 'n2'].forEach( (id, i) => {
                    $(id).dataset.t = q.names[i];
                    $(id).textContent = q.names[i]
                }
                );
                document.querySelectorAll('#c2 .ph p').forEach( (e, i) => e.textContent = q.captions[i]);
                document.querySelectorAll('#c2 img').forEach( (e, i) => e.alt = q.captions[i]);
                document.querySelectorAll('.reference-ganesha').forEach(e => e.alt = q.ganesha);
                document.title = q.title;
                cv.setAttribute('aria-label', q.open);
                $('language').setAttribute('aria-label', q.language);
                cd();
            }
            ['en', 'bn', 'hi'].forEach(l => $(l).onclick = () => language(l));
            language('en');
            petals();

// ------------------------------------------------------------
// 6. Background music controls
// ------------------------------------------------------------
( () => {
                const audio = document.getElementById('weddingAudio')
                  , button = document.getElementById('musicToggle');
                let enabled = true;
                audio.volume = 1;
                audio.muted = false;
                audio.loop = true;
                function update() {
                    const l = document.documentElement.lang;
                    const labels = {
                        en: ['Play music', 'Pause music'],
                        bn: ['সানাই বাজান', 'সানাই বন্ধ করুন'],
                        hi: ['संगीत चलाएँ', 'संगीत रोकें']
                    };
                    const label = (labels[l] || labels.en)[audio.paused ? 0 : 1];
                    button.textContent = audio.paused ? '♫' : 'Ⅱ';
                    button.title = label;
                    button.setAttribute('aria-label', label);
                    button.setAttribute('aria-pressed', String(!audio.paused));
                }
                function play() {
                    if (!enabled || !audio.paused)
                        return;
                    audio.muted = false;
                    const result = audio.play();
                    if (result && result.then)
                        result.then(update).catch(e => {
                            update();
                            button.title = 'Tap to play Shehnai';
                            console.warn('Audio playback:', e);
                        }
                        );
                }
                function gesture(e) {
                    if (!button.contains(e.target))
                        play();
                }
                document.addEventListener('click', gesture, true);
                document.addEventListener('pointerup', gesture, true);
                document.addEventListener('touchend', gesture, {
                    capture: true,
                    passive: true
                });
                document.addEventListener('keydown', gesture, true);
                button.addEventListener('click', () => {
                    if (audio.paused) {
                        enabled = true;
                        play();
                    } else {
                        enabled = false;
                        audio.pause();
                    }
                }
                );
                ['playing', 'pause', 'error', 'ended'].forEach(e => audio.addEventListener(e, update));
                new MutationObserver(update).observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: ['lang']
                });
                play();
                update();
            }
            )();
