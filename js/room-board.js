// Dates are Korean school days. Keep the original weekly document for its own week.
window.createRoomBoard = ({db, root, names, escapeHtml: esc, settings}) => {
    const periods = ['1교시','2교시','3교시','점심','4교시','5교시','6교시','7교시'];
    const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul'}).format(new Date());
    const shift = (day, n) => new Date(Date.parse(day) + n * 86400000).toISOString().slice(0,10);
    const weekday = day => (new Date(day).getUTCDay() + 6) % 7;
    const monday = day => shift(day, -weekday(day));
    const label = day => new Date(day).toLocaleDateString('ko-KR', {
        year:'numeric', month:'long', day:'numeric', weekday:'short', timeZone:'Asia/Seoul'
    });
    const get = k => { try { return localStorage.getItem('room-board-'+k) || ''; } catch {return '';} };
    const put = (k, value) => { try {localStorage.setItem('room-board-'+k, value);} catch {} };
    const doc = id => db.collection(settings).doc(id);
    const original = 'special-room-reservations';
    const owned = new Set(get('bookings').split(',').filter(Boolean));
    let day = today(), selected = 5, stop, stopLegacy, active, data, notice = '', cached = false;
    const mine = entry => entry && owned.has(entry.id);
    const key = (i,j) => [i,weekday(day),j].join('-');
    const entryAt = (i,j) => {
        const item = data?.[key(i,j)];
        return item?.text?.trim() ? item : null;
    };
    const regular = e => e?.regular || /^\[?정규\s*수업/.test(e?.text || '');
    const dialog = document.createElement('dialog');
    dialog.className = 'rb rb-dialog';
    document.body.append(dialog);
    const button = (action,text,style='') => '<button type="button" class="'+style+'" data-act="'+action+'">'+text+'</button>';
    const hint = text => '<p class="rb-muted">'+text+'</p>';
    const title = text => '<h2>'+text+'</h2>';
    const show = html => {
        dialog.innerHTML = html;
        if (!dialog.open) dialog.showModal();
    };
    const controls = '<div class="rb-row rb-actions">'+button('close','닫기','rb-line');
    const ready = () => data && !cached && active;
    function draw() {
        for(const id of get('bookings').split(',')) if(id) owned.add(id);
        const left = root.querySelector('.rb-scroll')?.scrollLeft || 0;
        const rooms = names();
        const free = j => rooms.filter((r,i) => !entryAt(i,j));
        const head = periods.map((p,j) => '<th scope="col">'+button('p:'+j,p+'<small>'+
            (ready()?free(j).length+'곳 가능':'—')+'</small>',j===selected?'rb-active':'')+'</th>').join('');
        const rows = rooms.map((r,i) => {
            const cells = periods.map((p,j) => {
                const e = entryAt(i,j);
                const status = regular(e)?'fixed':mine(e)?'own':e?'taken':'free';
                const detail = e?.by ? esc(e.by)+'<small>'+esc(e.purpose)+'</small>' : esc(e?.text || '');
                const content = e ? (e.regular?'정규 수업<small>'+esc(e.purpose)+'</small>':mine(e)?'내 예약<small>'+esc(e.purpose)+'</small>':detail)
                    : ready()?'<span>＋</span>'+(j===selected?' 예약':''):'—';
                return '<td><button type="button" class="rb-slot '+status+(j===selected?' pick':'')+'" data-act="slot:'+i+':'+j+
                    '" aria-label="'+esc(r+' '+p+' '+(e?.text || '예약 가능'))+'" '+(!ready()?'disabled':'')+'>'+content+'</button></td>';
            }).join('');
            return '<tr><th scope="row"><div class="rb-row"><span class="rb-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M6 21V4h12v17M10 12h1"/></svg></span>'+esc(r)+'</div></th>'+cells+'</tr>';
        }).join('');
        root.innerHTML = '<section class="rb"><div class="rb-row rb-between rb-top"><div>'+title('특별실 예약')+
            hint('교시를 선택하면 예약 가능한 특별실을 바로 찾을 수 있어요.')+'</div><div class="rb-row">'+
            button('settings','실 이름','rb-text')+button('mine','내 예약','rb-line')+'</div></div>'+
            '<div class="rb-panel"><div class="rb-row rb-between rb-tools"><div class="rb-row">'+
            button('prev','〈','rb-line')+'<label class="rb-date">'+label(day)+' ▾<input type="date" aria-label="날짜 선택" value="'+day+'"></label>'+
            button('next','〉','rb-line')+button('today','오늘','rb-line')+button('tomorrow','내일','rb-line')+
            '</div><div class="rb-row rb-legend"><span>예약 가능</span><span>예약 완료</span><span>내 예약</span><span>정규 수업</span></div></div>'+
            '<div class="rb-scroll"><table aria-label="특별실 일간 예약표"><thead><tr><th>특별실 · '+rooms.length+'곳</th>'+head+
            '</tr></thead><tbody>'+rows+'</tbody></table></div><div class="rb-foot" role="status">'+
            (ready()?'<b>'+periods[selected]+' · '+free(selected).length+'곳 가능</b>　'+free(selected).map(esc).join(' · '):'')+
            (notice?'　'+esc(notice):'')+(!ready()?button('retry','다시 연결','rb-line'):'')+'</div></div></section>';
        root.querySelector('.rb-scroll').scrollLeft = left;
        const picker = root.querySelector('input');
        root.querySelectorAll('[data-act="mine"],[data-act="settings"]').forEach(b=>b.disabled=!ready());
        picker.onchange = () => {if (/^\d{4}-\d\d-\d\d$/.test(picker.value)) open(picker.value);};
        picker.onclick = () => {try {picker.showPicker?.();} catch {}};
        root.querySelector('.rb').onclick = click;
        root.querySelector('[data-act="prev"]').ariaLabel = '이전 날짜';
        root.querySelector('[data-act="next"]').ariaLabel = '다음 날짜';
    }
    function close() {
        stop?.(); stopLegacy?.();
        stop = stopLegacy = active = data = null;
        dialog.close();
    }
    function open(date=day) {
        close();
        day = date;
        const week = monday(day);
        notice = db ? '예약을 확인하고 있습니다.' : '공유 예약 서버에 연결되지 않았습니다.';
        draw();
        if (!db) return;
        const fail = () => {close(); notice='예약을 불러오지 못했습니다.'; draw();};
        const apply = snap => {
            cached = snap.metadata.fromCache;
            data = snap.data()?.reservations || {};
            notice = cached ? '오프라인 · 저장된 정보만 표시합니다.' : '';
            draw();
        };
        stopLegacy = doc(original).onSnapshot({includeMetadataChanges:true}, snap => {
            const useOld = snap.data()?.weekKey === week;
            const id = useOld ? original : original+'-'+week;
            if (active !== id) {
                stop?.(); active = id;
                if (!useOld) stop = doc(id).onSnapshot({includeMetadataChanges:true},apply,fail);
            }
            if (useOld) apply(snap);
        },fail);
    }
    function list() {
        const items = Object.entries(data || {}).filter(([k,e])=>/^[0-5]-[0-6]-[0-7]$/.test(k) && mine(e)).sort(([a],[b])=>a.slice(2).localeCompare(b.slice(2)));
        show(title('내 예약')+hint('이 브라우저에서 등록한 선택 주의 예약 · '+monday(day)+' 기준')+
            (items.map(([k,e])=>{
                const [i,d,j] = k.split('-').map(Number);
                return button('view:'+k,esc(shift(monday(day),d)+' · '+names()[i]+' · '+periods[j]+' · '+e.purpose),'rb-entry');
            }).join('')||hint('이 주에 등록한 예약이 없습니다.'))+controls+'</div>');
    }
    let pending;
    function slot(i,j) {
        const e=entryAt(i,j);
        pending={id:active, date:day, cell:key(i,j), old:e};
        const heading=title(esc(names()[i])+' · '+periods[j])+hint(label(day));
        if (e) {
            show(heading+'<p class="rb-detail">'+esc(e.text)+'</p>'+controls+
                (mine(e)||!e.id?button('remove','예약 취소','rb-danger'):'')+'</div>');
            return;
        }
        if (day < today()) {show(heading+hint('지난 날짜에는 예약할 수 없습니다.')+controls+'</div>');return;}
        show(heading+'<form><label>예약자<input name="teacher" required maxlength="18" placeholder="교사 이름" value="'+esc(get('teacher'))+'"></label>'+
            '<label>사용 학급 또는 목적<input name="purpose" required maxlength="45" placeholder="예) 3학년 1반, 동아리"></label>'+
            '<label class="rb-check"><input type="checkbox" name="regular">정규 수업으로 표시</label>'+
            hint('예약 내용은 교무실에 표시됩니다. 학생 개인정보는 입력하지 마세요.')+
            controls+'<button class="rb-primary">예약하기</button></div></form>');
        dialog.querySelector('form').onsubmit = event => {
            event.preventDefault();
            const f=new FormData(event.target), by=f.get('teacher').trim(), purpose=f.get('purpose').trim();
            if (!by || !purpose) return alert('예약자와 사용 목적을 입력해 주세요.');
            save({id:crypto.randomUUID(),by,purpose,text:by+' · '+purpose,regular:f.has('regular')});
        };
    }
    async function save(value) {
        const {id,cell,date,old}=pending;
        if (!ready() || id!==active || date!==day) return alert('예약표를 다시 확인해 주세요.');
        const week=monday(date);
        dialog.querySelectorAll('button').forEach(b=>b.disabled=true);
        dialog.oncancel = e=>e.preventDefault();
        try {
            await db.runTransaction(async tx=>{
                const legacy = await tx.get(doc(original));
                const isOld = legacy.data()?.weekKey===week;
                if (isOld !== (id===original)) throw Error('conflict');
                const snap = isOld ? legacy : await tx.get(doc(id));
                const slots = {...snap.data()?.reservations};
                const now = slots[cell];
                if (value ? now?.text?.trim() : !now || now.id!==old.id || now.text!==old.text ||
                    (now.id && !mine(now))) throw Error('conflict');
                if (value) slots[cell]=value;
                else delete slots[cell];
                tx.set(doc(id),{...snap.data(),weekKey:week,reservations:slots,updatedAt:window.firebase.firestore.FieldValue.serverTimestamp()});
            });
            if (value) {
                owned.add(value.id);
                put('teacher',value.by);
            } else owned.delete(old.id);
            put('bookings',Array.from(owned).join(','));
            if (active===id) {dialog.close();notice=value?'예약이 저장되었습니다.':'예약이 취소되었습니다.';draw();}
        } catch (err) {
            if (active===id) show(title('저장하지 못했습니다')+hint(err.message==='conflict'?'다른 변경이 먼저 저장됐습니다. 최신 예약표를 확인하세요.':'연결 상태와 저장 권한을 확인하세요.')+controls+'</div>');
        } finally {dialog.oncancel=null;}
    }
    function click(event) {
        const action=event.target.closest('[data-act]')?.dataset.act;
        if (!action) return;
        const [type,i,j,k]=action.split(/[:-]/);
        if(type==='close') dialog.close();
        if(type==='prev'||type==='next') open(shift(day,type==='next'?1:-1));
        if(type==='today'||type==='tomorrow') open(shift(today(),type==='today'?0:1));
        if(type==='retry') open();
        if(type==='p'){selected=Number(i);draw();}
        if(type==='slot' && ready()) slot(+i,+j);
        if(type==='mine' && ready()) list();
        if(type==='view'){day=shift(monday(day),+j);selected=+k;draw();slot(+i,+k);}
        if(type==='remove' && confirm('이 예약을 취소할까요?')) save(null);
        if(type==='settings' && ready()) editNames();
    }
    function editNames() {
        const before=names();
        show(title('특별실 이름')+hint('모든 교사의 예약표에 적용됩니다. 실 순서는 유지해 주세요.')+
            '<form>'+before.map((r,i)=>'<input aria-label="특별실 '+(i+1)+'" required maxlength="30" value="'+esc(r)+'">').join('')+
            controls+'<button class="rb-primary">저장</button></div></form>');
        dialog.querySelector('form').onsubmit=async e=>{
            e.preventDefault();
            const values=Array.from(dialog.querySelectorAll('input'),input=>input.value.trim());
            if(values.includes('')||new Set(values).size!==values.length) return alert('빈 이름이나 중복 이름을 확인하세요.');
            try {
                const ref=doc('special-room-names');
                await db.runTransaction(async tx=>{
                    const current=(await tx.get(ref)).data()?.names;
                    if(current && current.some((v,i)=>v!==before[i])) throw Error('conflict');
                    tx.set(ref,{names:values,updatedAt:window.firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
                });
                dialog.close();
            } catch {alert('저장하지 못했습니다. 이름과 연결을 다시 확인하세요.');}
        };
    }
    dialog.onclick=click;
    return {open,close,draw};
};
