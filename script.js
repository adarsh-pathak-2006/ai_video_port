/* smooth scroll */

const lenis=new Lenis()

function raf(time){
lenis.raf(time)
requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

/* particles */

const canvas=document.getElementById("particles")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let particles=[]

for(let i=0;i<100;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speed:Math.random()*0.6
})
}

function animateParticles(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{
p.y-=p.speed
if(p.y<0)p.y=canvas.height

ctx.fillStyle="rgba(255,255,255,0.4)"
ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fill()
})

requestAnimationFrame(animateParticles)
}

animateParticles()

/* WebGL animation */

const scene=new THREE.Scene()

const camera=new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

const renderer=new THREE.WebGLRenderer({
canvas:document.getElementById("webgl"),
alpha:true
})

renderer.setSize(window.innerWidth,window.innerHeight)

camera.position.z=5

const geometry=new THREE.TorusKnotGeometry(1,0.3,100,16)

const material=new THREE.MeshBasicMaterial({wireframe:true})

const mesh=new THREE.Mesh(geometry,material)

scene.add(mesh)

function animate(){

requestAnimationFrame(animate)

mesh.rotation.x+=0.003
mesh.rotation.y+=0.004

renderer.render(scene,camera)

}

animate()