// ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

// CAMARA
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 2, 5);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;

document.body.appendChild(renderer.domElement);

// CONTROLES
const controls = new THREE.OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;

// ====================
// LUCES
// ====================
// Luz ambiental
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.5
);
scene.add(ambientLight);

// Luz puntual
const pointLight = new THREE.PointLight(
    0xffffff,
    1.5
);

pointLight.position.set(5, 8, 5);

scene.add(pointLight);
const pisoGeometry = new THREE.PlaneGeometry(50, 50);

const pisoMaterial = new THREE.MeshStandardMaterial({
    color: 0x4b2e1f // café oscuro
});

const piso = new THREE.Mesh(
    pisoGeometry,
    pisoMaterial
);

piso.rotation.x = -Math.PI / 2;
piso.position.y = -0.5;

scene.add(piso);

// ====================
// CARGAR GLB
// ====================

const loader = new THREE.GLTFLoader();

loader.load(
    "silla_radio_nacional.glb",

    function (gltf) {

        const modelo = gltf.scene;

        modelo.position.set(
            0,
            1.6,
            0
        );

        modelo.scale.set(
            5,
            5,
            5
        );

        scene.add(modelo);

        console.log("Modelo cargado");

    },

    undefined,

    function (error) {

        console.error(error);

    }
);

// ====================
// ANIMACION
// ====================

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(
        scene,
        camera
    );
}

animate();

// ====================
// RESPONSIVE
// ====================

window.addEventListener(
    "resize",
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);