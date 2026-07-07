//Importo las clases necesarias de NestJS para crear filtros de excepciones
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

//Filtro para capturar todas las excepciones HTTP y transformarlas a un formato estandarizado
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  //Metodo que se ejecuta cuando ocurre una excepcion HTTP
  catch(exception: HttpException, host: ArgumentsHost) {
    //Obtengo el contexto HTTP y la respuesta
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    //Mensaje por defecto en caso de error
    let message = 'Error interno del servidor';
    let type = 'internal_error';

    //Determino el tipo de error basado en el codigo de estado HTTP
    if (status === HttpStatus.BAD_REQUEST) {
      type = 'bad_request';
    } else if (status === HttpStatus.UNAUTHORIZED) {
      type = 'unauthorized';
    } else if (status === HttpStatus.FORBIDDEN) {
      type = 'forbidden';
    } else if (status === HttpStatus.NOT_FOUND) {
      type = 'not_found';
    } else if (status === HttpStatus.CONFLICT) {
      type = 'conflict';
    } else if (status === HttpStatus.UNPROCESSABLE_ENTITY) {
      type = 'unprocessable_entity';
    }

    //Extraigo el mensaje de la excepcion
    let errors: any[] = [];
    if (typeof exceptionResponse === 'string') {
      //Si la respuesta es un string, uso ese como mensaje
      message = exceptionResponse;
    } else if (typeof exceptionResponse === 'object') {
      //Si es un objeto, extraigo el mensaje de la propiedad message
      const responseObj = exceptionResponse as any;
      if (responseObj.message) {
        if (Array.isArray(responseObj.message)) {
          //Si es un array de mensajes, los junto en un solo string
          message = responseObj.message.join(', ');
        } else {
          //Si es un string, lo uso directamente
          message = responseObj.message;
        }
      }
      //Si hay un array de errores, lo guardo para incluirlo en la respuesta
      if (responseObj.errors && Array.isArray(responseObj.errors)) {
        errors = responseObj.errors;
      }
    }

    //Envio la respuesta con el formato estandarizado {code, type, message, errors}
    const responseBody: any = {
      code: status,
      type,
      message,
    };
    
    //Si hay errores de validacion, los incluyo en la respuesta
    if (errors.length > 0) {
      responseBody.errors = errors;
    }
    
    response.status(status).json(responseBody);
  }
}
