let n=0
let m=1

let anim = document.getElementById('anim')

const intervalo = setInterval(() => {
    n += 1;
    let anim_n = document.createElement('img')
    anim_n.src= `img/load_${n}.gif`
    anim_n.id= `anim_${n}`
    anim_n.className = 'anim'
    anim.appendChild(anim_n)
  if (n >= 6) {
    clearInterval(intervalo);
  }
}, 400);

const msg_interval = setInterval(() => {
  let msg_m = document.getElementById(`msg_${m}`)
  m += 1
  let msg_l = document.getElementById(`msg_${m}`)
  msg_m.hidden = true
  msg_l.hidden = false
  if(m>=9){
    clearInterval(msg_interval);
    setTimeout(() => {
    let load = document.getElementById('load')
    load.hidden = true
    let conf = document.getElementById('conf')
    conf.hidden = false
    }, 2000)
  }
},2000)