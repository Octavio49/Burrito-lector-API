import { Body, Controller, Delete, Get, Request, Param, ParseIntPipe, Patch, Post, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiConsumes, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";
import { FileInterceptor } from "@nestjs/platform-express";
import { BookService } from "./book.service";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";
import { AuthGuard } from "src/auth/auth.guard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/roles.decorator";
import { Role } from "src/enum/role";
import { Book } from "./entities/book.entity";
import { multerConfig } from "src/multer.config";
import { Genre } from "src/enum/Genre";

@ApiTags('Book')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {

  }

  @ApiOperation({ summary: 'Create a book', description: 'Requires ADMIN or EDITOR role' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        editorial: { type: 'string' },
        authors: { type: 'string' },
        genre: { type: 'string', enum: Object.values(Genre) },
        synopsis: { type: 'string' },
        portada: { type: 'string', format: 'binary' }
      }
    }
  })
  @ApiCreatedResponse({ type: Book, description: 'Book created successfully' })
  @ApiBadRequestResponse({ description: 'Missing fields or invalid genre' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Requires ADMIN or EDITOR role' })
  @Roles(Role.ADMIN, Role.EDITOR)
  @Post()
  @UseInterceptors(FileInterceptor('portada', multerConfig))
  //Antes de que el controlador maneje la solicitud, el interceptor de archivos procesa el campo 'portada' y lo guarda según la configuración de multerConfig. 
  //Luego, el controlador puede acceder al archivo a través del decorador @UploadedFile() y obtener su ruta para guardarla en la base de datos junto con los demás datos del libro.
  create(@Body() createBookDto: CreateBookDto, @UploadedFile() file: Express.Multer.File) {
    const portada = file ? file.path.replace(/\\/g, '/') : undefined;
    return this.bookService.create(createBookDto, portada);
  }

  @ApiOperation({ summary: 'Get all books' })
  @ApiOkResponse({ type: [Book], description: 'List of all books' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @Get()
  findAll() {
    return this.bookService.findAll();
  }

  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiOkResponse({ type: Book, description: 'Book found' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.bookService.findOne(id, req.user.id, req.user.role);
  }

  @ApiOperation({ summary: 'Update a book', description: 'Requires ADMIN or EDITOR role' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        editorial: { type: 'string' },
        authors: { type: 'string' },
        genre: { type: 'string', enum: Object.values(Genre) },
        synopsis: { type: 'string' },
        portada: { type: 'string', format: 'binary' }
      }
    }
  })
  @ApiOkResponse({ type: Book, description: 'Book updated successfully' })
  @ApiBadRequestResponse({ description: 'Missing fields or invalid genre' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  @ApiForbiddenResponse({ description: 'Requires ADMIN or EDITOR role' })
  @Roles(Role.ADMIN, Role.EDITOR)
  @Patch(':id')
  @UseInterceptors(FileInterceptor('portada', multerConfig))
  update(@Param('id', ParseIntPipe) id: number, @Body() updateBookDto: UpdateBookDto, @UploadedFile() file: Express.Multer.File) {
    const portada = file ? file.path.replace(/\\/g, '/') : undefined;
    return this.bookService.update(id, updateBookDto, portada);
  }

  @ApiOperation({ summary: 'Delete a book', description: 'Requires ADMIN or EDITOR role' })
  @ApiOkResponse({ description: 'Book deleted successfully' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  @ApiForbiddenResponse({ description: 'Requires ADMIN or EDITOR role' })
  @Roles(Role.ADMIN, Role.EDITOR)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bookService.remove(id);
  }
}