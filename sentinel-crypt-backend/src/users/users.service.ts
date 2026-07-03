import { 
    Injectable,
    //Importo excepciones de nestjs
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';

//Importo el "esquema" de mongoose de la coleccion usuario y el dto para crear un usuario
import { User } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

//importo herramientas de mongoose
import { Model, isValidObjectId } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';



@Injectable()
export class UsersService {

    //Creo el constructor para inyectar el modelo de usuario
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
    ) {}

    //------------------------------------------------------------------------------
    //METODOS PARA FACILITAR LA BUSQUEDA E INTERMEDIOS
    //------------------------------------------------------------------------------

    /**
     * Metodo para buscar un usuario por email
     * @param email Email del usuario
     * @returns Usuario encontrado sin la contraseña
     */
    async findUserByEmail(email: string): Promise<User | null> {
        const user = await this.userModel.findOne({ email });
        if (!user) {
            return null;
        }
        return user;
    }

    /**
     * Metodo para buscar un usuario por username
     * @param username Username del usuario
     * @returns Usuario encontrado sin la contraseña
     */
    async findUserByUsername(username: string): Promise<User | null> {
        const user = await this.userModel.findOne({ username });
        if (!user) {
            return null;
        }
        return user;
    }

    //------------------------------------------------------------------------------
    //METODOS QUE LLAMO DIRECTAMENTE EN LA PETICION HTTP DE CONTROLLER
    //------------------------------------------------------------------------------

    /**
     * Metodo para registrar un nuevo usuario en la Base de datos
     * @param createUserDto Dto para verificar los datos de registro
     * @returns Usuario registrado sin la contraseña 
     */
    async registerNewUser(createUserDto: CreateUserDto): Promise<any> {

        //Verifico si ya existe el usuario ya sea por email o por username
        const userByEmail = await this.findUserByEmail(createUserDto.email);
        const userByUsername = await this.findUserByUsername(createUserDto.username);
        
        if (userByEmail || userByUsername) {
            throw new BadRequestException('Usuario con el email o username especificado ya existe');
        }
        
        const user = new this.userModel(createUserDto);
        const savedUser = await user.save();
        
        // Excluir passwordHash usando destructuring
        const { passwordHash, ...userWithoutPassword } = savedUser.toObject();
        
        return userWithoutPassword;
    }

    async verifyUsernameAviability(username: string): Promise<boolean> {
        const user = await this.findUserByUsername(username);
        return !user;
    }


}
