import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export const STATUS_RECEITA = ['pendente', 'recebido'] as const;
export type StatusReceita = (typeof STATUS_RECEITA)[number];

@Entity('receitas')
export class Receita {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  descricao: string;

  @Column({ type: 'varchar', length: 200 })
  cliente: string;

  @Column({ type: 'integer' })
  valorCentavos: number;

  @Column({ type: 'varchar', length: 10 })
  dataTrabalho: string;

  @Column({ type: 'varchar', length: 10 })
  dataPrevistaPagamento: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  dataRecebimento: string | null;

  @Column({ type: 'varchar', length: 10 })
  status: StatusReceita;
}
