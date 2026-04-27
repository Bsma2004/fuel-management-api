import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Distribuidor } from '../distribuidor/distribuidor.entity';
import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';

@Entity()
export class SolicitudAbastecimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Distribuidor, distribuidor => distribuidor.solicitudesAbastecimiento)
  @JoinColumn({ name: 'distribuidorId' })
  distribuidor: Distribuidor;

  @ManyToOne(() => EstacionServicio, estacion => estacion.solicitudesAbastecimiento)
  @JoinColumn({ name: 'estacionId' })
  estacion: EstacionServicio;

  @Column('decimal', { precision: 10, scale: 2 })
  cantidadSolicitada: number;

  @Column({ default: 'pendiente' })
  estado: string;

  @CreateDateColumn()
  fechaSolicitud: Date;
}
