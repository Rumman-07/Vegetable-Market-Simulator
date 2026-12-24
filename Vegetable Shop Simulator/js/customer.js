let currentCustomer = null;

let customerObject = null;
let customerMoving = false;
let customerLeaving = false;
let customerReacting = false;
let customerReactionTime = 0;

const CUSTOMER_EXIT =
    new THREE.Vector3(
        6.5,
        0,
        5.5
    );
const CUSTOMER_SPEED = 1.6;

const CUSTOMER_TARGET =
    new THREE.Vector3(
        0.91,
        0,
        -0.2
    );

/* -------------------------
   CUSTOMER STATE
------------------------- */

let customerState = "none";

let customerTarget =
    new THREE.Vector3();


let customerSpeed = 1.2;


/* -------------------------
   CUSTOMER DATA
------------------------- */

const CUSTOMER_TYPES = [

    {
        name: "Regular Shopper",
        patience: 30
    },

    {
        name: "Quick Shopper",
        patience: 20
    },

    {
        name: "Regular Shopper",
        patience: 30
    }

];


/* =========================================================
   CREATE CUSTOMER
========================================================= */

function createCustomer() {

    /* -------------------------
       REMOVE PREVIOUS CUSTOMER
    ------------------------- */

    if (customerObject) {

        scene.remove(
            customerObject
        );

    }


    /* -------------------------
       CUSTOMER GROUP
    ------------------------- */

    const customer =
        new THREE.Group();


    /* =====================================================
       RANDOM CUSTOMER APPEARANCE
    ===================================================== */

    const skinColors = [
        0xc98b68,
        0xb97858,
        0xd49a78,
        0xa9684f
    ];

    const shirtColors = [
        0x4a6685,
        0x8b4a4a,
        0x4f7d5b,
        0x6f5a8d,
        0xc27a3c,
        0x3f6878
    ];

    const pantsColors = [
        0x303642,
        0x414141,
        0x35485c,
        0x51483d
    ];

    const hairColors = [
        0x2a211d,
        0x3b2b22,
        0x171717,
        0x60402d
    ];


    /* -------------------------
       MATERIALS
    ------------------------- */

    const skinMaterial =
        new THREE.MeshStandardMaterial({

            color:
                skinColors[
                    Math.floor(
                        Math.random() *
                        skinColors.length
                    )
                ],

            roughness: 0.82,
            metalness: 0.0

        });


    const shirtMaterial =
        new THREE.MeshStandardMaterial({

            color:
                shirtColors[
                    Math.floor(
                        Math.random() *
                        shirtColors.length
                    )
                ],

            roughness: 0.88,
            metalness: 0.0

        });


    const pantsMaterial =
        new THREE.MeshStandardMaterial({

            color:
                pantsColors[
                    Math.floor(
                        Math.random() *
                        pantsColors.length
                    )
                ],

            roughness: 0.92,
            metalness: 0.0

        });


    const shoeMaterial =
        new THREE.MeshStandardMaterial({

            color: 0x202020,

            roughness: 0.95,
            metalness: 0.0

        });


    /* =====================================================
       BODY
    ===================================================== */

    // Local origin for the soles is 0.36. Limb groups rotate at the joints.
    const hairMaterial = createMaterial(hairColors[Math.floor(Math.random()*hairColors.length)]);
    function joint(parent,x,y,z) {
        const group = new THREE.Group();
        group.position.set(x,y,z);
        parent.add(group);
        return group;
    }
    function limb(parent,material,radius,length) {
        const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius,length-2*radius,6,14),material);
        mesh.position.y = -length/2;
        parent.add(mesh);
        return mesh;
    }
    const torso = new THREE.Mesh(new THREE.LatheGeometry([
        [0,1.36],[.235,1.36],[.215,1.55],[.263,1.88],[.26,1.94],[.13,2.01],[0,2.01]
    ].map(pair => new THREE.Vector2(...pair)),32),shirtMaterial);
    torso.scale.z = .68;
    customer.add(torso);
    oval(customer,pantsMaterial,0,1.34,0,.242,.142,.16);
    oval(customer,skinMaterial,0,2.01,0,.093,.154,.09);
    const head = joint(customer,0,2.208,0);
    head.scale.set(.69,.81,.74);
    oval(head,skinMaterial,0,0,0,.25,.25,.25);
    oval(head,hairMaterial,0,.142,-.018,.26,.142,.26);
    function arm(side) {
        const shoulder = joint(customer,side*.266,1.912,0);
        shoulder.rotation.z = side*.085;
        limb(shoulder,shirtMaterial,.089,.39).position.y = -.121;
        const elbow = joint(shoulder,0,-.29,0);
        elbow.rotation.x = -.18;
        limb(elbow,skinMaterial,.063,.36).position.y = -.145;
        oval(elbow,skinMaterial,0,-.355,0,.054,.098,.067);
        oval(elbow,skinMaterial,-side*.042,-.334,.039,.026,.057,.027);
        return shoulder;
    }
    function leg(side) {
        const hip = joint(customer,side*.125,1.342,0);
        limb(hip,pantsMaterial,.116,.59).position.y = -.202;
        const knee = joint(hip,0,-.438,0);
        hip.knee = knee;
        limb(knee,pantsMaterial,.096,.54).position.y = -.195;
        oval(knee,shoeMaterial,0,-.471,.065,.11,.073,.179);
        return hip;
    }
    const leftArm = arm(-1), rightArm = arm(1);
    const leftLeg = leg(-1), rightLeg = leg(1);
    detailCustomer(customer,head,skinMaterial,shirtMaterial,hairMaterial);

    customer.userData.walkParts = {

    leftArm: leftArm,
    rightArm: rightArm,

    leftLeg: leftLeg,
    rightLeg: rightLeg,

    walkTime:
        Math.random() * Math.PI * 2

};


    /* =====================================================
       CUSTOMER SIZE
    ===================================================== */

    const customerScale =
        0.92 +
        Math.random() * 0.16;


    customer.scale.set(
        customerScale,
        customerScale,
        customerScale
    );


    /* =====================================================
       CUSTOMER POSITION
    ===================================================== */

    customer.position.set(
        5.5,
        -0.36 * customerScale,
        4.5
    );
    customer.userData.groundY =
    customer.position.y;
    /* -------------------------
   CUSTOMER-SPECIFIC SPEED
------------------------- */

