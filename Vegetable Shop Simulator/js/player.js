let camera;

const player = {

    position:
        new THREE.Vector3(
            0,
            1.7,
            4.5
        ),

    speed: 4.5,

    yaw: 0,

    pitch: 0

};


const keys = {

    w: false,
    a: false,
    s: false,
    d: false

};


function createPlayer() {

    camera =
        new THREE.PerspectiveCamera(
            70,
            window.innerWidth /
            window.innerHeight,
            0.1,
            100
        );

    camera.position.copy(
        player.position
    );

    scene.add(
        camera
    );

}


function isInsideCounter(x, z) {

    return (
        x > -3.2 &&
        x < 3.2 &&
        z > -2.5 &&
        z < -1.1
    );

}


function isInsideVegetableArea(x, z) {

    return (
        x > -7.2 &&
        x < 7.2 &&
        z > -6.5 &&
        z < -5.0
    );

}


function canMoveTo(x, z) {

    /* Shop boundaries */

    if (x < -7.4)
        return false;

    if (x > 7.4)
        return false;

    if (z < -4.7)
        return false;

    if (z > 6.5)
        return false;


    /* Counter collision */

    if (
        isInsideCounter(
            x,
            z
        )
    ) {

        return false;

    }


    return true;

}


function updatePlayer(delta) {

    const direction =
        new THREE.Vector3();


    const forward =
        new THREE.Vector3(
            -Math.sin(
                player.yaw
            ),
            0,
            -Math.cos(
                player.yaw
            )
        );


    const right =
        new THREE.Vector3(
            Math.cos(
                player.yaw
            ),
            0,
            -Math.sin(
                player.yaw
            )
        );


    if (keys.w)
        direction.add(
            forward
        );


    if (keys.s)
        direction.sub(
            forward
        );


    if (keys.d)
        direction.add(
            right
        );


    if (keys.a)
        direction.sub(
            right
        );


    if (
        direction.lengthSq() >
        0
    ) {

        direction.normalize();


        const movement =
            direction.multiplyScalar(
                player.speed *
                delta
            );


        const nextX =
            player.position.x +
            movement.x;


        const nextZ =
            player.position.z +
            movement.z;


        if (
            canMoveTo(
                nextX,
                player.position.z
            )
        ) {

            player.position.x =
                nextX;

        }


        if (
            canMoveTo(
                player.position.x,
                nextZ
            )
        ) {

            player.position.z =
                nextZ;

        }

    }


    camera.position.copy(
        player.position
    );


    camera.rotation.set(player.pitch, player.yaw, 0, "YXZ");
}
