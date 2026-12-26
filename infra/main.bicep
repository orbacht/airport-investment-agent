targetScope = 'subscription'

@description('Name of the azd environment. Used in resource names.')
param environmentName string
param location string

@description('The developer running azd. Gets access to call the model locally.')
param principalId string

@description('Resource group and name of the Foundry resource that already exists.')
param foundryResourceGroup string
param foundryAccount string

param modelName string = 'gpt-6.1-terra'
param modelVersion string = '2026-10-26'

@description('Thousands of tokens per minute. Limits spending on a public link.')
param modelCapacity int = 50

@description('Receives budget alerts. Empty means no budget is created.')
param alertEmail string = ''

@description('First day of the current month, as yyyy-MM-01.')
param budgetStart string = utcNow('yyyy-MM-01')
param budgetAmount int = 70

@description('Optional, at least 12 characters. Empty means that anyone with the link can use the app.')
@secure()
param accessCode string = ''

@description('Set by azd after the first deployment. Empty means a placeholder image.')
param image string = ''

var tags = { 'azd-env-name': environmentName }

resource group 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: 'rg-${environmentName}'
  location: location
  tags: tags
}

module app 'app.bicep' = {
  name: 'app'
  scope: group
  params: {
    location: location
    tags: tags
    suffix: uniqueString(subscription().id, environmentName, location)
    foundryAccount: foundryAccount
    modelDeployment: modelName
    accessCode: accessCode
    image: image
  }
}

// Adds a model deployment and two role assignments. Nothing else in this group is changed.
module model 'model.bicep' = {
  name: 'airport-agent-model'
  scope: resourceGroup(foundryResourceGroup)
  params: {
    accountName: foundryAccount
    modelName: modelName
    modelVersion: modelVersion
    capacity: modelCapacity
    appPrincipalId: app.outputs.identityPrincipalId
    developerPrincipalId: principalId
  }
}

// Alerts only. A budget does not stop spending.
resource budget 'Microsoft.Consumption/budgets@2023-11-01' = if (!empty(alertEmail)) {
  name: 'airport-agent'
  properties: {
    category: 'Cost'
    amount: budgetAmount
    timeGrain: 'Monthly'
    timePeriod: { startDate: budgetStart }
    filter: {
      dimensions: {
        name: 'ResourceGroupName'
        operator: 'In'
        // Model cost lands in the group of the Foundry resource.
        values: [group.name, foundryResourceGroup]
      }
    }
    notifications: toObject([50, 80, 100], t => 'actual${t}', t => {
      enabled: true
      operator: 'GreaterThanOrEqualTo'
      threshold: t
      thresholdType: 'Actual'
      contactEmails: [alertEmail]
    })
  }
}

output AZURE_RESOURCE_GROUP string = group.name
output AZURE_CONTAINER_REGISTRY_ENDPOINT string = app.outputs.registryEndpoint
output APP_URL string = app.outputs.url
