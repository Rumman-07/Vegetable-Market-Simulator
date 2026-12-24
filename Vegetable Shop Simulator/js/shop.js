/* =========================================================
   SHOP.JS
   BUILD 06.2
   Vegetable Shop + Improved Displays
========================================================= */


/* =========================================================
   MATERIAL
========================================================= */

function createMaterial(color) {

    return new THREE.MeshStandardMaterial({

        color: color,

        roughness: 0.8

    });

}


/* =========================================================
   BASIC BOX
========================================================= */

function createBox(
    width,
    height,
    depth,
    color,
    x,
    y,
    z,
    customMaterial = null
) {

    const geometry =
        new THREE.BoxGeometry(
            width,
            height,
            depth
        );


    const material =
        customMaterial ||
        createMaterial(color);


    const mesh =
        new THREE.Mesh(
            geometry,
            material
        );


    mesh.position.set(
        x,
        y,
        z
    );


    mesh.castShadow =
        true;

    mesh.receiveShadow =
        true;


    scene.add(
        mesh
    );


    return mesh;

}


/* =========================================================
   SHOP
========================================================= */

function createShop() {

    /* -------------------------
       FLOOR
    ------------------------- */

    const floorMaterial =
    new THREE.MeshStandardMaterial({

        color: 0xb28257,

        roughness: 0.82,

        metalness: 0.0

    });


const floorGeometry =
    new THREE.BoxGeometry(
        16,
        0.2,
        14
    );


const floor =
    new THREE.Mesh(
        floorGeometry,
        floorMaterial
    );


floor.position.set(
    0,
    -0.1,
    0
);


floor.receiveShadow =
    true;


scene.add(
    floor
);


    /* -------------------------
       BACK WALL
    ------------------------- */

const wallMaterial =
    new THREE.MeshStandardMaterial({

        color: 0xffedc8,

        roughness: 0.88,

        metalness: 0.0

    });


const backWall =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            16,
            5,
            0.3
        ),
        wallMaterial
    );


backWall.position.set(
    0,
    2.5,
    -7
);


backWall.receiveShadow =
    true;


scene.add(
    backWall
);


    /* -------------------------
       LEFT WALL
    ------------------------- */

    const leftWall =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            0.3,
            5,
            14
        ),
        wallMaterial
    );


leftWall.position.set(
    -8,
    2.5,
    0
);


leftWall.receiveShadow =
    true;


scene.add(
    leftWall
);


    /* -------------------------
       RIGHT WALL
    ------------------------- */

    const rightWall =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            0.3,
            5,
            14
        ),
        wallMaterial
    );


rightWall.position.set(
    8,
    2.5,
    0
);


rightWall.receiveShadow =
    true;


scene.add(
    rightWall
);


    /* -------------------------
       ROOF
    ------------------------- */

    const ceilingMaterial =
    new THREE.MeshStandardMaterial({

        color: 0xe9cf9f,

        roughness: 0.92,

        metalness: 0.0

    });


const ceiling =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            16.5,
            0.3,
            14.5
        ),
        ceilingMaterial
    );


ceiling.position.set(
    0,
    5.1,
    0
);


ceiling.receiveShadow =
    true;


scene.add(
    ceiling
);


    /* -------------------------
       VEGETABLE DISPLAYS
    ------------------------- */

    createVegetableDisplays();


    /* -------------------------
       COUNTER
    ------------------------- */

    createCounter();


    /* -------------------------
       SHOP SIGN
    ------------------------- */

    createShopSign();

}


/* =========================================================
   VEGETABLE DISPLAYS
========================================================= */

function createVegetableDisplays() {

    const vegetables =
        Object.entries(
            VEGETABLES
        );


    const startX =
        -6;


    vegetables.forEach(
        ([key, vegetable], index) => {

            const x =
                startX +
                index * 2.4;


            /* -------------------------
               CREATE CRATE
            ------------------------- */

            createVegetableCrate(
                x,
                0.1,
                -5.8,
                key
            );


            /* -------------------------
               CREATE VEGETABLE
            ------------------------- */

            const veg =
                createVegetable(
                    key,
                    vegetable,
                    x,
                    1.15,
                    -5.8
                );


            /*
                Important:

                Keep the userData on the
                group so the interaction
                system can identify it.
            */

            veg.userData = {

                type:
                    "vegetable",

                key:
                    key,

                name:
                    vegetable.name,

                interactable:
                    true

            };


            scene.add(
                veg
            );


            /* -------------------------
               LABEL
            ------------------------- */

            plaque(
                (index+1) + "   " + vegetable.name + "   ₹" + vegetable.retailPrice,
                x,
                1.73,
                -5.8,1.8,.39
            );

        }
    );

}

