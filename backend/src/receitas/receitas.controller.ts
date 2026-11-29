import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AtualizarReceitaDto, CriarReceitaDto, FiltroReceitasDto, ReceberDto } from './dto/receita.dto.js';
import { ReceitasService } from './receitas.service.js';

@ApiTags('receitas')
@Controller('receitas')
export class ReceitasController {
  constructor(private readonly receitas: ReceitasService) {}

  @Get()
  listar(@Query() filtro: FiltroReceitasDto) {
    return this.receitas.listar(filtro);
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.receitas.buscar(id);
  }

  @Post()
  criar(@Body() dto: CriarReceitaDto) {
    return this.receitas.criar(dto);
  }

  @Patch(':id')
  atualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: AtualizarReceitaDto) {
    return this.receitas.atualizar(id, dto);
  }

  @Patch(':id/receber')
  receber(@Param('id', ParseIntPipe) id: number, @Body() dto: ReceberDto) {
    return this.receitas.receber(id, dto?.dataRecebimento);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.receitas.remover(id);
  }
}
