# A PowerShell script to run a PostgreSQL Docker container

# Define variables
$containerName = "postgres-react-challenge"
$dbUser = "postgres"
$dbPassword = "postgres"
$dbName = "ReactChallenge"
$hostPort = "5432"
$containerPort = "5432"
$imageName = "postgres:15"

# Run the Docker container
docker run --name $containerName `
    -e POSTGRES_USER=$dbUser `
    -e POSTGRES_PASSWORD=$dbPassword `
    -e POSTGRES_DB=$dbName `
    -p $hostPort:$containerPort `
    -d $imageName
