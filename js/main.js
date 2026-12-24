let scene;
let renderer;
let clock;


/* -------------------------
   INITIALIZE
------------------------- */

function init() {

    initializeInventory();

    scene =
        new THREE.Scene();

    scene.background =
        new THREE.Color(
            0x9bc9e8
        );


    /* Camera */

    createPlayer();


    /* Renderer */

    renderer =
        new THREE.WebGLRenderer({
            antialias: true
        });

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            1.5
        )
    );

    renderer.shadowMap.enabled = false;

    document
        .getElementById("game")
        .appendChild(renderer.domElement);


    /* Lighting */

    const ambient =
    new THREE.HemisphereLight(
        0xfff4df,
        0x5a4635,
        1.8
    );

scene.add(
    ambient
);

    const sun =
    new THREE.DirectionalLight(
        0xfff1d6,
        2.0
    );


sun.position.set(
    -4,
    9,
    6
);


sun.castShadow =
    true;


/* -------------------------
   SHADOW QUALITY
------------------------- */

sun.shadow.mapSize.width =
    2048;

sun.shadow.mapSize.height =
    2048;


sun.shadow.camera.near =
    0.5;

sun.shadow.camera.far =
    30;


sun.shadow.camera.left =
    -12;

sun.shadow.camera.right =
    12;

sun.shadow.camera.top =
    12;

sun.shadow.camera.bottom =
    -12;


scene.add(
    sun
);

    // Ceiling strip with a white diffuser and two end caps.
    createBox(3.3, .08, .25, 0xc6c8c5, 0, 4.91, 1);
    const diffuser = new THREE.MeshBasicMaterial({ color: 0xfffef7 });
    createBox(3.1, .09, .17, 0xffffff, 0, 4.825, 1, diffuser);
    for (const x of [-1.6, 1.6]) {
        createBox(.1, .11, .21, 0xe4e6e2, x, 4.82, 1);
    }
    for (const x of [-1, 0, 1]) {
        const light = new THREE.PointLight(0xfff7ea, .32, 18);
        light.position.set(x, 4.56, 1);
        scene.add(light);
    }
    /* Shop */

    createShop();

    decorate();
    startGame();


    /* Controls */

    

    


    /* Clock */

    clock =
        new THREE.Clock();


    window.addEventListener(
        "resize",
        onResize
    );


    animate();

}


/* -------------------------
   GAME LOOP
------------------------- */

function animate() {

    requestAnimationFrame(
        animate
    );


    const delta =
        Math.min(
            clock.getDelta(),
            0.05
        );


    tick(delta);
    renderer.render(
        scene,
        camera
    );

}


/* -------------------------
   RESIZE
------------------------- */

function onResize() {

    camera.aspect =
        window.innerWidth /
        window.innerHeight;

    camera.updateProjectionMatrix();


    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

}


/* -------------------------
   START
------------------------- */

init();

