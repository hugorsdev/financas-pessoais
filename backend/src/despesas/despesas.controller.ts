import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { DespesasService } from './despesas.service.js';
import { AtualizarDespesaDto, CriarDespesaDto, FiltroDespesasDto, PagarDto } from './dto/despesa.dto.js';

@ApiTags('despesas')
@Controller('despesas')
export class DespesasController {
  constructor(private readonly despesas: DespesasService) {}

  @Get()
  listar(@Query() filtro: FiltroDespesasDto) {
    return this.despesas.listar(filtro);
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.despesas.buscar(id);
  }

  @Post()
  criar(@Body() dto: CriarDespesaDto) {
    return this.despesas.criar(dto);
  }

  @Patch(':id')
  atualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: AtualizarDespesaDto) {
    return this.despesas.atualizar(id, dto);
  }

  @Patch(':id/pagar')
  pagar(@Param('id', ParseIntPipe) id: number, @Body() dto: PagarDto) {
    return this.despesas.pagar(id, dto?.dataPagamento);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.despesas.remover(id);
  }
}
