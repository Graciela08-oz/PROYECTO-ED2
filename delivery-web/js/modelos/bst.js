//arbol binario de busqueda
class NodoBST extends ArbolBinario{
   constructor(valor){
   this.valor=valor;
   this.izquierda=null;
   this.derecha=null;
   }
}
// ARBOL BINARIO DE BUSQUEDA

class BST{
    constructor(){
        this.raiz=null;
    }

    esNodoVacio(nodo)
    {
       return nodo==null;
    }

    esArbolVacio()
    {
        return this.raiz==null;
    }

    crearNodo(valor)
    {
      return new NodoBST(valor);
    }
    //INSERTAR
     insertar(valor) {
    this.raiz = this.insertarRec(this.raiz, valor);
    }
    insertarRec(nodo,valor)
    {
        if(this.esNodoVacio(nodo))
        {
            return new NodoBST(valor);
        }

        if(valor <nodo.valor)
        {
            nodo.izquierda=this.insertarRec(nodo.izquierda,valor);
        }else if(valor> nodo.valor)
        {
            nodo.derecha= this.insertarRec(nodo.derecha,valor);
        }
        return nodo;
    }
    //BUSCAR 
    buscar(valor)
    {
      return this.buscar(this.raiz,valor);
    }
    buscar(nodo,valor)
    {
        if(this.esNodoVacio(nodo)) return false;

        if(valor==nodo.valor)
        {
            return true;
        }

        if(valor<nodo.valor)
        {
            return this.buscar(nodo.izquierda,valor);
        }
        else
        {
            
            return this.buscar(nodo.derecha,valor);
        }
    }
    //ALTURA
    altura(nodo = this.raiz) {
        if (this.esNodoVacio(nodo)) return 0;

        let izq = this.altura(nodo.izquierda);
        let der = this.altura(nodo.derecha);

        return Math.max(izq, der) + 1;
    }
    //CONTAR NODOS 
    contar(nodo = this.raiz) {
            if (this.esNodoVacio(nodo)) return 0;

            return 1 +
            this.contar(nodo.izquierda) +
            this.contar(nodo.derecha);
   }
   //INORDEN 
    inOrden() {
        const res = [];
        this.inOrden(this.raiz, res);
        return res;
    }

    inOrden(nodo, res) {
        if (this.esNodoVacio(nodo)) return;

        this.inOrden(nodo.izquierda, res);
        res.push(nodo.valor);
        this.inOrden(nodo.derecha, res);
    }
}
