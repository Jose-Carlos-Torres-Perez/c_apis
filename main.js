

const respuesta=document.getElementById('respuesta')

let llave='';
let estado='';

const login=document.getElementById('login');


if(login){
    login.addEventListener('click',function(){

const email =document.getElementById('email').value
const password=document.getElementById('password').value
    const opciones ={
    method:'POST',
    headers:{
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    },
        body: JSON.stringify({
            email:email,
            password:password
        })
    }

fetch('http://localhost:8000/api/sesion',opciones)

    .then(respuesta=>respuesta.json())
    .then(data=>{console.log(data);
        console.log(data.status)
        
        
        
        if (data.status===200) {
            llave=data.token.replace(/^"|"$/g, '');

           localStorage.setItem('llave',llave)
            window.location.href= "index.php";
                       
     }
        

       else{
        const mensaje=document.getElementById('mensaje').innerText=data.message
        
        }
         
})
})
}

const verllave=document.getElementById('verllave').addEventListener('click',function(){
    const llave =localStorage.getItem('llave');
    
    
            
            const contenedor=document.getElementById('contenedor')
            const lista=document.createElement('ul')
            const elemento=document.createElement('li')
            contenedor.innerHTML='';
            contenedor.appendChild(lista)

             const empleados={
        method:'GET',
    headers:{
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization':`Bearer ${llave}`
    }}

 
     fetch('http://localhost:8000/api/empleados',empleados)
    .then(resEmpleado=>resEmpleado.json())
    .then(dataEmpleado=>{console.log("los empleados :",dataEmpleado);

        dataEmpleado.forEach(jk=> {
           const elemento=document.createElement('li')
           elemento.innerText=jk.nombres
           lista.appendChild(elemento) 
            
        });
    })
    .catch(error => {
                console.log("ERROR EMPLEADOS:", error);
            });
    
    
})

    