import { lang } from "../../../utils/i18n";

export const i18n = {
    [lang.en]: {
        "login": {
            "sessionExpired": "Your session has expired. Please log in again.",
            "title": "Log into your account",
            "text": "Connect to access the Tickets panel.",
            "invalidToken": "The code is incorrect.",
            "expiredToken": "The code has expired. Resend and try again.",
            "placeholder": {
                "email": "Enter your email",
                "password": "Type your password"
            },
            "resendToken": "Resend code",
            "alert": {
                "tooManyRequests": "Too many login attempts. Please try again later.",
                "resendToken": "Code resent! If you can't find it, check the spam folder."
            },
            "notFound": "User or password not found",
            "forgottenPassword": "I forgot my password",
            "noAccount": "Don't have an account?",
            "navLink": "Register",
            "button": "Continue",
            "enter": "Enter",
            "twoFactorTitle": "We sent a code to your email",
            "twoFactorText": "Enter the 6-digit code we sent to your email below",
            "back": "Back",
            "needHelp": "Need help?",
            "talkToUs": "Talk to us",
            "forgot": {
                "title": "Reset your password",
                "text": "We will send an email with instructions to change your password.",
                "alert": {
                    "notFound": "User not found.",
                    "emailSent": "Email sent for access recovery."
                },
                "button": "Send",
                "navLink": "Log into the platform"
            },
            "emailValidation": "Include an \"@\" in the email address. \"{{email}}\" is missing an \"@\"."
        },
        "register": {
            "title": "Register",
            "text": "Enter your data and create your account on the Tickets panel.",
            "input": {
                "label": {
                    "firstName": "Name",
                    "lastName": "Last Name",
                    "email": "E-mail",
                    "birthday": "Date of Birth",
                    "phone": "Phone",
                    "language": "Default Language",
                    "password": "Password",
                    "confirmPassword": "Confirm Password"
                },
                "placeholder": {
                    "firstName": "Enter your name",
                    "lastName": "Enter your last name",
                    "email": "Enter your email",
                    "birthday": "Date of Birth",
                    "phone": "Type the number",
                    "password": "Type the password",
                    "confirmPassword": "Type the password again"
                }
            },
            "validationErrors": {
                "email": {
                    "invalid": "The informed email must be valid.",
                    "required": "Email is required."
                },
                "birthdate": "The date is required.",
                "phone": {
                    "invalid": "Please enter a valid number.",
                    "required": "The phone number is required."
                },
                "firstName": {
                    "required": "Name is required.",
                    "minLength": "Must contain at least one character",
                    "maxLength": "The name cannot contain more than 200 characters",
                    "pattern": "The name should not contain special characters"
                },
                "lastName": {
                    "required": "Last name is required.",
                    "pattern": "The last name should not contain special characters"
                },
                "password": {
                    "required": "Password is required.",
                    "minLength": "The password must have at least 6 characters",
                    "matches": "The password does not meet the requirements.",
                    "pattern": "No sequence of numbers e.g. 123 etc.."
                },
                "confirmPassword": {
                    "required": "Password confirmation is required",
                    "matches": "Passwords must match"
                }
            },
            "requirements": {
                "date": "The date cannot be greater than the current date.",
                "title": "Your password must contain:",
                "minLength": "At least 6 characters",
                "upperCase": "Uppercase letters",
                "lowerCase": "Lowercase letters",
                "number": "At least one number",
                "special": "At least one special character",
                "sequence": "No sequence of numbers e.g. 123 etc.."
            },
            "toast": {
                "success": "User created successfully!"
            },
            "button": {
                "register": "Proceed"
            }
        },
        "complete": {
            "title": "Hello, {{username}}! Complete your registration",
            "text": "You already have a registration on our platform! To enable you as an event organizer, we just ask you to provide us with a few more details to set up your account, it's quick :)",
            "label": {
                "document": "CPF (Brazilian ID)",
                "address": "Address",
                "number": "Number",
                "complement": "Complement"
            },
            "placeholder": {
                "document": "Enter your CPF",
                "address": "Search address",
                "number": "Number",
                "complement": "Complement"
            },
            "terms": {
                "textStart": "By registering, I agree with the",
                "link": "Terms and Conditions and Privacy Policy",
                "textFinish": "of the platform."
            },
            "document": {
                "valid": "Valid CPF",
                "invalid": "This CPF is incorrect or is already in use on the platform"
            },
            "error": {
                "invalidNumber": "Please enter the number",
                "uncheckedTerms": "You must agree before proceeding"
            },
            "toast": {
                "loginSuccess": "User created successfully!",
                "documentInvalid": "Enter a valid CPF",
                "loginError": "The CPF needs to be unique and valid!"
            },
            "button": "Proceed"
        },
        "global": {
            "errors": {
                "somethingWentWrong": ""
            }
        },
        "emailSent": "Email sent!",
        "ifExists": "If an account exists with the provided email <strong>{{email}}</strong>, follow the password recovery instructions sent to it.",
        "inCase": "If you don’t receive it within a few minutes, remember to check your spam folder."
    },
    [lang.pt]: {
        "login": {
            "sessionExpired": "Sua sessão expirou. Por favor, faça login novamente.",
            "title": "Entre na sua conta",
            "text": "Conecte para acessar o painel de Tickets.",
            "invalidToken": "O código está incorreto.",
            "expiredToken": "O código expirou. Reenvie e tente novamente.",
            "placeholder": {
                "email": "Insira seu e-mail",
                "password": "Digite sua senha"
            },
            "resendToken": "Reenviar código",
            "alert": {
                "tooManyRequests": "Muitas tentativas de login. Tente novamente mais tarde.",
                "resendToken": "Código reenviado! Se não encontrar, confira a caixa de spam."
            },
            "notFound": "Usuário ou senha não encontrados",
            "forgottenPassword": "Esqueci minha senha",
            "noAccount": "Não possui uma conta?",
            "navLink": "Cadastre-se",
            "button": "Continuar",
            "enter": "Entrar",
            "twoFactorTitle": "Enviamos um código para seu e-mail",
            "twoFactorText": "Insira abaixo o código de 6 dígitos que enviamos para o e-mail",
            "back": "Voltar",
            "needHelp": "Precisa de ajuda?",
            "talkToUs": "Fale com a gente.",
            "forgot": {
                "title": "Redefina sua senha",
                "text": "Enviaremos um e-mail com as instruções para você alterar sua senha.",
                "alert": {
                    "notFound": "Usuário não encontrados.",
                    "emailSent": "E-mail enviado para recuperação de acesso."
                },
                "button": "Enviar",
                "navLink": "Entrar na plataforma"
            },
            "emailValidation": "Inclua um \"@\" no endereço de e-mail. \"{{email}}\" está com um \"@\" faltando."
        },
        "register": {
            "title": "Cadastre-se",
            "text": "Digite seus dados e crie sua conta no painel Tickets.",
            "input": {
                "label": {
                    "firstName": "Nome",
                    "lastName": "Sobrenome",
                    "email": "E-mail",
                    "birthday": "Data de nascimento",
                    "phone": "Telefone",
                    "language": "Idioma padrão",
                    "password": "Senha",
                    "confirmPassword": "Confirme a senha"
                },
                "placeholder": {
                    "firstName": "Digite seu nome",
                    "lastName": "Digite seu sobrenome",
                    "email": "Insira seu e-mail",
                    "birthday": "Insira a data",
                    "phone": "Digite o número",
                    "password": "Digite a senha",
                    "confirmPassword": "Digite novamente a senha"
                }
            },
            "validationErrors": {
                "email": {
                    "invalid": "O e-mail informado deve ser válido.",
                    "required": "O e-mail é obrigatório."
                },
                "birthdate": "A data é obrigatória.",
                "phone": {
                    "invalid": "Favor inserir um número válido.",
                    "required": "O telefone é obrigatório."
                },
                "firstName": {
                    "required": "O nome é obrigatório.",
                    "minLength": "Deve conter ao menos um caractere",
                    "maxLength": "O nome não pode conter mais que 200 caracteres",
                    "pattern": "O nome não deve conter caracteres especiais"
                },
                "lastName": {
                    "required": "O sobrenome é obrigatório.",
                    "pattern": "O sobrenome não deve conter caracteres especiais"
                },
                "password": {
                    "required": "A senha é obrigatória.",
                    "minLength": "A senha deve ter no mínimo 6 caracteres",
                    "matches": "A senha não atende os requisitos.",
                    "pattern": "Sem sequência de números ex: 123 etc.."
                },
                "confirmPassword": {
                    "required": "A confirmação de senha é obrigatória",
                    "matches": "As senhas devem coincidir"
                }
            },
            "requirements": {
                "date": "A data não pode ser maior que a data atual.",
                "title": "Sua senha deve conter:",
                "minLength": "Pelo menos 6 caracteres",
                "upperCase": "Letras maiúsculas",
                "lowerCase": "Letras minúsculas",
                "number": "Pelo menos um número",
                "special": "Pelo menos um carácter especial",
                "sequence": "Sem sequência de números ex: 123 etc.."
            },
            "toast": {
                "success": "Usuário criado com sucesso!"
            },
            "button": {
                "register": "Avançar"
            }
        },
        "complete": {
            "title": "Olá, {{username}}! Finalize seu cadastro",
            "text": "Você já possui um cadastro em nossa plataforma! Para habilitarmos você como um organizador de eventos, pedimos apenas que nos informe mais alguns dados para configurar a sua conta, é rapidinho :)",
            "label": {
                "document": "CPF",
                "address": "Endereço",
                "number": "Número",
                "complement": "Complemento"
            },
            "placeholder": {
                "document": "Digite seu CPF",
                "address": "Buscar endereço",
                "number": "Número",
                "complement": "Complemento"
            },
            "terms": {
                "textStart": "Ao me cadastrar, concordo com os",
                "link": "Termos e Condições e Política de Privacidade",
                "textFinish": "da plataforma."
            },
            "document": {
                "valid": "CPF válido",
                "invalid": "Esse CPF está incorreto ou já está em uso na plataforma"
            },
            "error": {
                "invalidNumber": "Favor informar o número",
                "uncheckedTerms": "Você deve concordar antes de prosseguir"
            },
            "toast": {
                "loginSuccess": "Usuário criado com sucesso!",
                "documentInvalid": "Digite um CPF válido",
                "loginError": "O CPF precisa ser único e válido!"
            },
            "button": "Finalizar cadastro"
        },
        "emailSent": "Email enviado!",
        "ifExists": "Se existir uma conta com o e-mail informado <strong>{{email}}</strong>, siga as orientações de recuperação de senha enviadas para ele.",
        "inCase": "Caso não receba em alguns minutos, lembre-se de verificar sua caixa de spam."
    },
    [lang.es]: {
        "login": {
            "sessionExpired": "Tu sesión ha expirado. Por favor, inicia sesión de nuevo.",
            "title": "Inicia sesión en tu cuenta",
            "text": "Conéctate para acceder al panel de Tickets.",
            "invalidToken": "El código es incorrecto.",
            "expiredToken": "El código ha expirado. Reenvíalo e inténtalo de nuevo.",
            "placeholder": {
                "email": "Ingresa tu correo electrónico",
                "password": "Escribe tu contraseña"
            },
            "resendToken": "Reenviar código",
            "alert": {
                "tooManyRequests": "Demasiados intentos de inicio de sesión. Por favor, inténtelo de nuevo más tarde.",
                "resendToken": "¡Código reenviado! Si no lo encuentras, revisa la carpeta de spam."
            },
            "notFound": "Usuario o contraseña no encontrados",
            "forgottenPassword": "Olvidé mi contraseña",
            "noAccount": "¿No tienes una cuenta?",
            "navLink": "Regístrate",
            "button": "Continuar",
            "needHelp": "¿Necesitas ayuda?",
            "talkToUs": "Háblanos",
            "enter": "Entrar",
            "twoFactorTitle": "Enviamos un código a tu correo electrónico",
            "twoFactorText": "Introduce el código de 6 dígitos que enviamos a tu correo electrónico abajo",
            "back": "Volver",
            "forgot": {
                "title": "Restablece tu contraseña",
                "text": "Te enviaremos un correo con las instrucciones para cambiar tu contraseña.",
                "alert": {
                    "notFound": "Usuario no encontrado.",
                    "emailSent": "Correo electrónico enviado para la recuperación de acceso."
                },
                "button": "Enviar",
                "navLink": "Iniciar sesión en la plataforma"
            },
            "emailValidation": "Incluya un \"@\" en la dirección de correo electrónico. A \"{{email}}\" le falta un \"@\"."
        },
        "register": {
            "title": "Regístrate",
            "text": "Ingresa tus datos y crea tu cuenta en el panel de Tickets.",
            "input": {
                "label": {
                    "firstName": "Nombre",
                    "lastName": "Apellido",
                    "email": "Correo electrónico",
                    "birthday": "Fecha de nacimiento",
                    "phone": "Teléfono",
                    "language": "Idioma predeterminado",
                    "password": "Contraseña",
                    "confirmPassword": "Confirma la contraseña"
                },
                "placeholder": {
                    "firstName": "Escribe tu nombre",
                    "lastName": "Escribe tu apellido",
                    "email": "Ingresa tu correo electrónico",
                    "birthday": "Fecha de nacimiento",
                    "phone": "Escribe el número",
                    "password": "Escribe la contraseña",
                    "confirmPassword": "Escribe la contraseña nuevamente"
                }
            },
            "validationErrors": {
                "email": {
                    "invalid": "El correo electrónico informado debe ser válido.",
                    "required": "El correo electrónico es obligatorio."
                },
                "birthdate": "La fecha es obligatoria.",
                "phone": {
                    "invalid": "Por favor, ingresa un número válido.",
                    "required": "El número de teléfono es obligatorio."
                },
                "firstName": {
                    "required": "El nombre es obligatorio.",
                    "minLength": "Debe contener al menos un carácter",
                    "maxLength": "El nombre no puede contener más de 200 caracteres",
                    "pattern": "El nombre no debe contener caracteres especiales"
                },
                "lastName": {
                    "required": "El apellido es obligatorio.",
                    "pattern": "El apellido no debe contener caracteres especiales"
                },
                "password": {
                    "required": "La contraseña es obligatoria.",
                    "minLength": "La contraseña debe tener al menos 6 caracteres",
                    "matches": "La contraseña no cumple con los requisitos.",
                    "pattern": "Sin secuencia de números ej. 123 etc.."
                },
                "confirmPassword": {
                    "required": "La confirmación de contraseña es obligatoria",
                    "matches": "Las contraseñas deben coincidir"
                }
            },
            "requirements": {
                "date": "La fecha no puede ser mayor que la fecha actual.",
                "title": "Tu contraseña debe contener:",
                "minLength": "Al menos 6 caracteres",
                "upperCase": "Letras mayúsculas",
                "lowerCase": "Letras minúsculas",
                "number": "Al menos un número",
                "special": "Al menos un carácter especial",
                "sequence": "Sin secuencia de números ej. 123 etc.."
            },
            "toast": {
                "success": "¡Usuario creado con éxito!"
            },
            "button": {
                "register": "Avanzar"
            }
        },
        "complete": {
            "title": "Hola, {{username}}! Completa tu registro",
            "text": "¡Ya tienes un registro en nuestra plataforma! Para habilitarte como organizador de eventos, solo te pedimos que nos proporciones algunos detalles más para configurar tu cuenta, es rápido :)",
            "label": {
                "document": "CPF (Identificación brasileña)",
                "address": "Dirección",
                "number": "Número",
                "complement": "Complemento"
            },
            "placeholder": {
                "document": "Introduce tu CPF",
                "address": "Buscar dirección",
                "number": "Número",
                "complement": "Complemento"
            },
            "terms": {
                "textStart": "Al registrarme, estoy de acuerdo con los",
                "link": "Términos y Condiciones y Política de Privacidad",
                "textFinish": "de la plataforma."
            },
            "document": {
                "valid": "CPF válido",
                "invalid": "Este CPF es incorrecto o ya está en uso en la plataforma"
            },
            "error": {
                "invalidNumber": "Por favor, introduce el número",
                "uncheckedTerms": "Debes aceptar antes de continuar"
            },
            "toast": {
                "loginSuccess": "¡Usuario creado con éxito!",
                "documentInvalid": "Introduce un CPF válido",
                "loginError": "¡El CPF debe ser único y válido!"
            },
            "button": "Continuar"
        },
        "emailSent": "¡Correo enviado!",
        "ifExists": "Si existe una cuenta con el correo proporcionado <strong>{{email}}</strong>, siga las instrucciones de recuperación de contraseña enviadas a él.",
        "inCase": "Si no lo recibe en unos minutos, recuerde revisar su carpeta de spam."
    }

}
