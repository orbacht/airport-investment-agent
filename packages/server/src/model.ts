import { createAzure } from '@ai-sdk/azure';
import { DefaultAzureCredential, getBearerTokenProvider } from '@azure/identity';
import type { LanguageModel } from 'ai';
import type { Config } from './config.ts';

/** Uses the Responses API, which is the provider's default. */
export function createModel(config: Config): LanguageModel {
  const auth = config.AZURE_OPENAI_API_KEY
    ? { apiKey: config.AZURE_OPENAI_API_KEY }
    : {
        // Managed identity in Azure, or the developer's own `az login` locally.
        tokenProvider: getBearerTokenProvider(
          new DefaultAzureCredential(),
          'https://cognitiveservices.azure.com/.default',
        ),
      };
  return createAzure({ resourceName: config.AZURE_OPENAI_RESOURCE, ...auth })(config.MODEL_DEPLOYMENT);
}
