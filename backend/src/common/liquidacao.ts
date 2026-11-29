import { BadRequestException } from '@nestjs/common';
import { hoje } from './datas.js';

/**
 * Mantém status e data de liquidação (recebimento/pagamento) coerentes:
 * liquidado sempre tem data; pendente nunca tem.
 */
export function resolverLiquidacao<S extends string>(
  liquidado: S,
  pedido: { status?: S | 'pendente'; data?: string },
  atual: { status: S | 'pendente'; data: string | null } = { status: 'pendente', data: null },
): { status: S | 'pendente'; data: string | null } {
  if (pedido.status === 'pendente' && pedido.data) {
    throw new BadRequestException(`Um registro pendente não pode ter data de liquidação`);
  }
  const status = pedido.status ?? (pedido.data ? liquidado : atual.status);
  if (status === 'pendente') return { status, data: null };
  return { status, data: pedido.data ?? atual.data ?? hoje() };
}
