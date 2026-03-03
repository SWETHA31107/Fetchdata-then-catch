
         function btn(){
            
                    const load=document.getElementById("load")
                    const error=document.getElementById("error")
                    const ans=document.getElementById("ans")
            
                    error.innerText=""
                    ans.innerText=""
                    ans.classList.add("rounded-lg")
                    load.classList.remove("hidden")
                    load.className="text-orange-900 font-bold"

                    // fetch link
                    fetch("https://baconipsum.com/api/?type=all")
                    .then((res)=>{
                        if(!res.ok){ 
                            throw new Error("Network error")
                         }
                        return res.json();
                    })
                    .then(data=>{
                            load.classList.add("hidden")
                            for(let i=0;i<data.length;i++){
                                const p=document.createElement("p")
                                p.textContent=data[i];
                                p.className="p-2 md:p-5 m-2 bg-rose-400 text-white"
                                ans.appendChild(p)
                            }
                    })
                    
                    .catch(err=>{
                        load.classList.add("hidden")
                        error.innerText="It is an error!"
                    })
         }
        