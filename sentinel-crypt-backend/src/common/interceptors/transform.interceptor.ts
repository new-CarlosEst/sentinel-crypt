//Importo los decoradores y clases necesarias de NestJS para crear interceptores
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

//Interfaz para estandarizar el formato de respuesta de todas las peticiones exitosas
export interface Response<T> {
  code: number;
  type: string;
  data: T;
}

//Interceptor para transformar todas las respuestas de la API a un formato estandarizado
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  //Metodo que intercepta la respuesta antes de enviarla al cliente
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    //Obtengo el objeto de respuesta HTTP para acceder al codigo de estado
    const response = context.switchToHttp().getResponse();
    const statusCode = response.statusCode;

    //Determino el tipo de respuesta basado en el codigo de estado HTTP
    let type = 'ok';
    if (statusCode >= 200 && statusCode < 300) {
      if (statusCode === 201) type = 'created';
      else if (statusCode === 204) type = 'no_content';
      else type = 'ok';
    }

    //Transformo la respuesta al formato estandarizado {code, type, data}
    return next.handle().pipe(
      map((data) => ({
        code: statusCode,
        type,
        data,
      })),
    );
  }
}
