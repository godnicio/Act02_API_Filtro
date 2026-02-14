Vue.createApp({

data(){
    return{

        // Aquí se guardan los personajes de la API
        personajes:[],

        // Aquí guardamos las razas sin repetir
        listaRazas:[],

        // Raza seleccionada en el select
        raza:"all",

        // Personaje seleccionado para mostrar detalle
        seleccionado:null
    }
},

// mounted se ejecuta cuando la página ya cargó
mounted(){

    // Consumimos la API con fetch
    fetch("https://dragonball-api.com/api/characters?limit=10")
    .then(r=>r.json())
    .then(datos=>{

        // Guardamos los personajes
        this.personajes = datos.items;

        // Recorremos los personajes para sacar sus razas
        for(let i=0;i<this.personajes.length;i++){

            let r = this.personajes[i].race;

            // Si la raza no está en el arreglo, la agregamos
            if(!this.listaRazas.includes(r)){
                this.listaRazas.push(r);
            }
        }

    });

}

}).mount("#app");
