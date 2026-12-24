const models = {};
const targets = [];
const ray = new THREE.Raycaster();
let parcel, captured = false, lastSave = 0;

function decorate() {
    for (const object of scene.children) {
        const data = object.userData;
        if (data.type === 'vegetable') models[data.key] = object;
        if (data.type === 'display') targets.push(object);
    }
    for (const key of produce) {
        const model = models[key];
        const pile = new THREE.Group();
        pile.position.set(model.position.x, .62, model.position.z);
        scene.remove(model);
        for (let j = 0; j < 8; j++) {
            const piece = model.clone();
            const top = j >= 6;
            piece.scale.setScalar(key === 'chili' ? .57 : .41);
            piece.position.set(top ? (j-6.5)*.55 : (j%3-1)*.51,
                top ? .34 : 0, top ? 0 : (j < 3 ? -.28 : .28));
            piece.rotation.set(model.rotation.x+.12*Math.sin(j),j*1.7, .23*Math.cos(j));
            pile.add(piece);
        }
        model.pile = pile;
        scene.add(pile);
    }
    const scale = createBox(1.35, 1.35, 1, 0, -.55, 1.55, -1.8);
    scale.visible = false;
    scale.userData.type = 'scale';
    targets.push(scale);
    // Painted timber rails, tile joints and scalloped canvas awning.
    for (let i = 0; i < 32; i++) {
        const x = -7.75 + i / 2;
        const color = i % 2 ? 0xffe6aa : 0xbb4228;
        createBox(.5,.12,2.5,color,x,3.35,-5.6).rotation.x = .16;
        createBox(.5,.34,.09,color,x,3.03,-4.38);
        const hem = new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.09,16),createMaterial(color));
        hem.rotation.x = Math.PI / 2;
        hem.position.set(x,2.87,-4.38);
        scene.add(hem);
    }
    for (let i=-7; i<=7; i++) {
        createBox(.014,.006,14,0x855837,i,0,0);
        createBox(16,.006,.014,0x855837,0,0,i);
    }
    for (const side of [-1,1]) {
        createBox(.12,1.2,14,0x225546,side*7.8,.6,0);
        createBox(.2,.12,14,0x915328,side*7.8,1.23,0);
        createBox(.2,4, .2,0x79502e,side*7.5,2,-4.45);
    }
    createBox(16,1.3,.1,0x225546,0,.65,-6.78);
    createBox(6.15,.09,1.3,0xd59e60,0,1,-1.8);
    for (let i=-14;i<=14;i++) createBox(.025,.92,.04,0x143d35,i/5,.5,-2.4);
    createBox(80,.1,30,0xc5b393,0,-.13,20);
    // Reuse the same rolled steel slats on every storefront.
    const shutterMap = painted(512,512,ctx => {
        const slat = ctx.createLinearGradient(0,0,0,32);
        slat.addColorStop(0,'#193b32');
        slat.addColorStop(.12,'#8fb3a0');
        slat.addColorStop(.26,'#638e79');
        slat.addColorStop(.84,'#497461');
        slat.addColorStop(1,'#18372d');
        for(let y=0;y<512;y+=32){
            ctx.save();
            ctx.translate(0,y);
            ctx.fillStyle=slat;
            ctx.fillRect(0,0,512,32);
            ctx.restore();
        }
        const sides=ctx.createLinearGradient(0,0,512,0);
        sides.addColorStop(0,'#081c19aa');
        sides.addColorStop(.1,'#081c1900');
        sides.addColorStop(.9,'#081c1900');
        sides.addColorStop(1,'#081c19aa');
        ctx.fillStyle=sides;
        ctx.fillRect(0,0,512,512);
        ctx.fillStyle='#284b41';
        ctx.fillRect(0,0,12,512);
        ctx.fillRect(500,0,12,512);
        ctx.fillRect(0,492,512,20);
        ctx.fillStyle='#b0beb2';
        ctx.fillRect(226,466,60,8);
    });
    const shutter = new THREE.MeshStandardMaterial({map:shutterMap,roughness:.68});
    for (let i=-5;i<=5;i++) {
        createBox(4,5+(i%3),5,i%2?0xd99667:0xf4cd8d,i*4,2,18);
        createBox(2.7,2.6,.2,0x335948,i*4,1.3,15.5,shutter);
        createBox(3.6,.2,1.6,0xad4325,i*4,2.8,15);
    }
    const shade = painted(128,128,ctx=>{
        const gradient=ctx.createRadialGradient(64,64,0,64,64,64);
        gradient.addColorStop(0,'#210e04aa');
        gradient.addColorStop(1,'#210e0400');
        ctx.fillStyle=gradient;
        ctx.fillRect(0,0,128,128);
    });
    for(const [x,z,w,d] of [[0,-1.8,8,2.5],[0,-5.65,21,3.1]]){
        const shadow=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}));
        shadow.rotation.x=-Math.PI/2;
        shadow.position.set(x,.009,z);
        scene.add(shadow);
    }
    setupControls();
}
function notify(message) {
    clearTimeout(timer);
    el('notice').textContent = message;
    timer = setTimeout(() => el('notice').textContent = '', 2100);
}
function carry(key) {
    if (parcel) parcel.removeFromParent();
    displayWeight(0);
    held = key;
    if (!key) return;
    parcel = models[key].clone();
    parcel.scale.setScalar(.24);
    parcel.position.set(.48,-.34,-1);
    camera.add(parcel);
}
function putBack() {
    if (!held) return;
    const item = VEGETABLES[held].name;
    carry(null);

    notify(item + ' returned to its crate');
}
function pick(key) {
    if (held === key) return putBack();
    if (!run.order) return;
    if (getStock(key) < run.order.quantity) return notify('Low stock · Press R to buy ' + VEGETABLES[key].name);
    carry(key);

}
function weigh() {
    if (!held) return notify('Choose a crate first');
    if (Math.hypot(player.position.x + .55, player.position.z + 1.8) > 2.9)
        return notify('Walk closer to the scale');
    if (customerState !== 'waiting') return notify('Waiting for the customer');
    if (held !== run.order.vegetableKey) return notify('Choose ' + run.order.vegetableName + ' instead');

    weight = .5;
    screen('scale','<small id="scaleTime">Counter scale</small><h2>' + run.order.vegetableName + '</h2>Requested ' +
        formatKg(run.order.quantity) + '<div class="reading" id="reading"></div>');
    button('− 0.5', () => adjust(-.5), true);
    button('+ 0.5', () => adjust(.5), true);
    el('paper').insertAdjacentHTML('beforeend','<p id="price"></p>');
    button('Sell · Enter', sell);
    button('Cancel', () => screen('play'), true);
    button('Put back · Q', () => { screen('play'); putBack(); }, true);
    adjust(0);
}
function adjust(step) {
    weight = Math.max(.5, Math.min(getStock(held), weight + step));
    scene.add(parcel);
    parcel.position.set(-.55,1.69,-1.8);
    displayWeight(weight);
    el('reading').textContent = formatKg(weight);
    el('price').textContent = money(weight * VEGETABLES[held].retailPrice);
}
function sell() {
    if (mode !== 'scale') return;
    if (weight !== run.order.quantity) {
        el('price').textContent = weight > run.order.quantity ? 'Take some off' : 'Add a little more';
        return;
    }
    finishOrder(true);
}
function interact(x=0,y=0) {
    ray.setFromCamera({x,y},camera);
    const target = ray.intersectObjects(targets,false)[0]?.object;
    if (target?.userData.type === 'display' && target.position.distanceTo(player.position) > 4)
        return notify('Walk closer to the crate');
    if (target?.userData.type === 'display') pick(target.userData.vegetableKey);
    else if (target || held) weigh();
    else notify('Aim at a crate or press 1–6');
}
function pauseGame() {

    screen('pause','<small>Shutters down</small><h2>Paused</h2>');
    button('Resume', () => screen('play'));
    button('How to play', () => help(pauseGame), true);
    button('Save & exit to Home', exitToHome, true);
    menuExtras(pauseGame);
}
function captureFailed() {
    if (mode !== 'play' || document.pointerLockElement) return;
    screen('capture', '<h2>Mouse capture paused</h2><p>Click below to lock the mouse. Press Esc to release it. If this preview blocks capture, run Play in Chrome.cmd from the game folder.</p>');
    button('Lock mouse & play', () => screen('play'));
    button('Use arrow keys', () => {
        keyboardLook = true;
        screen('play');
    }, true);
}
let keyboardLook = false;
function lockView() {
    const canvas = renderer.domElement;
    if (document.pointerLockElement === canvas || keyboardLook) return;
    if (!canvas.requestPointerLock || !navigator.userActivation?.isActive) return captureFailed();
    try {
        canvas.requestPointerLock()?.catch(captureFailed);
    } catch {
        captureFailed();
    }
}
function setupControls() {
    const canvas = renderer.domElement;
    canvas.oncontextmenu = event => event.preventDefault();
    document.addEventListener('pointerlockerror', captureFailed);
    document.addEventListener('mousemove', event => {
        if (mode !== 'play' || document.pointerLockElement !== canvas) return;
        player.yaw -= event.movementX * .0026;
        player.pitch = THREE.MathUtils.clamp(player.pitch - event.movementY * .0026,-1.3,1.3);
    });
    canvas.onclick = () => {
        if (mode !== 'play') return;
        if (document.pointerLockElement !== canvas) {
            keyboardLook = false;
            return lockView();
        }
        interact();
    };
    document.addEventListener('pointerlockchange', () => {
        if (document.pointerLockElement === canvas) {
            if (mode !== 'play') document.exitPointerLock();
            else captured = true;
        } else {
            const lost = captured;
            captured = false;
            if (lost && mode === 'play') pauseGame();
        }
    });
    window.onkeyup = event => { keys[event.key.toLowerCase()] = false; };
    window.onkeydown = event => {
        const key = event.key.toLowerCase();
        if (event.repeat || event.ctrlKey || event.altKey) return;
        if (key === 'q' && held && ['play','scale'].includes(mode)) {
            if (mode === 'scale') screen('play');
            return putBack();
        }
        if (mode === 'scale') {
            if (key === 'enter') { event.preventDefault(); sell(); }
            if (['+','=','arrowup'].includes(key)) adjust(.5);
            if (['-','arrowdown'].includes(key)) adjust(-.5);
            if (key === 'escape') screen('play');
        } else if (mode === 'play') {
            if ('wasd'.includes(key)) keys[key] = true;
            if (key === 'e') held ? weigh() : interact();
            if (key.startsWith('arrow')) keys[key] = true;
            if (key === 'r') stock();
            if (key === 'escape') pauseGame();
            if (/^[1-6]$/.test(key)) pick(produce[Number(key)-1]);
        } else if (key === 'escape' && ['stock','pause'].includes(mode)) screen('play');
    };
    window.onblur = () => {

        if (['play','scale'].includes(mode)) pauseGame();
    };
    window.onpagehide = () => { if (run) save(); };
}
function tick(delta) {
    if (!['play','scale'].includes(mode)) return;
    if (mode === 'play') {
        player.yaw += ((keys.arrowleft || 0) - (keys.arrowright || 0)) * delta * 2.5;
        const tilt = (keys.arrowup || 0) - (keys.arrowdown || 0);
        player.pitch = THREE.MathUtils.clamp(player.pitch + tilt * delta * 1.8, -1.3, 1.3);
        updatePlayer(delta);
    }
    updateCustomer(delta);
    updateCustomerReaction(delta);
    if (customerState === 'waiting') {
        run.left -= delta;
        showTime();
        if (run.left <= 0) finishOrder(false);
        if (performance.now() - lastSave > 3000) {
            save();
            lastSave = performance.now();
        }
    }
    el('hint').textContent = !run.order ? 'Customer leaving…' : held ?
        VEGETABLES[held].name + ' in hand' :
        'Choose ' + run.order.vegetableName + ' · Crate ' + (produce.indexOf(run.order.vegetableKey)+1);
}

