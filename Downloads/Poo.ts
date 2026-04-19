class AireAcondicionado{
    marca: string;
    codigo_Serie: number;
    estado: string []=["Apagado","Encendido"];
    constructor(codigo_Serie: number, marca: string ){
        this.codigo_Serie=codigo_Serie;
        this.marca=marca;
        this.estado=["Apagado"];
    }
    
    mostrarDatos(): void {
    console.log(`Marca: ${this.marca}`);
    console.log(`Codigo De Serie: ${this.codigo_Serie}`);
    console.log(`Marca: ${this.estado}`);
    }
}