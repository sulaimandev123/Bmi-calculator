const btn = document.getElementById('btn')
const display = document.getElementById('rt')
const condition = document.getElementById('condition')
const erroel = document.getElementById('erro')

let resetTime;
function calculate(){
  const height = document.getElementById('hg').value / 100
  const weight = document.getElementById('wg').value
  const bmi = weight / (height * height)
  display.value = bmi
  console.log(bmi)
  if (bmi < 18.5){
    condition.textContent = "under weight"
  }else if (bmi >= 18.5 && bmi < 24.9){
    condition.textContent = "normal weight"
  }else if (bmi >=24.9 && bmi < 29.9 ){
    condition.textContent = "over weight"
  }else if (bmi >= 30){
    condition.textContent = "obesity"
  }
  clearTimeout(resetTime)
  resetTime = setTimeout(()=>{
    condition.textContent = ""
    display.value = ""
  },3000)
}
btn.addEventListener('click', calculate)