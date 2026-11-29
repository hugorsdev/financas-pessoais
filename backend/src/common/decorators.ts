import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, ValidateBy, ValidateIf } from 'class-validator';
import { dataValida } from './datas.js';

export function IsData() {
  return ValidateBy({
    name: 'isData',
    validator: {
      validate: dataValida,
      defaultMessage: (args) => `${args?.property} deve ser uma data válida no formato AAAA-MM-DD`,
    },
  });
}

/** Texto obrigatório, sem espaços nas pontas. */
export function Texto() {
  return applyDecorators(
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsString(),
    IsNotEmpty(),
    MaxLength(200),
  );
}

export function ValorCentavos() {
  return applyDecorators(IsInt(), Min(1), Max(2_000_000_000));
}

/** Campo que pode ser omitido, mas não aceita null. */
export function Opcional() {
  return ValidateIf((_, valor) => valor !== undefined);
}
