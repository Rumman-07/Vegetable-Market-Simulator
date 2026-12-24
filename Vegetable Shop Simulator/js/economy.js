const el = id => document.getElementById(id);
const produce = Object.keys(VEGETABLES);
const money = value => '₹' + value.toLocaleString('en-IN', {maximumFractionDigits: 2});
const saveKey = 'morning-market-v1';
const goal = 350;
let run, mode, held, weight, timer, best = 0;
const quota = () => run.day + 2;
const allowance = () => 240;
const row = (label, value) => '<div class="row"><span>' + label + '</span><b>' + value + '</b></div>';
function button(label, action, secondary = false) {
    const node = document.createElement('button');
    node.textContent = label;
    node.className = secondary ? 'alt' : '';
    node.onclick = action;
    el('paper').append(node);
    return node;
}
// Optional local track. Add music/background.mp3 and reopen the game.
const music = el('background-music');
music.volume = .45;
try {
    music.muted = localStorage.getItem('market-muted') === 'yes';
} catch {}

function playMusic() {
    if (music.muted || document.hidden || !music.paused || music.error) return;
    music.play().catch(() => {
        // An empty music folder is supported. Retry blocked playback on user input.
    });
}
document.addEventListener('click', playMusic);
document.addEventListener('keydown', playMusic);
document.addEventListener('visibilitychange', () => {
    if (document.hidden) music.pause();
    else playMusic();
});
function menuExtras(back) {
    const links = document.createElement('div');
    links.className = 'extras';
    links.append(button('About Dev', () => aboutDev(back), true));
    const label = () => music.muted ? 'Music off' : 'Music on';
    const toggle = button(label(), () => {
        music.muted = !music.muted;
        toggle.textContent = label();
        try {
            localStorage.setItem('market-muted', music.muted ? 'yes' : 'no');
        } catch {}
    }, true);
    links.append(toggle);
    el('paper').append(links);
}

function aboutDev(back) {
    screen('about', `<small>About Dev</small>
        <h2>Rumman Ahamed Khan</h2>
        <nav class="contacts">
            <a href="mailto:rummanahamed07@gmail.com">rummanahamed07@gmail.com</a>
            <a href="https://github.com/Rumman-07" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/rumman-ahamed-khan-314a05360/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </nav>
        <p class="credit">© Rumman Ahamed Khan</p>`);
    button('Back', back);
}

