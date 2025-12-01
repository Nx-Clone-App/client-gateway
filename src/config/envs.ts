
import 'dotenv/config'
import * as joi from 'joi'

interface EnvInterface {
    PORT: number;

    USERS_MS_HOST: string;
    USERS_MS_PORT: number;

    AUTH_MS_HOST: string;
    AUTH_MS_PORT: number;

    ACCOUNT_MS_HOST: string;
    ACCOUNT_MS_PORT: number;

    JWT_SECRET: string;
}

const envsSchema = joi.object({
    PORT: joi.number().required(),

    USERS_MS_HOST: joi.string().required(),
    USERS_MS_PORT: joi.number().required(),

    AUTH_MS_HOST: joi.string().required(),
    AUTH_MS_PORT: joi.number().required(),

    ACCOUNT_MS_HOST: joi.string().required(),
    ACCOUNT_MS_PORT: joi.number().required(),

    JWT_SECRET: joi.string().required(),
})
    .unknown(true);

const { error, value } = envsSchema.validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvInterface = value;

export const envs = {
    port: envVars.PORT,

    usersMsHost: envVars.USERS_MS_HOST,
    usersMsPort: envVars.USERS_MS_PORT,

    authMsHost: envVars.AUTH_MS_HOST,
    authMsPort: envVars.AUTH_MS_PORT,

    accountMsHost: envVars.ACCOUNT_MS_HOST,
    accountMsPort: envVars.ACCOUNT_MS_PORT,

    jwtSecret: envVars.JWT_SECRET,
}