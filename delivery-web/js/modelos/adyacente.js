class Adyacente{
    constructor(indie,peso){
        this.indice=this.indice;
        this.peso=peso;
    }
}
class GrafoPesado{
    constructor()
    {
        this.vertice=[];
        this.adyacencia=[];
    }
    //verificar vertice
    getPosicion(vertice){
        return this.vertice.indexOf(vertice);
    }
    validarVertice(v)
    {
        if(this.getPosicion(v)==-1)
        {
           throw new Error("Vertice no existe");
        }
    }

    //insertar vertice 
    insertarVertice(v) {
        if (this.getPosicion(v) !== -1) {
        throw new Error("Vertice ya existe");
        }

        this.vertices.push(v);
        this.adyacencia.push([]);
    }
    //insertar peso 
    insertarArista(origen, destino, peso) {
        this.validarVertice(origen);
        this.validarVertice(destino);

        let posO = this.getPosicion(origen);
        let posD = this.getPosicion(destino);

        if (this.existeArista(origen, destino)) {
        throw new Error("Arista ya existe");
        }
        this.adyacencia[posO].push(new Adyacente(posD, peso));

        if (posO !== posD) {
        this.adyacencia[posD].push(new Adyacente(posO, peso));
        }
    }
    //existe arista 
     existeArista(origen, destino) {
            let posO = this.getPosicion(origen);
            let posD = this.getPosicion(destino);

            return this.adyacencia[posO].some(a => a.indice === posD);
   }
   grado(v) {
        let pos = this.getPosicion(v);
        return this.adyacencia[pos].length;
    }
}