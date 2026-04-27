import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Distribuidor } from '../distribuidor/distribuidor.entity';
import { SolicitudAbastecimiento } from '../solicitud-abastecimiento/solicitud-abastecimiento.entity';
import { VentaCombustible } from '../venta-combustible/venta-combustible.entity';

@Entity()
export class EstacionServicio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  direccion: string;

  @Column()
  ciudad: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  inventarioActual: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precioVenta: number;

  @CreateDateColumn()
  creadoEn: Date;

  @ManyToOne(() => Distribuidor, distribuidor => distribuidor.estacionesServicio)
  @JoinColumn({ name: 'distribuidorId' })
  distribuidor: Distribuidor;

  @OneToMany(() => SolicitudAbastecimiento, solicitud => solicitud.estacion)
  solicitudesAbastecimiento: SolicitudAbastecimiento[];

  @OneToMany(() => VentaCombustible, venta => venta.estacion)
  ventas: VentaCombustible[];
}
