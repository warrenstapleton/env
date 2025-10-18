import {z} from 'zod';
import { useRuntimeConfig } from '#app';

const configSchema = z.object({
    exampleVariable: z.string().default('default_value'),
})

export function getValidatedConfig() {
    const runtimeConfig = useRuntimeConfig();
    const parsedConfig = configSchema.safeParse(runtimeConfig.public);

    if (!parsedConfig.success) {
        console.error('Invalid runtime configuration:', parsedConfig.error.format());
        throw new Error('Runtime configuration validation failed');
    }

    console.log("parsedConfig:", parsedConfig.data);

    return parsedConfig.data;
}