/* =========================================================
   WOOD MATERIAL
========================================================= */

function createWoodMaterial(
    color = 0x8b6034,
    roughness = 0.9
) {

    return new THREE.MeshStandardMaterial({

        color: color,

        roughness: roughness,

        metalness: 0.0

    });

}

/* =========================================================
   VEGETABLE CRATE
========================================================= */

function createVegetableCrate(
    x,
    y,
    z,
    vegetableKey
) {
const woodMaterial =
    createWoodMaterial(
        0x8b6034,
        0.92
    );

const darkWoodMaterial =
    createWoodMaterial(
        0x684322,
        0.95
    );
    /*
        Main crate base
    */

    createBox(
        1.8,
        0.18,
        1.4,
        0x76502e,
        x,
        y,
        z,
        darkWoodMaterial
    );


    /*
        Front wooden board
    */

    createBox(
        1.9,
        0.55,
        0.12,
        0x8b6034,
        x,
        y + 0.28,
        z - 0.65,
        woodMaterial
    );


    /*
        Back wooden board
    */

    createBox(
        1.9,
        0.55,
        0.12,
        0x8b6034,
        x,
        y + 0.28,
        z + 0.65,
        woodMaterial
    );


    /*
        Left wooden board
    */

    createBox(
        0.12,
        0.55,
        1.2,
        0x8b6034,
        x - 0.85,
        y + 0.28,
        z,
        woodMaterial
    );


    /*
        Right wooden board
    */

    createBox(
        0.12,
        0.55,
        1.2,
        0x8b6034,
        x + 0.85,
        y + 0.28,
        z,
        woodMaterial
    );


    /*
        -------------------------
        INVISIBLE INTERACTION BOX
        -------------------------

        This box is only used by
        interaction.js.

        It is invisible but allows
        the player to interact with
        the display.
    */

    const interactionGeometry =
        new THREE.BoxGeometry(
            1.8,
            2.1,
            1.4
        );


    const interactionMaterial =
        new THREE.MeshBasicMaterial({

            transparent:
                true,

            depthWrite: false, opacity: 0

        });


    const interaction =
        new THREE.Mesh(
            interactionGeometry,
            interactionMaterial
        );


    interaction.position.set(
        x,
        y + 0.95,
        z
    );


    interaction.userData = {

        type:
            "display",

        interactable:
            true,

        vegetableKey:
            vegetableKey

    };


    scene.add(
        interaction
    );


    return interaction;

}

/* =========================================================
   VEGETABLE MATERIALS
========================================================= */

function oval(parent, color, x,y,z, w,h,d) {
    const material = color.isMaterial ? color : createMaterial(color);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1,20,14),material);
    mesh.scale.set(w,h,d);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
}

function stroke(parent,color,radius,points) {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(path,12,radius,7,false),createMaterial(color));
    parent.add(mesh);
    return mesh;
}

function painted(width,height,draw) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext('2d'));
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

function skin(key) {
    const colors = {potato:'#c49155',tomato:'#ee3421',onion:'#b34470',carrot:'#ff7919',cabbage:'#87b947',chili:'#d72016'};
    const map = painted(512,256,ctx => {
        ctx.fillStyle = colors[key];
        ctx.fillRect(0,0,512,256);
        for(let i=0;i<13000;i++){
            ctx.fillStyle = Math.random()<.5 ? '#fff3bc22' : '#4c180c1f';
            ctx.fillRect(Math.random()*512, Math.random()*256, 1+Math.random()*3,2);
        }
        if(key==='onion' || key==='cabbage'){
            for(let x=-10;x<530;x+=3+Math.random()*8){
                ctx.strokeStyle = Math.random()<.5 ? '#fff7c955' : '#46132444';
                ctx.lineWidth = Math.random()*2;
                ctx.beginPath();
                ctx.moveTo(x,0);
                ctx.bezierCurveTo(x+22,80,x-15,160,x,256);
                ctx.stroke();
            }
        }
        if(key==='potato' || key==='carrot'){
            for(let i=0;i<70;i++){
                ctx.fillStyle='#65290872';
                ctx.fillRect(Math.random()*512,Math.random()*256,key==='potato'?5:24,2);
            }
        }
        const grad=ctx.createLinearGradient(0,0,0,256);
        grad.addColorStop(0,key==='onion'?'#ffe4acda':'#ffbf4938');
        grad.addColorStop(.45,'#ffffff00');
        grad.addColorStop(1,'#40111870');
        ctx.fillStyle=grad;
        ctx.fillRect(0,0,512,256);
    });
    return new THREE.MeshStandardMaterial({map,bumpMap:map,bumpScale:.012,roughness:['tomato','chili'].includes(key)?.32:.68});
}

