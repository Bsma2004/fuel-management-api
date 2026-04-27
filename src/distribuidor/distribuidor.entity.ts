import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { EstacionServicio } from '../estacion-servicio/estacion-servicio.entity';
import { SolicitudAbastecimiento } from '../solicitud-abastecimiento/solicitud-abastecimiento.entity';

@Entity()
export class Distribuidor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  nit: string;

  @Column()
  ciudad: string;

  @Column('decimal', { precision: 10, scale: 2 })
  capacidadTanques: number;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  creadoEn: Date;

  @OneToMany(() => EstacionServicio, estacion => estacion.distribuidor)
  estacionesServicio: EstacionServicio[];

  @OneToMany(() => SolicitudAbastecimiento, solicitud => solicitud.distribuidor)
  solicitudesAbastecimiento: SolicitudAbastecimiento[];
}