customer.userData.speed =
    3.4 +
    Math.random() * 0.4;


    /* =====================================================
       CUSTOMER STATE
    ===================================================== */

    customerState =
        "entering";


    customerTarget.copy(
        CUSTOMER_TARGET
    );


    customerMoving =
        false;


    customerLeaving =
        false;


    /* =====================================================
       STORE CUSTOMER
    ===================================================== */

    customerObject =
        customer;


    scene.add(
        customerObject
    );


    /* =====================================================
       GENERATE ORDER
    ===================================================== */

    

}

/* -------------------------
   GENERATE ORDER
------------------------- */

function updateCustomer(
    delta
) {

    if (
        !customerObject
    ) {

        return;

    }


    /*
        ENTERING
    */

   if (
    customerState ===
    "entering"
) {

    moveCustomerToTarget(
        delta
    );


    if (
        customerReachedTarget()
    ) {

        customerState =
            "waiting";


        
        customerObject.rotation.y = Math.PI + .24;

    }


    return;
}


    /*
        WAITING
    */

    if (
    customerState ===
    "waiting"
) {

    animateCustomerIdle(
        delta
    );

    return;
}
if (
    customerState ===
    "reacting"
) {

    if (
        !customerReacting
    ) {

        customerState =
            "leaving";

    }

    return;

}
    /*
        LEAVING
    */

    if (
        customerState ===
        "leaving"
    ) {

        moveCustomerToTarget(
            delta
        );


        if (
            customerReachedTarget()
        ) {

            removeCustomer();

        }

    }

}
/* =========================================================
   CUSTOMER REQUEST BUBBLE
========================================================= */

function showCustomerRequestBubble() {

    if (
        !customerObject ||
        !currentCustomer
    ) {
        return;
    }


    const canvas =
        document.createElement(
            "canvas"
        );

    canvas.width = 512;
    canvas.height = 160;


    const ctx =
        canvas.getContext("2d");


    /* Bubble */

    ctx.fillStyle =
        "rgba(255,255,255,0.96)";

    ctx.beginPath();

    ctx.roundRect(
        10,
        10,
        492,
        120,
        25
    );

    ctx.fill();


    /* Text */

    ctx.fillStyle =
        "#25221d";

    ctx.font =
        "bold 32px Arial";

    ctx.textAlign =
        "center";

    ctx.textBaseline =
        "middle";


    const text =
        `I'd like ${currentCustomer.quantity.toFixed(1)} kg of ${currentCustomer.vegetableName}`;


    ctx.fillText(
        text,
        canvas.width / 2,
        70
    );


    /* Texture */

    const texture =
        new THREE.CanvasTexture(
            canvas
        );


    const material =
        new THREE.SpriteMaterial({
            map: texture,
            transparent: true
        });


    const bubble =
        new THREE.Sprite(
            material
        );


    bubble.position.set(
        0,
        3.15,
        0
    );


    bubble.scale.set(
        3.2,
        1,
        1
    );


    customerObject.add(
        bubble
    );


    customerObject.userData.requestBubble =
        bubble;

}
function hideCustomerRequestBubble() {

    if (
        !customerObject ||
        !customerObject.userData.requestBubble
    ) {
        return;
    }


    customerObject.remove(
        customerObject.userData.requestBubble
    );


    customerObject.userData.requestBubble
        .material.dispose();

    customerObject.userData.requestBubble
        .material.map.dispose();


    customerObject.userData.requestBubble =
        null;

}
/* -------------------------
   MOVE CUSTOMER
------------------------- */

