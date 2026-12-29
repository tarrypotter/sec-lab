/* SHIELD LAB · plus.js
   방어 실습 · 관제 연습 · 모의고사 · 용어 사전 · 도구함 · 내 노트 · 기록 백업.
   모두 이 브라우저 안에서만 돌아가고, 밖으로 나가는 요청은 없습니다. */
window.SLPLUS = function (C) {
  'use strict';
  const { $, $$, esc, ld, sv, LESSONS, CH, BOOKS, LVN, R2, byId, inBook, award, toast, bigToast, TERMS, checkBadges } = C;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const I = (d) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    fix: '<path d="M12 3l8 3v6c0 4.600-3.300 7.700-8 9-4.700-1.300-8-4.400-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>', soc: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M6.500 11l2.500-3 2.500 4 2-2.500h4M9 20h6"/>',
    hack: '<path d="M4 6l5 6-5 6M12 18h8"/>', flag: '<path d="M6 21V4m0 1h12l-3 4 3 4H6"/>', exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM8.500 12l1.500 1.500L12.500 11M14.500 12.500h1.500M8.500 17h7"/>',
    card: '<rect x="4" y="8" width="12" height="12" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>', dict: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12"/><path d="M9.500 12l2.500-5 2.500 5M10.300 10.500h3.400"/>',
    tool: '<path d="M14.500 6.500a4 4 0 0 1 5-1l-2.700 2.700 1.500 1.500L21 7a4 4 0 0 1-5.500 5L8 19.500a2.100 2.100 0 0 1-3-3L12.500 9a4 4 0 0 1 2-2.500z"/>', note: '<path d="M14.500 4.500l5 5L11 18H6v-5z"/><path d="M4 21h16"/>'
  };
  const back = (t, s) => `<div class="phead"><h1>${t}</h1>${s ? `<p class="lead">${s}</p>` : ''}</div>`;

  /* ── 저장 ── */
  const P = { fix: new Set(ld('sl-fix', [])), soc: ld('sl-soc', { n: 0, ok: 0, best: 0 }), wrong: ld('sl-wrong', []), exam: ld('sl-exam', []), hl: ld('sl-hl', {}), memo: ld('sl-memo', {}) };
  if (!Array.isArray(P.wrong)) P.wrong = []; if (!Array.isArray(P.exam)) P.exam = [];
  const hlN = () => Object.values(P.hl).reduce((n, a) => n + a.length, 0) + Object.keys(P.memo).length;

  /* ── 실습 첫 화면 ── */
  function lab() {
    const S = C.state(), T = [
      ['#defend', 'fix', '코드 고치기', '위험한 줄을 찾아 막기', `${P.fix.size}/${FIX.length}`],
      ['#soc', 'soc', '관제 연습', '로그를 보고 공격 가려내기', P.soc.n ? `맞힘 ${Math.round(P.soc.ok / P.soc.n * 100)}%` : ''],
      ['#hack', 'hack', '모의 해킹', '가짜 쇼핑몰의 여섯 구멍', `${R2.hack.size}/6`],
      ['#practice', 'flag', '플래그 문제', '짧게 푸는 문제', `${S.solved.size}/${CH.length}`],
      ['#exam', 'exam', '모의고사', '책 내용 확인하기', P.wrong.length ? `오답 ${P.wrong.length}개` : ''],
      ['#cards', 'card', '카드 복습', '용어 외우기', `${S.known.size}/${TERMS.length}`],
      ['#glossary', 'dict', '용어 사전', '뜻 찾아보기', `${TERMS.length}개`],
      ['#tools', 'tool', '도구함', '인코딩, 해시, 서브넷', ''],
      ['#notes', 'note', '내 노트', '형광펜과 메모', hlN() ? `${hlN()}개` : '']];
    $('#vLab').innerHTML = back('실습') + `<div class="labgrid">${T.map(([h, i, t, d, n]) => `<a class="labt" href="${h}"><span class="li">${I(IC[i])}</span><span class="lx"><b>${t}</b><small>${d}</small></span>${n ? `<em>${n}</em>` : ''}</a>`).join('')}</div>`;
  }

  /* ── 코드 고치기 ── */
  const FIX = [
    { id: 'sql', t: '이름으로 회원 찾기', c: '웹', l: 'e4', code: ['def find(name):', '    q = "SELECT * FROM users WHERE name = \'" + name + "\'"', '    return db.execute(q)'], bad: 1,
      fx: [['return db.execute("SELECT * FROM users WHERE name = ?", (name,))', 1, '값을 따로 넘기면 DB가 끝까지 글자로만 다뤄요.'], ['name = name.replace("OR", "")', 0, '금지어를 지우는 방식은 oR, OORR처럼 조금만 바꿔도 빠져나가요.'], ['try: ... except: return None', 0, '오류를 숨길 뿐 쿼리는 그대로 바뀌어요.']], inp: "' OR '1'='1", b: '회원 1,204명이 모두 나와요', a: '그런 이름의 회원이 없어요 (0명)' },
    { id: 'xss', t: '댓글 보여 주기', c: '웹', l: 'e3', code: ['const li = document.createElement("li");', 'li.innerHTML = comment.text;', 'list.append(li);'], bad: 1,
      fx: [['li.innerHTML = comment.text.replace("<script>", "");', 0, '<img onerror=…>처럼 script 태그 없이도 실행돼요.'], ['li.textContent = comment.text;', 1, '태그로 해석하지 않고 글자 그대로 보여 줘요.'], ['li.innerHTML = comment.text.trim();', 0, '앞뒤 빈칸만 지워져요.']], inp: '<img src=x onerror=…>', b: '글을 본 사람의 브라우저에서 코드가 돌아요', a: '꺾쇠까지 글자로만 보여요' },
    { id: 'idor', t: '주문 내역 보기', c: '웹', l: 'e2', code: ['@app.get("/orders/<id>")', '@login_required', 'def order(id):', '    return Order.get(id).to_json()'], bad: 3,
      fx: [['주문 번호를 길고 복잡하게 바꾸기', 0, '맞히기 어려워질 뿐, 번호가 새면 누구나 볼 수 있어요.'], ['화면에서 남의 주문 단추 숨기기', 0, '주소를 직접 입력하면 그대로 열려요.'], ['o = Order.get(id)\nif o.user_id != me.id: abort(404)\nreturn o.to_json()', 1, '서버가 요청마다 주인인지 확인해요.']], inp: '/orders/1002 (남의 주문)', b: '남의 이름과 주소가 보여요', a: '404 없는 주문' },
    { id: 'pw', t: '비밀번호 저장', c: '암호', l: 'e1', code: ['def signup(email, pw):', '    h = hashlib.md5(pw.encode()).hexdigest()', '    db.save(email, h)'], bad: 1,
      fx: [['h = hashlib.sha256(pw.encode()).hexdigest()', 0, '더 튼튼한 해시지만 너무 빨라서 초당 수억 번씩 맞혀 볼 수 있어요.'], ['h = argon2.PasswordHasher().hash(pw)', 1, '사람마다 다른 솔트를 넣고 일부러 느리게 계산해요.'], ['h = base64.b64encode(pw.encode())', 0, '인코딩은 누구나 되돌릴 수 있어요.']], inp: 'DB가 통째로 샌 경우', b: '흔한 비밀번호는 금방 드러나요', a: '하나씩 오래 맞혀 봐야 해요' },
    { id: 'cookie', t: '로그인 쿠키', c: '웹', l: 'e5', code: ['sid = new_session(user)', 'res.headers["Set-Cookie"] = f"sid={sid}; Path=/"', 'return res'], bad: 1,
      fx: [['f"sid={sid}; Path=/; Max-Age=99999999"', 0, '오래 남을 뿐 지키는 힘은 없어요.'], ['f"sid={sid}; Path=/; HttpOnly; Secure; SameSite=Lax"', 1, '스크립트가 못 읽고, HTTPS로만 가고, 다른 사이트의 요청에는 거의 안 붙어요.'], ['f"session={sid}; Path=/"', 0, '이름만 바뀌었어요.']], inp: '다른 사이트가 몰래 보낸 요청', b: '쿠키가 붙어서 내가 누른 것처럼 처리돼요', a: '쿠키가 없어서 로그인하지 않은 요청이 돼요' },
    { id: 'upload', t: '프로필 사진 올리기', c: '웹', l: 'e6', code: ['f = request.files["photo"]', 'if ".jpg" in f.filename:', '    f.save("/var/www/uploads/" + f.filename)'], bad: 1,
      fx: [['if f.filename.endswith((".jpg", ".png")) and is_image(f):\n    f.save("/data/photos/" + uuid4().hex + ".jpg")', 1, '끝 확장자와 내용을 보고, 이름을 새로 짓고, 실행되지 않는 곳에 둬요.'], ['if ".jpg" in f.filename.lower():', 0, 'photo.jpg.php도 여전히 통과해요.'], ['if f.content_type == "image/jpeg":', 0, '형식 값은 보내는 쪽이 마음대로 적을 수 있어요.']], inp: 'photo.jpg.php', b: '서버에서 실행되는 파일이 올라가요', a: '사진이 아니라서 거절돼요' },
    { id: 'path', t: '첨부 파일 받기', c: '웹', l: 'e6', code: ['def download(name):', '    return open("/data/files/" + name, "rb").read()'], bad: 1,
      fx: [['name = name.replace("../", "")', 0, '"....//"는 지운 뒤에 다시 "../"가 돼요.'], ['p = (BASE / name).resolve()\nif not p.is_relative_to(BASE): abort(404)', 1, '경로를 다 푼 다음, 정해진 폴더 안인지 확인해요.'], ['if len(name) > 100: abort(400)', 0, '짧은 경로로도 빠져나가요.']], inp: '../../etc/passwd', b: '서버의 계정 목록이 내려와요', a: '404 없는 파일' },
    { id: 'cmd', t: '서버 응답 확인', c: '시스템', l: 'm2', code: ['def ping(host):', '    return os.popen("ping -c 1 " + host).read()'], bad: 1,
      fx: [['subprocess.run(["ping", "-c", "1", "--", host], timeout=5)', 1, '셸을 거치지 않아서 ; 나 && 가 그냥 글자가 돼요. 주소 형식 검사까지 하면 더 좋아요.'], ['host = host.replace(";", "")', 0, '&&, |, 줄바꿈이 남아 있어요.'], ['os.popen("ping -c 1 \\"" + host + "\\"")', 0, '따옴표를 닫고 이어 쓰면 뚫려요.']], inp: '127.0.0.1; cat /etc/passwd', b: '뒤에 붙인 명령까지 실행돼요', a: '그런 이름의 서버를 못 찾아요' },
    { id: 'ssrf', t: '링크 미리 보기', c: '웹', l: 'm3', code: ['def preview(url):', '    r = requests.get(url)', '    return title_of(r.text)'], bad: 1,
      fx: [['if "localhost" in url: abort(400)', 0, '127.0.0.1이나 10.x 주소는 그대로 지나가요.'], ['r = requests.get(url, timeout=3)', 0, '빨리 끝날 뿐 안쪽 주소에 닿아요.'], ['ip = resolve(host_of(url))\nif scheme not in ("http","https") or ip.is_private or ip.is_link_local or ip.is_loopback: abort(400)\nr = fetch_ip(url, ip, allow_redirects=False)', 1, '실제로 접속할 IP가 안쪽이면 막고, 다른 곳으로 넘어가지 않게 해요.']], inp: 'http://169.254.169.254/', b: '클라우드 서버의 열쇠 정보가 보여요', a: '400 쓸 수 없는 주소' },
    { id: 'bof', t: '이름 복사하기', c: '시스템', l: 'm6', code: ['void hello(const char *s) {', '    char name[16];', '    strcpy(name, s);', '    printf("hi %s\\n", name);', '}'], bad: 2,
      fx: [['strncpy(name, s, strlen(s));', 0, '들어온 길이만큼 복사하니 똑같이 넘쳐요.'], ['snprintf(name, sizeof name, "%s", s);', 1, '배열 크기를 넘지 않고, 끝에 0도 꼭 붙어요.'], ['memcpy(name, s, 64);', 0, '16칸에 64칸을 넣게 돼요.']], inp: 'A를 100번', b: '옆 메모리와 돌아갈 주소를 덮어써요', a: '앞 15글자만 들어가요' },
    { id: 'jwt', t: '토큰 확인하기', c: '암호', l: 'a5', code: ['def who(token):', '    data = jwt.decode(token, options={"verify_signature": False})', '    return data["user"]'], bad: 1,
      fx: [['data = jwt.decode(token, KEY, algorithms=["HS256"])', 1, '서명을 확인하고, 쓸 방식도 서버가 정해요.'], ['data = json.loads(b64decode(token.split(".")[1]))', 0, '내용만 읽어서 누가 고쳤는지 알 수 없어요.'], ['data = jwt.decode(token, KEY, algorithms=[header["alg"]])', 0, '토큰이 말하는 방식을 그대로 믿게 돼요.']], inp: 'user를 admin으로 고친 토큰', b: '관리자로 들어가요', a: '서명이 달라서 거절돼요' },
    { id: 'key', t: '결제 열쇠', c: '설계', l: 'x4', code: ['import pay', 'client = pay.Client("sk_live_9f2c...")', 'client.charge(order)'], bad: 1,
      fx: [['client = pay.Client(b64decode("c2tfbGl2ZV8..."))', 0, '코드를 본 사람은 바로 되돌려요.'], ['# 주의: 공개하지 말 것', 0, '주석은 아무것도 막지 못해요.'], ['client = pay.Client(os.environ["PAY_KEY"])', 1, '열쇠를 코드 밖에 둬요. 이미 올린 열쇠는 새로 발급해야 해요.']], inp: '저장소가 공개된 경우', b: '누구나 그 열쇠로 결제해요', a: '코드에 열쇠가 없어요' },
    { id: 'err', t: '오류 화면', c: '웹', l: 'h1', code: ['try:', '    return do_order(req)', 'except Exception as e:', '    return traceback.format_exc(), 500'], bad: 3,
      fx: [['log.exception("order failed")\nreturn "잠시 뒤 다시 시도해 주세요", 500', 1, '자세한 내용은 서버 기록에만 남기고 사용자에게는 할 일만 알려요.'], ['return str(e), 200', 0, '내용이 여전히 새고, 실패를 성공이라고 알려요.'], ['pass', 0, '아무도 문제를 모르게 돼요.']], inp: '일부러 이상한 값', b: '파일 경로와 DB 종류가 드러나요', a: '안내 문구만 보여요' },
    { id: 'rand', t: '비밀번호 재설정 링크', c: '암호', l: 'a4', code: ['def reset_token():', '    return str(random.randint(100000, 999999))'], bad: 1,
      fx: [['return hashlib.md5(str(time.time())).hexdigest()', 0, '보낸 시각을 알면 맞힐 수 있어요.'], ['return secrets.token_urlsafe(32)', 1, '예측할 수 없는 값이에요. 짧은 유효 시간과 한 번만 쓰기도 함께 걸어요.'], ['return str(random.randint(1, 999999999))', 0, '길어져도 random은 다음 값을 짐작할 수 있어요.']], inp: '100000부터 차례로', b: '언젠가 맞아서 남의 계정이 열려요', a: '평생 맞혀도 어려워요' },
    { id: 'cors', t: 'API 열어 주기', c: '웹', l: 'm4', code: ['origin = req.headers["Origin"]', 'res.headers["Access-Control-Allow-Origin"] = origin', 'res.headers["Access-Control-Allow-Credentials"] = "true"'], bad: 1,
      fx: [['if origin in {"https://shop.example"}:\n    res.headers["Access-Control-Allow-Origin"] = origin', 1, '정해 둔 주소에만 열어요.'], ['if "shop.example" in origin:', 0, 'shop.example.evil.test도 통과해요.'], ['if origin: ...', 0, '보낸 곳이 있기만 하면 열려요.']], inp: '모르는 사이트의 요청', b: '로그인한 사람의 정보를 읽어 가요', a: '브라우저가 응답을 막아요' },
    { id: 'pickle', t: '저장한 장바구니 열기', c: '시스템', l: 'm2', code: ['raw = b64decode(req.cookies["cart"])', 'cart = pickle.loads(raw)', 'return render(cart)'], bad: 1,
      fx: [['cart = pickle.loads(raw[:1024])', 0, '짧은 데이터로도 코드가 실행돼요.'], ['cart = eval(raw)', 0, '더 위험해졌어요.'], ['cart = json.loads(raw)', 1, 'JSON은 값만 담을 수 있어서 코드가 끼어들지 못해요. 값의 종류와 범위도 검사해요.']], inp: '코드가 든 쿠키', b: '여는 순간 서버에서 실행돼요', a: '형식이 달라서 거절돼요' }];
  let fxc = null;
  function defend() {
    const box = $('#vDefend');
    if (!fxc) {
      box.innerHTML = back('코드 고치기') + `<div class="pbar"><div class="bar"><i style="width:${P.fix.size / FIX.length * 100}%"></i></div><b>${P.fix.size}/${FIX.length}</b></div><div class="fixgrid">${FIX.map((f, i) => `<button type="button" class="fixc${P.fix.has(f.id) ? ' ok' : ''}" data-fx="${i}"><small>${f.c}</small><b>${f.t}</b><span>${P.fix.has(f.id) ? '✓ 막음' : '열기'}</span></button>`).join('')}</div>`;
      return;
    }
    const f = FIX[fxc.i], s = fxc, L = byId(f.l), r = s.pick != null && f.fx[s.o[s.pick]];
    const code = f.code.map((x, k) => { const c = s.step ? (k === f.bad ? ' bad' : '') : (s.miss.has(k) ? ' miss' : ''); return s.step ? `<div class="cl${c}"><i>${k + 1}</i><code>${esc(x)}</code></div>` : `<button type="button" class="cl${c}" data-ln="${k}"><i>${k + 1}</i><code>${esc(x)}</code></button>`; }).join('');
    box.innerHTML = `<div class="dfx"><div class="dhead"><button type="button" class="btn sm" data-fxback>‹ 목록</button><span>${fxc.i + 1} / ${FIX.length}</span></div>
<h1>${f.t}</h1><p class="ask">${s.step === 0 ? '위험한 줄을 누르세요' : s.step === 1 ? '어떻게 고칠까요?' : r[1] ? '막았어요' : ''}</p><div class="cbox2">${code}</div>
${s.step === 0 && s.miss.size ? `<p class="fb no">그 줄은 괜찮아요. 밖에서 들어온 값이 어디에 쓰이는지 보세요.</p>` : ''}
${s.step ? `<div class="fixes">${s.o.map((oi, k) => { const o = f.fx[oi], sh = s.tried.has(k); return `<button type="button" class="fxo${sh ? (o[1] ? ' good' : ' bad') : ''}" data-fo="${k}" ${sh || s.step === 2 ? 'disabled' : ''}><code>${esc(o[0])}</code>${sh ? `<span>${o[1] ? '✓' : '✕'} ${esc(o[2])}</span>` : ''}</button>`; }).join('')}</div>` : ''}
${s.step === 2 ? `<div class="tryb"><h2>같은 입력을 넣어 보면</h2><code class="inp">${esc(f.inp)}</code><div class="ba"><div class="x"><b>고치기 전</b>${f.b}</div><div class="o"><b>고친 뒤</b>${f.a}</div></div></div>
<div class="btns2">${L ? `<a class="btn" href="#lesson-${L.id}">‘${esc(L.t)}’ 읽기</a>` : ''}<button type="button" class="btn pri" data-fxnext>${FIX.some((x) => !P.fix.has(x.id)) ? '다음 코드' : '목록으로'}</button></div>` : ''}</div>`;
  }
  function openFix(i) { fxc = { i, step: 0, miss: new Set(), tried: new Set(), pick: null, o: shuf([0, 1, 2]) }; history.pushState({ m: 'fix' }, '', location.href); defend(); scrollTo(0, 0); }
  function fixClick(e) {
    const g = e.target.closest('[data-fx]'); if (g) return openFix(+g.dataset.fx);
    if (e.target.closest('[data-fxback]')) { if (history.state && history.state.m === 'fix') history.back(); else { fxc = null; defend(); } return; }
    if (!fxc) return; const f = FIX[fxc.i];
    const ln = e.target.closest('[data-ln]'); if (ln) { if (+ln.dataset.ln === f.bad) fxc.step = 1; else fxc.miss.add(+ln.dataset.ln); defend(); return; }
    const fo = e.target.closest('[data-fo]'); if (fo) {
      const k = +fo.dataset.fo; fxc.tried.add(k); fxc.pick = k;
      if (f.fx[fxc.o[k]][1]) { fxc.step = 2; const first = !P.fix.has(f.id); P.fix.add(f.id); sv('sl-fix', [...P.fix]); defend(); if (first) award(fxc.tried.size === 1 && !fxc.miss.size ? 40 : 25, '막기 성공', $('.tryb')); $('.tryb').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else defend();
      return;
    }
    if (e.target.closest('[data-fxnext]')) { let n = -1; for (let k = 1; k <= FIX.length; k++) { const j = (fxc.i + k) % FIX.length; if (!P.fix.has(FIX[j].id)) { n = j; break; } } if (n < 0) { history.back(); return; } fxc = { i: n, step: 0, miss: new Set(), tried: new Set(), pick: null, o: shuf([0, 1, 2]) }; defend(); scrollTo(0, 0); }
  }

  /* ── 관제 연습 ── 주소는 모두 문서용 예시 대역(192.0.2 / 198.51.100 / 203.0.113) */
  const SOC = [
    [1, '무차별 대입', ['04:11:02 sshd  Failed password for root from 203.0.113.7', '04:11:02 sshd  Failed password for root from 203.0.113.7', '04:11:03 sshd  Failed password for root from 203.0.113.7', '04:11:03 sshd  … 1분 동안 412번'], '사람 손으로는 못 하는 속도로 한 계정을 두드려요.', 'e1'],
    [1, '비밀번호 뿌리기', ['09:40:11 login FAIL  user=kim   ip=198.51.100.23', '09:40:14 login FAIL  user=lee   ip=198.51.100.23', '09:40:17 login FAIL  user=park  ip=198.51.100.23', '09:40:20 login OK    user=choi  ip=198.51.100.23'], '한 주소가 여러 계정을 한 번씩 두드려요. 잠금을 피하는 방법이고, 마지막에 한 명이 뚫렸어요.', 'e1'],
    [1, 'SQL 인젝션', ['GET /item?id=1                          200  2.1KB', 'GET /item?id=1%27                       500  0.4KB', 'GET /item?id=1%20OR%201%3D1--%20        200  912KB'], '따옴표로 오류를 확인한 뒤 조건을 늘 참으로 바꿨어요. 응답도 수백 배 커졌어요.', 'e4'],
    [1, 'XSS 시도', ['GET /search?q=%3Cscript%3Efetch(…)%3C/script%3E  200', 'POST /board/write  body: <img src=x onerror=…>'], '글 안에 실행되는 코드를 넣으려고 해요.', 'e3'],
    [1, '경로 조작', ['GET /download?file=report.pdf               200', 'GET /download?file=../../../../etc/passwd   200  1.8KB'], '정해진 폴더를 벗어난 파일이 200으로 나갔어요.', 'e6'],
    [1, '취약점 훑기', ['GET /.env           404', 'GET /backup.zip     404', 'GET /wp-login.php   404', 'GET /admin/config   404   (2초 동안 180건)'], '있을 법한 주소를 자동으로 두드려 보고 있어요.', 'e8'],
    [1, '웹셸', ['POST /upload  photo.php           200', 'GET  /uploads/photo.php?c=id      200', 'proc: www-data → sh -c id'], '올린 파일이 실행되고, 웹 서버가 셸 명령을 돌렸어요.', 'e6'],
    [1, '자료 유출', ['02:14 10.0.0.24 → 203.0.113.90:443   4.8GB', '평소 이 PC가 밤에 보내는 양: 0', '02:10 같은 PC에서 고객자료.zip 만들어짐'], '새벽에 처음 보는 주소로 큰 파일이 나갔어요.', 'a7'],
    [1, '계정 도용', ['09:01 로그인 OK  user=han  서울', '09:06 로그인 OK  user=han  다른 나라, 처음 보는 기기', '09:07 메일 자동 전달 규칙 추가'], '5분 만에 갈 수 없는 거리이고, 메일을 빼돌리는 규칙까지 생겼어요.', 'x6'],
    [1, 'SSRF', ['GET /preview?url=https://news.example/1              200', 'GET /preview?url=http://169.254.169.254/latest/      200'], '서버를 시켜 클라우드 안쪽 주소를 읽게 했어요.', 'm3'],
    [1, '포트 스캔', ['DROP 198.51.100.77 → :21', 'DROP 198.51.100.77 → :22', 'DROP 198.51.100.77 → :23', 'DROP … :25 :80 :443 :3306 :3389  (1초)'], '한 주소가 문을 차례로 두드려 봐요. 방화벽이 막았지만 기록해 둘 만해요.', 'm9'],
    [1, '랜섬웨어', ['14:22 파일 서버: 이름 바뀜 견적서.xlsx → 견적서.xlsx.locked', '14:22 1분 동안 1,900개가 같은 방식으로 바뀜', '14:23 README_복구방법.txt 생김'], '아주 빠르게 파일이 잠기고 있어요. 먼저 네트워크에서 떼어 내야 해요.', 'a8'],
    [1, '권한 상승', ['03:12 새 관리자 계정 support2 만들어짐', '03:12 만든 계정: www-data (웹 서버)', '03:13 support2 원격 로그인'], '웹 서버 계정은 관리자를 만들 일이 없어요.', 'm6'],
    [1, 'DNS 터널링', ['query a8f3k2…(48자).t.example', 'query 9dk2la…(48자).t.example', '한 PC에서 초당 40건, 모두 다른 이름'], '도메인 이름에 자료를 잘게 실어 보내는 모양이에요.', 'm9'],
    [0, '정기 백업', ['03:00 10.0.0.5(백업 서버) → 10.0.0.20  120GB', '어제 03:00 118GB, 그제 03:00 119GB', '작업 이름: nightly-backup'], '날마다 같은 시각, 같은 서버, 비슷한 양이에요.', 'e8'],
    [0, '비밀번호 헷갈림', ['08:58:10 login FAIL user=jung ip=10.0.3.41', '08:58:25 login FAIL user=jung ip=10.0.3.41', '08:58:52 login OK   user=jung ip=10.0.3.41 (늘 쓰던 PC)'], '늘 쓰던 자리에서 두 번 틀리고 들어왔어요.', 'e1'],
    [0, '검색 로봇', ['GET /robots.txt     200', 'GET /post/12        200', 'GET /post/13        200   (8초에 한 번)'], '규칙 파일을 먼저 읽고 천천히 글을 읽어요.', 'b5'],
    [0, '없는 아이콘', ['GET /                200', 'GET /style.css       200', 'GET /favicon.ico     404'], '브라우저가 아이콘을 자동으로 찾은 것뿐이에요.', 'b5'],
    [0, '상태 확인', ['GET /health 200 3ms  10.0.0.9', 'GET /health 200 2ms  10.0.0.9', '10초마다 되풀이, 이름: uptime-check'], '안쪽 감시 도구가 서버가 살아 있는지 물어봐요.', 'h4'],
    [0, '예정된 작업', ['14:00 sudo systemctl restart web  user=ops1', '작업 요청 번호 #2231, 승인됨, 14:00~14:30'], '승인된 시간에 담당자가 다시 켰어요.', 'g3'],
    [0, '출근 시간', ['09:00~09:05 로그인 OK 86건', 'ip=203.0.113.10 (회사 인터넷 주소)', '실패 3건, 모두 다시 성공'], '회사 사람들이 같은 인터넷을 써서 주소가 하나로 보여요.', 'b4'],
    [0, '평범한 검색', ['GET /search?q=select%20shop%20%EC%9D%98%EC%9E%90   200', '다음: GET /item?id=882   200'], 'select라는 낱말만 있을 뿐 쿼리를 바꾸는 모양이 아니에요.', 'e4'],
    [0, '새 버전 배포', ['17:30 deploy: 파일 214개 바뀜  user=deploy-bot', '17:31 web 다시 켜짐', '배포 기록 v2.14와 시각이 같음'], '파일이 많이 바뀌었지만 배포 기록과 맞아요.', 'x4'],
    [0, '출장 로그인', ['10:12 로그인 OK user=yoon 오사카', '추가 인증 통과, 회사에 등록된 노트북', '출장 등록: 이번 주 오사카'], '기기와 추가 인증, 출장 일정이 모두 맞아요.', 'x6'],
    [0, '백신 업데이트', ['12:00 PC 140대 → update.av.example:443', '한 대에 6MB쯤, 날마다 12:00'], '여러 PC가 같은 시각에 정해진 곳에서 작은 파일을 받아요.', 'h4'],
    [0, '인증서 갱신', ['02:00 certbot renew  user=root', '02:00 인증서 바뀜, web 설정 다시 읽음', '예약 작업: 날마다 02:00'], '정해 둔 예약 작업이에요.', 'm8']];
  const KINDS = SOC.filter((x) => x[0]).map((x) => x[1]);
  let sr = null;
  function soc() {
    const b = $('#vSoc');
    if (!sr) { b.innerHTML = back('관제 연습', '로그를 보고 공격인지 정상인지 가려요.') + `<div class="kp"><div><b>${P.soc.n}</b><span>본 알림</span></div><div><b>${P.soc.n ? Math.round(P.soc.ok / P.soc.n * 100) + '%' : '—'}</b><span>맞힘</span></div><div><b>${P.soc.best}/10</b><span>가장 잘한 판</span></div></div><button type="button" class="btn pri wide" data-soc="go">알림 10개 보기</button>`; return; }
    if (sr.i >= sr.q.length) {
      b.innerHTML = `<div class="res"><div class="big">${sr.ok}<small>/10</small></div><p>${sr.ok >= 9 ? '놓친 게 거의 없어요' : sr.ok >= 6 ? '잘 가려냈어요' : '공격의 모양을 다시 볼까요'}</p></div>${sr.log.filter((x) => !x.ok).map((x) => `<div class="rv"><b>${esc(x.s[1])}</b><p>${esc(x.s[3])}</p></div>`).join('')}<div class="btns2"><button type="button" class="btn" data-soc="end">끝내기</button><button type="button" class="btn pri" data-soc="go">한 판 더</button></div>`; return;
    }
    const s = sr.q[sr.i], a = sr.a, L = byId(s[4]);
    b.innerHTML = `<div class="dhead"><span>알림 ${sr.i + 1} / 10</span><span>맞힘 ${sr.ok}</span></div><div class="bar"><i style="width:${sr.i * 10}%"></i></div><pre class="logs">${s[2].map(esc).join('\n')}</pre>
${sr.st === 0 ? `<div class="two"><button type="button" class="btn big2" data-soc="n">정상이에요</button><button type="button" class="btn pri big2" data-soc="y">공격이에요</button></div>` : sr.st === 1 ? `<p class="ask">어떤 공격일까요?</p><div class="kinds">${sr.k.map((k) => `<button type="button" class="btn" data-kind="${esc(k)}">${esc(k)}</button>`).join('')}</div>` : `<div class="fb2 ${a.ok ? 'g' : 'b'}" role="status"><b>${a.ok ? '맞았어요' : s[0] ? '공격이었어요' : '정상이었어요'} · ${esc(s[1])}</b><p>${esc(s[3])}</p>${L ? `<a href="#lesson-${L.id}">‘${esc(L.t)}’ 읽기 ›</a>` : ''}</div><button type="button" class="btn pri wide" data-soc="next">${sr.i < 9 ? '다음 알림' : '결과 보기'}</button>`}`;
  }
  function socClick(e) {
    const k = e.target.closest('[data-kind]'); if (k) return socAns(k.dataset.kind === sr.q[sr.i][1]);
    const b = e.target.closest('[data-soc]'); if (!b) return; const v = b.dataset.soc;
    if (v === 'go') { const at = shuf(SOC.filter((x) => x[0])).slice(0, 6), no = shuf(SOC.filter((x) => !x[0])).slice(0, 4); sr = { i: 0, ok: 0, st: 0, q: shuf([...at, ...no]), log: [] }; }
    else if (v === 'end') sr = null;
    else if (v === 'n') return socAns(!sr.q[sr.i][0]);
    else if (v === 'y') { const s = sr.q[sr.i]; if (!s[0]) return socAns(false); sr.st = 1; sr.k = shuf([s[1], ...shuf(KINDS.filter((x) => x !== s[1])).slice(0, 3)]); }
    else if (v === 'next') { sr.i++; sr.st = 0; if (sr.i >= sr.q.length) { P.soc.best = Math.max(P.soc.best, sr.ok); sv('sl-soc', P.soc); if (sr.ok) award(sr.ok * 3, '관제 연습'); } }
    soc(); if (v !== 'y') scrollTo(0, 0);
  }
  function socAns(ok) { const s = sr.q[sr.i]; sr.a = { ok }; sr.st = 2; if (ok) { sr.ok++; P.soc.ok++; } P.soc.n++; sv('sl-soc', P.soc); sr.log.push({ s, ok }); soc(); const n = $('[data-soc="next"]'); if (n) n.scrollIntoView({ block: 'nearest' }); }

  /* ── 모의고사 ── */
  const QALL = () => [...LESSONS.map((l) => ({ k: 'q:' + l.id, lv: l.lv, lid: l.id, q: l.quiz.q, o: l.quiz.o, a: l.quiz.a, w: l.quiz.why })), ...TERMS.map((t) => ({ k: 't:' + t.key, lv: t.lv, lid: t.lid, term: t }))];
  const EF = Object.assign({ b: -1, n: 10, t: false }, ld('sl-examf', {})); let ex = null, exT = null;
  function mk(q) {
    if (!q.term) { const o = shuf(q.o.map((x, i) => [x, i === q.a])); return { ...q, o }; }
    const t = q.term, near = shuf(TERMS.filter((x) => x.t !== t.t && x.lv === t.lv)).slice(0, 3); return { ...q, q: t.d, sub: '무엇의 뜻일까요?', w: `${t.t}: ${t.d}`, o: shuf([[t.t, true], ...near.map((x) => [x.t, false])]) };
  }
  function exam() {
    const b = $('#vExam'); clearInterval(exT);
    if (!ex) {
      const all = QALL(), cnt = (i) => all.filter((q) => i < 0 || q.lv === i).length;
      b.innerHTML = back('모의고사') + `<div class="setcard"><div class="lbx">범위</div><div class="chips2">${[[-1, '전체'], ...BOOKS.map((x, i) => [i, `${i + 1}권 ${x.n}`])].map(([v, n]) => `<button type="button" class="chip" data-eb="${v}" aria-pressed="${EF.b === v}">${n}</button>`).join('')}</div>
<div class="lbx">문제 수</div><div class="chips2">${[10, 20, 40].map((n) => `<button type="button" class="chip" data-en="${n}" aria-pressed="${EF.n === n}">${Math.min(n, cnt(EF.b))}개</button>`).join('')}</div>
<label class="sw2"><input type="checkbox" id="exTime"${EF.t ? ' checked' : ''}> 문제마다 30초</label>
<button type="button" class="btn pri wide" data-ex="go">시작</button>${P.wrong.length ? `<button type="button" class="btn wide" data-ex="wrong">오답 ${P.wrong.length}개 다시 풀기</button>` : ''}</div>
${P.exam.length ? `<h2 class="h2s">지난 기록</h2><div class="exl">${P.exam.slice(0, 8).map((x) => `<div><span>${esc(x.d)}</span><span>${x.b < 0 ? '전체' : (x.b + 1) + '권'}</span><b>${x.ok}/${x.n}</b></div>`).join('')}</div>` : ''}`; return;
    }
    if (ex.i >= ex.q.length) {
      const miss = ex.q.filter((q) => !q.ok);
      b.innerHTML = `<div class="res"><div class="big">${Math.round(ex.ok / ex.q.length * 100)}<small>점</small></div><p>${ex.q.length}개 가운데 ${ex.ok}개</p></div>${miss.map((q) => `<div class="rv"><b>${esc(q.q)}</b><p>${esc(q.w)}</p><a href="#lesson-${q.lid}">‘${esc(byId(q.lid).t)}’ 읽기 ›</a></div>`).join('')}<div class="btns2"><button type="button" class="btn" data-ex="end">끝내기</button>${miss.length ? '<button type="button" class="btn pri" data-ex="miss">틀린 것만 다시</button>' : '<button type="button" class="btn pri" data-ex="go">한 번 더</button>'}</div>`; return;
    }
    const q = ex.q[ex.i];
    b.innerHTML = `<div class="dhead"><span>${ex.i + 1} / ${ex.q.length}</span><span id="exLeft">${q.lv + 1}권</span></div><div class="bar"><i style="width:${ex.i / ex.q.length * 100}%"></i></div><div class="exq">${q.sub ? `<small>${q.sub}</small>` : ''}<h1>${esc(q.q)}</h1></div>
<div class="fixes">${q.o.map(([t, r], k) => `<button type="button" class="fxo tx${q.p != null ? (r ? ' good' : k === q.p ? ' bad' : ' dim') : ''}" data-eo="${k}" ${q.p != null ? 'disabled' : ''}><i>${k + 1}</i>${esc(t)}</button>`).join('')}</div>
${q.p != null ? `<div class="fb2 ${q.ok ? 'g' : 'b'}" role="status"><b>${q.ok ? '맞았어요' : q.p < 0 ? '시간이 지났어요' : '아쉬워요'}</b><p>${esc(q.w)}</p></div><button type="button" class="btn pri wide" data-ex="next">${ex.i + 1 < ex.q.length ? '다음' : '결과 보기'}</button>` : ''}`;
    if (EF.t && q.p == null) { const end = q.end || (q.end = Date.now() + 30000), f = () => { const l = Math.ceil((end - Date.now()) / 1000), el = $('#exLeft'); if (!el || C.view() !== 'exam') return clearInterval(exT); el.textContent = Math.max(0, l) + '초'; if (l <= 0) { clearInterval(exT); exAns(-1); } }; f(); exT = setInterval(f, 250); }
  }
  function exAns(k) {
    const q = ex.q[ex.i]; if (!q || q.p != null) return; q.p = k; q.ok = k >= 0 && q.o[k][1];
    P.wrong = P.wrong.filter((x) => x !== q.k); if (q.ok) ex.ok++; else P.wrong.unshift(q.k); P.wrong = P.wrong.slice(0, 200); sv('sl-wrong', P.wrong); exam(); const n = $('[data-ex="next"]'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function startEx(list) { if (!list.length) return toast('풀 문제가 없어요'); ex = { i: 0, ok: 0, q: list.map(mk) }; exam(); scrollTo(0, 0); }
  function examClick(e) {
    const eb = e.target.closest('[data-eb]'), en = e.target.closest('[data-en]'), eo = e.target.closest('[data-eo]'), x = e.target.closest('[data-ex]');
    if (eb) { EF.b = +eb.dataset.eb; sv('sl-examf', EF); return exam(); } if (en) { EF.n = +en.dataset.en; sv('sl-examf', EF); return exam(); }
    if (e.target.id === 'exTime') { EF.t = e.target.checked; sv('sl-examf', EF); return; }
    if (eo) return exAns(+eo.dataset.eo); if (!x) return; const v = x.dataset.ex;
    if (v === 'go') startEx(shuf(QALL().filter((q) => EF.b < 0 || q.lv === EF.b)).slice(0, EF.n));
    else if (v === 'wrong') { const m = new Map(QALL().map((q) => [q.k, q])); startEx(P.wrong.map((k) => m.get(k)).filter(Boolean).slice(0, 40)); }
    else if (v === 'miss') { const m = new Map(QALL().map((q) => [q.k, q])); startEx(ex.q.filter((q) => !q.ok).map((q) => m.get(q.k))); }
    else if (v === 'end') { ex = null; exam(); }
    else if (v === 'next') { ex.i++; if (ex.i >= ex.q.length) { const d = new Date(); P.exam.unshift({ d: `${d.getMonth() + 1}월 ${d.getDate()}일`, b: EF.b, n: ex.q.length, ok: ex.ok }); P.exam = P.exam.slice(0, 30); sv('sl-exam', P.exam); if (ex.ok) award(ex.ok * 2, '모의고사'); } exam(); scrollTo(0, 0); }
  }

  /* ── 용어 사전 ── */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', cho = (s) => [...s].map((c) => { const n = c.charCodeAt(0) - 44032; return n >= 0 && n < 11172 ? CHO[Math.floor(n / 588)] : c; }).join('');
  let gq = '';
  function glossary() {
    $('#vGloss').innerHTML = back('용어 사전') + `<div class="tools"><input id="gq" type="search" placeholder="용어 · 뜻 · 초성" aria-label="용어 찾기" autocomplete="off" value="${esc(gq)}"></div><div id="gl"></div>`; gl();
  }
  function gl() {
    const q = gq.trim().toLowerCase(), isC = /^[ㄱ-ㅎ]+$/.test(q), seen = new Set();
    const a = TERMS.filter((t) => !seen.has(t.t + t.d) && seen.add(t.t + t.d)).filter((t) => !q || (isC ? cho(t.t).includes(q) : (t.t + ' ' + t.d).toLowerCase().includes(q))).sort((x, y) => x.t.localeCompare(y.t, 'ko'));
    $('#gl').innerHTML = a.length ? `<div class="glist">${a.map((t) => `<a class="gi" href="#lesson-${t.lid}"><b>${esc(t.t)}</b><p>${esc(t.d)}</p><small>${t.lv + 1}권 · ${esc(t.lt)}</small></a>`).join('')}</div>` : '<div class="empty">찾는 용어가 없어요.</div>';
  }

  /* ── 도구함 ── */
  const TB = [['enc', '인코딩'], ['hash', '해시'], ['cipher', '고전 암호'], ['jwt', 'JWT'], ['pw', '비밀번호 세기'], ['net', '서브넷'], ['mod', '파일 권한'], ['time', '시각']];
  let tb = 'enc'; const te = new TextEncoder(), hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  const row = (l, v) => `<div class="orow"><span>${l}</span><code>${esc(v)}</code><button type="button" class="cpb" data-cp aria-label="${l} 복사">복사</button></div>`;
  const b64 = (b) => btoa(String.fromCharCode(...b)), unb = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '')), (c) => c.charCodeAt(0));
  const dec = (f) => { try { return f(); } catch (e) { return null; } };
  const TF = {
    enc: { h: '<textarea id="ti" rows="3" placeholder="글이나 인코딩된 값" aria-label="넣을 값"></textarea><div id="to"></div>', f(v) {
      if (!v) return ''; const b = te.encode(v), td = new TextDecoder('utf-8', { fatal: true });
      const D = [['Base64 풀기', dec(() => /^[\w+/=-]+$/.test(v.trim()) && v.trim().length % 4 !== 1 ? td.decode(unb(v.trim())) : null)], ['16진수 풀기', dec(() => { const h = v.replace(/0x|\s/g, ''); return /^([\da-f]{2})+$/i.test(h) ? td.decode(Uint8Array.from(h.match(/../g), (x) => parseInt(x, 16))) : null; })], ['URL 풀기', dec(() => /%[\da-f]{2}/i.test(v) ? decodeURIComponent(v) : null)], ['2진수 풀기', dec(() => { const s = v.replace(/\s/g, ''); return /^([01]{8})+$/.test(s) ? td.decode(Uint8Array.from(s.match(/.{8}/g), (x) => parseInt(x, 2))) : null; })]].filter((x) => x[1]);
      return D.map((x) => row(x[0], x[1])).join('') + row('Base64', b64(b)) + row('16진수', hex(b)) + row('URL', encodeURIComponent(v)) + row('2진수', [...b].map((x) => x.toString(2).padStart(8, '0')).join(' ')); } },
    hash: { h: '<textarea id="ti" rows="2" placeholder="글" aria-label="해시할 글"></textarea><div id="to"></div><p class="fine2">한 글자만 바꿔 보세요. 결과가 통째로 달라져요.</p>', async f(v) { let o = ''; for (const a of ['SHA-256', 'SHA-1', 'SHA-512']) o += row(a, hex(new Uint8Array(await crypto.subtle.digest(a, te.encode(v))))); return o; } },
    cipher: { h: '<textarea id="ti" rows="2" placeholder="영문 글" aria-label="바꿀 글"></textarea><input id="tk" placeholder="XOR 키 (없어도 됨)" aria-label="XOR 키" autocomplete="off"><div id="to"></div>', f(v) {
      if (!v) return ''; const s = (n) => v.replace(/[a-z]/gi, (c) => { const b = c < 'a' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + n) % 26 + b); }), k = $('#tk').value; let o = '';
      if (k) { const kb = te.encode(k); o += row('XOR (16진수)', hex(te.encode(v).map((x, i) => x ^ kb[i % kb.length]))); const h = v.replace(/\s/g, ''); if (/^([\da-f]{2})+$/i.test(h)) o += row('XOR 풀기', new TextDecoder().decode(Uint8Array.from(h.match(/../g), (x, i) => parseInt(x, 16) ^ kb[i % kb.length]))); }
      for (let i = 1; i < 26; i++) o += row(`${i}칸`, s(i)); return o; } },
    jwt: { h: '<textarea id="ti" rows="4" placeholder="eyJ…" aria-label="JWT"></textarea><div id="to"></div><p class="fine2">내용만 풀어 봐요. 서명이 맞는지는 서버의 열쇠가 있어야 알 수 있어요.</p>', f(v) {
      if (!v) return ''; const p = v.trim().split('.'), g = (x) => dec(() => JSON.parse(new TextDecoder().decode(unb(x)))), h = g(p[0] || ''), b = g(p[1] || ''); if (!h || !b) return '<p class="fine2">JWT 모양이 아니에요.</p>';
      const w = []; if (String(h.alg).toLowerCase() === 'none') w.push('서명이 없어요. 서버는 이런 토큰을 거절해야 해요.'); if (!b.exp) w.push('끝나는 시각(exp)이 없어요.'); else w.push(`끝나는 시각: ${new Date(b.exp * 1000).toLocaleString('ko-KR')}${b.exp * 1000 < Date.now() ? ' (지남)' : ''}`);
      return `<div class="orow col"><span>머리</span><pre>${esc(JSON.stringify(h, null, 2))}</pre></div><div class="orow col"><span>내용</span><pre>${esc(JSON.stringify(b, null, 2))}</pre></div>${w.map((x) => `<p class="fine2">· ${esc(x)}</p>`).join('')}`; } },
    pw: { h: '<input id="ti" placeholder="예: 비슷하게 지은 비밀번호" aria-label="비밀번호" autocomplete="off" autocapitalize="off" spellcheck="false"><div id="to"></div><p class="fine2">진짜 쓰는 비밀번호는 넣지 마세요. 넣은 글은 저장하거나 보내지 않아요.</p>', f(v) {
      if (!v) return ''; let c = 0; if (/[a-z]/.test(v)) c += 26; if (/[A-Z]/.test(v)) c += 26; if (/\d/.test(v)) c += 10; if (/[^\w가-힣]|_/.test(v)) c += 33; if (/[가-힣]/.test(v)) c += 2350;
      let bits = v.length * Math.log2(c || 1); const W = [];
      if (/^(.)\1+$/.test(v)) { bits = 6; W.push('같은 글자만 이어져요'); } if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/i.test(v)) { bits -= 14; W.push('차례대로 이어진 글자가 있어요'); }
      if (/(password|passwd|admin|love|qwerty|welcome|iloveyou|비밀번호|사랑)/i.test(v)) { bits -= 24; W.push('흔한 낱말이 있어요'); } if (/(19|20)\d\d/.test(v)) { bits -= 8; W.push('연도처럼 보이는 숫자가 있어요'); } if (v.length < 12) W.push('12글자보다 짧아요');
      bits = Math.max(1, bits); const s = Math.pow(2, bits - 1) / 1e10, u = [['초', 60], ['분', 60], ['시간', 24], ['일', 365], ['년', 1000], ['천 년', 1000]]; let t = s, i = 0; while (i < u.length - 1 && t >= u[i][1]) { t /= u[i][1]; i++; }
      const tx = s < 1 ? '1초도 안 걸려요' : i === 5 && t > 1000 ? '백만 년 넘게' : `약 ${Math.round(t).toLocaleString('ko-KR')}${u[i][0]}`, lv = bits < 40 ? 0 : bits < 60 ? 1 : bits < 80 ? 2 : 3;
      return `<div class="meter l${lv}"><i style="width:${Math.min(100, bits)}%"></i></div><p class="pwt"><b>${['약해요', '아쉬워요', '괜찮아요', '튼튼해요'][lv]}</b> 초당 100억 번 맞혀 볼 때 ${tx}</p>${W.map((x) => `<p class="fine2">· ${x}</p>`).join('')}<p class="fine2">어림한 값이에요. 사이트마다 다르게, 길게 만드는 게 가장 좋아요.</p>`; } },
    net: { h: '<input id="ti" inputmode="text" placeholder="192.168.0.10/24" aria-label="주소와 길이" autocomplete="off"><div id="to"></div>', f(v) {
      if (!v) return ''; const m = v.trim().match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/); if (!m || m.slice(1, 5).some((x) => +x > 255) || +m[5] > 32) return '<p class="fine2">192.168.0.10/24처럼 넣으세요.</p>';
      const ip = m.slice(1, 5).reduce((a, x) => a * 256 + +x, 0), n = +m[5], sz = 2 ** (32 - n), net = Math.floor(ip / sz) * sz, bc = net + sz - 1, s = (x) => [24, 16, 8, 0].map((k) => Math.floor(x / 2 ** k) % 256).join('.'), mask = 2 ** 32 - sz;
      const pv = ip >= 167772160 && ip < 184549376 || ip >= 2886729728 && ip < 2887778304 || ip >= 3232235520 && ip < 3232301056;
      return row('네트워크', s(net) + '/' + n) + row('마스크', s(mask)) + row('쓸 수 있는 주소', n >= 31 ? `${s(net)} ~ ${s(bc)}` : `${s(net + 1)} ~ ${s(bc - 1)}`) + row('브로드캐스트', n >= 31 ? '없음' : s(bc)) + row('기기 수', (n >= 31 ? sz : sz - 2).toLocaleString('ko-KR')) + row('종류', pv ? '사설 주소' : '공인 주소 또는 특수 주소'); } },
    mod: { h: '<div class="modg" id="modg"></div><div id="to"></div>', init() { $('#modg').innerHTML = `<span></span><b>읽기</b><b>쓰기</b><b>실행</b>` + ['주인', '그룹', '나머지'].map((n, r) => `<span>${n}</span>` + [4, 2, 1].map((b) => `<label><input type="checkbox" data-mb="${r}:${b}" aria-label="${n} ${b === 4 ? '읽기' : b === 2 ? '쓰기' : '실행'}"${[6, 4, 4][r] & b ? ' checked' : ''}></label>`).join('')).join(''); }, f() {
      const v = [0, 0, 0]; $$('#modg [data-mb]').forEach((c) => { const [r, b] = c.dataset.mb.split(':'); if (c.checked) v[r] += +b; }); const s = v.map((x) => (x & 4 ? 'r' : '-') + (x & 2 ? 'w' : '-') + (x & 1 ? 'x' : '-')).join('');
      return row('명령', 'chmod ' + v.join('') + ' 파일') + row('모양', '-' + s) + (v[2] & 2 ? '<p class="fine2">· 누구나 고칠 수 있어요. 거의 쓸 일이 없는 설정이에요.</p>' : ''); } },
    time: { h: '<input id="ti" placeholder="1735484400 또는 2026-12-29 21:00" aria-label="시각" autocomplete="off"><div id="to"></div>', f(v) {
      let d = new Date(); if (v) { const n = v.trim(); d = /^\d{9,10}$/.test(n) ? new Date(n * 1000) : /^\d{13}$/.test(n) ? new Date(+n) : new Date(n.replace(' ', 'T')); } if (isNaN(d)) return '<p class="fine2">시각으로 읽을 수 없어요.</p>';
      return row('유닉스 초', Math.floor(d / 1000)) + row('내 시각', d.toLocaleString('ko-KR')) + row('UTC', d.toISOString()); } }
  };
  function tools() {
    $('#vTools').innerHTML = back('도구함') + `<div class="scroll" role="group" aria-label="도구">${TB.map(([v, n]) => `<button type="button" class="chip" data-tb="${v}" aria-pressed="${tb === v}">${n}</button>`).join('')}</div><div class="setcard toolb">${TF[tb].h}</div>`;
    if (TF[tb].init) TF[tb].init(); toolRun(); const on = $('#vTools .chip[aria-pressed="true"]'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  let trn = 0; async function toolRun() { const i = $('#ti'), n = ++trn, r = await TF[tb].f(i ? i.value : ''); if (n === trn && $('#to')) $('#to').innerHTML = r; }

  /* ── 읽으며 칠하기 · 내 노트 ── */
  const sents = (t) => { const o = []; (String(t).match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [t]).forEach((x) => { const l = o.length - 1; if (l >= 0 && (!/\s$/.test(o[l]) || o[l].trim().length < 5)) o[l] += x; else o.push(x); }); return o; };
  const sent = (id, t) => sents(t).map((x) => { const k = x.trim(), h = (P.hl[id] || []).find((y) => y.t === k); return `<span class="st${h ? ' hl' + h.c : ''}">${esc(k)}</span>${/\s$/.test(x) ? ' ' : ''}`; }).join('');
  let pk = null;
  function closePk() { if (pk) pk.el.classList.remove('sel'); pk = null; const b = $('#pick'); if (b) b.remove(); }
  function openPk(el, id) {
    const same = pk && pk.el === el; closePk(); if (same) return; const t = el.textContent, h = (P.hl[id] || []).find((x) => x.t === t); pk = { el, id, t }; el.classList.add('sel');
    const b = document.createElement('div'); b.id = 'pick'; b.setAttribute('role', 'toolbar'); b.setAttribute('aria-label', '고른 문장'); b.innerHTML = [1, 2, 3].map((c) => `<button type="button" class="sw3 s${c}" data-pc="${c}" aria-pressed="${!!h && h.c === c}" aria-label="${['노랑', '초록', '분홍'][c - 1]} 형광펜"></button>`).join('') + '<button type="button" data-pm>메모</button><button type="button" data-pcopy>복사</button>';
    document.body.appendChild(b); const r = el.getClientRects()[0], e = el.getBoundingClientRect(), y = r.top - b.offsetHeight - 8; b.style.top = (y < 70 ? Math.min(innerHeight - 70, e.bottom + 8) : y) + 'px'; b.style.left = Math.max(8, Math.min(innerWidth - b.offsetWidth - 8, r.left)) + 'px';
  }
  function setHL(id, t, c) { let a = (P.hl[id] || []).filter((x) => x.t !== t); if (c) a.push({ t, c, at: Date.now() }); if (a.length) P.hl[id] = a; else delete P.hl[id]; sv('sl-hl', P.hl); }
  function memoBox(id) {
    const l = byId(id); closePk(); const d = document.createElement('div'); d.id = 'memo'; d.innerHTML = `<div class="mbox" role="dialog" aria-modal="true" aria-label="메모"><div class="mh"><b>${esc(l.t)}</b><button type="button" data-mx aria-label="닫기">×</button></div><textarea rows="6" placeholder="메모" aria-label="메모">${esc(P.memo[id] || '')}</textarea></div>`;
    document.body.appendChild(d); history.pushState({ m: 'memo' }, '', location.href); const ta = d.querySelector('textarea'); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    ta.addEventListener('input', () => { if (ta.value.trim()) P.memo[id] = ta.value; else delete P.memo[id]; sv('sl-memo', P.memo); });
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-mx]')) history.back(); });
  }
  function closeMemo() { const m = $('#memo'); if (m) { m.remove(); if (C.view() === 'notes') notes(); } }
  function notes() {
    const ids = LESSONS.map((l) => l.id).filter((id) => P.hl[id] || P.memo[id]);
    $('#vNotes').innerHTML = back('내 노트') + (ids.length ? `<div class="btns2 l"><button type="button" class="btn sm" data-ncopy>모두 복사</button></div>${ids.map((id) => { const l = byId(id); return `<section class="nt"><a href="#lesson-${id}"><small>${l.lv + 1}권</small><b>${esc(l.t)}</b></a>${(P.hl[id] || []).map((h) => `<p><span class="hl${h.c}">${esc(h.t)}</span><button type="button" data-ndel="${id}" data-t="${esc(h.t)}" aria-label="형광펜 지우기">×</button></p>`).join('')}<button type="button" class="nm" data-nm="${id}">${P.memo[id] ? esc(P.memo[id]).replace(/\n/g, '<br>') : '+ 메모'}</button></section>`; }).join('')}` : '<div class="empty">책을 읽다가 문장을 누르면 형광펜과 메모를 남길 수 있어요.</div>');
  }
  const copy = (t) => navigator.clipboard.writeText(t).then(() => toast('복사했어요'), () => toast('복사하지 못했어요'));
  function notesClick(e) {
    const d = e.target.closest('[data-ndel]'); if (d) { setHL(d.dataset.ndel, d.dataset.t, 0); return notes(); }
    const m = e.target.closest('[data-nm]'); if (m) return memoBox(m.dataset.nm);
    if (e.target.closest('[data-ncopy]')) copy(LESSONS.filter((l) => P.hl[l.id] || P.memo[l.id]).map((l) => `[${l.t}]\n` + (P.hl[l.id] || []).map((h) => '- ' + h.t).join('\n') + (P.memo[l.id] ? '\n메모: ' + P.memo[l.id] : '')).join('\n\n'));
  }

  /* ── 학습 달력 ── */
  function cal() {
    const W = 18, now = new Date(), st = C.addDays(now, -(W * 7 - 1) + (6 - now.getDay())); let c = '';
    for (let i = 0; i < W * 7; i++) { const d = C.addDays(st, i), n = R2.days[C.dkey(d)] || 0; c += `<i class="${d > now ? 'f' : 'c' + (n ? n < 5 ? 1 : n < 15 ? 2 : 3 : 0)}" title="${C.dkey(d)} ${n}쪽"></i>`; }
    const tot = Object.values(R2.days).reduce((a, b) => a + b, 0); return `<div class="calw"><h2>학습 달력</h2><div class="cal18" aria-label="지난 ${W}주">${c}</div><small>모두 ${tot.toLocaleString('ko-KR')}쪽, ${Object.keys(R2.days).length}일</small></div>`;
  }

  /* ── 기록 백업 ── */
  const RK = /^(shieldlab-|sl-|nx_)/;
  function backupHTML() { return `<div class="setcard"><h2>기록 옮기기</h2><p>읽은 장, 점수, 노트를 파일로 받아 다른 기기에서 열 수 있어요.</p><div class="setbtns"><button class="btn" type="button" data-bk="out">파일로 받기</button><label class="btn">파일 열기<input type="file" id="bkIn" accept=".json,application/json" hidden></label></div><div class="setnote" id="bkNote" role="status"></div></div>`; }
  function backupOut() {
    const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (RK.test(k)) o[k] = localStorage.getItem(k); }
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify({ app: 'shield-lab', v: 1, at: new Date().toISOString(), data: o })], { type: 'application/json' })); a.href = u; a.download = `SHIELD-LAB-${C.dkey()}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); toast('파일로 받았어요');
  }
  let pend = null;
  async function backupIn(f) {
    const n = $('#bkNote'); try { const j = JSON.parse(await f.text()); if (j.app !== 'shield-lab' || !j.data) throw 0; const ks = Object.keys(j.data).filter((k) => RK.test(k) && typeof j.data[k] === 'string'); ks.forEach((k) => JSON.parse(j.data[k])); pend = ks.map((k) => [k, j.data[k]]);
      const dn = JSON.parse(j.data['shieldlab-done'] || '[]').length, xp = JSON.parse(j.data['sl-xp'] || '0'); n.innerHTML = `읽은 장 ${dn}개, ${Number(xp).toLocaleString('ko-KR')} XP가 든 파일이에요. 지금 기록과 바꿀까요? <button type="button" class="btn sm" data-bk="yes">바꾸기</button> <button type="button" class="btn sm" data-bk="no">그만두기</button>`;
    } catch (e) { pend = null; n.textContent = 'SHIELD LAB 기록 파일이 아니에요.'; }
  }
  function setClick(e) {
    const b = e.target.closest('[data-bk]'); if (!b) return; const v = b.dataset.bk;
    if (v === 'out') backupOut(); else if (v === 'no') { pend = null; $('#bkNote').textContent = ''; }
    else if (v === 'yes' && pend) { const old = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (RK.test(k)) old.push(k); } old.forEach((k) => localStorage.removeItem(k)); pend.forEach(([k, x]) => localStorage.setItem(k, x)); location.reload(); }
  }

  /* ── 이어 주기 ── */
  const V = { lab, defend, soc, exam, glossary, tools, notes };
  $('#vDefend').addEventListener('click', fixClick); $('#vSoc').addEventListener('click', socClick); $('#vExam').addEventListener('click', examClick); $('#vNotes').addEventListener('click', notesClick);
  $('#vGloss').addEventListener('input', (e) => { if (e.target.id === 'gq') { gq = e.target.value; gl(); } });
  $('#vTools').addEventListener('click', (e) => { const t = e.target.closest('[data-tb]'); if (t) { tb = t.dataset.tb; return tools(); } const c = e.target.closest('[data-cp]'); if (c) copy(c.parentNode.querySelector('code').textContent); });
  $('#vTools').addEventListener('input', toolRun);
  $('#setRoot').addEventListener('click', setClick); $('#setRoot').addEventListener('change', (e) => { if (e.target.id === 'bkIn' && e.target.files[0]) { backupIn(e.target.files[0]); e.target.value = ''; } });
  document.addEventListener('click', (e) => {
    if (e.target.closest('#pick')) {
      const c = e.target.closest('[data-pc]'); if (c) { const h = (P.hl[pk.id] || []).find((x) => x.t === pk.t), n = +c.dataset.pc, k = h && h.c === n ? 0 : n; setHL(pk.id, pk.t, k); pk.el.className = 'st' + (k ? ' hl' + k : ''); closePk(); return; }
      if (e.target.closest('[data-pcopy]')) { copy(pk.t); closePk(); return; } if (e.target.closest('[data-pm]')) memoBox(pk.id); return;
    }
    const s = e.target.closest('#reader .st'); if (s && C.cur()) { const g = getSelection(); if (!(g && !g.isCollapsed && String(g).trim())) openPk(s, C.cur().id); return; } if (pk) closePk();
  });
  document.addEventListener('scroll', () => { if (pk) closePk(); }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (pk) closePk(); if ($('#memo')) history.back(); }
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey) return; const v = C.view();
    if (v === 'exam' && ex && /^[1-4]$/.test(e.key)) exAns(+e.key - 1);
  });
  addEventListener('popstate', () => { const m = history.state && history.state.m; if (m !== 'memo') closeMemo(); if (m !== 'fix' && fxc) { fxc = null; if (C.view() === 'defend') defend(); } });
  return { views: Object.keys(V), render: (v) => { closePk(); if (v === 'defend' && !(history.state && history.state.m === 'fix')) fxc = null; V[v](); }, sent, cal, backupHTML, titles: { lab: '실습', defend: '코드 고치기', soc: '관제 연습', exam: '모의고사', glossary: '용어 사전', tools: '도구함', notes: '내 노트' }, count: () => ({ fix: P.fix.size, fixN: FIX.length, soc: P.soc.n, exam: P.exam.length }), close: closePk };
};
