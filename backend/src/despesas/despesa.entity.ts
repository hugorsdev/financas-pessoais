import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export const STATUS_DESPESA = ['pendente', 'pago'] as const;
export type StatusDespesa = (typeof STATUS_DESPESA)[number];

@Entity('despesas')
export class Despesa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  descricao: string;

  @Column({ type: 'varchar', length: 200 })
  categoria: string;

  @Column({ type: 'integer' })
  valorCentavos: number;

  @Column({ type: 'varchar', length: 10 })
  vencimento: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  dataPagamento: string | null;

  @Column({ type: 'varchar', length: 10 })
  status: StatusDespesa;
}
