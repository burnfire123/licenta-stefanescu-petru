FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build-env
WORKDIR /App

# Restore as distinct layers
COPY . .
# Build and publish a release
RUN dotnet publish --use-current-runtime --self-contained false -o ./out

# Build runtime image
FROM mcr.microsoft.com/dotnet/aspnet:6.0
WORKDIR /App
COPY --from=build-env /App/out .
ENTRYPOINT ["dotnet", "GatewayCSharp.dll"]