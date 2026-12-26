param location string
param tags object
@minLength(13)
param suffix string
param foundryAccount string
param modelDeployment string
@description('Empty means that anyone with the link can use the app.')
@secure()
param accessCode string
param image string

var ready = !empty(image)
var acrPull = subscriptionResourceId('Microsoft.Authorization/roleDefinitions', '7f951dda-4ed3-4680-a7ca-43fe172d538d')

resource logs 'Microsoft.OperationalInsights/workspaces@2023-09-01' = {
  name: 'log-${suffix}'
  location: location
  tags: tags
  properties: {
    sku: { name: 'PerGB2018' }
    retentionInDays: 30
    workspaceCapping: { dailyQuotaGb: json('0.1') }
  }
}

resource identity 'Microsoft.ManagedIdentity/userAssignedIdentities@2023-01-31' = {
  name: 'id-${suffix}'
  location: location
  tags: tags
}

resource registry 'Microsoft.ContainerRegistry/registries@2023-07-01' = {
  name: 'cr${suffix}'
  location: location
  tags: tags
  sku: { name: 'Basic' }
  properties: { adminUserEnabled: false }
}

resource pull 'Microsoft.Authorization/roleAssignments@2022-04-01' = {
  name: guid(registry.id, identity.id, acrPull)
  scope: registry
  properties: {
    principalId: identity.properties.principalId
    principalType: 'ServicePrincipal'
    roleDefinitionId: acrPull
  }
}

resource environment 'Microsoft.App/managedEnvironments@2025-01-01' = {
  name: 'cae-${suffix}'
  location: location
  tags: tags
  properties: {
    appLogsConfiguration: {
      destination: 'log-analytics'
      logAnalyticsConfiguration: {
        customerId: logs.properties.customerId
        sharedKey: logs.listKeys().primarySharedKey
      }
    }
  }
}

resource app 'Microsoft.App/containerApps@2025-01-01' = {
  name: 'ca-${suffix}'
  location: location
  tags: union(tags, { 'azd-service-name': 'app' })
  identity: {
    type: 'UserAssigned'
    userAssignedIdentities: { '${identity.id}': {} }
  }
  dependsOn: [pull]
  properties: {
    managedEnvironmentId: environment.id
    configuration: {
      ingress: {
        external: true
        // azd deploy changes only the image, so the placeholder must use the same port as the app.
        targetPort: 8080
        allowInsecure: false
      }
      registries: [{ server: registry.properties.loginServer, identity: identity.id }]
      secrets: empty(accessCode) ? [] : [{ name: 'access-code', value: accessCode }]
    }
    template: {
      containers: [
        {
          name: 'app'
          image: ready ? image : 'mcr.microsoft.com/dotnet/samples:aspnetapp'
          resources: { cpu: json('0.5'), memory: '1Gi' }
          env: concat([
            { name: 'AZURE_CLIENT_ID', value: identity.properties.clientId }
            { name: 'AZURE_OPENAI_RESOURCE', value: foundryAccount }
            { name: 'MODEL_DEPLOYMENT', value: modelDeployment }
          ], empty(accessCode) ? [] : [{ name: 'ACCESS_CODE', secretRef: 'access-code' }])
          probes: ready ? [{ type: 'Liveness', httpGet: { path: '/api/health', port: 8080 }, periodSeconds: 30 }] : []
        }
      ]
      // One replica at most, because rate limits are kept in memory. One is always on, so that the first
      // visit is fast. With minReplicas 0 it costs less, and the cooldown keeps Excel reports available
      // for their 10 minutes before the app shuts down.
      scale: { minReplicas: 1, maxReplicas: 1, cooldownPeriod: 900 }
    }
  }
}

output identityPrincipalId string = identity.properties.principalId
output registryEndpoint string = registry.properties.loginServer
output url string = 'https://${app.properties.configuration.ingress.fqdn}'
