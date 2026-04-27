import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class EntidadReguladora {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  pais: string;

  @Column('decimal', { precision: 10, scale: 2 })
  valorDecretoCombustible: number;

  @Column({ nullable: true })
  descripcion: string;

  @CreateDateColumn()
  creadoEn: Date;
}
