import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { VentaCombustible } from '../venta-combustible/venta-combustible.entity';

@Entity()
export class UsuarioComprador {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  cedula: string;

  @Column({ unique: true })
  email: string;

  @Column()
  telefono: string;

  @Column({ default: false })
  aplicaSubsidio: boolean;

  @CreateDateColumn()
  creadoEn: Date;

  @OneToMany(() => VentaCombustible, venta => venta.comprador)
  compras: VentaCombustible[];
}
