import { 
    Injectable,
    //Importo excepciones de nestjs
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';

//Importo el "esquema" de mongoose de la coleccion usuario y el dto para crear un usuario
import { User } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

//importo herramientas de mongoose
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';



@Injectable()
export class UsersService {

    //Creo el constructor para inyectar el modelo de usuario
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
    ) {}

    //------------------------------------------------------------------------------
    //METODOS QUE HACEN LA FUNCION DE INTERMEDIO O HERRAMIENTA
    //------------------------------------------------------------------------------

    /**
     * Metodo para buscar un usuario por email
     * @param email Email del usuario
     * @returns Usuario encontrado 
     */
    private async findUserByEmail(email: string): Promise<User | null> {
        const user = await this.userModel.findOne({ email });
        if (!user) {
            return null;
        }
        return user;
    }

    /**
     * Metodo para buscar un usuario por username
     * @param username Username del usuario
     * @returns Usuario encontrado 
     */
    private async findUserByUsername(username: string): Promise<User | null> {
        const user = await this.userModel.findOne({ username });
        if (!user) {
            return null;
        }
        return user;
    }

    /**
     * Metodo para verificar si un string es un email
     * @param email String a verificar
     * @returns Booleano indicando si es un email o no
     */
    private isEmail(email: string): boolean {
        //Verifica si contine una @ y si despues tiene puntos el email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    //------------------------------------------------------------------------------
    //METODOS QUE LLAMO DIRECTAMENTE EN LA PETICION HTTP DE CONTROLLER
    //------------------------------------------------------------------------------

    /**
     * Metodo para registrar un nuevo usuario en la Base de datos
     * @param createUserDto Dto para verificar los datos de registro
     * @returns Usuario registrado sin la contraseña 
     */
    public async createUser(createUserDto: any): Promise<any> {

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

    /**
     * Metodo para verificar si un username esta disponible
     * @param username Username a verificar
     * @returns Objeto con un booleando "available" y el mensaje indicativo si el username esta disponible o no
     */
    public async verifyUsernameAviability(username: string): Promise<any> {
        //Verifico si el username esta ya registrado en la bd
        const user = await this.findUserByUsername(username);
        const isAvailable = !user;
        
        //Devuelvo el booleando si esta disponible o no + un mensaje
        return {
            available: isAvailable,
            message: isAvailable 
                ? `Nombre de '${username}' disponible`
                : `El nombre de '${username}' ya está registrado`
        };
    }

    /**
     * Metodo para buscar un usuario por sus credenciales para poder iniciar sesion (Ya sea por email o username)
     * @param loginUserDto Dto para verificar las credenciales de inicio de sesion
     * @returns Usuario encontrado sin la contraseña
     */
    public async findUserByCredentials(loginUserDto: LoginUserDto){
        //Verifico si el campo user es un email o un username 
        if (this.isEmail(loginUserDto.user)) {
            const user = await this.findUserByEmail(loginUserDto.user);

            //Si no existe el usuario envio un error 404
            if (!user) throw new NotFoundException('Email o contraseña incorrectos');
            
            return user;
        } else {
            const user = await this.findUserByUsername(loginUserDto.user);

            //Si no existe el usuario envio un error 404
            if (!user) throw new NotFoundException('Nombre de usuario o contraseña incorrectos');
            
            
            return user;
        }
    }


}
