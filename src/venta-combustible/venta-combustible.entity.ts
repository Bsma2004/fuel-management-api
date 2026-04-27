import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';
import { UsuarioComprador } from '../usuario-comprador/usuario-comprador.entity';

@Entity()
export class VentaCombustible {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => EstacionServicio, estacion => estacion.ventas)
  @JoinColumn({ name: 'estacionId' })
  estacion: EstacionServicio;

  @ManyToOne(() => UsuarioComprador, comprador => comprador.compras)
  @JoinColumn({ name: 'compradorId' })
  comprador: UsuarioComprador;

  @Column('decimal', { precision: 10, scale: 2 })
  litros: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precioUnitario: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column({ default: false })
  subsidioAplicado: boolean;

  @CreateDateColumn()
  fecha: Date;
}
