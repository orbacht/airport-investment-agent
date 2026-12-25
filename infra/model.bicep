param accountName string
param modelName string
param modelVersion string
param capacity int
param appPrincipalId string
param developerPrincipalId string

// Cognitive Services OpenAI User: may call models, but cannot change the resource.
var openAiUser = subscriptionResourceId('Microsoft.Authorization/roleDefinitions', '5e0bd9bd-7b93-4f28-af87-19fc36ad61bd')

resource account 'Microsoft.CognitiveServices/accounts@2025-06-01' existing = {
  name: accountName
}

resource deployment 'Microsoft.CognitiveServices/accounts/deployments@2025-06-01' = {
  parent: account
  name: modelName
  sku: { name: 'GlobalStandard', capacity: capacity }
  properties: {
    model: { format: 'OpenAI', name: modelName, version: modelVersion }
    versionUpgradeOption: 'NoAutoUpgrade'
  }
}

resource appAccess 'Microsoft.Authorization/roleAssignments@2022-04-01' = {
  name: guid(account.id, appPrincipalId, openAiUser)
  scope: account
  properties: { principalId: appPrincipalId, principalType: 'ServicePrincipal', roleDefinitionId: openAiUser }
}

resource developerAccess 'Microsoft.Authorization/roleAssignments@2022-04-01' = {
  name: guid(account.id, developerPrincipalId, openAiUser)
  scope: account
  properties: { principalId: developerPrincipalId, principalType: 'User', roleDefinitionId: openAiUser }
}