function moveCustomerToTarget(
    delta
) {

    if (
        !customerObject
    ) {

        return;

    }

    customerObject.rotation.z = 0;


    const currentPosition =
        customerObject.position;


    const direction =
        new THREE.Vector3();


    direction.subVectors(
        customerTarget,
        currentPosition
    );


    direction.y = 0;


    const distance =
        direction.length();


    if (
        distance < 0.05
    ) {

        return;

    }


    direction.normalize();


    const movement =
    (
        customerObject.userData.speed ||
        customerSpeed
    ) * delta;


    if (
        movement >= distance
    ) {

        currentPosition.x =
            customerTarget.x;

        currentPosition.z =
            customerTarget.z;

    } else {

        currentPosition.x +=
            direction.x *
            movement;

        currentPosition.z +=
            direction.z *
            movement;

    }


    /*
        Rotate customer
        toward destination.
    */

    customerObject.rotation.y =
        Math.atan2(
            direction.x,
            direction.z
        );
    animateCustomerWalk(
    delta
);

}

function animateCustomerWalk(delta) {

    if (
        !customerObject ||
        !customerObject.userData.walkParts
    ) {
        return;
    }

    const parts =
        customerObject.userData.walkParts;


    parts.walkTime +=
        delta * 7;


    const swing =
        Math.sin(
            parts.walkTime
        ) * 0.35;


    parts.leftArm.rotation.x =
        swing;

    parts.rightArm.rotation.x =
        -swing;


    parts.leftLeg.rotation.x =
        -swing;

    parts.rightLeg.rotation.x = swing;
    parts.leftLeg.knee.rotation.x = .45 * Math.max(0, Math.cos(parts.walkTime));
    parts.rightLeg.knee.rotation.x = .45 * Math.max(0, -Math.cos(parts.walkTime));

}
function animateCustomerIdle(delta) {

    if (
        !customerObject ||
        !customerObject.userData.walkParts
    ) {
        return;
    }


    const parts =
        customerObject.userData.walkParts;


    for (const limb of [parts.leftArm,parts.rightArm,parts.leftLeg,parts.rightLeg]) {
        limb.rotation.x = 0;
    }
    parts.leftLeg.knee.rotation.x = parts.rightLeg.knee.rotation.x = 0;
    if (
        parts.idleTime === undefined
    ) {

        parts.idleTime = 0;

    }


    parts.idleTime +=
        delta * 2.5;


    const breathing =
        Math.sin(
            parts.idleTime
        ) * 0.015;


    /*
        Subtle body breathing
    */

    customerObject.userData.idleOffset =
        breathing;


    const sway =
        Math.sin(
            parts.idleTime * 0.7
        ) * 0.025;


    customerObject.rotation.z =
        sway;

}
/* =========================================================
   CUSTOMER REACTION
========================================================= */

function startCustomerReaction() {

    if (
        !customerObject
    ) {
        return;
    }


    customerReacting =
        true;

    customerReactionTime =
        0;


    console.log(
        "Customer is happy with the order!"
    );

}

function updateCustomerReaction(
    delta
) {

    if (
        !customerObject ||
        !customerReacting
    ) {
        return;
    }


    customerReactionTime +=
        delta;


    /*
        Small happy bounce.
    */

    const bounce =
        Math.sin(
            customerReactionTime * 10
        ) * 0.025;


    customerObject.position.y =
        customerObject.userData.groundY +
        bounce;


    /*
        Small excited rotation.
    */

    customerObject.rotation.z =
        Math.sin(
            customerReactionTime * 8
        ) * 0.05;


    /*
        Reaction finished.
    */

    if (
        customerReactionTime >= 1.0
    ) {

        customerReacting =
            false;

        customerObject.rotation.z =
            0;

        customerObject.position.y =
            customerObject.userData.groundY;

    }

}
/* -------------------------
   CHECK TARGET
------------------------- */

function customerReachedTarget() {

    if (
        !customerObject
    ) {

        return false;

    }


    const dx =
        customerObject.position.x -
        customerTarget.x;


    const dz =
        customerObject.position.z -
        customerTarget.z;


    return (
        Math.sqrt(
            dx * dx +
            dz * dz
        ) < 0.08
    );

}


/* -------------------------
   FINISH CUSTOMER
------------------------- */

function finishCustomer() {

    if (
        !customerObject
    ) {

        return;

    }


    /*
        Start happy reaction.
    */

    startCustomerReaction();


    /*
        Stay at the cashier
        during the reaction.
    */

    customerState =
        "reacting";


    /*
        Exit position will be
        assigned after reaction.
    */

    customerTarget.set(
        5.5,
        0,
        5.5
    );

}

/* -------------------------
   REMOVE CUSTOMER
------------------------- */

