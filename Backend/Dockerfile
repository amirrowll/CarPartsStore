FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy solution and project files
COPY CarPartsStore.sln ./
COPY CarPartsStore.API/*.csproj ./CarPartsStore.API/
COPY CarPartsStore.Core/*.csproj ./CarPartsStore.Core/
COPY CarPartsStore.Application/*.csproj ./CarPartsStore.Application/
COPY CarPartsStore.Infrastructure/*.csproj ./CarPartsStore.Infrastructure/

# Restore dependencies
RUN dotnet restore

# Copy everything else and build
COPY . .
WORKDIR /src/CarPartsStore.API
RUN dotnet publish -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "CarPartsStore.API.dll"]