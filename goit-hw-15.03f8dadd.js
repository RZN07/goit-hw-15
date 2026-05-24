let e=document.getElementById("username"),t=document.getElementById("password"),a=document.getElementById("saveBtn"),o=localStorage.getItem("formUsername"),l=localStorage.getItem("formPassword");o&&(e.value=o),l&&(t.value=l),a.addEventListener("click",()=>{localStorage.setItem("formUsername",e.value),localStorage.setItem("formPassword",t.value)});
//# sourceMappingURL=goit-hw-15.03f8dadd.js.map
