var taskName=document.querySelector('#taskName')
var btn=document.querySelector('#btn')
var tasklist=document.querySelector('#tasklist')
btn.addEventListener('click',()=>{
    let tmp=taskName.value
    if(tmp){
        let pEle=document.createElement('p')
        pEle.innerHTML=tmp
        pEle.addEventListener('click',()=>{
            pEle.classList.toggle('Completed')
        })
        tasklist.appendChild(pEle)
        taskName.value=''
    }
})