function createVegetable(key,vegetable,x,y,z) {
    const group = new THREE.Group();
    group.position.set(x,y,z);
    const material = skin(key);
    if(key==='potato') oval(group,material,0,0,0,.68,.48,.53);
    if(key==='tomato'){
        const fruit = oval(group,material,0,0,0,.61,.52,.61);
        const pos = fruit.geometry.attributes.position;
        for(let i=0;i<pos.count;i++){
            const a=pos.getX(i), b=pos.getZ(i);
            const scale=1+.042*Math.cos(7*Math.atan2(a,b));
            pos.setXYZ(i,a*scale,pos.getY(i)*(1-.23*Math.exp(-10*(a*a+b*b))),b*scale);
        }
        fruit.geometry.computeVertexNormals();
        for(let i=0;i<7;i++){
            const angle=i*Math.PI*2/7;
            const leaf=oval(group,0x37752a,.19*Math.sin(angle),.48,.19*Math.cos(angle),.068,.027,.21);
            leaf.rotation.y=angle;
        }
        stroke(group,0x416a23,.045,[[0,.43,0],[0,.58,0],[.09,.65,0]]);
    }
    if(['onion','carrot','chili'].includes(key)){
        const profiles={
            onion:[[0,-.54],[.23,-.5],[.47,-.36],[.6,-.12],[.58,.13],[.47,.32],[.22,.55],[.08,.7],[.05,.82],[0,.84]],
            carrot:[[0,-1],[.07,-.94],[.24,-.32],[.39,.52],[.36,.66],[.27,.73],[0,.74]],
            chili:[[0,-1],[.09,-.78],[.19,-.25],[.24,.44],[.18,.63],[0,.68]]
        };
        const geometry=new THREE.LatheGeometry(profiles[key].map(p=>new THREE.Vector2(...p)),32);
        const pos=geometry.attributes.position;
        if(key==='chili') for(let i=0;i<pos.count;i++) pos.setX(i,pos.getX(i)+.32*(pos.getY(i)-.45)**2);
        group.add(new THREE.Mesh(geometry,material));
        if(key==='onion'){
            for(let i=-2;i<=2;i++) oval(group,0xc98b55,i*.03,.82,0,.018,.11,.02).rotation.z=-i*.32;
        } else {
            for(let i=-1;i<=1;i++) oval(group,0x39722c,i*.07,.8,0,.045,.21,.05).rotation.z=-i*.45;
            group.rotation.x=.85;
        }
    }
    if(key==='cabbage'){
        oval(group,material,0,0,0,.57,.58,.57);
        for(let i=0;i<8;i++){
            const pivot=new THREE.Group();
            pivot.rotation.y=i*2.4;
            group.add(pivot);
            const leaf=oval(pivot,material,0,-.04,.41+i*.012,.41,.51,.16);
            leaf.rotation.x=.22;
            leaf.rotation.z=.25*Math.sin(i);
            stroke(pivot,0xbdd871,.016,[[0,-.48,.4],[0,-.12,.55+i*.012],[.04,.32,.6+i*.012]]);
        }
    }
    return group;
}