function screen(name, html = '') {

    if (mode === 'scale' && held && parcel.parent === scene) carry(held);
    mode = name;
    el('overlay').classList.toggle('home', name === 'title');
    if (name !== 'play' && document.pointerLockElement) {
        captured = false;
        document.exitPointerLock();
    }

    for (const key in keys) keys[key] = false;
    el('overlay').hidden = name === 'play';
    document.querySelector('main').hidden = !['play','scale','stock'].includes(name);
    el('paper').innerHTML = html;
    if (name === 'play') lockView();
    el('notice').textContent = '';
}
function save() {
    try {
        localStorage.setItem(saveKey, JSON.stringify({run, inventory, best}));
    } catch {
        el('warning').textContent = 'Storage unavailable. Keep this tab open to continue.';
    }
}
function startGame() {
    try {
        const data = JSON.parse(localStorage.getItem(saveKey));
        if (data?.run) {
            run = data.run;
            best = data.best;
            Object.assign(inventory, data.inventory);
        }
    } catch {
        el('warning').textContent = 'Could not read the saved game.';
    }
    homeMenu();
}
function exitToHome() {
    run.checkpoint = {position:player.position.toArray(), yaw:player.yaw, pitch:player.pitch, held};
    if (customerObject) clearCustomer();
    carry(null);
    if (run.count >= quota() && run.day === 5) {
        run.finished = true;
        best = Math.max(best,run.profit);
    }
    save();
    homeMenu();
}
function homeMenu() {
    camera.position.set(-4, 2.6, 1.8);
    camera.lookAt(0, 1.3, -5);
    const active = run && !run.finished;
    const closed = active && run.count >= quota() && run.day < 5;
    const day = active ? run.day + Number(closed) : 1;
    const details = active
        ? '<p class="record">Day ' + day + ' of 5　·　Till ' + money(run.cash) + '　·　Profit ' + money(run.profit) + '</p>'
        : '<p>Five mornings at the family stall.<br>Earn <b>₹350 profit</b> by Friday closing.</p>';
    screen('title', '<small>Vegetable Shop Simulator</small><h1>Morning<br><i>Market</i></h1>' + details +
        (best ? '<p>Best week · ' + money(best) + '</p>' : ''));
    if (active) button('Continue · Day ' + day, () => {
        if (closed) advanceDay();
        resumeWeek();
    });
    button(active ? 'New week' : 'Start game', () => {
        if (run && !run.finished && !confirm('Replace the saved week?')) return;
        initializeInventory();
        run = {day:1, count:0, served:0, cash:1000, sales:0, profit:0, today:0, missed:0};
        resumeWeek();
    }, !!run && !run.finished);
    button('How to play', () => help(homeMenu), true);
    menuExtras(homeMenu);
}
function help(back) {
    screen('help', '<small>Morning Market</small><h2>How to play</h2>' +
        '<p>Pick the requested vegetable, walk to the scale and match the weight before time runs out.</p>' +
        row('Move / look around', 'WASD / Mouse') +
        row('Interact with crate or scale', 'Click or E') +
        row('Select a crate', '1–6') +
        row('Return produce', 'Q') +
        row('Restock', 'R') +
        row('Adjust weight / sell', '− or + / Enter') +
        row('Pause and release mouse', 'Esc') +
        '<p>Profit is the sale price minus wholesale cost. Unsold stock carries over.</p>');
    button('Back', back);
}
function advanceDay() {
    run.day++;
    run.today = run.count = 0;
}
function resumeWeek() {
    if (mode === 'title') {
        player.position.set(0,1.85,-3.75);
        player.yaw = Math.PI;
        player.pitch = -.16;
        if (run.checkpoint) {
            const point = run.checkpoint;
            player.position.fromArray(point.position);
            player.yaw = point.yaw;
            player.pitch = point.pitch;
            if (point.held && run.order) carry(point.held);
            delete run.checkpoint;
        }
        updatePlayer(0);
    }
    if (run.count >= quota()) return summary();
    nextOrder();
}
function nextOrder() {
    if (!run.order) {
        const key = produce[Math.floor(Math.random() * produce.length)];
        run.order = {vegetableKey:key, vegetableName:VEGETABLES[key].name,
            quantity:1 + ((run.count + run.day) % 5) / 2};
        run.left = allowance();
    }
    currentCustomer = run.order;
    createCustomer();
    if (run.order.seconds !== allowance()) {
        run.order.seconds = allowance();
        run.left = allowance();
    }
    if (mode !== 'play') screen('play');
    refresh();
    save();
}
function refresh() {
    el('ledger').innerHTML = '<b>Day ' + run.day + ' / 5</b>　Till ' + money(run.cash) +
        '<br>Profit ' + money(run.profit) + ' / ₹350';
    el('number').textContent = 'Order ' + Math.min(run.count + 1, quota()) + ' / ' + quota();
    el('request').textContent = run.order ? run.order.vegetableName + ' · ' + formatKg(run.order.quantity) : 'Order closed';
    el('patience').max = allowance();
    for (const key of produce) {
        models[key].pile.children.forEach((piece, index) => {
            piece.visible = index < Math.ceil(getStock(key) * .8);
        });
    }
    showTime();
}
function showTime() {
    const seconds = Math.max(0, Math.ceil(run.left));
    const remaining = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2,'0') + ' left';
    el('time').textContent = !run.order ? 'Leaving' : customerState === 'entering' ? 'Approaching' : remaining;
    if (mode === 'scale') el('scaleTime').textContent = 'Counter scale · ' + remaining;
    el('patience').value = Math.max(0, run.left);
    el('patience').style.accentColor = run.left < 10 ? '#b63319' : '#337047';
}
function finishOrder(sold) {
    const {vegetableKey:key, quantity} = run.order;
    const item = VEGETABLES[key];
    if (sold) {
        if (!removeStock(key, quantity)) return;
        const revenue = quantity * item.retailPrice;
        const gain = revenue - quantity * item.wholesalePrice;
        run.cash += revenue;
        run.sales += revenue;
        run.profit += gain;
        run.today += gain;
        run.served++;
    } else run.missed++;
    run.count++;
    run.order = null;
    carry(null);
    hideCustomerRequestBubble();
    if (sold) finishCustomer();
    else {
        customerState = 'leaving';
        customerTarget.copy(CUSTOMER_EXIT);
    }
    screen('play');
    notify(sold ? 'Sold for ' + money(quantity * item.retailPrice) : 'Time up · Customer left');
    refresh();
    save();
}
function clearCustomer() {
    scene.remove(customerObject);
    customerObject.traverse(part => {
        part.geometry?.dispose();
        if (part.material?.userData.fabric) part.material.map.dispose();
        part.material?.dispose();
    });
    customerObject = currentCustomer = null;
    customerState = 'none';
    customerReacting = false;
}
function removeCustomer() {
    clearCustomer();
    resumeWeek();
}
function summary() {
    const end = run.day === 5;
    if (end) {
        run.finished = true;
        best = Math.max(best, run.profit);
    }
    save();
    const title = end ? (run.profit >= goal ? 'Target reached!' : 'Short of target') : 'Day ' + run.day + ' closed';
    screen('summary', '<small>Closing receipt</small><h2>' + title + '</h2>' +
        row('Today’s profit', money(run.today)) + row('Week’s sales', money(run.sales)) +
        row('Served / missed', run.served + ' / ' + run.missed) + row('Cash in till', money(run.cash)) +
        row('Week’s profit', money(run.profit) + ' / ₹350') + '<p>' +
        (end ? 'Best week · ' + money(best) : 'Tomorrow · ' + (quota()+1) + ' customers') + '</p>');
    if (!end) button('Open day ' + (run.day+1), () => {
        advanceDay();
        nextOrder();
    });
    button('Home', exitToHome, !end);
    if (end) button('About Dev', () => aboutDev(summary), true);
}
function stock(message = '') {
    screen('stock', '<small>Wholesale · ' + money(run.cash) + ' available</small><h2>Stock book</h2>');
    for (const key of produce) {
        const item = VEGETABLES[key];
        const line = document.createElement('div');
        line.className = 'row';
        line.innerHTML = '<b>' + item.name + '</b> ' + formatKg(getStock(key));
        const cost = item.wholesalePrice * 3;
        const buy = button('+3 kg · ' + money(cost), () => {
            if (run.cash < cost || getStock(key) > 12) return;
            run.cash -= cost;
            addStock(key, 3);
            save();
            refresh();
            stock(item.name + ' delivered');
        });
        buy.disabled = run.cash < cost || getStock(key) > 12;
        line.append(buy);
        el('paper').append(line);
    }
    el('paper').insertAdjacentHTML('beforeend','<p>' + (message || 'Crate capacity · 15 kg') + '</p>');
    button('Back to stall', () => screen('play'));
}