function plaque(text,x,y,z,width,height,reverse=false) {
    const map=painted(768,160,ctx=>{
        ctx.fillStyle='#17382e';
        ctx.fillRect(0,0,768,160);
        ctx.strokeStyle='#eac58a';
        ctx.lineWidth=4;
        ctx.strokeRect(9,9,750,142);
        ctx.fillStyle='#fff1ca';
        ctx.font='bold 82px Georgia';
        ctx.textAlign='center';
        ctx.fillText(text,384,108,700);
    });
    const board=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map}));
    board.position.set(x,y,z);
    if(reverse) board.rotation.y=Math.PI;
    scene.add(board);
}

let digitalReadout;
function displayWeight(kg) {
    const ctx=digitalReadout.image.getContext('2d');
    ctx.fillStyle='#102722';
    ctx.fillRect(0,0,512,128);
    ctx.fillStyle='#bcff95';
    ctx.font='bold 90px monospace';
    ctx.fillText(kg.toFixed(2)+' kg',52,94);
    digitalReadout.needsUpdate=true;
}

function createCounter(){
    createBox(6,1,1.2,0x215445,0,.5,-1.8);
    const x=-.55;
    for(const dx of [-.43,.43]) for(const dz of [-.28,.28])
        createBox(.13,.08,.13,0x20292b,x+dx,1.08,-1.8+dz);
    createBox(1.15,.24,.79,0x164f50,x,1.22,-1.8);
    createBox(1.17,.035,.81,0xe7dfc3,x,1.34,-1.8);
    createBox(.57,.09,.48,0x353b3a,x,1.4,-1.8);
    createBox(1.22,.065,.87,0xc2c8c8,x,1.475,-1.8);
    for(const side of [-1,1]){
        createBox(1.24,.05,.025,0xf2f3f2,x,1.52,-1.8+side*.43);
        createBox(.025,.05,.86,0xd0d6d7,x+side*.605,1.52,-1.8);
    }
    digitalReadout=painted(512,128,()=>{});
    displayWeight(0);
    const lcd=new THREE.Mesh(new THREE.PlaneGeometry(.73,.19),new THREE.MeshBasicMaterial({map:digitalReadout}));
    lcd.position.set(x+.15,1.22,-2.201);
    lcd.rotation.y=Math.PI;
    scene.add(lcd);
    for(let i=0;i<3;i++) createBox(.078,.088,.025,[0xe97141,0xf6e8c1,0x94c693][i],x-.32-i*.1,1.22,-2.2);
    createBox(.95,.18,.63,0x2c3633,2.2,1.14,-1.8);
    createBox(.78,.24,.39,0x425652,2.2,1.32,-1.72);
    plaque('CASH',2.2,1.32,-1.92,.62,.16,true);
}
function createShopSign(){
    plaque('MORNING MARKET',0,3.95,-4.42,4.5,.84);
}
function detailCustomer(customer,head,skin,shirt,hair){
    const features = new THREE.Group();
    features.position.y = -2.25;
    head.add(features);
    for(const side of [-1,1]){
        oval(features,skin,side*.242,2.23,0,.05,.069,.043);
        oval(features,0xfff3dc,side*.093,2.25,.225,.052,.036,.019);
        oval(features,0x271b17,side*.093,2.25,.244,.025,.03,.012);
        oval(features,0xffffff,side*.093+.007,2.26,.256,.007,.007,.004);
        oval(features,hair,side*.093,2.31,.221,.058,.012,.014).rotation.z=side*.1;
        oval(customer,0xffe8ba,side*.074,1.955,.134,.087,.036,.017).rotation.z=side*.55;
        oval(features,hair,side*.216,2.325,.052,.045,.098,.087);
    }
    oval(features,skin,0,2.205,.245,.035,.039,.033);
    stroke(features,0x632e22,.009,[[-.066,2.154,.225],[0,2.13,.225],[.066,2.154,.225]]);
    for(let i=0;i<5;i++) oval(features,hair,(i-2)*.069,2.398+.026*Math.sin(i),.15,.085,.065,.072);
    for(let i=0;i<4;i++) oval(customer,0xf7d9a4,0,1.87-i*.13,.185-i*.01,.019,.019,.012);
    shirt.map=painted(128,128,ctx=>{
        ctx.fillStyle='#fff4df';
        ctx.fillRect(0,0,128,128);
        ctx.fillStyle='#63271644';
        for(let i=0;i<128;i+=16){
            ctx.fillRect(i,0,4,128);
            ctx.fillRect(0,i,128,4);
        }
    });
    shirt.userData.fabric=true;
}
